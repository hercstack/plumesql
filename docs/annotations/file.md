---
outline: [2, 3]
title: "@file"
description: "Ask for a file before an extension runs."
---

# @file

Ask for a file of the workspace before the extension runs. Its path becomes `{name}`.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | no |  |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, or above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
# @file <name> ["<prompt>", "<default>"]
```

## Examples

```text
# @description Restore a backup into this database
# @file dump Pick the backup to restore
# @confirm "Restore", "Restore {dump} into {db}?"
# @env PGPASSWORD={password}
pg_restore --host={host} --port={port} --username={user} --no-password --dbname={db} {dump}
```

A picker over the workspace's files opens. After you pick one, the question names it, and then the command runs.

## Behavior

- Closing the picker runs nothing.
- `{name}` can be used in the command, in [`@env`](./env), in [`@confirm`](./confirm), and in the `@open-on-*` and `@alert-on-*` lines.
- The path is one argument of the command, so a space in it needs no quotes.
- Several `@file` lines ask in the order written, each with its own name. The name is shared with [`@dir`](./dir) and [`@var`](./var).
- With a default, the path is asked in the form with a **Browse** button, and may be left as it is.
- A plain script cannot use it: its SQL runs on the server, which does not see your files.

## Related

- [`@dir`](./dir) - ask for a folder
- [`@var`](./var) - ask for a typed value
- [Writing command extensions](../guide/writing-command-extensions)
