---
outline: [2, 3]
title: "@open-on-success"
description: "Open a file after a command finished without an error."
---

# @open-on-success

Open a file in PlumeSQL when the command finished with exit code 0.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | no |  |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | no |  |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
# @open-on-success <path>
```

## Examples

```text
# @description The schema of this database, as SQL
# @var file={db}-{date}.sql
# @env PGPASSWORD={password}
# @open-on-success {file}
pg_dump --host={host} --port={port} --username={user} --no-password \
        --schema-only --dbname={db} --file={file}
```

## Behavior

- The path starts in the workspace, unless it is a full path. It may hold placeholders.
- If the file is not there, that is reported: the command succeeded and did not write what it promised.
- It can stand with [`@open-on-failure`](./open-on-failure), but not with [`@open-on-done`](./open-on-done).

## Related

- [`@open-on-failure`](./open-on-failure), [`@open-on-done`](./open-on-done), [`@alert-on-success`](./alert-on-success)
