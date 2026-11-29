// @description The team named in each object's @owner comment tag, as a badge in that team's colour

// Write the team that owns a table at the end of its comment, `@owner: payments`, and every surface
// that draws the model shows it as a badge, one colour per team, the same everywhere. Another tag
// than `owner` (`tag`), and your own colours (`colors`: `payments=green, sales=amber`).

const PALETTE = ['accent', 'green', 'amber', 'violet', 'red', 'muted']

/** @type {PlumeSQLExtension} */
export default {
  options: [
    { key: 'tag', kind: 'text', label: 'Tag', default: 'owner', description: 'The tag that names the owner.' },
    { key: 'colors', kind: 'text', label: 'Colours', default: '', description: 'team=colour pairs separated by commas; a colour is accent, green, amber, violet, red or muted.' }
  ],
  lenses: [
    {
      id: 'owners',
      label: 'Owners',
      description: "The team named in each object's @owner comment tag, as a badge in that team's colour.",
      annotate(objects, ctx) {
        const tag = String(ctx.options.tag || 'owner').trim()
        const chosen = Object.fromEntries(String(ctx.options.colors ?? '').split(',').map((p) => p.split('=').map((x) => x.trim())).filter((p) => p.length === 2 && PALETTE.includes(p[1])))
        const teams = [...new Set(objects.map((o) => o.tags[tag]).filter(Boolean))].sort()
        const color = (t) => chosen[t] ?? PALETTE[teams.indexOf(t) % PALETTE.length]
        return objects.filter((o) => o.tags[tag]).map((o) => ({ object: o.ref, badge: o.tags[tag], color: color(o.tags[tag]), group: o.tags[tag], text: 'Owned by ' + o.tags[tag] + '.' }))
      }
    }
  ],
  tests: [
    {
      name: 'one colour per team, in the order of their names',
      part: 'lenses:owners',
      input: [
        { ref: 's.a', oid: 1, schema: 's', name: 'a', kind: 'table', comment: '@owner: sales', tags: { owner: 'sales' } },
        { ref: 's.b', oid: 2, schema: 's', name: 'b', kind: 'table', comment: '@owner: payments', tags: { owner: 'payments' } },
        { ref: 's.c', oid: 3, schema: 's', name: 'c', kind: 'table', comment: null, tags: {} }
      ],
      expect: [{ object: 's.a', badge: 'sales', color: 'green', group: 'sales' }, { object: 's.b', badge: 'payments', color: 'accent' }]
    },
    {
      name: 'a colour of your own',
      part: 'lenses:owners',
      options: { colors: 'sales=red' },
      input: [{ ref: 's.a', oid: 1, schema: 's', name: 'a', kind: 'table', comment: '@owner: sales', tags: { owner: 'sales' } }],
      expect: [{ color: 'red' }]
    }
  ]
}
