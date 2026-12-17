// @description Table and column names not in your naming convention: the case (snake_case, camelCase or PascalCase), plural or singular tables, a prefix, key and index names, the longest name

// The convention is the user's own (ctx.naming: the Naming settings, one for every extension that
// follows it, set there or on this extension's page): the case of table and column names,
// snake_case by default (lowercase letters, digits and underscores, which need no quotes in SQL),
// or camelCase or PascalCase for a team whose ORM writes them so (quoted in every query); table
// names plural or singular (read by their last letter, an `s`: a rule of thumb, `status` reads
// plural); a prefix every table carries; the names of its keys, checks and indexes, PostgreSQL's
// own or by a template; the longest name. What breaks it is marked, a table on its card and a
// column at its line. The letters a script writes names in are no matter here: the database keeps
// a name, not how it was written.
//
// ctx.naming comes with PlumeSQL 0.36.0; this version needs it, and an older PlumeSQL keeps
// version 1.0.0, whose options were the convention.

// Each case's names: a letter first, then what the case allows.
const CASES = {
  snake_case: /^[a-z_][a-z0-9_]*$/,
  camelCase: /^[a-z][a-zA-Z0-9]*$/,
  PascalCase: /^[A-Z][a-zA-Z0-9]*$/
}

// The naming convention's own defaults, for a context without one.
const DEFAULTS = { case: 'snake_case', letters: 'lower', tables: 'any', prefix: '', objectNames: 'postgresql', template: '{kind}_{table}_{columns}', maxLength: 63 }

const bytes = (s) => new TextEncoder().encode(s).length
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// The parts of a key's, a check's or an index's name: the template's {kind}, PostgreSQL's suffix.
const PARTS = {
  pkey: { kind: 'pk', suffix: 'pkey', what: 'primary key' },
  fkey: { kind: 'fk', suffix: 'fkey', what: 'foreign key' },
  key: { kind: 'uq', suffix: 'key', what: 'unique constraint' },
  check: { kind: 'ck', suffix: 'check', what: 'check constraint' },
  excl: { kind: 'ex', suffix: 'excl', what: 'exclusion constraint' },
  idx: { kind: 'ix', suffix: 'idx', what: 'index' }
}

// What a name of `parts` (one or more of PARTS, any of which it may be) must match, and the
// name the convention gives it when everything is known (the first part's). Columns not known
// (a check's, an expression's) match any text. PostgreSQL adds a number on a clash
// (orders_email_key1), and a name it would cut at 63 bytes is not checked.
function expected(table, columns, parts, mode, template) {
  const cols = columns && columns.every((c) => /^[A-Za-z_][\w$]*$/.test(c)) ? columns.join('_') : null
  let first = null
  const bodies = []
  for (const key of parts) {
    const part = PARTS[key]
    const pattern =
      mode === 'postgresql'
        ? key === 'pkey'
          ? '{table}_{suffix}'
          : key === 'check' && !cols
            ? '{table}{columns?}_{suffix}'
            : '{table}_{columns}_{suffix}'
        : template
    const values = { table, columns: cols, kind: part.kind, suffix: part.suffix }
    let known = true
    const name = pattern.replace(/\{(\w+)\??\}/g, (_, k) => {
      const v = values[k]
      if (v === null || v === undefined) known = false
      return v ?? ''
    })
    if (known && bytes(name) > 63) return null
    if (first === null && known) first = name
    bodies.push(
      pattern
        .split(/(\{\w+\??\})/)
        .map((piece) => {
          const m = /^\{(\w+)(\?)?\}$/.exec(piece)
          if (!m) return escape(piece)
          const v = values[m[1]]
          if (m[2]) return '(?:_.+)?'
          return v === null || v === undefined ? '.+' : escape(v)
        })
        .join('')
    )
  }
  return { name: first, test: new RegExp(`^(?:${bodies.join('|')})${mode === 'postgresql' ? '\\d*' : ''}$`) }
}

