// @description Tables tinted by their size, their rows or their sequential scans, from the statistics

// The heat of a card is its table's share of the largest one (on a logarithmic scale, so a table a
// hundred times smaller still shows), by size on disk, by rows or by sequential scans (`by`). It
// reads the statistics: until they are read (Collect Statistics, the object tree's) it marks
// nothing.

const human = (by, v) => by === 'bytes' ? (v >= 1073741824 ? (v / 1073741824).toFixed(1) + ' GB' : v >= 1048576 ? (v / 1048576).toFixed(1) + ' MB' : Math.round(v / 1024) + ' kB') : v.toLocaleString('en-US') + (by === 'rows' ? ' rows' : ' sequential scans')

/** @type {PlumeSQLExtension} */
export default {
  options: [
    { key: 'by', kind: 'choice', label: 'Heat by', default: 'bytes', options: ['bytes', 'rows', 'seqScans'] }
  ],
  lenses: [
    {
      id: 'size-heatmap',
      label: 'Size heat',
      description: 'Each table tinted by its size, rows or sequential scans against the largest.',
      annotate(objects, ctx) {
        const by = ['bytes', 'rows', 'seqScans'].includes(String(ctx.options.by)) ? String(ctx.options.by) : 'bytes'
        const values = objects.map((o) => [o, o.stats ? o.stats[by] : undefined]).filter(([, v]) => typeof v === 'number' && v > 0)
        if (!values.length) return []
        const max = Math.max(...values.map(([, v]) => v))
        return values.map(([o, v]) => ({ object: o.ref, tint: Math.log1p(v) / Math.log1p(max), color: 'red', text: human(by, v) + (v === max ? ', the largest' : ', the largest is ' + human(by, max)) + '.' }))
      }
    }
  ],
  tests: [
    {
      name: 'the largest is full heat, a smaller one less',
      part: 'lenses:size-heatmap',
      input: [
        { ref: 's.big', oid: 1, schema: 's', name: 'big', kind: 'table', comment: null, tags: {}, stats: { bytes: 1048576 } },
        { ref: 's.small', oid: 2, schema: 's', name: 'small', kind: 'table', comment: null, tags: {}, stats: { bytes: 1024 } },
        { ref: 's.none', oid: 3, schema: 's', name: 'none', kind: 'table', comment: null, tags: {} }
      ],
      expect: [{ object: 's.big', tint: 1, text: '1.0 MB, the largest.' }, { object: 's.small', text: '1 kB, the largest is 1.0 MB.' }]
    },
    { name: 'no statistics, no marks', part: 'lenses:size-heatmap', input: [{ ref: 's.t', oid: 1, schema: 's', name: 't', kind: 'table', comment: null, tags: {} }], expect: [] }
  ]
}
