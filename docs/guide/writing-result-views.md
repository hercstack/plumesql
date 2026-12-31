---
outline: [2, 3]
title: "Writing Result Views"
description: "Build a PlumeSQL result view step by step: a chart in a tab beside the grid, with inputs, theme colors and a header button, then a table view that other views can read."
---

# Writing Result Views

A result view is a tab beside the grid that shows the same rows in another way: a chart, a map, a report or another table. You write it in JavaScript, in a grid extension. This page builds a bar chart, then a table view.

To use views that already exist, see [Result views](./result-views).

## Build a chart

### 1. Create the file

1. Open the **Extensions** side tab and choose **New Extension…**.
2. Choose **Grid extension**, then **Blank**.
3. Type the id `simple-bars`.

Replace the text of the file with this:

```js
// @ts-check
// @description One bar per row, as long as the value of a column

/** @type {PlumeSQLExtension} */
export default {
  views: [
    {
      tab: 'Simple bars',
      render: (root, data, ctx) => {
        root.textContent = `${data.rows.length} rows, ${data.columns.length} columns`
      }
    }
  ]
}
```

`tab` is the name on the tab. `render` draws: `root` is an empty element that is yours, `data` has the columns and rows, and `ctx` has everything else.

### 2. Open it

```sql
-- @extension simple-bars open
select c.name as category, count(*) as films
from category c
join film_category fc using (category_id)
group by c.name
order by films desc;
```

Run the query. `open` shows the view first, with the grid one click away.

### 3. Ask which columns to draw

Do not guess the columns. Declare inputs, and PlumeSQL shows a form:

```js
inputs: [
  { key: 'value', kind: 'column', label: 'Value', types: ['numeric'] },
  { key: 'label', kind: 'column', label: 'Label', types: ['text'] },
  { key: 'top', kind: 'number', label: 'Rows', default: '30' }
]
```

The answers are in `ctx.inputs`, as text. For a column it is the column's name. An input without a `default` is required.

### 4. Draw

The whole file:

```js
// @ts-check
// @description One bar per row, as long as the value of a column

/** @type {PlumeSQLExtension} */
export default {
  views: [
    {
      tab: 'Simple bars',
      when: (columns) => columns.length >= 2,
      inputs: [
        { key: 'value', kind: 'column', label: 'Value', types: ['numeric'] },
        { key: 'label', kind: 'column', label: 'Label', types: ['text'] },
        { key: 'top', kind: 'number', label: 'Rows', default: '30', description: 'How many rows to draw, from the first one' }
      ],
      actions: [
        { label: 'Copy the chart as text', icon: 'copy', run: (ctx) => ctx.copy(document.body.innerText) }
      ],
      render: (root, data, ctx) => {
        const v = data.columns.findIndex((c) => c.name === ctx.inputs.value)
        const l = data.columns.findIndex((c) => c.name === ctx.inputs.label)
        const p = ctx.palette
        root.replaceChildren()
        root.style.cssText = `padding:16px;font:13px system-ui,sans-serif;color:${p.text};background:${p.surface}`
        if (v < 0) {
          root.textContent = 'Choose a value column with Configure View.'
          return
        }
        const rows = data.rows.slice(0, Math.max(1, Number(ctx.inputs.top) || 30))
        const max = Math.max(1, ...rows.map((r) => Math.abs(Number(r[v]))))
        rows.forEach((r, i) => {
          const n = Number(r[v])
          const line = document.createElement('div')
          line.style.cssText = 'display:flex;gap:8px;align-items:center;margin:4px 0;cursor:pointer'
          line.onclick = () => ctx.selectRow(i)
          const name = document.createElement('span')
          name.style.cssText = `width:160px;text-align:right;color:${p.muted}`
          name.textContent = l < 0 ? String(i + 1) : String(r[l] ?? '')
          const bar = document.createElement('span')
          bar.style.cssText = `height:14px;border-radius:3px;background:${n < 0 ? p.red : p.accent};width:${((Math.abs(n) / max) * 60).toFixed(1)}%`
          const text = document.createElement('span')
          text.textContent = n.toLocaleString()
          line.append(name, bar, text)
          root.append(line)
        })
      }
    }
  ]
}
```

What is new here:

- **Colors** come from `ctx.palette`, so the chart fits every theme.
- **Values** are text, so `Number(...)` is needed. A cell can be `null`.
- **`textContent`** is safe for any value from the database. Do not build HTML from values.
- **`ctx.selectRow(i)`** marks the row in the grid when a bar is clicked.
- **`actions`** adds a button to the view's header.
- **`when`** offers the tab only on results that fit.

### 5. Save the answers in the script

Fill in the form once. To write the answers in the file, so nobody is asked:

```sql
-- @extension simple-bars open
-- @inputs value=films, label=category, top=10
select c.name as category, count(*) as films
from category c
join film_category fc using (category_id)
group by c.name
order by films desc;
```

## Build a table view

A view with `table` in place of `render` returns rows, and PlumeSQL shows them in its own grid. The user can sort, filter and copy them like any result. This one gives a summary of each column:

