---
outline: [2, 3]
title: "@refresh"
description: "Run a query extension again on a timer while you look at it."
---

# @refresh

Run the query again every few seconds.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | no |  |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @refresh <interval>
```

The interval is written as PostgreSQL writes it: `3s`, `30 seconds`, `5min`, `1h`. A number alone is seconds.

## Examples

```sql
-- @description Longest running statements
-- @refresh 5s
-- @hide pid
select pid, now() - query_start as running, query
from pg_stat_activity
where state <> 'idle' and pid <> pg_backend_pid()
order by running desc;

-- @button Cancel
-- @confirm "Cancel it?", "Cancel the query of backend $pid?"
select pg_cancel_backend($pid);
```

## Behavior

- It runs only while its tab is the one you see. A hidden tab asks the server nothing.
- The shortest interval is one second. A shorter one, or one that cannot be read, is reported, and there is no timer.
- A [`@confirm`](./confirm) is asked when you start it, not on every refresh.
- After an [`@open`](./open), the step on screen is refreshed.

## Related

- [`@noask`](./noask) - never stop at a form
- [Writing query extensions](../guide/writing-query-extensions)
