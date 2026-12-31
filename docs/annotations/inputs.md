---
outline: [2, 3]
title: "@inputs"
description: "Answer a query's parameters and a result view's inputs in the file."
---

# @inputs

Write the answers in the file: the query's parameters, the inputs of a chart or another result view, and those of an extension's formatting rules. Then nothing is asked.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | above a statement, or in the file's header for all of them |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @inputs <key>=<value> [, <key>=<value> ...]
-- @inputs <extension>: <key>=<value> [, ...]
```

## Examples

### Parameters

```sql
-- @inputs $1=2, $2='2022-07-01'
select count(*)
from rental r
join inventory i on i.inventory_id = r.inventory_id
where i.store_id = $1 and r.rental_date > $2;
```

The key is the parameter as the query writes it: `$1`, `$since`, `:since` or `{since}`.

### A chart that draws at once

```sql
-- @extension bar-chart open
-- @inputs label=country, value=customers, top=15
select co.country, count(*) as customers
from customer c
join address a on a.address_id = c.address_id
join city ci on ci.city_id = a.city_id
join country co on co.country_id = ci.country_id
group by co.country
order by customers desc;
```

### Two extensions with the same key

```sql
-- @extension pivot | echarts open
-- @inputs pivot: rows=month, cols=staff_id, value=amount
-- @inputs echarts: kind=bar, x=month
select date_trunc('month', payment_date)::date as month, staff_id, amount
from payment;
```

## Writing a value

| Written | Is |
|---|---|
| `42`, `true`, `rental_date` | the text up to the next `key=`, without the spaces around it |
| `a,b` | a list, no quotes needed |
| `'text'` | a text; it may hold commas, `=` and spaces, and `''` is one quote |
| `E'line 1\nline 2'` | a text with a line break; also `\t`, `\\`, `\'` |
| `NULL` | no value: a parameter is NULL, a view uses its default |
| `'NULL'` | the text NULL |

## Behavior

- Several lines add up. A later line wins for the same key.
- Directly above a query, the line is for that query. In the file's header, for every query of the file.
- An answer you give in the form or in the view still wins over the file.
- A key that nothing reads is ignored.
- A line that is not finished answers nothing.

## Related

- [`@ask`](./ask) - ask anyway, with these filled in
- [`@noask`](./noask) - never ask
- [`@extension`](./extension) - the view these answer
- [Result views](../guide/result-views), [Parameters](../guide/parameters)
