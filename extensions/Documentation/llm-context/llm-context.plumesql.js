// @description The database's structure as compact Markdown for an AI tool: columns, keys, references, indexes, enums, routines, comments

// An AI tool answers questions about a database better with its model in front of it. This export
// writes what a Database Dictionary holds in fewer words, one line per column: each table and view
// with its comment's first line and its tags, its columns with their types, keys, defaults and
// references, its indexes and the tables that reference it, then the enums with their labels and
// the routines' signatures. Export it from the Dictionary's Export as (what the dictionary holds)
// or from a diagram, the object tree or the palette, and paste it where the tool reads it. It
// holds no rows, and nothing of the connection (its settings, its description).

const first = (c) => (c ?? '').split('\n').map((l) => l.trim()).find((l) => l && !/^@[a-z][a-z0-9-]*:/.test(l)) ?? ''
const tags = (t) => (Object.keys(t).length ? ' (' + Object.entries(t).map(([k, v]) => (v ? k + ': ' + v : k)).join(', ') + ')' : '')
const said = (c) => (first(c) ? ': ' + first(c) : '')

/** @type {PlumeSQLExtension} */
export default {
  exports: [
    {
      id: 'llm-context',
      label: 'AI context',
      description: 'The structure of the database as compact Markdown for an AI tool, one line per column.',
      extension: 'md',
      export(objects) {
        const rel = objects.filter((o) => o.columns)
        const types = objects.filter((o) => o.values)
        const routines = objects.filter((o) => o.routine)
        const count = (n, one, many) => n + ' ' + (n === 1 ? one : many)
        const views = rel.filter((o) => o.kind.includes('view')).length
        const out = ['# Database model', '', [count(rel.length - views, 'table', 'tables'), count(views, 'view', 'views'), count(types.length, 'enum', 'enums'), count(routines.length, 'routine', 'routines')].join(', ') + '.', '']
        for (const t of rel) {
          out.push('## ' + t.ref + (t.kind === 'table' ? '' : ' (' + t.kind + ')') + said(t.comment) + tags(t.tags))
          const fk = new Map((t.foreignKeys ?? []).flatMap((f) => f.columns.map((c, i) => [c, f.references.schema + '.' + f.references.table + '.' + f.references.columns[i]])))
          const pk = new Set(t.primaryKey ?? [])
          for (const c of t.columns) {
            out.push('- ' + c.name + ' ' + c.type + (pk.has(c.name) ? ' PK' : '') + (c.notNull && !pk.has(c.name) ? ' NOT NULL' : '') + (c.default !== null ? ' DEFAULT ' + c.default : '') + (fk.has(c.name) ? ' -> ' + fk.get(c.name) : '') + tags(c.tags) + said(c.comment))
          }
          const idx = (t.indexes ?? []).filter((ix) => !(ix.unique && ix.keys.length === pk.size && ix.keys.every((k) => pk.has(k))))
          if (idx.length) out.push('Indexes: ' + idx.map((ix) => (ix.unique ? 'UNIQUE ' : '') + '(' + ix.keys.join(', ') + ')').join(', '))
          if (t.referencedBy?.length) out.push('Referenced by: ' + t.referencedBy.map((r) => r.schema + '.' + r.table + ' (' + r.columns.join(', ') + ')').join(', '))
          out.push('')
        }
        if (types.length) {
          out.push('## Enums')
          for (const e of types) out.push('- ' + e.ref + ': ' + e.values.join(', ') + said(e.comment))
          out.push('')
        }
        if (routines.length) {
          out.push('## Routines')
          for (const r of routines) out.push('- ' + r.schema + '.' + r.routine.signature + (r.kind === 'procedure' ? ' (procedure), ' : ' returns ' + (r.routine.returns || 'void') + ', ') + [r.routine.language, r.routine.volatility, r.routine.securityDefiner ? 'security definer' : ''].filter(Boolean).join(', ') + said(r.comment))
        }
        return { text: out.join('\n').replace(/\n+$/, '') + '\n', name: 'model' }
      }
    }
  ],
  tests: [
    {
      name: 'a table with its keys, a default, a reference, an index and its tags',
      part: 'exports:llm-context',
      input: [
        { ref: 'shop.orders', oid: 1, schema: 'shop', name: 'orders', kind: 'table', comment: 'What was bought.\n\n@owner: sales', tags: { owner: 'sales' }, primaryKey: ['id'], columns: [{ name: 'id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }, { name: 'customer_id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }, { name: 'state', type: 'shop.status', notNull: true, default: "'new'::shop.status", comment: 'Where it stands.', tags: {} }], foreignKeys: [{ columns: ['customer_id'], references: { schema: 'shop', table: 'customers', columns: ['id'] } }], indexes: [{ name: 'orders_pkey', keys: ['id'], unique: true, method: 'btree' }, { name: 'orders_customer_idx', keys: ['customer_id'], unique: false, method: 'btree' }], referencedBy: [{ schema: 'shop', table: 'order_lines', columns: ['order_id'] }] },
        { ref: 'shop.status', oid: 2, schema: 'shop', name: 'status', kind: 'type', comment: null, tags: {}, values: ['new', 'paid'] },
        { ref: 'shop.total(integer)', oid: 3, schema: 'shop', name: 'total', kind: 'function', comment: 'The sum of an order.', tags: {}, routine: { signature: 'total(integer)', returns: 'numeric', language: 'sql', volatility: 'stable', securityDefiner: false } }
      ],
      expect: { name: 'model', text: "# Database model\n\n1 table, 0 views, 1 enum, 1 routine.\n\n## shop.orders: What was bought. (owner: sales)\n- id integer PK\n- customer_id integer NOT NULL -> shop.customers.id\n- state shop.status NOT NULL DEFAULT 'new'::shop.status: Where it stands.\nIndexes: (customer_id)\nReferenced by: shop.order_lines (order_id)\n\n## Enums\n- shop.status: new, paid\n\n## Routines\n- shop.total(integer) returns numeric, sql, stable: The sum of an order.\n" }
    },
    {
      name: 'a view says so',
      part: 'exports:llm-context',
      input: [{ ref: 'shop.v', oid: 1, schema: 'shop', name: 'v', kind: 'view', comment: null, tags: {}, columns: [{ name: 'a', type: 'text', notNull: false, default: null, comment: null, tags: {} }] }],
      expect: { text: /^# Database model\n\n0 tables, 1 view, 0 enums, 0 routines\.\n\n## shop\.v \(view\)\n- a text\n$/ }
    },
    {
      name: 'a procedure returns nothing',
      part: 'exports:llm-context',
      input: [{ ref: 's.close_day()', oid: 1, schema: 's', name: 'close_day', kind: 'procedure', comment: null, tags: {}, routine: { signature: 'close_day()', returns: '', language: 'plpgsql', volatility: 'volatile', securityDefiner: false } }],
      expect: { text: /\n- s\.close_day\(\) \(procedure\), plpgsql, volatile\n$/ }
    }
  ]
}
