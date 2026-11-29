// @description A dbt sources.yml: a source per schema, descriptions from the comments, comment tags as meta

// dbt (getdbt.com) documents a project's sources in a sources.yml. This export writes one from the
// database: a source per schema, its tables and their columns, each description the comment's words
// in plain text (its Markdown read as text), and a comment's tags as `meta`. The comments are
// written once, in the database, and dbt's documentation follows them.

// A comment's words on one line: the tag lines left out, a heading's #, a quote's >, backticks,
// bold and italic asterisks and a link's url taken away. Underscores stay (customer_id is a name).
const plain = (c) =>
  (c ?? '')
    .split('\n')
    .filter((l) => !/^@[a-z][a-z0-9-]*:/.test(l.trim()))
    .map((l) => l.replace(/^\s*(#{1,6}\s+|>\s?)/, ''))
    .join(' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/`+/g, '')
    .replace(/\*+([^*]+)\*+/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
const str = (s) => '"' + s.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"'
const meta = (tags, pad) => Object.keys(tags).length ? [pad + 'meta:', ...Object.entries(tags).map(([k, v]) => pad + '  ' + k + ': ' + str(v))] : []

/** @type {PlumeSQLExtension} */
export default {
  exports: [
    {
      id: 'dbt-sources',
      label: 'dbt sources',
      description: "dbt's sources.yml: a source per schema, descriptions from the comments, tags as meta.",
      extension: 'yml',
      export(objects) {
        const rel = objects.filter((o) => o.columns && ['table', 'partitioned table', 'view', 'materialized view', 'foreign table'].includes(o.kind))
        const schemas = [...new Set(rel.map((o) => o.schema))].sort()
        const out = ['version: 2', '', 'sources:']
        for (const s of schemas) {
          out.push('  - name: ' + s, '    tables:')
          for (const t of rel.filter((o) => o.schema === s)) {
            out.push('      - name: ' + t.name)
            if (plain(t.comment)) out.push('        description: ' + str(plain(t.comment)))
            out.push(...meta(t.tags, '        '))
            if (t.columns.length) out.push('        columns:')
            for (const c of t.columns) {
              out.push('          - name: ' + c.name)
              if (plain(c.comment)) out.push('            description: ' + str(plain(c.comment)))
              out.push(...meta(c.tags, '            '))
            }
          }
        }
        return { text: out.join('\n') + '\n', name: 'sources' }
      }
    }
  ],
  tests: [
    {
      name: 'a source per schema, descriptions in plain text, tags as meta',
      part: 'exports:dbt-sources',
      input: [{ ref: 'shop.orders', oid: 1, schema: 'shop', name: 'orders', kind: 'table', comment: 'The **orders** as [taken](https://x).\n\n@owner: sales', tags: { owner: 'sales' }, columns: [{ name: 'id', type: 'integer', notNull: true, default: null, comment: 'The "key".', tags: {} }] }],
      expect: { name: 'sources', text: 'version: 2\n\nsources:\n  - name: shop\n    tables:\n      - name: orders\n        description: "The orders as taken."\n        meta:\n          owner: "sales"\n        columns:\n          - name: id\n            description: "The \\"key\\"."\n' }
    },
    {
      name: 'underscores stay, a heading and a quote read as words',
      part: 'exports:dbt-sources',
      input: [{ ref: 's.t', oid: 1, schema: 's', name: 't', kind: 'table', comment: '# Lines\n> Copied from `customer_id`, *as is*.', tags: {}, columns: [] }],
      expect: { text: /description: "Lines Copied from customer_id, as is\."/ }
    }
  ]
}
