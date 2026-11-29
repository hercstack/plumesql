// @description Tables, views and columns with no comment, each table and view tinted by the share of its columns without one

// A comment is the knowledge of the database (what a table holds, what a column means) for the
// next person and for the tools that read it. This lens marks a table or a view with no comment
// of its own (its tags alone are no comment), tints each by the share of its columns without one,
// and, unless you switch it off, marks those columns. `ignore` leaves out tables by name (globs).

const body = (comment) => (comment ?? '').split('\n').filter((l) => !/^@[a-z][a-z0-9-]*:/.test(l.trim())).join('\n').trim()
const glob = (g) => new RegExp('^' + g.trim().replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$')

/** @type {PlumeSQLExtension} */
export default {
  options: [
    { key: 'columns', kind: 'choice', label: 'Mark columns too', default: 'yes', options: ['yes', 'no'] },
    { key: 'ignore', kind: 'text', label: 'Leave out', default: '', description: 'Tables to leave out, as globs on schema.name separated by commas (audit.*, public.tmp_*).' }
  ],
  lenses: [
    {
      id: 'doc-coverage',
      label: 'Documentation coverage',
      description: 'Tables, views and columns with no comment; each table and view tinted grey by the share of its columns without one.',
      annotate(objects, ctx) {
        const ignore = String(ctx.options.ignore ?? '').split(',').filter((g) => g.trim()).map(glob)
        const cols = ctx.options.columns !== 'no'
        const out = []
        for (const o of objects) {
          if (!['table', 'partitioned table', 'view', 'materialized view'].includes(o.kind)) continue
          if (ignore.some((re) => re.test(o.ref))) continue
          const all = o.columns ?? []
          const bare = all.filter((c) => !body(c.comment))
          const share = all.length ? bare.length / all.length : 0
          const said = bare.length ? bare.length + ' of ' + all.length + ' columns have no comment.' : 'Every column has a comment.'
          if (!body(o.comment)) out.push({ object: o.ref, badge: 'no comment', color: 'muted', severity: 'info', text: 'No comment on the ' + o.kind + '. ' + said, tint: share })
          else if (bare.length) out.push({ object: o.ref, text: said, tint: share, color: 'muted' })
          if (cols) for (const c of bare) out.push({ object: o.ref, column: c.name, badge: '?', color: 'muted', text: 'No comment.' })
        }
        return out
      }
    }
  ],
  tests: [
    {
      name: 'a table without a comment, and its bare columns',
      part: 'lenses:doc-coverage',
      input: [{ ref: 'shop.orders', oid: 1, schema: 'shop', name: 'orders', kind: 'table', comment: '@owner: sales', tags: { owner: 'sales' }, columns: [{ name: 'id', type: 'integer', notNull: true, default: null, comment: 'The order.', tags: {} }, { name: 'total', type: 'numeric', notNull: false, default: null, comment: null, tags: {} }] }],
      expect: [{ object: 'shop.orders', badge: 'no comment', tint: 0.5 }, { column: 'total', badge: '?' }]
    },
    {
      name: 'ignored by a glob, and columns switched off',
      part: 'lenses:doc-coverage',
      options: { ignore: 'audit.*', columns: 'no' },
      input: [
        { ref: 'audit.log', oid: 1, schema: 'audit', name: 'log', kind: 'table', comment: null, tags: {}, columns: [] },
        { ref: 'shop.t', oid: 2, schema: 'shop', name: 't', kind: 'table', comment: 'Words.', tags: {}, columns: [{ name: 'a', type: 'text', notNull: false, default: null, comment: null, tags: {} }] }
      ],
      expect: [{ object: 'shop.t', text: '1 of 1 columns have no comment.', tint: 1 }]
    }
  ]
}
