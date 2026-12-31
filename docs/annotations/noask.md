---
outline: [2, 3]
title: "@noask"
description: "Never open the input form, for scripts that must not stop."
---

# @noask

Never open the input form. The query runs, and its view draws, with what the file and the defaults give.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | above a statement, or in the file's header for all of them |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @noask
```

## Examples

```sql
-- @noask
-- @inputs $minutes=5
select pid, state, query
from pg_stat_activity
where query_start < now() - make_interval(mins => $minutes);
```

## Behavior

- **A parameter without a value stops the run.** The Console says which one. It is never sent as NULL without you knowing.
- A result view without an answer for an input opens with what it has.
- Above a query it is for that query; in the header for the whole file.
- Use it for a dashboard with [`@refresh`](./refresh) and for a script that runs on its own.

## Related

- [`@inputs`](./inputs), [`@ask`](./ask)
