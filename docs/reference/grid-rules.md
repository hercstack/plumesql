---
outline: [2, 3]
title: "Grid Rules and Formulas"
description: "Reference of the rules of a PlumeSQL grid extension: matching columns, formats, computed columns, formulas, the fmt helpers, inputs, inspectors, copy formats and tests."
---

# Grid Rules and Formulas

A grid rule changes how a result column looks or adds a new column. The change is only on the screen: the data in the database and the query stay as they are. This page is the reference. For a step by step start, see [Writing grid extensions](../guide/writing-grid-extensions).

## Where rules are written

| Place | Good for |
|---|---|
| [`-- @format`](../annotations/format) and [`-- @computed`](../annotations/computed) above a query | One script |
| A grid extension, `<id>.plumesql.js` | Many scripts, or sharing |

In a script, a formula is one line:

```sql
-- @format amount = fmt.currency(value, 'USD')
-- @computed with_tax = Number(row.amount) * 1.2
select payment_id, payment_date, amount from payment;
```

In an extension, the same formulas are functions:

```js
// @ts-check
// @description Amounts as money, and with tax

/** @type {PlumeSQLExtension} */
export default {
  rules: [
    { match: { name: 'amount' }, fn: (value, row, prevRow, ctx) => ctx.fmt.currency(value, 'USD') },
    { add: 'with_tax', fn: (value, row) => (Number(row.amount) * 1.2).toFixed(2) }
  ]
}
```

A `-- @format` line in the script wins over every extension.

## The file

The file is one JavaScript module. Its default export is an object with any of these keys:

