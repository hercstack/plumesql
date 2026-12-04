// @description Table and column names not in your case (snake_case, camelCase or PascalCase); optionally table names not plural, not singular or without a prefix

// Set the convention in the options: the case of table and column names, snake_case by default
// (lowercase letters, digits and underscores, which need no quotes in SQL), or camelCase or
// PascalCase for a team whose ORM writes them so (quoted in every query); table names plural or
// singular (read by their last letter, an `s`: a rule of thumb, `status` reads plural); a prefix
// every table carries. What breaks it is marked, a table on its card and a column at its line.

// Each case's names: a letter first, then what the case allows.
const CASES = {
  snake_case: /^[a-z_][a-z0-9_]*$/,
  camelCase: /^[a-z][a-zA-Z0-9]*$/,
  PascalCase: /^[A-Z][a-zA-Z0-9]*$/
}

/** @type {PlumeSQLExtension} */
export default {
  options: [
    { key: 'case', kind: 'choice', label: 'Case', default: 'snake_case', options: ['snake_case', 'camelCase', 'PascalCase', 'any'], description: 'The case of table and column names: snake_case (order_items), camelCase (orderItems), PascalCase (OrderItems), or any, which checks neither.' },
    { key: 'tables', kind: 'choice', label: 'Table names', default: 'any', options: ['any', 'plural', 'singular'] },
    { key: 'prefix', kind: 'text', label: 'Table prefix', default: '', description: 'A prefix every table name carries (tbl_); empty for none.' }
  ],
  lenses: [
    {
      id: 'naming-conventions',
      label: 'Naming conventions',
      description: 'Table and column names not in the case you chose (snake_case by default), and optionally table names not plural, not singular or without a prefix.',
      annotate(objects, ctx) {
        const name = String(ctx.options.case || 'snake_case')
        const pattern = CASES[name]
        const number = String(ctx.options.tables || 'any')
        const prefix = String(ctx.options.prefix ?? '')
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
          if (why.length) out.push({ object: o.ref, badge: 'name', color: 'amber', text: 'The name is ' + why.join(', ') + '.' })
          for (const c of o.columns ?? []) if (!ok(c.name)) out.push({ object: o.ref, column: c.name, badge: 'name', color: 'amber', text: 'Not ' + name + '.' })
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
      options: { case: 'PascalCase' },
      input: [
        { ref: 's.order_items', oid: 1, schema: 's', name: 'order_items', kind: 'table', comment: null, tags: {}, columns: [{ name: 'unitPrice', type: 'numeric', notNull: false, default: null, comment: null, tags: {} }, { name: 'Id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }] },
        { ref: 's.Orders', oid: 2, schema: 's', name: 'Orders', kind: 'table', comment: null, tags: {}, columns: [{ name: 'CustomerId', type: 'integer', notNull: true, default: null, comment: null, tags: {} }] }
      ],
      expect: [{ object: 's.order_items', text: 'The name is not PascalCase.' }, { column: 'unitPrice', text: 'Not PascalCase.' }]
    },
    {
      name: 'camelCase: an underscore and a capital first',
      part: 'lenses:naming-conventions',
      options: { case: 'camelCase' },
      input: [{ ref: 's.orderItems', oid: 1, schema: 's', name: 'orderItems', kind: 'table', comment: null, tags: {}, columns: [{ name: 'unit_price', type: 'numeric', notNull: false, default: null, comment: null, tags: {} }, { name: 'Total', type: 'numeric', notNull: false, default: null, comment: null, tags: {} }, { name: 'orderId', type: 'integer', notNull: true, default: null, comment: null, tags: {} }] }],
      expect: [{ column: 'unit_price', text: 'Not camelCase.' }, { column: 'Total', text: 'Not camelCase.' }]
    },
    {
      name: 'any checks no case',
      part: 'lenses:naming-conventions',
      options: { case: 'any' },
      input: [{ ref: 's.Order_Items', oid: 1, schema: 's', name: 'Order_Items', kind: 'table', comment: null, tags: {}, columns: [{ name: 'unitPrice', type: 'numeric', notNull: false, default: null, comment: null, tags: {} }] }],
      expect: []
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
