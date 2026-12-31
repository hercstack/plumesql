---
outline: [2, 3]
title: "Writing Grid Extensions"
description: "Build a PlumeSQL grid extension step by step in JavaScript: format columns, add computed columns, ask for a threshold, read single values, add a copy format, and test it."
---

# Writing Grid Extensions

A grid extension is a JavaScript file that changes how a result looks. It can format columns, add columns, explain single values and add formats to copy in. This page builds one for film prices.

If you need a format in one script only, you do not need an extension. Write a [`@format`](../annotations/format) or [`@computed`](../annotations/computed) line above the query. The formulas are the same.

## Build one

### 1. Create the file

1. Open the **Extensions** side tab and choose **New Extension…**.
2. Choose **Grid extension**. You get a list of starting points: **Blank**, and complete examples such as **Numbers grouped**, **Running total** and **Percentages with a bar**.
3. Choose **Blank** and type the id `film-prices`.

PlumeSQL creates `film-prices.plumesql.js` in **My Extensions** and opens it. Replace its text with this:

```js
// @ts-check
// @description Film prices as money, with the rentals needed to earn the cost back

/** @type {PlumeSQLExtension} */
export default {
  rules: [
    {
      match: { name: 'rental_rate' },
      fn: (value, row, prevRow, ctx) => ctx.fmt.currency(value, 'USD')
    }
  ]
}
```

`rules` is a list. A rule has a `match`, which selects columns, and an `fn`, which is called once for each row and returns what the cell shows.

The two lines `// @ts-check` and `/** @type ... */` make the editor complete the names and mark mistakes.

### 2. Apply it

A new extension applies to nothing. Open a script, put a line above a query and run it:

```sql
-- @extension film-prices
select film_id, title, rental_rate, replacement_cost, length
from film
order by film_id;
```

The `rental_rate` column shows `$4.99`. When you save the extension, the result follows.

### 3. Match more columns

A regular expression matches several names. This also takes `replacement_cost`:

```js
match: { name: /(_rate|_cost)$/ }
```

