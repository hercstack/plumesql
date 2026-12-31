---
outline: [2, 3]
title: "@inline"
description: "Write a value into the statement's text, quoted by the server, for statements that take no parameters."
---

# @inline

Write a value into the text of the statement instead of sending it as a parameter. You need it for statements where PostgreSQL accepts no parameters, such as `alter system`, `vacuum`, `reindex` and `grant`.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | above the statement or the button's statement that uses the value |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, or above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @inline <name> literal | identifier | list
```

The name is a `$column` of the clicked row or a `{placeholder}`, written without its `$` or braces.

| Kind | Written as | NULL |
|---|---|---|
| `literal` | a quoted value: `'10s'` | the keyword `NULL` |
| `identifier` | a quoted name: `"Order Items"` | refused |
| `list` | a list of quoted values: `'a', 'b'` | refused |

## Examples

### A name

```sql
select n.nspname as schema, c.relname as name, s.n_dead_tup
from pg_stat_user_tables s
join pg_class c on c.oid = s.relid
join pg_namespace n on n.oid = c.relnamespace
order by s.n_dead_tup desc;

-- @button Vacuum
-- @inline schema identifier
-- @inline name identifier
vacuum analyze $schema.$name;
```

### A list setting

```sql
-- @button Apply
-- @inline setting identifier
-- @inline suggested list
alter system set $setting = $suggested;
```

A setting such as `shared_preload_libraries` holds a list. As one quoted value, `'a, b'` would name one library that does not exist, and the server would not start. `list` writes `'a', 'b'`. A value with neither a comma nor a double quote comes out exactly as with `literal`, so `list` is safe for any setting.

## Behavior

- The server does the quoting, on the same connection, before the statement runs. PlumeSQL never quotes a value itself.
- Everything not named by an `@inline` is still sent as a parameter. That is the better way; use `@inline` only where the statement does not accept one.
- A name the statement does not use is reported and ignored.
- The same name with two kinds is reported, and the first kind counts.
- With `list`, an empty element (`a,,b`) or an unclosed double quote stops the run with a message.
- `{password}` is never written into SQL.

## Related

- [`@button`](./button)
- [`@var`](./var) - values asked in a form
