// @description Table and column names that are not snake_case; optionally table names not plural, not singular or without a prefix

// Set the convention in the options: snake_case names (lowercase letters, digits and underscores,
// which need no quotes in SQL), table names plural or singular (read by their last letter, an `s`:
// a rule of thumb, `status` reads plural), a prefix every table carries. What breaks it is marked,
// a table on its card and a column at its line.

/** @type {PlumeSQLExtension} */
export default {
  options: [
    { key: 'case', kind: 'choice', label: 'Case', default: 'snake_case', options: ['snake_case', 'any'] },
    { key: 'tables', kind: 'choice', label: 'Table names', default: 'any', options: ['any', 'plural', 'singular'] },
    { key: 'prefix', kind: 'text', label: 'Table prefix', default: '', description: 'A prefix every table name carries (tbl_); empty for none.' }
  ],
  lenses: [
    {
      id: 'naming-conventions',
      label: 'Naming conventions',
      description: 'Table and column names that are not snake_case, and optionally table names not plural, not singular or without a prefix.',
      annotate(objects, ctx) {
        const snake = ctx.options.case !== 'any'
        const number = String(ctx.options.tables || 'any')
        const prefix = String(ctx.options.prefix ?? '')
        const ok = (n) => /^[a-z_][a-z0-9_]*$/.test(n)
        const out = []
        for (const o of objects) {
          if (o.kind !== 'table' && o.kind !== 'partitioned table') continue
          const why = []
          if (snake && !ok(o.name)) why.push('not snake_case')
          const plural = /s$/.test(o.name)
          if (number === 'plural' && !plural) why.push('singular')
          if (number === 'singular' && plural) why.push('plural')
          if (prefix && !o.name.startsWith(prefix)) why.push('no ' + prefix + ' prefix')
          if (why.length) out.push({ object: o.ref, badge: 'name', color: 'amber', text: 'The name is ' + why.join(', ') + '.' })
          if (snake) for (const c of o.columns ?? []) if (!ok(c.name)) out.push({ object: o.ref, column: c.name, badge: 'name', color: 'amber', text: 'Not snake_case.' })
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
      name: 'plural and a prefix',
      part: 'lenses:naming-conventions',
      options: { tables: 'plural', prefix: 'tbl_' },
      input: [{ ref: 's.order', oid: 1, schema: 's', name: 'order', kind: 'table', comment: null, tags: {}, columns: [] }],
      expect: [{ text: 'The name is singular, no tbl_ prefix.' }]
    }
  ]
}
