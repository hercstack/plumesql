---
outline: [2, 3]
title: "@include"
description: "Run another script's statements where the line stands."
---

# @include

Run the statements of another file here, as if they were written here.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | on its own, between two statements |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | no |  |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @include <path> [<key>=<value> [, <key>=<value> ...]]
```

## Examples

### The same query on two databases

```sql
-- @connection Pagila staging
-- @include top-films.sql $store=1

-- @connection Pagila production
-- @include top-films.sql $store=1
```

`top-films.sql`:

```sql
-- @inputs $store=2
select f.title, count(*) as rentals
from rental r
join inventory i on i.inventory_id = r.inventory_id
join film f on f.film_id = i.film_id
where i.store_id = $store
group by f.title
order by rentals desc
limit 10;
```

The value on the include line wins. The file's own `@inputs` is its default, for when the line gives none.

## The path

| Written | Starts in |
|---|---|
| `readings.sql`, `../shared/readings.sql` | the folder of this file |
| `~files/reports/top.sql` | the workspace's files |
| `~scripts/top.sql` | Global Files that belong to this workspace |
| `~global/top.sql` | Global Files |
| `"top 10.sql"` | a path with a space, in double quotes |

A path cannot leave the place it starts in, and it names a `.sql` file.

## Behavior

- The line stands on its own between two statements.
- The file is read again on every run. Your script does not change.
- Values are written as for [`@inputs`](./inputs) and travel as parameters. They answer that file's statements and the files it includes.
- This script's own `@inputs` do not reach the included file. A parameter nothing answers stops the run before the first statement; no form opens.
- An included file can include others. A file that includes itself is refused, and the message shows the chain.
- An included file cannot name a connection. It runs on the connection of the section it stands in.
- [`@readonly`](./readonly) and [`@confirm-writes`](./confirm-writes) of this script count for the included statements too.
- The included file's [buttons](./button) do not run and are not shown.
- An error names the included file and its line.
- Extensions cannot use it.

## Related

- [`@connection`](./connection)
- [Running scripts](../guide/running-scripts)
