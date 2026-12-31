---
outline: [2, 3]
title: "@confirm"
description: "Ask a question before a statement, a button or an extension runs."
---

# @confirm

Ask before running.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | above a statement or a button's statement, or in the file's header |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, or above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @confirm <question>
-- @confirm "<title>", "<question>"
```

With one value the dialog's title is the name of the action or of the button. With two quoted values, the first is the title.

## Examples

### On a button

```sql
select film_id, title, rental_rate from film order by title;

-- @button Raise price
-- @confirm "Raise the price?", "$title goes from $rental_rate to one more."
update film set rental_rate = rental_rate + 1 where film_id = $film_id;
```

`$title` and `$rental_rate` are filled in from the clicked row. A NULL reads as `NULL`.

### On a statement in a script

```sql
-- @confirm Refresh the rentals by category? Readers wait until it is done.
refresh materialized view rental_by_category;
```

### In a command extension

```text
# @file dump Pick the backup to restore
# @confirm "Restore", "Restore {dump} into {db}?"
# @env PGPASSWORD={password}
pg_restore --host={host} --port={port} --username={user} --no-password --dbname={db} {dump}
```

## Behavior

- If you say no, nothing runs and nothing changes.
- Above a button it asks on the click.
- In a script, all questions of a run are asked before its first statement. One no, and none of the statements run. The same question is asked once.
- In a script's header, set apart from the first statement by a blank line, it is asked once for each run, whichever statement you run.
- In an extension's header it asks every time you start the extension. A [`@refresh`](./refresh) timer does not ask again.
- The question is a message, not SQL: values are filled in as text. `{password}` is never filled in.

## Related

- [`@confirm-writes`](./confirm-writes) - ask before every change this file makes
- [`@readonly`](./readonly) - allow no change at all
- [Safety and production](../guide/safety)
