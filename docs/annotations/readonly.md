---
outline: [2, 3]
title: "@readonly"
description: "Run a file's statements read only, enforced by PostgreSQL."
---

# @readonly

Let this file change nothing. PostgreSQL enforces it.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | at the top of the file |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @readonly
```

## Examples

```sql
-- @readonly

select count(*) from rental;

delete from rental;  -- ERROR: cannot execute DELETE in a read-only transaction
```

## Behavior

- PlumeSQL sets `default_transaction_read_only` for the tab's session. The refusal is the server's own, so it also covers a function that writes.
- Adding the line works at once, even inside an open transaction. Removing it frees the session from the next transaction.
- A file can only be stricter than its connection. Without the line, a read-only connection stays read only.
- With [`@confirm-writes`](./confirm-writes) in the same file, `@readonly` wins.

::: info
In PostgreSQL, a read-only transaction may still write to temporary tables.
:::

## Related

- [`@noedit`](./noedit) - your buttons may change rows, the grid may not
- [`@confirm-writes`](./confirm-writes)
- [Safety and production](../guide/safety)
