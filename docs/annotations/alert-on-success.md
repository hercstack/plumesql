---
outline: [2, 3]
title: "@alert-on-success"
description: "Show a message after a command finished without an error."
---

# @alert-on-success

Show a message when the command finished with exit code 0.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | no |  |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | no |  |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
# @alert-on-success <text>
# @alert-on-success "<title>", "<text>"
```

## Examples

```text
# @description Back up this database, custom format
# @var dump={db}-{timestamp}.dump
# @env PGPASSWORD={password}
# @alert-on-success "Backup finished", "The dump is in {dump}, in the workspace."
pg_dump --host={host} --port={port} --username={user} --no-password \
        --format=custom --dbname={db} --file={dump}
```

## Behavior

- With one value, the title is the extension's name.
- Placeholders are filled in, in the title too.
- The run is written to the Console in any case.
- It can stand with [`@alert-on-failure`](./alert-on-failure), but not with [`@alert-on-done`](./alert-on-done).

## Related

- [`@alert-on-failure`](./alert-on-failure), [`@alert-on-done`](./alert-on-done), [`@open-on-success`](./open-on-success)
