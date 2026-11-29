// @description The tables as DBML for dbdiagram.io: columns, types, keys, NOT NULL, defaults, foreign keys and comments as notes

// DBML (dbml.dbdiagram.io) is the text dbdiagram.io draws: each table with its columns, their types,
// primary key, NOT NULL and defaults, its comment as a Note, and a Ref per foreign key. Paste it
// into dbdiagram.io, or keep it beside the code.

const q = (s) => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'"
const id = (s) => (/^[A-Za-z_][A-Za-z0-9_]*$/.test(s) ? s : '"' + s.replace(/"/g, '\\"') + '"')
const type = (t) => (/^[A-Za-z_][A-Za-z0-9_]*$/.test(t) ? t : '"' + t.replace(/"/g, '\\"') + '"')
const words = (c) => (c ?? '').split('\n').filter((l) => !/^@[a-z][a-z0-9-]*:/.test(l.trim())).join('\n').trim()

/** @type {PlumeSQLExtension} */
export default {
  exports: [
    {
      id: 'dbml',
      label: 'DBML',
      description: "dbdiagram.io's DBML: tables, columns, keys, defaults, foreign keys, comments as notes.",
      extension: 'dbml',
      export(objects) {
        const tables = objects.filter((o) => o.columns && (o.kind === 'table' || o.kind === 'partitioned table'))
        const out = []
        for (const t of tables) {
          out.push('Table ' + id(t.schema) + '.' + id(t.name) + ' {')
          for (const c of t.columns ?? []) {
            const settings = []
            if (t.primaryKey?.length === 1 && t.primaryKey[0] === c.name) settings.push('pk')
            if (c.notNull && !(t.primaryKey?.length === 1 && t.primaryKey[0] === c.name)) settings.push('not null')
            if (c.default !== null) settings.push('default: `' + c.default.replace(/`/g, "'") + '`')
            if (words(c.comment)) settings.push('note: ' + q(words(c.comment)))
            out.push('  ' + id(c.name) + ' ' + type(c.type || 'unknown') + (settings.length ? ' [' + settings.join(', ') + ']' : ''))
          }
          if (t.primaryKey && t.primaryKey.length > 1) out.push('', '  indexes {', '    (' + t.primaryKey.map(id).join(', ') + ') [pk]', '  }')
          if (words(t.comment)) out.push('', '  Note: ' + q(words(t.comment)))
          out.push('}', '')
        }
        // A Ref only to a table the export holds: dbdiagram.io refuses one to a table it does not know.
        const known = new Set(tables.map((t) => t.schema + '.' + t.name))
        for (const t of tables) {
          for (const fk of t.foreignKeys ?? []) {
            if (!known.has(fk.references.schema + '.' + fk.references.table)) continue
            const from = fk.columns.length === 1 ? id(fk.columns[0]) : '(' + fk.columns.map(id).join(', ') + ')'
            const to = fk.references.columns.length === 1 ? id(fk.references.columns[0]) : '(' + fk.references.columns.map(id).join(', ') + ')'
            out.push('Ref: ' + id(t.schema) + '.' + id(t.name) + '.' + from + ' > ' + id(fk.references.schema) + '.' + id(fk.references.table) + '.' + to)
          }
        }
        return { text: out.join('\n').replace(/\n+$/, '') + '\n' }
      }
    }
  ],
  tests: [
    {
      name: 'a table with its key, its note and its reference',
      part: 'exports:dbml',
      input: [{ ref: 'shop.orders', oid: 1, schema: 'shop', name: 'orders', kind: 'table', comment: "The shop's orders.\n\n@owner: sales", tags: { owner: 'sales' }, primaryKey: ['id'], columns: [{ name: 'id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }, { name: 'customer_id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }, { name: 'status', type: 'character varying(20)', notNull: false, default: "'new'::character varying", comment: 'Where it stands.', tags: {} }], foreignKeys: [{ columns: ['customer_id'], references: { schema: 'shop', table: 'customers', columns: ['id'] } }] }, { ref: 'shop.customers', oid: 2, schema: 'shop', name: 'customers', kind: 'table', comment: null, tags: {}, primaryKey: ['id'], columns: [{ name: 'id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }] }],
      expect: { text: /Table shop\.orders \{\n  id integer \[pk\]\n  customer_id integer \[not null\]\n  status "character varying\(20\)" \[default: `'new'::character varying`, note: 'Where it stands\.'\]\n\n  Note: 'The shop\\'s orders\.'\n\}\n\nTable shop\.customers \{\n  id integer \[pk\]\n\}\n\nRef: shop\.orders\.customer_id > shop\.customers\.id\n/ }
    },
    {
      name: 'no Ref to a table the export does not hold',
      part: 'exports:dbml',
      input: [{ ref: 'shop.orders', oid: 1, schema: 'shop', name: 'orders', kind: 'table', comment: null, tags: {}, columns: [{ name: 'customer_id', type: 'integer', notNull: true, default: null, comment: null, tags: {} }], foreignKeys: [{ columns: ['customer_id'], references: { schema: 'shop', table: 'customers', columns: ['id'] } }] }],
      expect: { text: 'Table shop.orders {\n  customer_id integer [not null]\n}\n' }
    }
  ]
}
