---
outline: [2, 3]
title: "@confirm-writes"
description: "Ask before every run of a file that changes data or structure."
---

# @confirm-writes

Ask before every run from this file that changes data or structure.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | at the top of the file |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @confirm-writes
```

## Examples

```sql
-- @confirm-writes

select * from film where rental_rate = 0;

update film set rental_rate = 0.99 where rental_rate = 0;
```

The `select` runs at once. The `update` asks first.

## Behavior

- It asks once per run, not once per statement.
- It works as if the connection's production guard were set to ask for both data and structure.
- A file can only be stricter than its connection, never less strict.

## Related

- [`@readonly`](./readonly) - allow no change at all
- [`@confirm`](./confirm) - your own question, on one statement
- [Safety and production](../guide/safety)