// The keys', checks' and indexes' names of a table not named by the convention: each its badge
// word (what it is, the badge says: pk, fk, idx, check) and a sentence.
function objectNameFindings(o, mode, template) {
  if (mode === 'any') return []
  const out = []
  const same = (a, b) => !!a && !!b && a.length === b.length && a.every((x, i) => x === b[i])
  const say = (word, name, what, e) => {
    if (!e || e.test.test(name)) return
    out.push({ word, text: `The ${what} ${name}: ` + (mode === 'postgresql' ? (e.name ? `PostgreSQL's own name for it is ${e.name}.` : `PostgreSQL's own names end in _${PARTS[what === 'index' ? 'idx' : 'check'].suffix}.`) : `the convention (${template}) names it ${e.name ?? 'otherwise'}.`) })
  }
  for (const fk of o.foreignKeys ?? []) if (fk.name) say('fk', fk.name, 'foreign key', expected(o.name, fk.columns, ['fkey'], mode, template))
  for (const c of o.checks ?? []) say('check', c.name, 'check constraint', expected(o.name, null, ['check'], mode, template))
  for (const ix of o.indexes ?? []) {
    // The index of the primary key is the key's; a unique one is a unique constraint's (_key) or
    // made by CREATE UNIQUE INDEX (_idx); another an index's or an exclusion constraint's.
    const parts = ix.unique ? (same(ix.keys, o.primaryKey) ? ['pkey'] : ['key', 'idx']) : ['idx', 'excl']
    const pk = parts[0] === 'pkey'
    say(pk ? 'pk' : 'idx', ix.name, pk ? 'primary key' : 'index', expected(o.name, ix.keys, parts, mode, template))
  }
  return out
}

// Sentences joined into a mark's text, which holds 300 characters: those that fit, and how many
// more there are.
function sentences(texts) {
  let text = ''
  for (let i = 0; i < texts.length; i++) {
    const rest = texts.length - i - 1
    const next = (text ? text + ' ' : '') + texts[i]
    if (next.length + (rest ? ` And ${rest} more.`.length : 0) > 300) return `${text} And ${texts.length - i} more.`
    text = next
  }
  return text
}

