---
outline: [2, 3]
title: "Result Views Reference"
description: "Reference of result views in PlumeSQL extensions: how a view is declared, its inputs, everything the ctx object offers, table views, pipelines, graphs and limits."
---

# Result Views Reference

A result view shows the rows of a result in a tab of its own, as a drawing or as another table. This page lists everything a view can declare and use. To learn how to write one, see [Writing result views](../guide/writing-result-views). To use one, see [Result views](../guide/result-views).

## Declare a view

Views are in the `views` list of a grid extension, `<id>.plumesql.js`:

```js
// @ts-check
// @description The rows as a numbered list

/** @type {PlumeSQLExtension} */
export default {
  views: [
    {
      tab: 'List',
      inputs: [{ key: 'text', kind: 'column', label: 'Text', types: ['any'] }],
      render: (root, data, ctx) => {
        const at = data.columns.findIndex((c) => c.name === ctx.inputs.text)
        const list = document.createElement('ol')
        list.style.color = ctx.palette.text
        for (const row of data.rows) {
          const item = document.createElement('li')
          item.textContent = String(row[at] ?? '')
          list.append(item)
        }
        root.replaceChildren(list)
      }
    }
  ]
}
```

| Field | Required | What it is |
|---|---|---|
| `tab` | yes | The name on the tab |
| `render(root, data, ctx)` | one of the two | Draws into `root` |
| `table(data, ctx)` | one of the two | Returns rows that PlumeSQL shows in its grid |
| `when(columns)` | | Offers the tab only when it returns `true` |
| `inputs` | | [Values to ask for](#inputs) |
| `ask` | | [When the form opens](#when-the-form-opens) |
| `actions` | | [Buttons in the header](#header-buttons) |
| `scripts` | | [Classic libraries](#libraries) |
| `column` | | [An entry in the column menu](#an-entry-in-the-column-menu) |
| `open` | | `true` opens the view by itself on every result it applies to |
| `resize(root, size, ctx)` | | Fits the drawing to a new size without drawing again |
| `contextMenu` | | `false` leaves the right mouse button to the view |

Write `when` as an arrow function that uses nothing from outside itself.

## Inputs

The fields are the same as for [the inputs of rules](./grid-rules#inputs):

```js
inputs: [
  { key: 'x', kind: 'column', label: 'X', types: ['text', 'temporal'] },
  { key: 'series', kind: 'multi-column', label: 'Series', types: ['numeric'] },
  { key: 'kind', kind: 'choice', label: 'Kind', options: ['bar', 'line'], default: 'bar' }
]
```

The answers are in `ctx.inputs` by `key`, always as text. A column is given by its name. Several columns are separated by commas. Unlike in rules, PlumeSQL fills the form of a view with columns that fit `types`, and the user confirms or changes them.

### When the form opens

| `ask` | The form opens |
|---|---|
| `'first'` | The first time a result is drawn. The default. |
| `'missing'` | When a required input has no answer |
| `'always'` | On every new result |
| `'never'` | Never |

A line `// @ask missing` at the top of the file sets it for all views in the file. The view's own `ask` wins over that line, and [`@ask`](../annotations/ask) or [`@noask`](../annotations/noask) in a script wins over both.

**Configure View…** opens the form at any time.

## The data

| | |
|---|---|
| `data.columns` | A list of `{ name, type }` |
| `data.rows` | A list of rows, each a list of values in the order of the columns |

Values are the text of the server, or `null`. The list has the first rows only, as many as [`extensions.viewRowCap`](./settings/extensions#extensions-viewrowcap) says. Use `ctx.rows` for more.

## The ctx object

### Rows

| Member | What it does |
|---|---|
| `ctx.rowCount` | How many rows the result has |
| `ctx.rows(offset, limit)` | Gets more rows, at most 500,000 in one call. Returns a promise. |
| `ctx.rows(offset, limit, { columns })` | The same, with only the named columns, in that order |
| `ctx.selectRow(i)` | Selects row `i` in the grid beside the view |

### Theme

| Member | What it does |
|---|---|
| `ctx.theme` | `'dark'` or `'light'` |
| `ctx.palette` | The colors of the active theme |

The palette has `background`, `surface`, `text`, `muted`, `border`, `accent`, `green`, `red`, `amber` and `violet`, and the editor's colors `keyword`, `string`, `number`, `comment`, `type` and `func`, which are good for series. `id`, `name` and `base` say which theme it is.

### Inputs, Console and clipboard

| Member | What it does |
|---|---|
| `ctx.inputs` | The answers of the form |
| `ctx.log(...)` | Writes to the Console |
| `ctx.copy(text)` | Copies text to the clipboard |

### Maps

| Member | What it does |
|---|---|
| `ctx.mapStyle` | The address of the base map the user chose, or an empty string |
| `ctx.fetchMap(url)` | Gets one file of the base map from an [allowed host](./settings/extensions#extensions-maptilehosts) |

### The server and the statement

Check that these exist before you call them, or ask for the PlumeSQL version in the manifest.

| Member | Since | What it does |
|---|---|---|
| `ctx.settings(names)` | 0.29.0 | Server settings the statement ran with. Returns a promise. |
| `ctx.flow(graph, options)` | 0.31.0 | [Draws a graph](#graphs) |
| `ctx.statement()` | 0.33.0 | The text of the statement and the tables it reads. Returns a promise, `null` when there is none. |
| `ctx.mark(spans, options)` | 0.33.0 | Marks parts of the statement in the editor. `null` removes the marks. |
| `ctx.onCaret(handler)` | 0.33.0 | Calls `handler` with the caret's place in the statement |

```js
const s = await ctx.settings?.(['work_mem'])
ctx.log(s?.work_mem?.shown) // 4MB
```

Each setting has `value`, `shown`, `unit`, `type`, `from` and `context`, and `bytes` or `ms` where they fit. A setting that can hold a secret is left out.

`ctx.statement()` gives `{ text, tables, inEditor }`. Each table has its schema, name, columns, indexes and estimated rows. `inEditor` is `false` when the statement in the editor has changed since it ran, and then marks show nothing.

## Table views

`table` returns an object:

| Field | What it is |
|---|---|
| `columns` | A list of `{ name, type }`. Without a type, it is text. |
| `rows` | A list of rows |
| `frozenRows` | `{ top: [0], bottom: [12] }`: rows that stay in view |
| `frozenColumns` | `{ start: ['name'], end: ['total'] }`: columns that stay in view |

A cell is a value, or an object with `value`, `class`, `style`, `align`, `title` and `html`, as [a formula returns it](./grid-rules#what-a-formula-returns). Copy and filter use `value`.

```js
{
  tab: 'With total',
  when: (columns) => columns.some((c) => c.name === 'amount'),
  table: (data) => {
    const at = data.columns.findIndex((c) => c.name === 'amount')
    const total = data.rows.reduce((sum, r) => sum + Number(r[at] ?? 0), 0)
    const last = data.columns.map((c, i) => (i === at ? { value: total.toFixed(2), class: 'fmt-strong' } : null))
    return {
      columns: data.columns,
      rows: [...data.rows, last],
      frozenRows: { bottom: [data.rows.length] }
    }
  }
}
```

The grid shows at most 100,000 rows and says so when there are more.

## Use a view in a script

```sql
-- @extension pivot open
```

| Form | What it does |
|---|---|
| `<id>` | Adds the extension's tabs to the result |
| `<id> open` | Shows the view first |
| `<id> only` | Shows the view without the grid |
| `<id> beside` | Shows the view beside the grid |
| `<id>:<tab>` | Chooses one view of an extension with several |
| `<id> \| <id>` | A pipeline |
| `as <title>` | Another name for the tab |

See [`@extension`](../annotations/extension) and [`@inputs`](../annotations/inputs).

### Pipelines

In a pipeline, each view reads the table that the one before it made:

```sql
-- @extension pivot | bar-chart as Rentals open
-- @inputs pivot: rows=store_id, cols=rating, value=rentals
-- @inputs bar-chart: value=Total
select i.store_id, f.rating, count(*) as rentals
from rental r
join inventory i using (inventory_id)
join film f using (film_id)
group by i.store_id, f.rating;
```

- Every stage except the last must be a table view.
- A pipeline has at most four stages.
- `as`, `open`, `only` and `beside` are written on the last stage.
- `-- @inputs <id>:` answers the inputs of one stage.

**Apply Extension…** in the menu of a table view adds a stage without writing it.

## Header buttons

```js
actions: [
  { label: 'Copy total', icon: 'copy', run: (ctx) => ctx.copy(String(ctx.rowCount)) }
]
```

`icon` is `copy`, `refresh`, `reset`, `play` or `search`. Without one, the button shows its label. The buttons are also in the view's menu, above PlumeSQL's own entries such as **Copy as Image** and **Open in Tab**.

## An entry in the column menu

```js
column: { input: 'value', label: 'Draw as list', match: { type: 'text' } }
```

This adds **Draw as list** to the menu of each text column. It opens the view with that column as the input `value`.

## Graphs

`ctx.flow(graph, options)` draws boxes and lines with PlumeSQL's own diagram canvas. `ctx.flow(null)` removes them.

| `graph` | What it is |
|---|---|
| `nodes`, `edges` | The boxes and the lines |
| `direction` | `down` (default), `right`, `up` or `left` |
| `selected` | The id of the chosen box |
| `reveal` | The id of a box to bring into view |
| `minimap` | `true` shows a small map |

| Node | What it is |
|---|---|
| `id`, `title` | Required |
| `sub` | A second line |
| `lines` | Up to 12 of `{ label, value, color }` |
| `bar` | `{ value, color, label }`, a share from 0 to 1 |
| `badges` | A list of `{ text, color, hint }` |
| `tint`, `hint` | A background color, and text on hover |
| `collapsible`, `collapsed`, `hidden` | A fold button, its state, and how many boxes it hides |

| Edge | What it is |
|---|---|
| `from`, `to` | Ids of boxes. Required. |
| `label`, `color` | Text and color |
| `width` | 1 to 12 |
| `dashed`, `arrow` | `true` or `false` |

Colors are `accent`, `muted`, `text`, `red`, `amber`, `green` and `violet`.

`options` has `into`, the element to draw over, and the functions `onSelect`, `onOpen` and `onToggle`. Each is called with the id of a box and `ctx`. To answer a click on a fold button, send the changed graph again.

## Libraries

| Library | How |
|---|---|
| ES module | `import Chart from 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/auto/+esm'` at the top of the file |
| Classic script | Its address in `scripts`. It is loaded before `render`. |
| Another extension | `import { shades } from '$ext/<id>/<file>'` |

The host must be in [Allowed remote script hosts](./settings/extensions#extensions-remotescripthosts). When it is not, the Console offers to allow it. Downloaded libraries are kept and work offline.

## When a view is drawn again

| Event | What is called |
|---|---|
| The query ran again, an input or the theme changed | `render` or `table` |
| The pane has a new size | `resize`, or `render` if there is no `resize` |
| **Reload View** | `render` or `table`, with the file read again |

The file is loaded anew for each drawing. Keep state on `globalThis`. If `resize` throws an error, `render` is called.

With **Keep Size on Resize**, nothing is drawn again on a new size, and the drawing scrolls.

## Limits

| Limit | Value |
|---|---|
| Rows in `data.rows` | [`extensions.viewRowCap`](./settings/extensions#extensions-viewrowcap), 2000 |
| Rows from one `ctx.rows` call | 500,000 |
| Rows of a table view on screen | 100,000 |
| Stages of a pipeline | 4 |
| Lines written to the Console in one drawing | 1000 |
| Time | No limit. After 90 seconds on screen without an end, the Console offers **Stop the view**. |

A view runs in a sandbox without the database and without the network. It cannot see the rest of the window.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`extensions.viewRowCap`](./settings/extensions#extensions-viewrowcap) | `2000` | Rows given to a view at first |
| [`extensions.viewResize`](./settings/extensions#extensions-viewresize) | `redraw` | What happens on a new size |
| [`extensions.remoteScriptHosts`](./settings/extensions#extensions-remotescripthosts) | empty | Hosts of libraries |
| [`extensions.mapTileHosts`](./settings/extensions#extensions-maptilehosts) | empty | Hosts of base maps |
| [`extensions.mapStyle`](./settings/extensions#extensions-mapstyle) | OpenFreeMap Positron | The base map |

## Related

- [Writing result views](../guide/writing-result-views) - a tutorial
- [Result views](../guide/result-views) - use, configure and combine views
- [Grid rules](./grid-rules) - formats and computed columns
- [Module specification](./grid-extensions) - the formal text
- [Extension points](./extension-points) - all the places an extension can add to
