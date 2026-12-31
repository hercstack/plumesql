---
outline: [2, 3]
title: "@alert-on-failure"
description: "Show your own message after a command failed."
---

# @alert-on-failure

Show a message when the command finished with an exit code other than 0.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | no |  |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | no |  |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
# @alert-on-failure <text>
# @alert-on-failure "<title>", "<text>"
```

## Examples

```text
# @file dump Pick the backup to restore
# @env PGPASSWORD={password}
# @alert-on-failure "The restore failed", "{db} may hold a part of {dump}. The terminal says what went wrong."
pg_restore --host={host} --port={port} --username={user} --no-password --dbname={db} {dump}
```

## Behavior

- It is your message, not the error. The program's output and its exit code stay in the terminal.
- It can stand with [`@alert-on-success`](./alert-on-success), but not with [`@alert-on-done`](./alert-on-done).

## Related

- [`@alert-on-success`](./alert-on-success), [`@alert-on-done`](./alert-on-done), [`@open-on-failure`](./open-on-failure)
