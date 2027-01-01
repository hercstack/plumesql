---
outline: [2, 3]
title: "@extension"
description: "Apply an extension's formats and views to a query's result, and open its chart."
---

# @extension

Apply a grid extension to the result: its formats, and its views such as a chart or a map.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | above a statement, or in the file's header for all of them |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @extension <id>[:<view>] [as <title>] [open | only | beside] [, ...]
-- @extension <id> | <id> [as <title>] [open | only | beside]
```

| Word | The result opens |
|---|---|
| none | on its rows, with the view in a tab beside them |
| `open` | on the view |
| `only` | on the view, without the rows |
| `beside` | with the rows and the view side by side |

## Examples

### Open a chart

```sql
-- @extension bar-chart as "Films by rating" open
-- @inputs label=rating, value=films
select rating, count(*) as films
from film
group by rating;
```

### One extension, for the whole file

```sql
-- @extension booleans

select customer_id, activebool from customer;

select staff_id, active from staff;
```

The blank line after the first comment block makes it the file's header, so it counts for both results.

### A chart of a pivot

```sql
-- @extension pivot | echarts open
-- @inputs pivot: rows=month, cols=staff_id, value=amount
-- @inputs echarts: kind=bar, x=month
select date_trunc('month', payment_date)::date as month, staff_id, amount
from payment;
```

The first extension turns the result into a table, and the next one draws that table. Up to four can stand in a row.

### A page of charts

```sql
-- @extension bar-chart as "By rating" open
-- @inputs label=rating, value=films
select rating, count(*) as films from film group by rating;

-- @extension bar-chart as "By length" beside
-- @inputs label=hours, value=films
select length / 60 as hours, count(*) as films from film group by 1 order by 1;
```

Run both, and each chart stands in its own result, one under the other. See the [dashboard of charts](/guide/script-application-charts#dashboard-of-charts).

## Behavior

- In a run with several results, `open` and `only` draw the view in the place of that result's rows, and `beside` next to them. The button with the bars in the result's header switches between the view, the rows and both.

- It applies JavaScript extensions only: those that change a result (formats, columns, views) and those that offer refactors in the editor. A query or command extension is run, not applied.
- The id is the extension's name in the Marketplace or in My Extensions. Completion lists the ones you have.
- An id you do not have is marked in the editor. The query still runs.
- `:<view>` chooses one view of an extension that has several; the first is used otherwise.
- `as` names the view's tab. A title with a comma, or one that ends in `open`, `only` or `beside`, is written in double quotes.
- Several extensions are several lines, or one line with commas. They add up.
- If the view needs answers, it asks; [`@inputs`](./inputs) writes them in the file.
- In `psql` the line is a comment.

## Related

- [`@inputs`](./inputs) - the view's answers
- [Result views](../guide/result-views)
- [All the extensions](https://plumesql.com/extensions/)