/** @type {PlumeSQLExtension} */
export default {
  // The naming convention it reads (ctx.naming), set on its page as in the Naming settings.
  follows: ['naming'],
  options: [
    {
      key: 'keyNames',
      kind: 'choice',
      label: 'Mark key and index names',
      default: 'no',
      options: ['no', 'yes'],
      description: "Marks a table whose primary key, foreign keys, checks or indexes are not named as the naming convention's Key and index names say, with a second badge saying which: pk, fk, idx, check. No by default: a database an ORM made names them its own way."
    }
  ],
  lenses: [
    {
      id: 'naming-conventions',
      label: 'Naming convention marks',
      description: 'Table and column names not in your naming convention: the case (snake_case by default), and as it says, table names not plural, not singular or without a prefix, key, check and index names, names past the longest.',
      annotate(objects, ctx) {
        const naming = ctx.naming ?? DEFAULTS
        const name = naming.case
        const pattern = CASES[name]
        const number = naming.tables
        // A prefix written in capitals (TBL_) is the one PostgreSQL keeps without quotes, tbl_.
        const prefix = /^[A-Z0-9_$]+$/.test(naming.prefix) ? naming.prefix.toLowerCase() : naming.prefix
        const max = Math.max(1, Math.min(63, Number(naming.maxLength) || 63))
        const ok = (n) => !pattern || pattern.test(n)
        const out = []
        for (const o of objects) {
          if (o.kind !== 'table' && o.kind !== 'partitioned table') continue
          const why = []
          if (!ok(o.name)) why.push('not ' + name)
          const plural = /s$/.test(o.name)
          if (number === 'plural' && !plural) why.push('singular')
          if (number === 'singular' && plural) why.push('plural')
          if (prefix && !o.name.startsWith(prefix)) why.push('no ' + prefix + ' prefix')
          if (bytes(o.name) > max) why.push(`longer than ${max} bytes`)
          if (why.length) out.push({ object: o.ref, badge: 'name', color: 'amber', text: 'The name is ' + why.join(', ') + '.' })
          // Its keys' and indexes' names, a badge of their own that says what they are.
          const found = ctx.options?.keyNames === 'yes' ? objectNameFindings(o, naming.objectNames, naming.template || DEFAULTS.template) : []
          if (found.length) {
            const badge = ['pk', 'fk', 'idx', 'check'].filter((w) => found.some((f) => f.word === w)).join(' ')
            out.push({ object: o.ref, badge, color: 'amber', text: sentences(found.map((f) => f.text)) })
          }
          for (const c of o.columns ?? []) {
            const bad = []
            if (!ok(c.name)) bad.push('Not ' + name + '.')
            if (bytes(c.name) > max) bad.push(`Longer than ${max} bytes.`)
            if (bad.length) out.push({ object: o.ref, column: c.name, badge: 'name', color: 'amber', text: bad.join(' ') })
          }
        }
        return out
      }
    }
  ],
  tests: [
    {
      name: 'a CamelCase table and column',
      part: 'lenses:naming-conventions',
      input: [{ ref: 's.OrderItems', oid: 1, schema: 's', name: 'OrderItems', kind: 'table', comment: null, tags: {}, columns: [{ name: 'unitPrice', type: 'numeric', notNull: false, default: null, comment: null, tags: {} }, { name: 'id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }] }],
      expect: [{ object: 's.OrderItems', text: 'The name is not snake_case.' }, { column: 'unitPrice' }]
    },
    {
      name: 'PascalCase: a snake_case table and a camelCase column',
      part: 'lenses:naming-conventions',
      naming: { case: 'PascalCase' },
      input: [
        { ref: 's.order_items', oid: 1, schema: 's', name: 'order_items', kind: 'table', comment: null, tags: {}, columns: [{ name: 'unitPrice', type: 'numeric', notNull: false, default: null, comment: null, tags: {} }, { name: 'Id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }] },
        { ref: 's.Orders', oid: 2, schema: 's', name: 'Orders', kind: 'table', comment: null, tags: {}, columns: [{ name: 'CustomerId', type: 'integer', notNull: true, default: null, comment: null, tags: {} }] }
      ],
      expect: [{ object: 's.order_items', text: 'The name is not PascalCase.' }, { column: 'unitPrice', text: 'Not PascalCase.' }]
    },
    {
      name: 'camelCase: an underscore and a capital first',
      part: 'lenses:naming-conventions',
      naming: { case: 'camelCase' },
      input: [{ ref: 's.orderItems', oid: 1, schema: 's', name: 'orderItems', kind: 'table', comment: null, tags: {}, columns: [{ name: 'unit_price', type: 'numeric', notNull: false, default: null, comment: null, tags: {} }, { name: 'Total', type: 'numeric', notNull: false, default: null, comment: null, tags: {} }, { name: 'orderId', type: 'integer', notNull: true, default: null, comment: null, tags: {} }] }],
      expect: [{ column: 'unit_price', text: 'Not camelCase.' }, { column: 'Total', text: 'Not camelCase.' }]
    },
    {
      name: 'any checks no case',
      part: 'lenses:naming-conventions',
      naming: { case: 'any' },
      input: [{ ref: 's.Order_Items', oid: 1, schema: 's', name: 'Order_Items', kind: 'table', comment: null, tags: {}, columns: [{ name: 'unitPrice', type: 'numeric', notNull: false, default: null, comment: null, tags: {} }] }],
      expect: []
    },
    {
      name: 'plural and a prefix',
      part: 'lenses:naming-conventions',
      naming: { tables: 'plural', prefix: 'tbl_' },
      input: [{ ref: 's.order', oid: 1, schema: 's', name: 'order', kind: 'table', comment: null, tags: {}, columns: [] }],
      expect: [{ text: 'The name is singular, no tbl_ prefix.' }]
    },
    {
      name: "keys, checks and indexes named PostgreSQL's way pass, a unique index either way",
      part: 'lenses:naming-conventions',
      options: { keyNames: 'yes' },
      input: [
        {
          ref: 's.orders', oid: 1, schema: 's', name: 'orders', kind: 'table', comment: null, tags: {}, columns: [], primaryKey: ['id'],
          foreignKeys: [{ name: 'orders_customer_id_fkey', columns: ['customer_id'], references: { schema: 's', table: 'customers', columns: ['id'] } }],
          checks: [{ name: 'orders_total_check', definition: 'CHECK (total > 0)' }, { name: 'orders_check', definition: 'CHECK (a < b)' }],
          indexes: [
            { name: 'orders_pkey', keys: ['id'], unique: true, method: 'btree' },
            { name: 'orders_email_key', keys: ['email'], unique: true, method: 'btree' },
            { name: 'orders_code_idx', keys: ['code'], unique: true, method: 'btree' },
            { name: 'orders_created_at_idx1', keys: ['created_at'], unique: false, method: 'btree' },
            { name: 'orders_lower_idx', keys: ['lower(email)'], unique: false, method: 'btree' }
          ]
        }
      ],
      expect: []
    },
    {
      name: "a foreign key and an index not named PostgreSQL's way: a badge of their own saying which",
      part: 'lenses:naming-conventions',
      options: { keyNames: 'yes' },
      input: [
        {
          ref: 's.orders', oid: 1, schema: 's', name: 'orders', kind: 'table', comment: null, tags: {}, columns: [], primaryKey: ['id'],
          foreignKeys: [{ name: 'fk_customer', columns: ['customer_id'], references: { schema: 's', table: 'customers', columns: ['id'] } }],
          indexes: [{ name: 'orders_pkey', keys: ['id'], unique: true, method: 'btree' }, { name: 'ix_created', keys: ['created_at'], unique: false, method: 'btree' }]
        }
      ],
      expect: [{ object: 's.orders', badge: 'fk idx', text: "The foreign key fk_customer: PostgreSQL's own name for it is orders_customer_id_fkey. The index ix_created: PostgreSQL's own name for it is orders_created_at_idx." }]
    },
    {
      name: 'key and index names are marked only with the option on; a table name apart, as name',
      part: 'lenses:naming-conventions',
      input: [
        {
          ref: 's.Orders', oid: 1, schema: 's', name: 'Orders', kind: 'table', comment: null, tags: {}, columns: [], primaryKey: ['id'],
          indexes: [{ name: 'pk_orders', keys: ['id'], unique: true, method: 'btree' }, { name: 'ix_created', keys: ['created_at'], unique: false, method: 'btree' }]
        }
      ],
      expect: [{ object: 's.Orders', badge: 'name', text: 'The name is not snake_case.' }]
    },
    {
      name: 'with the option on, the table name and its key names are two badges',
      part: 'lenses:naming-conventions',
      options: { keyNames: 'yes' },
      input: [
        {
          ref: 's.Orders', oid: 1, schema: 's', name: 'Orders', kind: 'table', comment: null, tags: {}, columns: [], primaryKey: ['id'],
          indexes: [{ name: 'pk_orders', keys: ['id'], unique: true, method: 'btree' }]
        }
      ],
      expect: [{ object: 's.Orders', badge: 'name', text: 'The name is not snake_case.' }, { object: 's.Orders', badge: 'pk', text: "The primary key pk_orders: PostgreSQL's own name for it is Orders_pkey." }]
    },
    {
      name: 'a template: pk_orders_id passes, orders_pkey is named by it',
      part: 'lenses:naming-conventions',
      naming: { objectNames: 'template' },
      options: { keyNames: 'yes' },
      input: [
        { ref: 's.orders', oid: 1, schema: 's', name: 'orders', kind: 'table', comment: null, tags: {}, columns: [], primaryKey: ['id'], indexes: [{ name: 'orders_pkey', keys: ['id'], unique: true, method: 'btree' }] },
        { ref: 's.items', oid: 2, schema: 's', name: 'items', kind: 'table', comment: null, tags: {}, columns: [], primaryKey: ['id'], indexes: [{ name: 'pk_items_id', keys: ['id'], unique: true, method: 'btree' }] }
      ],
      expect: [{ object: 's.orders', badge: 'pk', text: 'The primary key orders_pkey: the convention ({kind}_{table}_{columns}) names it pk_orders_id.' }]
    },
    {
      name: 'the longest name: a table and a column past it',
      part: 'lenses:naming-conventions',
      naming: { maxLength: 10 },
      input: [{ ref: 's.order_archive', oid: 1, schema: 's', name: 'order_archive', kind: 'table', comment: null, tags: {}, columns: [{ name: 'shipped_on_day', type: 'date', notNull: false, default: null, comment: null, tags: {} }, { name: 'id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }] }],
      expect: [{ object: 's.order_archive', text: 'The name is longer than 10 bytes.' }, { column: 'shipped_on_day', text: 'Longer than 10 bytes.' }]
    },
    {
      name: 'the letters a script writes names in are no matter to the database',
      part: 'lenses:naming-conventions',
      naming: { letters: 'upper' },
      input: [{ ref: 's.orders', oid: 1, schema: 's', name: 'orders', kind: 'table', comment: null, tags: {}, columns: [{ name: 'id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }] }],
      expect: []
    }
  ]
}
