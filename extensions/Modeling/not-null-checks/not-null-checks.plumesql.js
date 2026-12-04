// @description Columns kept from NULL by a CHECK instead of NOT NULL, which PostgreSQL still treats as nullable

// PostgreSQL's planner knows a column cannot be NULL from its NOT NULL alone. A CHECK that says the
// same thing keeps the data right, but the plans that need a non-null column do not take it: from
// PostgreSQL 19, NOT IN over such a column stays a hashed subplan instead of becoming an anti join.
// This lens marks each such column.

// The CHECK's expression: what stands between the parentheses after CHECK, read past quotes.
function expressionOf(definition) {
  const at = definition.search(/\bCHECK\s*\(/i)
  if (at < 0) return null
  let i = definition.indexOf('(', at)
  const start = i + 1
  let depth = 0
  for (; i < definition.length; i++) {
    const ch = definition[i]
    if (ch === "'" || ch === '"') {
      const close = definition.indexOf(ch, i + 1)
      if (close < 0) return null
      i = close
    } else if (ch === '(') depth++
    else if (ch === ')' && --depth === 0) return definition.slice(start, i)
  }
  return null
}

// The expression's top-level AND terms: an AND inside parentheses or a string is not one of them.
function andTerms(expr) {
  const terms = []
  let depth = 0
  let from = 0
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i]
    if (ch === "'" || ch === '"') {
      const close = expr.indexOf(ch, i + 1)
      if (close < 0) break
      i = close
    } else if (ch === '(') depth++
    else if (ch === ')') depth--
    else if (depth === 0 && /^\sAND\s/i.test(expr.slice(i, i + 5))) {
      terms.push(expr.slice(from, i))
      from = i + 5
      i += 4
    }
  }
  terms.push(expr.slice(from))
  return terms
}

// An expression without the parentheses around the whole of it, as many pairs as there are:
// PostgreSQL renders CHECK (a IS NOT NULL) as CHECK ((a IS NOT NULL)).
function unwrap(expr) {
  let e = expr.trim()
  while (/^\(.*\)$/s.test(e) && expressionOf('CHECK ' + e) === e.slice(1, -1)) e = e.slice(1, -1).trim()
  return e
}

// The tests an expression ANDs together, an AND group inside parentheses opened in turn:
// PostgreSQL renders CHECK (a IS NOT NULL AND b IS NOT NULL) as
// CHECK (((a IS NOT NULL) AND (b IS NOT NULL))).
function conjuncts(expr) {
  const terms = andTerms(unwrap(expr))
  return terms.length === 1 ? [unwrap(terms[0])] : terms.flatMap(conjuncts)
}

// The columns the CHECK keeps from NULL: each `column IS NOT NULL` that stands as one of the tests
// its expression ANDs together. An OR, or a test inside another expression, keeps nothing for certain.
function notNullColumns(definition) {
  const expr = expressionOf(definition)
  if (expr === null) return []
  const out = []
  for (const term of conjuncts(expr)) {
    const m = /^("(?:[^"]|"")+"|[A-Za-z_][\w$]*)\s+IS\s+NOT\s+NULL$/i.exec(term)
    if (m) out.push(m[1].startsWith('"') ? m[1].slice(1, -1).replace(/""/g, '"') : m[1])
  }
  return out
}

