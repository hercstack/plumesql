---
outline: [2, 3]
title: "@connection"
description: "Name the connection a script, a part of it, or an extension runs on."
---

# @connection

Say where the SQL runs.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | in the file's header, or on its own between two statements |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @connection <name>
-- @connection <id>
-- @connection postgres://<user>:${<VARIABLE>}@<host>:<port>/<database>
```

## Examples

### A script that always runs on one database

```sql
-- @connection Pagila staging

select count(*) from rental;
```

The tab runs there, and no other connection can be picked while the line stands.

### One script, two databases

<TourVideo name="annotations-connections" />

```sql
-- @connection Pagila staging
select count(*) as rentals from rental;

-- @connection Pagila production
select count(*) as rentals from rental;
```

Each line starts a section that lasts until the next one. One run goes through both, in order, and every result names its connection.

### A connection URL

```sql
-- @connection postgres://app:${APP_PASSWORD}@127.0.0.1:5432/orders
select * from orders limit 20;
```

`${APP_PASSWORD}` is read from the workspace's `.env` files, then from the environment. Save the script first: a URL works only in a file.

## Behavior

- A name is compared without regard to case. If several connections share it, the first in the tree is used, and the Console offers to write its ID instead. **Copy Connection ID** on the connection gives the ID.
- A name nothing matches stops the run before anything runs.
- In a script, a line between two statements starts a section. A line inside a statement is an ordinary comment.
- All the lines of a run are checked first. If a statement fails, the sections after it do not run; what ran before stays.
- Each connection keeps its own session, so a transaction you left open in one section is still open when you come back to it.
- An extension runs on one connection: only the line in its header counts.

::: info Passwords in a URL
A value from your environment is never sent to a host that the file itself names, unless it is this machine. A file you got from somebody else cannot send your secrets away. A password written directly in the URL is masked wherever PlumeSQL shows the line, but it is still in the file: use a variable.
:::

## Related

- [`@include`](./include) - run the same file on several connections
- [Connections](../guide/connections)
- [Running scripts](../guide/running-scripts)