| Key | What it holds |
|---|---|
| `rules` | [Rules](#the-kinds-of-rule) |
| `inputs` | [Values the rules ask for](#inputs) |
| `inspectors` | [Explanations of single values](#inspectors) |
| `formats` | [Shapes for copy and save](#copy-formats) |
| `views` | [Result views](./result-views) |
| `tests` | [Checks](#tests) |

A list of rules, or one rule, is also accepted as the default export.

Comment lines at the top describe the file: `// @description` in one sentence, and `// @color` with one of the names of [`@color`](../annotations/color).

## The kinds of rule

| Kind | Fields | Result |
|---|---|---|
| Format | `match`, `fn` | Changes how the matched columns look |
| Computed column | `add`, `fn` | Adds one column |
| Companion column | `match`, `add`, `fn` | Adds one column beside each matched column |
| Spread | `match`, `spread`, `fn` | Adds as many columns beside each match as its values need |

Optional fields:

| Field | What it does |
|---|---|
| `at` | Where the new column goes |
| `when` | The rule applies only when this returns `true` |
| `priority` | A higher number wins over other formats |

## Match columns

`match` can have these fields. When there are several, all must fit.

| Field | Value | Matches |
|---|---|---|
| `name` | `'amount'` | That exact name |
| `name` | `/_at$/` | Every name that fits the regular expression |
| `type` | `'numeric'` | The type, without its modifier: also `numeric(5,2)` |
| `type` | `/^timestamp/` | Every type whose full text fits |
| `index` | `0`, `'first'`, `'last'` | A position |
| `input` | `'columns'` | The columns the user chose for that [input](#inputs) |

Types are written the way the column header shows them: `integer`, `character varying`, `timestamp with time zone`. The schema of a type is ignored.

An empty `match: {}` matches nothing.

### Guard with `when`

```js
when: (columns) => columns.some((c) => c.name === 'amount')
```

`when` gets the columns, each with `name` and `type`. Write it as an arrow function that uses nothing from outside itself.

### Which format wins

One column shows one format. When several match, the first difference in this list decides:

1. A `-- @format` line in the script.
2. The higher `priority`.
3. The later one.

A rule without a `priority` gets one from its `match`: 8 for an exact name or an input, 4 for a position, 2 for a name by regular expression, 1 for a type. Several fields add up. So a `priority` of 10 wins over one exact name, and a `priority` of 1 does not.

A computed column can be formatted too, but only by its name or by an input.

## Place a new column

| `at` | Place |
|---|---|
| `'end'` | After the last column. This is the default. |
| `'start'` | Before the first column |
| `{ after: { name: 'amount' } }` | After the matched column |
| `{ before: { name: 'amount' } }` | Before the matched column |

A companion column goes after its match, or before it with `at: 'before'`.

## The formula

```js
fn: (value, row, prevRow, ctx) => value
```

It is called once per row, from the first row to the last.

| Argument | What it is |
|---|---|
| `value` | The cell. `undefined` in a computed column. |
| `row` | The row, by name `row.amount` or by position `row[0]` |
| `prevRow` | The row above, `null` for the first row |
| `ctx` | Everything else, see below |

::: warning Values are text
Every value is the text the server sent, or `null`. Use `Number(value)` to compute. A boolean is `'t'` or `'f'`.
:::

| `ctx` | What it is |
|---|---|
| `ctx.fmt` | The [helpers](#the-fmt-helpers) |
| `ctx.i` | The number of the row, from 0 |
| `ctx.count` | How many rows the result has |
| `ctx.column` | `name`, `type` and `index` of the column |
| `ctx.prev` | What this rule returned for the row above |
| `ctx.inputs` | The answers to the inputs, as text |
| `ctx.params` | The values the query ran with, by parameter name: `ctx.params.words` for `$words` (PlumeSQL 0.38.0) |
| `ctx.key` | In a spread, the key of this column |
| `ctx.log(...)` | Writes to the Console. `console.log` does too. |
| `ctx.settings(names)` | Server settings of the session, such as `DateStyle` |

A formula on a script line has the same names, and `fmt` directly.

### What a formula returns

A plain value is shown as text. An object also decorates the cell:

| Field | What it does |
|---|---|
| `value` | The text |
| `class` | `fmt-ok` green, `fmt-warn` amber, `fmt-bad` red, `fmt-muted` gray, `fmt-strong` bold |
| `align` | `left`, `right` or `center` |
| `title` | Text on hover |
| `style` | CSS for this cell |
| `html` | Markup in place of the text |

```js
fn: (value) => ({ value, class: Number(value) < 0 ? 'fmt-bad' : 'fmt-ok', align: 'right' })
```

In `html`, PlumeSQL keeps text formatting (`span`, `div`, `b`, `i`, `em`, `strong`, `u`, `s`, `small`, `sub`, `sup`, `mark`, `code`, `br`) and simple SVG drawing. Links, images and scripts are removed. Put values through `ctx.fmt.escape(...)` first:

```js
fn: (value, row, prevRow, ctx) => ({
  value,
  html: `<b>${ctx.fmt.escape(value)}</b> <small>${ctx.fmt.escape(row.rating)}</small>`
})
```

A `style` that loads something, for example with `url(...)`, is ignored.

### When a formula fails

A format shows the plain value. A computed column shows `ERR`. The Console has the message, once per run.

### Large results

PlumeSQL computes a large result in blocks. `prevRow` and `ctx.prev` start again at each block. For running totals and differences over many rows, use a [window function](../guide/window-functions).

## The fmt helpers

A helper returns the value unchanged when it cannot read it, and `null` stays `null`.

| Helper | Example | Shows |
|---|---|---|
| `number(value, options?)` | `fmt.number('1234567.5')` | `1,234,567.5` |
| `currency(value, code?, options?)` | `fmt.currency('4.99', 'EUR')` | `€4.99` |
| `percent(value, digits?)` | `fmt.percent('0.256', 1)` | `25.6%` |
| `date(value)` | `fmt.date('2022-05-24 22:53:30')` | `2022-05-24` |
| `ago(value)` | `fmt.ago(value)` | `3 hours ago`, the exact time on hover |
| `yesNo(value, yes?, no?)` | `fmt.yesNo('t')` | `Yes` in green |
| `upper(value)`, `lower(value)` | `fmt.upper('pg-13')` | `PG-13` |
| `tag(value)` | `fmt.tag('PG')` | The value in a rounded tag |
| `mark(value, words)` | `fmt.mark(value, ctx.params.words)` | The value with the words marked where they stand, in any case (PlumeSQL 0.38.0) |
| `dimNull(value, text?)` | `fmt.dimNull(null)` | `(null)` in gray |
| `escape(text)` | `fmt.escape('<b>')` | Text that is safe in `html` |

- Numbers follow the language of your system, so separators can differ.
- `options` are those of JavaScript's `Intl.NumberFormat`, such as `{ maximumFractionDigits: 0 }`.
- `currency` uses `USD` when no code is given.
- `percent` takes a fraction: `0.25` is `25%`.

## Companion columns

`{col}` in `add` is the name of the matched column:

```js
{
  match: { type: /^timestamp/ },
  add: '{col} ago',
  at: 'after',
  fn: (value, row, prevRow, ctx) => ctx.fmt.ago(value)
}
```

## Spread

`spread` reads the values of the first 500 rows and returns the keys of the new columns. `fn` then runs for each new column, with its key in `ctx.key`. This one gives each key of a `jsonb` column a column of its own:

```js
{
  match: { type: 'jsonb' },
  spread: (values) => {
    const keys = new Set()
    for (const v of values) {
      if (!v || !v.startsWith('{')) continue
      for (const k of Object.keys(JSON.parse(v))) keys.add(k)
    }
    return [...keys]
  },
  add: '{col}.{key}',
  fn: (value, row, prevRow, ctx) => {
    if (!value || !value.startsWith('{')) return null
    const v = JSON.parse(value)[ctx.key]
    return v === undefined || v === null ? null : typeof v === 'object' ? JSON.stringify(v) : String(v)
  }
}
```

At most 50 columns are added. Without `add`, the header is the key.

## Inputs

```js
inputs: [
  { key: 'columns', kind: 'multi-column', label: 'Columns', types: ['numeric'] },
  { key: 'limit', kind: 'number', label: 'Limit', default: '100' }
]
```

| Field | What it is |
|---|---|
| `key` | The name in `ctx.inputs` and in `-- @inputs` |
| `kind` | `column`, `multi-column`, `choice`, `number`, `text` or `color` |
| `label` | The label in the form |
| `description` | One sentence of help |
| `options` | The values of a `choice` |
| `types` | For columns: `numeric`, `text`, `temporal`, `boolean`, `json` or `any` |
| `default` | The value when nobody answers. Without it, an answer is required. |

- Every answer is text. `multi-column` gives names separated by commas.
- A `color` answer is a name of the theme (`accent`, `red`, `amber`, `green`, `violet`) or `#rrggbb`. In `style`, write a name as `var(--red)`.
- The user's choice in the form wins over [`-- @inputs`](../annotations/inputs), and that wins over `default`.
- A rule with `match: { input: 'columns' }` does nothing until columns are chosen.

## Inspectors

An inspector explains one value. PlumeSQL shows the answer in four places: on hover, above a peeked cell, in the value tab, and under a field while you edit.

| Field | What it is |
|---|---|
| `match` | The columns, as in a rule, without `input` |
| `label` | What the value is decoded to, for the button in the value tab |
| `inspect(value, ctx)` | Returns the answer, or `null` if the value is not for it |

The answer has any of these:

| Field | What it is |
|---|---|
| `line` | One line of text |
| `facts` | A list of short facts, the main one first |
| `note` | One sentence under the facts |
| `html` | A small drawing, as SVG |
| `face` | `{ text, label, title }`: the value written in another way |

`ctx.surface` says where the answer is shown: `hover`, `peek`, `value` or `field`. `ctx.width` and `ctx.height` are the space for a drawing, and `ctx.palette` has the colors.

The most specific match is asked first. PlumeSQL's own reading of a type comes last. A `null` value is never inspected.

## Copy formats

A format adds an entry to **Copy As**, **Copy Format**, **Save As** and **Save Format** of every result.

| Field | What it is |
|---|---|
| `id` | Lowercase letters, digits and hyphens |
| `label` | The text in the menu |
| `extension` | The file extension for saving, `txt` by default |
| `format(data, ctx)` | Returns one text |

`data.columns` and `data.rows` are the copied part, in the order of the grid. `ctx.purpose` is `copy` or `save`. `ctx.source` is `{ schema, table, key }` when all columns come from one table, and is missing otherwise.

If it fails, nothing is copied and the Console says why.

## Tests

```js
tests: [
  {
    name: 'a negative amount is red',
    part: 'rules:1',
    input: { value: '-5' },
    expect: { class: 'fmt-bad' }
  }
]
```

| Field | What it is |
|---|---|
| `name` | What is checked. Required. |
| `part` | `rules:1`, `rules:<added column>`, `inspectors:1`, `formats:<id>` |
| `input` | For a rule: `value`, `row`, `prevRow`, `column`, `i`, `count`, `inputs` |
| `expect` | The answer |

- Numbers in `part` start at 1.
- In an object, only the keys you write are compared.
- A regular expression in `expect` matches text.
- `null` also accepts `undefined`.

At most 200 tests are read, and the whole run has 10 seconds. Views cannot be tested this way.

## Imports

| Import | From |
|---|---|
| `'./helpers.js'` | The same extension |
| `'$ext/<id>/<file>'` | Another extension, which then is a dependency |
| `'https://...'` | An ES module from a [host you allowed](./settings/extensions#extensions-remotescripthosts) |

Names of npm packages and `import(...)` inside a function do not work.

## Where rules apply

An extension applies to nothing until someone chooses where. An installed one can have a first choice in its manifest. The ways to choose:

- `-- @extension <id>` in a script, above one query or at the top of the file
- **Applies to** on the extension's page
- **Extensions** in the menu of a result's column header

Rules, views and inspectors all need this. Copy formats do not: they are in the menus of every result.

## Limits

| Limit | Value |
|---|---|
| Time for one run | [`extensions.runTimeoutMs`](./settings/extensions#extensions-runtimeoutms), 2 seconds. Copy formats have at least 10. |
| Columns from one spread | 50 |
| Rows a spread reads | 500 |
| Lines written to the Console in one run | 1000 |
| Network, database, page | Not available |

## Related

- [Writing grid extensions](../guide/writing-grid-extensions) - a tutorial
- [Result views](./result-views) - charts and tables beside the grid
- [Module specification](./grid-extensions) - the formal text, with refactors and model extensions
- [`@format`](../annotations/format) and [`@computed`](../annotations/computed) - formulas in a script
- [Extension settings](./settings/extensions) - every setting
