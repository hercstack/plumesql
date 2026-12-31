---
outline: [2, 3]
title: "@for"
description: "Offer an extension on tables, functions, files, columns, values and other things."
---

# @for

Attach the extension to a kind of thing. It is then offered in that thing's menu and runs on it.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | no |  |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | its own | another meaning: `// @for global`, `workspace` or a script says which results it applies to |

## Syntax

```text
-- @for <type> [, <type> ...]
```

## Examples

### On every table

```sql
-- @description Size of the table and its indexes
-- @for table, materialized view
select pg_size_pretty(pg_table_size({object}::regclass)) as data,
       pg_size_pretty(pg_indexes_size({object}::regclass)) as indexes,
       pg_size_pretty(pg_total_relation_size({object}::regclass)) as total;
```

Right-click a table, and **Run** with the extension's name is in the menu.

### On a value

```sql
-- @description This JSON, formatted
-- @for value(json, jsonb)
select jsonb_pretty({value}::jsonb) as formatted;
```

It is offered on every cell of a `json` or `jsonb` column.

## Database objects

| Word | Reaches |
|---|---|
| `table`, `view`, `materialized view`, `foreign table` | that kind |
| `relation` | all of the above |
| `function`, `procedure`, `aggregate` | that kind |
| `routine` | all three |
| `schema`, `sequence`, `index`, `trigger`, `constraint`, `policy`, `rule`, `type`, `enum`, `range`, `domain`, `statistics` | that kind |
| `extension`, `role`, `publication`, `server`, `foreign data wrapper`, `event trigger` | that kind |
| `hypertable`, `continuous aggregate` | TimescaleDB's |
| `distributed table`, `reference table` | Citus's |

`table` also reaches a hypertable and a distributed table; `hypertable` reaches only hypertables.

## Other things

| Word | Offered on | `{name}` | `{object}` |
|---|---|---|---|
| `connection` | a connection; the extension runs on it | its name | its name |
| `file`, `directory` | a file, a folder | its name | its full path |
| `column` | a column of a result that comes from one table; `{column}` is its name | the table | the table, quoted |
| `column(<type>, ...)` | the same, for these types only | the table | the table, quoted |
| `value(<type>, ...)` | a cell of these types; `{value}` is its value | the table, or empty | the table, or empty |
| `statement` | a statement of a script; `{statement}` is its text | its first words | its text |
| `my extension` | an extension of your own | its id | its id |

## Placeholders

| Placeholder | For a database object |
|---|---|
| `{schema}` | its schema; empty for a role or an extension |
| `{name}` | its name, exactly as in the catalog |
| `{object}` | its full name, quoted for SQL; a function has its argument list |
| `{type}` | its type word |

In SQL they are bound parameters, so cast what you need: `{object}::regclass`, `{object}::regprocedure`.

## Behavior

- Several `@for` lines add up.
- A type is compared without its modifier: `numeric` also matches `numeric(8,2)`. An array is a type of its own: `integer[]`.
- A NULL cell offers no `value` extension, and a command extension cannot use `value`.
- A word that is not in the lists is reported.
- An extension that uses `{object}` and has no `@for` is reported, because nothing would fill it in.

## Related

- [`@toolbar`](./toolbar) - with the place `results`, a button on the result
- [Writing query extensions](../guide/writing-query-extensions)
