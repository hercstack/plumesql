---
outline: [2, 3]
title: "@face"
description: "What a click on an extension's row opens, its file or its result."
---

# @face

Choose what a click on the extension's row opens.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | no |  |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @face source | result
```

| Value | A click opens |
|---|---|
| `source` | the file. This is the default |
| `result` | the result; for a command extension, it runs the program |

## Examples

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

- It is only about the click on the row. **Run Extension**, **View Source** and a toolbar button do what they say.
- A command extension with `@face result` starts a program on a single click, so give it a [`@confirm`](./confirm).

## Related

- [`@toolbar`](./toolbar), [`@refresh`](./refresh)
