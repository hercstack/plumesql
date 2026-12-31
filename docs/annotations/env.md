---
outline: [2, 3]
title: "@env"
description: "Set an environment variable for a command extension; the only place for the password."
---

# @env

Set an environment variable for the program.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | no |  |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | no |  |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
# @env <NAME>=<value>
```

One line for each variable. The value is everything after the first `=`.

## Examples

```text
# @description Back up this database, custom format
# @env PGPASSWORD={password}
# @env PGOPTIONS=-c statement_timeout=0
pg_dump --host={host} --port={port} --username={user} --no-password \
        --format=custom --dbname={db} --file={db}-{timestamp}.dump
```

## Behavior

- **`{password}` is allowed here and nowhere else.** The program gets it through its environment, so it is not in its arguments, in the terminal, in the shell history or in `ps`.
- Other placeholders and the file's own inputs can be used too.
- The program also has PlumeSQL's own environment.
- A line without `=` is reported.

## Related

- [`@args`](./args), [`@file`](./file), [`@var`](./var)
- [Writing command extensions](../guide/writing-command-extensions)
