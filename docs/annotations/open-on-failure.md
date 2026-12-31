---
outline: [2, 3]
title: "@open-on-failure"
description: "Open a file, such as a log, after a command failed."
---

# @open-on-failure

Open a file in PlumeSQL when the command finished with an exit code other than 0.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | no |  |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | no |  |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
# @open-on-failure <path>
```

## Examples

```text
# @file script Pick the SQL file to run
# @env PGPASSWORD={password}
# @open-on-failure run.log
psql --host={host} --port={port} --username={user} --dbname={db} --no-password \
     --set=ON_ERROR_STOP=1 --log-file=run.log --file={script}
```

## Behavior

- The path is read as for [`@open-on-success`](./open-on-success), and the two can stand together, each with its own file.
- The program's own output stays in the terminal.

## Related

- [`@open-on-success`](./open-on-success), [`@open-on-done`](./open-on-done), [`@alert-on-failure`](./alert-on-failure)
