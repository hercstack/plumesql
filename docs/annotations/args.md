---
outline: [2, 3]
title: "@args"
description: "Let the person who runs a command extension add arguments."
---

# @args

Allow arguments after the extension's name, as for any program.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | no |  |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | no |  |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
# @args
```

It takes no value.

## Examples

```text
# @description An interactive psql on this connection
# @args
# @env PGPASSWORD={password}
psql --host={host} --port={port} --username={user} --dbname={db} --no-password
```

In PlumeSQL's terminal:

```bash
pl psql --csv -c "select 1"
```

The three arguments are added after the file's own. **Run with Arguments** in the menu does the same.

## Behavior

- Without `@args`, an extension that is given arguments does not run.
- They are added as you write them. A `{` in them is a `{`, not a placeholder.
- For `psql`, `pg_dump`, `pg_restore` and `pg_dumpall`, every option is checked first:
  - an option that chooses another connection is refused (`--host`, `--dbname`, a connection string), because the extension runs on the connection you run it on;
  - what could show the password or start a shell is refused, such as `psql -f`, `\!` or an output that starts with `|`;
  - when a program gives the arguments and not you, one that runs SQL, writes a file or is not known is asked about first.
- A refusal names the argument and says why.

## Related

- [`@env`](./env)
- [The command line](../guide/command-line), [psql](../guide/psql)
