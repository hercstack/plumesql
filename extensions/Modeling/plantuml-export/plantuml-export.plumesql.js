// @description The tables as a PlantUML entity diagram: columns, primary and foreign keys, crow's foot relationships

// PlantUML (plantuml.com) draws entity diagrams from text, and wikis and Confluence render it: each
// table an entity, its key columns above the line marked <<PK>>, the others below, a foreign key's
// columns marked <<FK>>, and the relationships with their crow's feet.

const alias = (o) => (o.schema + '_' + o.name).replace(/[^A-Za-z0-9_]/g, '_')

/** @type {PlumeSQLExtension} */
export default {
  exports: [
    {
      id: 'plantuml',
      label: 'PlantUML',
      description: 'A PlantUML entity diagram: tables, columns, primary and foreign keys, relationships.',
      extension: 'puml',
      export(objects) {
        const tables = objects.filter((o) => o.columns && (o.kind === 'table' || o.kind === 'partitioned table'))
        const out = ['@startuml', 'hide circle', 'skinparam linetype ortho', '']
        for (const t of tables) {
          const fkCols = new Set((t.foreignKeys ?? []).flatMap((f) => f.columns))
          const pk = new Set(t.primaryKey ?? [])
          out.push('entity "' + t.schema + '.' + t.name + '" as ' + alias(t) + ' {')
          for (const c of (t.columns ?? []).filter((c) => pk.has(c.name))) out.push('  * ' + c.name + ' : ' + c.type + ' <<PK>>' + (fkCols.has(c.name) ? ' <<FK>>' : ''))
          out.push('  --')
          for (const c of (t.columns ?? []).filter((c) => !pk.has(c.name))) out.push('  ' + (c.notNull ? '* ' : '') + c.name + ' : ' + c.type + (fkCols.has(c.name) ? ' <<FK>>' : ''))
          out.push('}', '')
        }
        const known = new Set(tables.map(alias))
        for (const t of tables) {
          for (const fk of t.foreignKeys ?? []) {
            const to = alias({ schema: fk.references.schema, name: fk.references.table })
            if (!known.has(to)) continue
            const required = fk.columns.every((c) => t.columns?.find((x) => x.name === c)?.notNull)
            out.push(alias(t) + ' }o--' + (required ? '||' : 'o|') + ' ' + to)
          }
        }
        out.push('@enduml')
        return { text: out.join('\n') + '\n' }
      }
    }
  ],
  tests: [
    {
      name: 'two entities and their relationship',
      part: 'exports:plantuml',
      input: [
        { ref: 'shop.customers', oid: 1, schema: 'shop', name: 'customers', kind: 'table', comment: null, tags: {}, primaryKey: ['id'], columns: [{ name: 'id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }] },
        { ref: 'shop.orders', oid: 2, schema: 'shop', name: 'orders', kind: 'table', comment: null, tags: {}, primaryKey: ['id'], columns: [{ name: 'id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }, { name: 'customer_id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }], foreignKeys: [{ columns: ['customer_id'], references: { schema: 'shop', table: 'customers', columns: ['id'] } }] }
      ],
      expect: { text: /entity "shop\.orders" as shop_orders \{\n  \* id : integer <<PK>>\n  --\n  \* customer_id : integer <<FK>>\n\}[\s\S]*shop_orders \}o--\|\| shop_customers\n@enduml/ }
    }
  ]
}
