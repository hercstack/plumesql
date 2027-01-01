---
outline: [2, 3]
title: "@help"
description: "An explanation beside one input of a form."
---

# @help

Explain one input of the form.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | above a statement or a button's statement, or in the file's header |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, or above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @help <name> <text>
```

## Examples

```sql
-- @var {ram_gb} "Memory for PostgreSQL, GB (0: not known)", "0"
-- @help {ram_gb} The memory PostgreSQL may use: the machine's, or the container's limit.
-- @help {ram_gb} Leave 0 to skip the settings that depend on it.
select name, setting, unit
from pg_settings
where name in ('shared_buffers', 'effective_cache_size') and {ram_gb}::int >= 0;
```

The field's label gets a **?**. Point at it to read the text, or click it to open the text under the field.

## Behavior

- Several lines for one input are joined into one text, in the order written.
- The name is an input asked with [`@var`](./var), [`@file`](./file) or [`@dir`](./dir). Without one, `@help` declares the input itself, as `@var` would.
- In a script the name is the parameter's, with its mark (`$ram_gb`, `{ram_gb}`) or without it.
- A command extension accepts the line, but its form does not show the text. Put the explanation in the prompt of `@var`.
- Placeholders are filled in as text.
- A line without a text is reported.

## Related

- [`@var`](./var), [`@choices`](./choices), [`@pick`](./pick)
