---
outline: [2, 3]
title: "The Console on a Result"
description: "Filter, sum and join the rows of a query result with JavaScript in the PlumeSQL Console, then open what you found in a grid."
---

# The Console on a Result

The last line of the Console runs JavaScript. The rows of the result on the screen are there as `results`, so you can ask a quick question about them without another query. This page is about that; the line can do much more, see the [Console reference](../reference/console).

## Try it

<TourVideo name="console" />

1. Run a query:

```sql
select r.rental_id, c.last_name, f.title, f.rental_rate, r.return_date
from rental r
join customer c using (customer_id)
join inventory i using (inventory_id)
join film f using (film_id)
order by r.rental_id
limit 500;
```

2. Open the Console with `Cmd+Shift+U` / `Ctrl+Shift+U`.
3. Type in the line at its foot, and press `Enter`:

```js
results.filter(r => r.return_date === null)
```

The rows that match are listed in the Console. Column names are completed as you type.

`Up` and `Down` bring back earlier lines. `Shift+Enter` starts a new line. If you paste several lines, they run one statement at a time, and stop at the first that fails.

## Open the rows in a tab

A list of rows shows as a table, with **Open in New Tab** under it.

![Five rows picked with results.filter in the Console, and the same rows open in a tab above](/media/results-console-tables.webp)

The tab is a results grid: sort, filter, save, or draw a [chart](./result-views). It holds the rows as they were printed, up to 100,000, and the expression does not run again. A click on the expression above the grid goes back to where you typed it.

The button is there for the last 30 tables printed.

## Things to ask

```js
// how many rows, stored and in all
results.count
results.total

// one row, one value
results[0].title
results.last

// a sum
results.reduce((sum, r) => sum + Number(r.rental_rate), 0)

// distinct values
[...new Set(results.map(r => r.last_name))].sort()

// count by a column
results.reduce((n, r) => { n[r.title] = (n[r.title] ?? 0) + 1; return n }, {})

// a list for the clipboard
copy(results.map(r => r.last_name).join("\n"))
```

`$_` is the value of the last line. A name you declare stays for the next lines:

```js
const late = results.filter(r => r.return_date === null)
late.length
```

::: tip Numbers
A `numeric` value can have more digits than a JavaScript number, so wrap it in `Number()` before you calculate. For exact money sums, use SQL.
:::

## Work with the grid

| Line | What it does |
|---|---|
| `results.grid.filter(results.columns.last_name.contains("smith"))` | Filters the grid, as the column's menu does |
| `results.grid.filter()` | Takes the filters off |
| `results[120].reveal()` | Scrolls to a row and selects it |
| `results.grid.hide("rental_id")`, `results.grid.show()` | Hides a column, shows all |
| `results.copy()` | Copies the rows in your copy format |
| `results.save()` | Saves all rows to a file, in the desktop app |

`contains`, `eq`, `isNull` and `notNull` are the filters a column has. Filters of the grid run over the whole result.

## Large results

The line holds the first 5,000 rows. `filter`, `map` and other JavaScript see only those. For the rest:

```js
const page = await results.fetch(200000, 1000)
page.filter(r => r.last_name === "SMITH")
```

`results[200000]` alone also works: it reads that row and prints it. To search all rows, use the filter of the grid.

## More than one result

When a script gave several results, `results` is the one whose grid you used last. The others are in `results.all`:

```js
const second = await results.all[1].read()
```

```js
results.filter(r => second.some(s => s.rental_id === r.rental_id))
```

In an [Excel workbook](./data-files) the sheets work the same way, with `results.sheets`. This puts the name of each product beside its order:

```js
const products = await results.sheets[1].read()
```

```js
results.map(o => ({ ...o, product: products.find(p => p.id === o.product_id)?.name }))
```

## Put rows into a table

`insert` opens the [Paste dialog](./paste-and-import#paste-into-a-table) with rows you made, matched by column name. Nothing is written until you press **Paste**.

```js
db.public.category.insert([{ name: "Documentary, short" }])
```

## Limits

- `results` are copies. A change to `results[0].title` does not change the row; use [Editing Data](./editing-data).
- After a while, or after another run, PlumeSQL no longer holds the rows of an old result. The line says so instead of giving an empty list.

## Help

Type `help` for the list of what the line knows, and `help.results` for the rows. **Console Reference** in the command palette has everything, with a search.

## Related

- [Console Reference](../reference/console) - connections, diagrams, settings and commands from the line
- [Results](./results) - the grid
- [Data Files](./data-files) - workbooks and CSV files