```js
// @ts-check
// @description One row per column: how many values, how many different ones, how many nulls

/** @type {PlumeSQLExtension} */
export default {
  views: [
    {
      tab: 'Column summary',
      table: async (data, ctx) => {
        const rows = ctx.rowCount > data.rows.length ? await ctx.rows(0, 100000) : data.rows
        return {
          columns: [
            { name: 'column', type: 'text' },
            { name: 'values', type: 'bigint' },
            { name: 'different', type: 'bigint' },
            { name: 'nulls', type: 'bigint' }
          ],
          rows: data.columns.map((c, i) => {
            const values = rows.map((r) => r[i]).filter((v) => v !== null)
            const nulls = rows.length - values.length
            return [c.name, values.length, new Set(values).size, nulls ? { value: nulls, class: 'fmt-warn' } : 0]
          }),
          frozenColumns: { start: ['column'] }
        }
      }
    }
  ]
}
```

A cell can be a value, or an object with `value`, `class` and `style`, as in a [rule](../reference/grid-rules#what-a-formula-returns). At most 100,000 rows are shown.

Other views can read a table view. With the two extensions of this page:

```sql
-- @extension column-summary | simple-bars open
select * from film;
```

The first stage makes the table, and the second draws it. See [`@extension`](../annotations/extension).

## Read more rows

`data.rows` has the first rows only, 2000 by default. `ctx.rowCount` is how many there are. `ctx.rows(offset, limit)` gets more:

```js
const all = await ctx.rows(0, ctx.rowCount, { columns: [ctx.inputs.value] })
```

`columns` brings only the columns you need, which is much less data on a wide result. One call returns at most 500,000 rows. If your chart leaves rows out, say so in the chart.

## Use a library

A library that is an ES module is imported by its address:

```js
import Chart from 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/auto/+esm'
```

One that is only a classic script goes in `scripts` of the view, and is then a global:

```js
{
  tab: 'Chart',
  scripts: ['https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.js'],
  render: (root, data, ctx) => { /* window.Chart is here */ }
}
```

- The user must allow the host. Until then the view does not load, and the Console has a button to allow it.
- PlumeSQL keeps a copy, so the view works later without a network.
- Always write the version in the address.

**New Extension…** has two complete examples, **Chart (Chart.js, from a CDN)** and **Chart (Vega-Lite, from a CDN)**.

## Draw a graph

For boxes and lines you need no library. Give PlumeSQL the data, and it draws them with its own diagram canvas, with zoom, search keys and theme colors:

```js
render: (root, data, ctx) => {
  ctx.flow?.({
    direction: 'right',
    nodes: [
      { id: 'a', title: 'rental', sub: '16,044 rows' },
      { id: 'b', title: 'payment', badges: [{ text: 'partitioned', color: 'accent' }] }
    ],
    edges: [{ from: 'a', to: 'b', label: 'rental_id' }]
  })
}
```

Every field is in the [reference](../reference/result-views#graphs).

## When the form opens

| `ask` | The form opens |
|---|---|
| `'first'` | The first time a result is drawn. This is the default. |
| `'missing'` | Only when a required input has no answer |
| `'always'` | On every new result |
| `'never'` | Never. Your code must handle a missing answer. |

Use `'missing'` when your defaults are always right. A script can decide for itself with [`@ask`](../annotations/ask) and [`@noask`](../annotations/noask).

## Size and theme

PlumeSQL draws the view again when the theme changes and when the pane gets another size. If drawing is slow, add `resize(root, size, ctx)`. It is then called on a new size in place of `render`.

Your file is loaded again for each drawing, so a variable at the top of the file is new each time. To keep something, such as a zoom level, put it on `globalThis`.

## What a view cannot do

A view runs in a sandbox. It cannot reach the database, the network, your files or the rest of the app. It can do what `ctx` offers. This is why views can be installed without much risk, and why every value a view needs must be in the query's result.

## Test it

There are no automatic tests for views. Check these by hand:

1. No rows at all: `where false`.
2. Nulls in the value column and in the label column.
3. More rows than the window: `select * from rental`.
4. A dark and a light theme, and one theme extension.
5. A narrow pane, and [beside the grid](./result-views).
6. The view's **Reload View** after you save, if the change does not show.

Use `ctx.log(...)` to write to the Console.

## Common mistakes

| What you see | Why | What to do |
|---|---|---|
| No tab | The extension is not applied, or `when` is false | Add `-- @extension <id>`, then check `when` |
| Bars all the same length | Text was compared as text | `Number(...)` |
| The chart is drawn twice | `root` was not emptied | `root.replaceChildren()` first |
| Only 2000 rows are counted | `data.rows` is a window | `ctx.rows(...)`, or count in SQL |
| `fetch` fails | A view has no network | Put the data in the query |
| A message that the view has not finished drawing | It ran for 90 seconds on screen | Use **Stop the view** in the Console, then look for an endless loop |
| Right button does not rotate a 3D chart | PlumeSQL's menu takes it | `contextMenu: false` |

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`extensions.viewRowCap`](../reference/settings/extensions#extensions-viewrowcap) | `2000` | How many rows `data.rows` has |
| [`extensions.viewResize`](../reference/settings/extensions#extensions-viewresize) | `redraw` | What happens on a new size |
| [`extensions.remoteScriptHosts`](../reference/settings/extensions#extensions-remotescripthosts) | empty | Web hosts libraries may come from |

## Related

- [Result views, the reference](../reference/result-views) - every field of a view and of `ctx`
- [Result views](./result-views) - use, configure and combine views
- [Writing grid extensions](./writing-grid-extensions) - formats and computed columns
- [`@inputs`](../annotations/inputs) - answer a view's inputs in the script
- [Publishing extensions](./publishing-extensions) - send it to the Marketplace
