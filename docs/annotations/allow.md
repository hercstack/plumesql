---
outline: [2, 3]
title: "@allow"
description: "Quiet a check, or an error code, where what it marks is meant."
---

# @allow

Tell the editor that what a check marks is meant.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | above a statement, or in the file's header for all of them |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @allow <check> [, <check> ...]
-- @allow <SQLSTATE>
```

## Examples

### One check, one statement

```sql
-- @allow join-repeats
select c.first_name, r.rental_date
from customer c
join rental r on r.customer_id = c.customer_id;
```

### A table that does not exist yet

```sql
-- @allow 42P01
select * from staging_orders;
```

Another script creates the table, so the server's "does not exist" is not useful here.

### A check of an extension

```sql
-- @allow naming-checks/case
create table "Orders" (id bigint primary key);
```

## The checks

| Check | Marks |
|---|---|
| `join-repeats` | a join that may repeat the rows before it, and totals over repeated rows |
| `null-comparison` | `= NULL`, `not in` with a NULL, and other comparisons NULL defeats |
| `missing-comma` | an alias that reads like a forgotten comma |
| `missing-semicolon` | two statements with no semicolon between them |
| `setting` | a server setting that does not exist, or cannot be changed there |
| `json-update` | a change of one key that writes the whole JSON document again |
| `security-definer` | a `security definer` function without a pinned `search_path`, or that everybody may run |
| `volatility` | a function whose declared volatility does not fit its body |
| `outer-column` | a subquery's column that comes from the outer query |
| `left-join-undone` | a `where` condition that turns a `left join` into a `join` |
| `join-condition` | tables with no condition between them |
| `insert-order` | `insert ... select` values that land in another column than their name says |
| `ddl-locks` | DDL that blocks readers or writers while it works |
| `null-concat` | `\|\|` with a column that can be NULL |
| `window-frame` | a window whose frame gives another number than you expect |
| `window-order` | a window function whose order is missing or not certain |
| `atomic-body` | an SQL function that could be written with `begin atomic` |
| `search-path` | a table name that more than one schema on the search path has |

[Checks](../guide/checks) explains each one, with its fix and its setting.

## Behavior

- Above a statement it is for that statement; in the file's header for the whole file. Several lines add up.
- Only the mark goes away. What runs, and how, stays the same.
- An error code quiets what the server says when it checks the text without running it. An error of a real run is always shown.
- A name that is no check is reported.
- **Quick Fix** on a mark can write the line for you.

## Related

- [Checks](../guide/checks)
- [`@parse`](./parse) - where the server's checking is shown
