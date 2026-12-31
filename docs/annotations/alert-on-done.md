---
outline: [2, 3]
title: "@alert-on-done"
description: "Show a message after a command finished, whatever the outcome."
---

# @alert-on-done

Show a message when the command finished, whether it worked or not.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | no |  |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | no |  |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
# @alert-on-done <text>
# @alert-on-done "<title>", "<text>"
```

## Examples

```text
# @env PGPASSWORD={password}
# @alert-on-done Vacuum of {db} is done. See the terminal for its output.
vacuumdb --host={host} --port={port} --username={user} --no-password --analyze {db}
```

## Behavior

- It cannot stand with [`@alert-on-success`](./alert-on-success) or [`@alert-on-failure`](./alert-on-failure). If it does, that is reported and the command does not run.

## Related

- [`@alert-on-success`](./alert-on-success), [`@alert-on-failure`](./alert-on-failure), [`@open-on-done`](./open-on-done)
