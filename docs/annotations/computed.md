---
outline: [2, 3]
title: "@computed"
description: "Add a column to the result, calculated from each row by a formula."
---

# @computed

Add a column calculated from the row, without changing the query.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | above a statement, or in the file's header for all of them |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @computed <column> [at start | at end | after <column> | before <column>] = <formula>
```

Without a place, the column is the last one.

## Examples

```sql
-- @computed "row #" at start = ctx.i + 1
-- @computed per_minute after length = row.rental_rate / row.length
-- @format per_minute = fmt.number(value, { maximumFractionDigits: 3 })
select title, length, rental_rate
from film;
```

### A running total

```sql
-- @computed total = (ctx.prev ?? 0) + Number(row.amount)
select payment_date, amount
from payment
order by payment_date;
```

`ctx.prev` is the value this column had on the row above.

## Behavior

- The formula is the same JavaScript as for [`@format`](./format), without `value`: a new column has no value of its own.
- Several lines add up. A later column can read an earlier one, as `row.name`.
- [`@format`](./format) can name the new column.
- If the result does not have the column named after `after` or `before`, the new one goes last.
- The column is added in the grid, after the query ran. PostgreSQL does not know about it, so it cannot be used in `where` or `order by`.

## Related

- [`@format`](./format)
- [Grid rules and formulas](../reference/grid-rules)
