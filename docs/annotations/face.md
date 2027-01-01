---
outline: [2, 3]
title: "@face"
description: "What a click on the file opens: its SQL, or its fields and its result."
---

# @face

Choose what a click on the file opens. In a script it makes a small application: fields and a result, no SQL.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | at the top of the file |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @face source | result | run
```

| Value | A click opens |
|---|---|
| `source` | the file's text. This is the default |
| `result` | a script: its fields and **Run**, above the result. A query extension: its result. A command extension: it runs the program |
| `run` | scripts only: as `result`, and it runs as it opens, once you allow it |

## Examples

```sql
-- @description Customers by name
-- @face result
-- @var search "Name contains", ""
select customer_id, first_name, last_name
from customer
where last_name ilike '%' || $search || '%'
order by last_name;
```

An extension that is a dashboard:

```sql
-- @description Connections by state
-- @face result
-- @refresh 5s
select state, count(*)
from pg_stat_activity
group by state
order by 2 desc;
```

## Behavior

- In a script, **Result** and **SQL** on the toolbar switch between the two.
- `run` asks before the first time. **Show SQL** opens the script's text to read first, and **Result** then asks again. Your yes is for that text: after any change it asks again, with **Show changes**.
- Even when allowed, a script waits for **Run** when it could change something, on the [Production group](/guide/safety#the-production-group), when a needed field is empty and after a restart.
- In a script, **Run** first asks to install each Marketplace extension that an [`@extension`](./extension) line names and you do not have. It asks once for each.
- In an extension it is only about the click on the row. **Run Extension**, **View Source** and a toolbar button do what they say.
- A command extension with `@face result` starts a program on a single click, so give it a [`@confirm`](./confirm).

## Related

- [A script as an application](/guide/script-applications)
- [`@remember`](./remember) - open the fields with their last values
- [`@toolbar`](./toolbar), [`@link`](./link), [`@var`](./var)
