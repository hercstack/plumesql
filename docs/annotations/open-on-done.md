---
outline: [2, 3]
title: "@open-on-done"
description: "Open a file after a command finished, whatever the outcome."
---

# @open-on-done

Open a file in PlumeSQL when the command finished, whether it worked or not.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | no |  |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | no |  |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
# @open-on-done <path>
```

## Examples

```text
# @env PGPASSWORD={password}
# @open-on-done {db}-check.log
psql --host={host} --port={port} --username={user} --dbname={db} --no-password \
     --log-file={db}-check.log --command="analyze verbose"
```

## Behavior

- If the file does not exist, nothing opens and nothing is reported.
- It cannot stand with [`@open-on-success`](./open-on-success) or [`@open-on-failure`](./open-on-failure). If it does, that is reported and the command does not run.

## Related

- [`@open-on-success`](./open-on-success), [`@open-on-failure`](./open-on-failure), [`@alert-on-done`](./alert-on-done)