/** @type {PlumeSQLExtension} */
export default {
  lenses: [
    {
      id: 'not-null-checks',
      label: 'NOT NULL as a CHECK',
      description: 'A column a CHECK (column IS NOT NULL) keeps from NULL, with no NOT NULL of its own: the planner counts only NOT NULL.',
      annotate(objects) {
        const out = []
        for (const o of objects) {
          if (!o.checks || !o.columns) continue
          const columns = new Map(o.columns.map((c) => [c.name, c]))
          const marked = new Set()
          for (const check of o.checks) {
            // A CHECK that is not enforced keeps nothing from NULL.
            if (/\bNOT\s+ENFORCED\b/i.test(check.definition)) continue
            const notValid = /\)\s*(?:NO\s+INHERIT\s+)?NOT\s+VALID\b/i.test(check.definition)
            for (const name of notNullColumns(check.definition)) {
              const column = columns.get(name)
              if (!column || column.notNull || marked.has(name)) continue
              marked.add(name)
              out.push({
                object: o.ref,
                column: name,
                badge: 'CHECK, not NOT NULL',
                color: 'amber',
                severity: 'info',
                text: notValid
                  ? 'The CHECK ' + check.name + ' keeps ' + name + ' from NULL, but it is NOT VALID: older rows may hold NULL. The planner counts only NOT NULL. VALIDATE the CHECK, then SET NOT NULL, which uses it to skip reading the table.'
                  : 'The CHECK ' + check.name + ' keeps ' + name + ' from NULL, but the planner counts only NOT NULL: from PostgreSQL 19, a NOT IN over it becomes an anti join only with NOT NULL. SET NOT NULL uses this CHECK to skip reading the table.'
              })
            }
          }
        }
        return out
      }
    }
  ],
  tests: [
    {
      name: 'a column a CHECK keeps from NULL, with no NOT NULL, is marked',
      part: 'lenses:not-null-checks',
      input: [
        {
          ref: 'shop.orders', oid: 1, schema: 'shop', name: 'orders', kind: 'table', comment: null, tags: {},
          columns: [{ name: 'customer_id', type: 'integer', notNull: false, default: null, comment: null, tags: {} }],
          checks: [{ name: 'orders_customer_present', definition: 'CHECK (customer_id IS NOT NULL)' }]
        }
      ],
      expect: [{ object: 'shop.orders', column: 'customer_id', badge: 'CHECK, not NOT NULL', text: /anti join/ }]
    },
    {
      name: 'each column an AND keeps from NULL, a quoted name too; NOT VALID says so',
      part: 'lenses:not-null-checks',
      input: [
        {
          ref: 'shop.orders', oid: 1, schema: 'shop', name: 'orders', kind: 'table', comment: null, tags: {},
          columns: [
            { name: 'Placed At', type: 'timestamp with time zone', notNull: false, default: null, comment: null, tags: {} },
            { name: 'total', type: 'numeric', notNull: false, default: null, comment: null, tags: {} }
          ],
          checks: [{ name: 'orders_ok', definition: 'CHECK ("Placed At" IS NOT NULL AND total IS NOT NULL AND total >= 0::numeric) NOT VALID' }]
        }
      ],
      expect: [
        { object: 'shop.orders', column: 'Placed At', text: /NOT VALID/ },
        { object: 'shop.orders', column: 'total', text: /NOT VALID/ }
      ]
    },
    {
      // What pg_get_constraintdef returns for the CHECKs of this table on PostgreSQL 13 to 19.
      name: 'as PostgreSQL renders them: each test in parentheses, the whole expression in parentheses too',
      part: 'lenses:not-null-checks',
      input: [
        {
          ref: 'shop.orders', oid: 1, schema: 'shop', name: 'orders', kind: 'table', comment: null, tags: {},
          columns: [
            { name: 'customer_id', type: 'integer', notNull: false, default: null, comment: null, tags: {} },
            { name: 'Placed At', type: 'timestamp with time zone', notNull: false, default: null, comment: null, tags: {} },
            { name: 'total', type: 'numeric', notNull: false, default: null, comment: null, tags: {} },
            { name: 'note', type: 'text', notNull: false, default: null, comment: null, tags: {} },
            { name: 'a', type: 'integer', notNull: false, default: null, comment: null, tags: {} },
            { name: 'b', type: 'integer', notNull: false, default: null, comment: null, tags: {} },
            { name: 'd', type: 'integer', notNull: false, default: null, comment: null, tags: {} }
          ],
          checks: [
            { name: 'orders_customer_present', definition: 'CHECK ((customer_id IS NOT NULL))' },
            { name: 'orders_ok', definition: 'CHECK ((("Placed At" IS NOT NULL) AND (total IS NOT NULL) AND (total >= (0)::numeric)))' },
            { name: 'orders_note_present', definition: 'CHECK ((note IS NOT NULL)) NOT VALID' },
            { name: 'orders_either', definition: 'CHECK (((a IS NOT NULL) OR (b IS NOT NULL)))' },
            { name: 'orders_inner', definition: 'CHECK ((NOT ((d IS NOT NULL) AND (d < 0))))' }
          ]
        }
      ],
      expect: [
        { object: 'shop.orders', column: 'customer_id', text: /anti join/ },
        { object: 'shop.orders', column: 'Placed At', text: /orders_ok/ },
        { object: 'shop.orders', column: 'total', text: /orders_ok/ },
        { object: 'shop.orders', column: 'note', text: /NOT VALID/ }
      ]
    },
    {
      name: 'not marked: an OR, a column with NOT NULL already, a CHECK not enforced, a test inside another expression',
      part: 'lenses:not-null-checks',
      input: [
        {
          ref: 'shop.orders', oid: 1, schema: 'shop', name: 'orders', kind: 'table', comment: null, tags: {},
          columns: [
            { name: 'a', type: 'integer', notNull: false, default: null, comment: null, tags: {} },
            { name: 'b', type: 'integer', notNull: true, default: null, comment: null, tags: {} },
            { name: 'c', type: 'integer', notNull: false, default: null, comment: null, tags: {} },
            { name: 'd', type: 'integer', notNull: false, default: null, comment: null, tags: {} }
          ],
          checks: [
            { name: 'either', definition: 'CHECK (a IS NOT NULL OR c IS NOT NULL)' },
            { name: 'has_b', definition: 'CHECK (b IS NOT NULL)' },
            { name: 'soft', definition: 'CHECK (c IS NOT NULL) NOT ENFORCED' },
            { name: 'inner', definition: 'CHECK (NOT (d IS NOT NULL AND d < 0))' }
          ]
        }
      ],
      expect: []
    }
  ]
}
