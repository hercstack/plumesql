---
outline: [2, 3]
title: "@format"
description: "Format a column of the result with a formula written in the script."
---

# @format

Show a column the way you want it, with a formula written above the query.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | above a statement, or in the file's header for all of them |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @format <column> [, <column> ...] = <formula>
-- @format column(<type> [, <type> ...]) = <formula>
```

## Examples

### Money, dates, percentages

```sql
-- @format rental_rate, replacement_cost = fmt.currency(value, 'EUR')
-- @format column(timestamp with time zone, date) = fmt.ago(value)
select title, rental_rate, replacement_cost, last_update
from film;
```

### Mark what needs attention

```sql
-- @format return_date = value ?? { value: 'not returned', class: 'fmt-bad' }
select rental_id, customer_id, rental_date, return_date
from rental
order by rental_date desc;
```

### Mark what a search found

```sql
-- @var words "Find"
-- @format title, description = fmt.mark(value, ctx.params.words)
select title, description
from film
where title ilike '%' || $words || '%' or description ilike '%' || $words || '%';
```

Upper and lower case do not matter. `%` and `_` are marked only as themselves, not as wildcards. The extension [Search matches](https://plumesql.com/extensions/search-matches/) does this for every text column.

### With more than one step

```sql
-- @format amount = if (value > 10) return { ...fmt.currency(value, 'USD'), class: 'fmt-ok' }; return fmt.currency(value, 'USD')
select payment_id, amount from payment;
```

## The formula

It is JavaScript. A formula without `return` is one expression. One with `return` is the body of a function. It is run once for each row and reads:

| Name | Is |
|---|---|
| `value` | the cell |
| `row` | the whole row, by column name: `row.rental_rate` |
| `prevRow` | the row above, or null |
| `ctx` | `ctx.i`, the row's index from 0; `ctx.count`, the number of rows; `ctx.column`, the column's name, type and index; `ctx.prev`, the value shown on the row above; `ctx.params`, the values the query ran with, by parameter name |
| `fmt` | the helpers: `number`, `currency`, `percent`, `date`, `ago`, `yesNo`, `upper`, `lower`, `tag`, `mark`, `dimNull`, `escape` |

It returns the text to show, or an object that also styles the cell: `{ value, class, style, title, align, html }`. [Grid rules and formulas](../reference/grid-rules) describes the helpers and the classes.

## Behavior

- Only what you see changes. The value itself, and what an edit writes, stays the same.
- Names are read as SQL reads them: bare in lower case, or in double quotes, exactly as written. `column(numeric)` also covers `numeric(8,2)`. Write a type by its full name: `integer`, `timestamp with time zone`, not `int4` or `timestamptz`.
- Several lines add up. A named column wins over a type, and a query's own line over one in the file's header.
- A format in the file wins over every extension's.
- A formula that does not compile is reported in the Console and ignored. If it fails on one row, that cell stays as the server sent it, and the Console shows the first error.
- The formula runs in a sandbox, with no network and no access to PlumeSQL.
- In `psql` and everywhere else the line is a comment, and the query is plain SQL.

## Related

- [`@computed`](./computed) - add a column
- [`@extension`](./extension) - formats made by others
- [Writing grid extensions](../guide/writing-grid-extensions)
