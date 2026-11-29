// @description Tables tinted red by size on disk with indexes and TOAST, or by estimated rows or sequential scans, darkest for the largest

// The heat of a card says where its table stands between the smallest and the largest of those it
// is given, on a logarithmic scale (a table a hundred times smaller still shows): the largest full,
// the smallest faint. By size on disk, by rows or by sequential scans (`by`). It reads the
// statistics: until they are read (the object tree reads them; Refresh All Statistics collects
// them again) it marks nothing.

const human = (by, v) => by === 'bytes' ? (v >= 1073741824 ? (v / 1073741824).toFixed(1) + ' GB' : v >= 1048576 ? (v / 1048576).toFixed(1) + ' MB' : Math.round(v / 1024) + ' kB') : v.toLocaleString('en-US') + (by === 'rows' ? ' rows' : ' sequential scans')

/** @type {PlumeSQLExtension} */
export default {
  options: [
    { key: 'by', kind: 'choice', label: 'Heat by', default: 'bytes', options: ['bytes', 'rows', 'seqScans'] }
  ],
  lenses: [
    {
      id: 'size-heatmap',
      label: 'Size heatmap',
      description: 'Each table tinted red by its size on disk (or estimated rows, or sequential scans), darkest for the largest in the database.',
      annotate(objects, ctx) {
        const by = ['bytes', 'rows', 'seqScans'].includes(String(ctx.options.by)) ? String(ctx.options.by) : 'bytes'
        const values = objects.map((o) => [o, o.stats ? o.stats[by] : undefined]).filter(([, v]) => typeof v === 'number' && v > 0)
        if (!values.length) return []
        const max = Math.max(...values.map(([, v]) => v))
        const lo = Math.log1p(Math.min(...values.map(([, v]) => v)))
        const hi = Math.log1p(max)
        const heat = (v) => (hi === lo ? 1 : Math.round((0.1 + (0.9 * (Math.log1p(v) - lo)) / (hi - lo)) * 100) / 100)
        return values.map(([o, v]) => ({ object: o.ref, tint: heat(v), color: 'red', text: human(by, v) + (v === max ? ', the largest' : ', the largest is ' + human(by, max)) + '.' }))
      }
    }
  ],
  tests: [
    {
      name: 'the largest is full heat, the smallest faint, one between them between',
      part: 'lenses:size-heatmap',
      input: [
        { ref: 's.big', oid: 1, schema: 's', name: 'big', kind: 'table', comment: null, tags: {}, stats: { bytes: 1048576 } },
        { ref: 's.small', oid: 2, schema: 's', name: 'small', kind: 'table', comment: null, tags: {}, stats: { bytes: 1024 } },
        { ref: 's.mid', oid: 4, schema: 's', name: 'mid', kind: 'table', comment: null, tags: {}, stats: { bytes: 32768 } },
        { ref: 's.none', oid: 3, schema: 's', name: 'none', kind: 'table', comment: null, tags: {} }
      ],
      expect: [{ object: 's.big', tint: 1, text: '1.0 MB, the largest.' }, { object: 's.small', tint: 0.1, text: '1 kB, the largest is 1.0 MB.' }, { object: 's.mid', tint: 0.55 }]
    },
    { name: 'no statistics, no marks', part: 'lenses:size-heatmap', input: [{ ref: 's.t', oid: 1, schema: 's', name: 't', kind: 'table', comment: null, tags: {} }], expect: [] }
  ]
}
