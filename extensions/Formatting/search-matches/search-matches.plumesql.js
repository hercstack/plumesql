// @ts-check
// @description Marks what you searched for in every text column: the values a query's fields were given, in any case
// @color amber
/** @type {PlumeSQLExtension} */
export default {
  inputs: [
    { key: 'parameters', kind: 'text', label: 'Parameters', default: '', description: 'The fields whose values are marked, comma separated, such as words; empty is every field' },
    { key: 'columns', kind: 'text', label: 'Columns', default: '', description: 'The columns to mark in, comma separated; empty is every text column' }
  ],
  rules: [
    {
      match: { type: /^(text|character|name$|citext|(\w+\.)?citext)/ },
      // Below every other formatter: a column another one shapes stays that one's.
      priority: 0,
      fn: (value, row, prevRow, ctx) => {
        const list = (/** @type {string} */ s) => (s ?? '').split(',').map((x) => x.trim()).filter(Boolean)
        const columns = list(ctx.inputs.columns)
        if (columns.length && !columns.includes(ctx.column.name)) return value
        const ran = ctx.params ?? {}
        // A parameter answers to its name however it is written: words, $words, {words}, :words.
        const asked = list(ctx.inputs.parameters).map((p) => (/^\$\d+$/.test(p) ? p : p.replace(/^[$:{]|\}$/g, '')))
        return ctx.fmt.mark(value, (asked.length ? asked : Object.keys(ran)).map((p) => ran[p]))
      }
    }
  ]
}