You can match on the type too, with `match: { type: 'numeric' }`. See [every way to match](../reference/grid-rules#match-columns).

### 4. Add a column

A rule with `add` makes a new column:

```js
{
  add: 'rentals to earn',
  at: { after: { name: 'replacement_cost' } },
  fn: (value, row) => {
    const rate = Number(row.rental_rate)
    if (!rate) return null
    return { value: Math.ceil(Number(row.replacement_cost) / rate), align: 'right' }
  }
}
```

`row` has the other values of the row by column name. **They are all text**, as the server sent them, so use `Number(...)` before you compute.

This rule makes no sense on a result without these columns. Add a guard:

```js
when: (columns) => ['rental_rate', 'replacement_cost'].every((n) => columns.some((c) => c.name === n))
```

### 5. Use color

Return an object to decorate the cell. `class` takes one of five names that follow the theme: `fmt-ok`, `fmt-warn`, `fmt-bad`, `fmt-muted` and `fmt-strong`.

### 6. Ask for a limit

`inputs` lets the user choose a value. It arrives in `ctx.inputs`, always as text:

```js
inputs: [
  { key: 'limit', kind: 'number', label: 'Many rentals', default: '10', description: 'More rentals than this are shown in amber' }
]
```

A script can set it too: `-- @inputs film-prices: limit=8`.

### 7. The whole file

```js
// @ts-check
// @description Film prices as money, with the rentals needed to earn the cost back

/** How many rentals pay for the film, or null when the rate is missing or zero. */
const rentalsToEarn = (/** @type {any} */ cost, /** @type {any} */ rate) =>
  Number(rate) ? Math.ceil(Number(cost) / Number(rate)) : null

/** @type {PlumeSQLExtension} */
export default {
  inputs: [
    { key: 'limit', kind: 'number', label: 'Many rentals', default: '10', description: 'More rentals than this are shown in amber' }
  ],
  rules: [
    {
      match: { name: /(_rate|_cost)$/ },
      fn: (value, row, prevRow, ctx) => ctx.fmt.currency(value, 'USD')
    },
    {
      add: 'rentals to earn',
      at: { after: { name: 'replacement_cost' } },
      when: (columns) => ['rental_rate', 'replacement_cost'].every((n) => columns.some((c) => c.name === n)),
      fn: (value, row, prevRow, ctx) => {
        const n = rentalsToEarn(row.replacement_cost, row.rental_rate)
        if (n === null) return null
        return { value: n, align: 'right', class: n > Number(ctx.inputs.limit) ? 'fmt-warn' : 'fmt-ok' }
      }
    }
  ],
  tests: [
    {
      name: 'a cheap film needs many rentals',
      part: 'rules:rentals to earn',
      input: { row: { rental_rate: '0.99', replacement_cost: '20.99' }, inputs: { limit: '10' } },
      expect: { value: 22, class: 'fmt-warn' }
    },
    {
      name: 'no rate, no answer',
      part: 'rules:rentals to earn',
      input: { row: { rental_rate: null, replacement_cost: '20.99' }, inputs: { limit: '10' } },
      expect: null
    }
  ]
}
```

## What it can contain

| Key | What it does | More |
|---|---|---|
| `rules` | Formats and columns | [Grid rules](../reference/grid-rules) |
| `inputs` | Values the rules ask for | [Inputs](../reference/grid-rules#inputs) |
| `views` | Charts and tables beside the grid | [Writing result views](./writing-result-views) |
| `inspectors` | Reads one value and explains it | [Below](#explain-a-value) |
| `formats` | Shapes for **Copy As** and **Save As** | [Below](#add-a-copy-format) |
| `tests` | Checks of the parts above | [Below](#write-tests) |

## A column beside each match

`match` and `add` together add one column beside every matched column. `{col}` in the name is the matched column:

```js
{
  match: { type: /^timestamp/ },
  add: '{col} ago',
  fn: (value, row, prevRow, ctx) => ctx.fmt.ago(value)
}
```

## Values from the row above

`prevRow` is the row above, or `null` in the first row. `ctx.prev` is what this same rule returned there.

```js
{
  add: 'change',
  fn: (value, row, prevRow) => (prevRow ? Number(row.amount) - Number(prevRow.amount) : null)
}
```

::: warning Large results
PlumeSQL computes a large result in blocks, and both start again at the first row of each block. For a running total over a large result, use a [window function](./window-functions) in SQL.
:::

## Explain a value

An inspector reads one value. PlumeSQL shows its answer on hover, above a peeked cell, in the value tab and under a field while you edit. Use one for a type whose text is hard to read:

```js
inspectors: [
  {
    match: { type: 'tsrange' },
    label: 'range',
    inspect: (value) => {
      const m = /^[[(]"?([^",]*)"?,"?([^",]*)"?[\])]$/.exec(value)
      if (!m || !m[1] || !m[2]) return null
      const hours = (Date.parse(m[2]) - Date.parse(m[1])) / 3600000
      return { line: `${hours.toFixed(1)} hours`, facts: ['time range', `from ${m[1]}`, `to ${m[2]}`] }
    }
  }
]
```

Like a rule, an inspector works only where the extension [applies](../reference/grid-rules#where-rules-apply).

Return `null` when the value is not for you. The next inspector, or PlumeSQL's own reading, then answers. An inspector is never called with `null`.

## Add a copy format

A format turns rows into text. Once the extension is installed, the format is in **Copy As** and **Save As** of every result:

```js
formats: [
  {
    id: 'jira',
    label: 'Jira table',
    extension: 'txt',
    format: (data) => {
      const cell = (/** @type {string | null} */ v) => (v ?? '').replace(/\|/g, '\\|') || ' '
      const head = '||' + data.columns.map((c) => cell(c.name)).join('||') + '||'
      return [head, ...data.rows.map((r) => '|' + r.map(cell).join('|') + '|')].join('\n')
    }
  }
]
```

It gets at most as many rows as the copy limit allows. `ctx.source` names the table when all columns come from one table.

## Share code between files

An extension's directory can hold more files. Import them with a relative path, or import from another extension with `$ext`:

```js
import { shorten } from './text.js'
import { units } from '$ext/my-library/units.js'
```

A library from the web can be imported by its full `https://` address, if it is an ES module. The user must allow the host once. Package names such as `lodash` do not work, because nothing is installed from npm.

## Test it

### Write tests

`tests` holds checks that run without a database, as in the whole file above.

- `part` names what to test: `rules:1` is the first rule, `rules:<column>` the rule that adds that column, `inspectors:1` the first inspector, `formats:<id>` a format.
- `input` is what the part receives.
- `expect` is the answer. In an object, only the keys you write are compared. A regular expression matches text.

A failing test is marked at its `name` while you edit. **PlumeSQL: Run Extension Tests** in the command palette runs them all. They also run on a user's computer before an update is applied, so a broken version does not replace a working one.

### Try it on real data

1. Run a query with nulls, zeros, negative numbers and very long text.
2. Run it on a table with none of your columns. Nothing must change.
3. Write to the Console with `ctx.log(value)` or `console.log(value)`.
4. Switch between a dark and a light theme.

If a change does not show, choose **PlumeSQL: Reload Extensions**.

## Common mistakes

| What you see | Why | What to do |
|---|---|---|
| Nothing changes | The extension applies to nothing | Add `-- @extension <id>`, or attach it under **Applies to** on its page |
| `10` and `5` added give `105` | Values are text | `Number(row.a) + Number(row.b)` |
| Every boolean looks true | A boolean is the text `t` or `f` | `value === 't'`, or `ctx.fmt.yesNo(value)` |
| `ERR` in a new column | The formula failed | The Console has the message |
| A format shows the plain value | The formula failed, or another rule won | See the Console, then [which rule wins](../reference/grid-rules#which-format-wins) |
| The guard never passes | `when` uses something outside itself | Write everything it needs inside it |
| `<b>` shows as nothing, or text is lost | The value is used as `html` | `ctx.fmt.escape(value)` |
| The Console says the extension ran out of time | The code ran longer than the limit | Do the work in SQL, or raise the [limit](../reference/settings/extensions#extensions-runtimeoutms) |

::: info Older files
A `// @for` or `// @query` line in the file has no effect. Where an extension applies is chosen under **Applies to** on its page, or with `-- @extension` in a script.
:::

## Refactors and model extensions

Two more kinds are written as `.plumesql.js` files, each in an extension of its own:

- A **refactor extension** gives rewrites for the lightbulb and marks problems in SQL.
- A **model extension** marks tables and columns in diagrams and in **Objects**, or writes the model as text.

**New Extension…** has a working example of each. Their format is in the [specification of the module](../reference/grid-extensions).

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`extensions.enabled`](../reference/settings/extensions#extensions-enabled) | `on` | All grid and refactor extensions |
| [`extensions.runTimeoutMs`](../reference/settings/extensions#extensions-runtimeoutms) | `2000` | How long the code may run |
| [`extensions.slowMs`](../reference/settings/extensions#extensions-slowms) | `50` | From when a slow refactor extension is reported in the Console |
| [`extensions.remoteScriptHosts`](../reference/settings/extensions#extensions-remotescripthosts) | empty | Web hosts libraries may come from |

## Related

- [Grid rules](../reference/grid-rules) - every field of a rule and every helper
- [Writing result views](./writing-result-views) - draw the result instead
- [`@format`](../annotations/format) - a format in one script
- [`@extension`](../annotations/extension) - apply an extension to a query
- [Publishing extensions](./publishing-extensions) - send it to the Marketplace
