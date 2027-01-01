---
outline: [2, 3]
title: "Query and Command Extensions"
description: "Reference of the two PlumeSQL extension files that run something: headers, annotations, buttons, inputs, placeholders, row references, running, and limits."
---

# Query and Command Extensions

This page is the reference for the two kinds of extension that run something. A **query extension** runs SQL and shows the rows. A **command extension** runs a program in a terminal. To learn how to write one, start with [Writing query extensions](../guide/writing-query-extensions) or [Writing command extensions](../guide/writing-command-extensions).

## The two files

| | Query extension | Command extension |
|---|---|---|
| File name | `<id>.plumesql.sql` | `<id>.plumesql.run` |
| Contains | SQL statements | One command line |
| Comment | `--` | `#` |
| Runs | On your connection | In a terminal on your computer |
| Shows | Rows, with buttons on them | The output of the program |
| Values go in as | Bound parameters | Whole arguments of the program |

Both are plain text in UTF-8. PlumeSQL runs them from **My Extensions** and from the installed extensions. A file with such a name in your workspace is an ordinary file.

### A query extension

```sql
-- @description Films that were never rented
-- @hide film_id
select f.film_id, f.title, f.rental_rate
from public.film f
where not exists (
    select from public.inventory i
    join public.rental r on r.inventory_id = i.inventory_id
    where i.film_id = f.film_id
)
order by f.title;

-- @button Lower the price
-- @confirm "Lower the price?", "$title goes from $rental_rate to half of it."
update public.film
set rental_rate = round(rental_rate / 2, 2)
where film_id = $film_id;
```

The first statement is the query. Every later statement is a button, and needs `@button` or `@open` in its header.

### A command extension

```bash
# @description Back up the structure of this database
# @var file={db}-structure-{date}.sql
# @env PGPASSWORD={password}
# @open-on-success {file}
pg_dump --host={host} --port={port} --username={user} --dbname={db} \
        --no-password --schema-only --file={file}
```

A `\` at the end of a line continues the command. No comment may stand between the continued lines.

## Headers

The comment directly above a statement or a command is its header. Annotations in it belong to that statement only.

- An annotation starts with `@` at the beginning of a comment line. Its value is the rest of the line.
- Names can be written in any case: `@Button` is `@button`.
- Values have no quotes, except the forms with two parts: `"title", "text"` in `@confirm` and the alerts, and `"prompt", "default"` in `@var`, `@file` and `@dir`.
- Other text in the comment is an ordinary comment. A line such as `-- - @refresh 5s` is off.
- `@name: text`, with a colon after the name, is a tag and not an annotation.
- An unknown annotation is an error in these files. PlumeSQL marks it and names the closest one it knows.

### When a line is written twice

| Annotation | Result |
|---|---|
| `@hide`, `@for`, `@extension`, `@inputs`, `@format`, `@computed`, `@env` | The lines add up |
| `@help` for the same input | The texts are joined |
| `@button`, `@open`, `@on`, `@at` | One for each button |
| Most others | The last one counts |

## Annotations in both kinds

| Annotation | What it does |
|---|---|
| [`@description`](../annotations/description) | One line that says what it shows or does |
| [`@toolbar`](../annotations/toolbar) | Gives it a toolbar button |
| [`@color`](../annotations/color) | A color for its marks: `blue`, `cyan`, `teal`, `green`, `olive`, `amber`, `orange`, `red`, `pink` or `lavender` |
| [`@face`](../annotations/face) | What a click on the file opens: `result` or `source` |
| [`@connection`](../annotations/connection) | The connection it always runs on |
| [`@for`](../annotations/for) | The kind of object it belongs to |
| [`@var`](../annotations/var) | Asks for a value, or defines one |
| [`@file`](../annotations/file) | Asks for a file |
| [`@dir`](../annotations/dir) | Asks for a directory |
| [`@pick`](../annotations/pick) | Fills an input's list from a query or a table |
| [`@choices`](../annotations/choices) | Fills an input's list with fixed values |
| [`@help`](../annotations/help) | Explains an input |
| [`@confirm`](../annotations/confirm) | Asks before it runs |

## Annotations of a query extension

### For the query

| Annotation | What it does |
|---|---|
| [`@refresh`](../annotations/refresh) | Runs the query again on a timer |
| [`@hide`](../annotations/hide) | Hides columns that only the buttons need |
| [`@noedit`](../annotations/noedit) | Leaves changes to the buttons: the grid edits no row |
| [`@extension`](../annotations/extension) | Applies a chart, a table view or formats to the rows |
| [`@inputs`](../annotations/inputs) | Answers the inputs of that extension |
| [`@ask`](../annotations/ask), [`@noask`](../annotations/noask) | Always or never open the view's form first |
| [`@format`](../annotations/format) | Formats columns |
| [`@computed`](../annotations/computed) | Adds a column |

[`@include`](../annotations/include) is an error here. It works in scripts only.

The annotations for the editor work here too: [`@readonly`](../annotations/readonly), [`@confirm-writes`](../annotations/confirm-writes), [`@allow`](../annotations/allow), [`@parse`](../annotations/parse) and the four [`@format-...`](../annotations/format-keywords) lines.

### For a button

| Annotation | What it does |
|---|---|
| [`@button`](../annotations/button) | Makes the statement a button that does something |
| [`@open`](../annotations/open) | Makes it a button that opens another list of rows |
| [`@on`](../annotations/on) | Puts the button on a column of the result |
| [`@at`](../annotations/at) | Puts the button's own column at `start`, `end`, `before` or `after` a column |
| [`@inline`](../annotations/inline) | Writes a value into the text, for statements that take no parameters |

These rules apply:

- A statement has `@button` or `@open`, not both.
- `@on` and `@at` cannot be used together.
- One column can carry one button.
- `@on` on a cell with `null` shows no button. When the result does not have the column, the button gets a column of its own. `@on` a column that `@hide` hides is an error.
- A button can have its own `@confirm`, `@var`, `@file`, `@dir`, `@pick`, `@choices`, `@help` and `@inline`. The other annotations belong to the first header.

`@row-action` and `@action` are older names of `@button`, and `@desc` is a short name of `@description`.

## Annotations of a command extension

| Annotation | What it does |
|---|---|
| [`@env`](../annotations/env) | Sets an environment variable of the program |
| [`@args`](../annotations/args) | Accepts more options from whoever runs it |
| [`@open-on-success`](../annotations/open-on-success) | Opens a file when the exit code is 0 |
| [`@open-on-failure`](../annotations/open-on-failure) | Opens a file for any other exit code |
| [`@open-on-done`](../annotations/open-on-done) | Opens a file in both cases, if it exists |
| [`@alert-on-success`](../annotations/alert-on-success) | Shows a message when the exit code is 0 |
| [`@alert-on-failure`](../annotations/alert-on-failure) | Shows a message for any other exit code |
| [`@alert-on-done`](../annotations/alert-on-done) | Shows a message in both cases |

The `-on-done` form cannot be combined with the other two of its family. A relative path in the `@open-on-...` lines starts at the workspace.

## Values of the row: `$column`

In the statement of a button, `$film_id` is the value of the column `film_id` in the clicked row.

- It is sent as a parameter. It is never pasted into the SQL.
- It works for hidden columns too.
- Inside a string, a comment or a dollar-quoted body it is left alone.
- In the text of `@confirm` the value is written into the message. A `null` reads `NULL`.
- As the default of an input, `@var rate "New rate", "$rental_rate"` starts the form with the value of the row.
- A handwritten `$1` in a button is an error.

## Values from PlumeSQL: `{name}`

### Connection

| Placeholder | Value |
|---|---|
| `{host}` | The host of the connection. In a command through an SSH tunnel, `127.0.0.1`, where the tunnel starts. |
| `{port}` | The port of the connection. In a command through an SSH tunnel, the tunnel's port on this machine. |
| `{db}` | The database |
| `{user}` | The user it connects as |
| `{password}` | The password. Only in [`@env`](../annotations/env), so the program gets it through its environment and never through its arguments. |
| `{sslmode}` | The SSL mode, empty when none is set |
| `{conn}` | The name of the connection |
| `{server}` | The major version of the server, such as `17` |

### Date and time

| Placeholder | Value |
|---|---|
| `{date}` | The date, such as `2026-08-07` |
| `{time}` | The time, such as `14-05-09`. It has dashes because it is often part of a file name. |
| `{timestamp}` | The date and the time, such as `2026-08-07_14-05-09` |
| `{year}` | The year, such as `2026` |
| `{month}` | The month, two digits, such as `08` |
| `{day}` | The day of the month, two digits, such as `07` |
| `{hour}` | The hour, two digits, from `00` to `23` |
| `{minute}` | The minute, two digits |
| `{second}` | The second, two digits |

### Object

These need a [`@for`](#attach-to-an-object) line.

| Placeholder | Value |
|---|---|
| `{schema}` | The schema of the object the extension was opened on. Empty for a role or an extension. |
| `{name}` | The name of the object as it is in the catalog |
| `{object}` | The full name of the object, quoted for SQL. A routine has its argument types. |
| `{type}` | The kind of the object, such as `table` |
| `{column}` | The column, with `@for column` and `@for value` |
| `{value}` | The value of the cell, with `@for value` |
| `{statement}` | The text of the statement, with `@for statement` |

### Other

| Placeholder | Value |
|---|---|
| `{mine}` | The folder of **My Extensions** |

### Where braces are read

- **In SQL**, a placeholder becomes a bound parameter. Braces in a string, a comment or a JSON text are left alone.
- **In a command**, a placeholder becomes part of one argument. It never splits into two.
- **In messages and file paths**, it is written in as text.
- Replacing happens once. A value that has braces in it is not read again.
- An unknown name is an error on its line.

`{password}` anywhere but in `@env` is refused. The password never appears in a command line, in SQL, in a message or in the Console.

## Inputs

An input is a value the user gives before the extension runs. `@var`, `@file` and `@dir` declare it, and `{name}` uses it.

```sql
-- @description Rentals of one store in a period
-- @var store "Store"
-- @pick store select store_id as store, address_id from public.store order by 1
-- @var since "From", "2022-06-01"
-- @var state "State", "all"
-- @choices state all, open = not returned yet, returned
-- @help since The first day, as YYYY-MM-DD
select r.rental_id, r.rental_date, r.return_date
from public.rental r
join public.inventory i on i.inventory_id = r.inventory_id
where i.store_id = {store}
  and r.rental_date >= {since}
  and ({state} = 'all' or ({state} = 'open') = (r.return_date is null))
order by r.rental_date;
```

| Form | Meaning |
|---|---|
| `@var name "Prompt"` | Asks. A value is required. |
| `@var name "Prompt", "default"` | Asks, with a value filled in |
| `@var name "Prompt", ""` | Asks. It may stay empty. |
| `@var name=value` | Does not ask. `name` is a short name for the value. |

- One form asks for all inputs, in the order they are written. It opens before `@confirm`.
- Closing the form runs nothing.
- Each header has its own inputs. A button does not see those of the first query.
- `@choices` needs two or more values and accepts only those. It cannot be combined with `@pick` for the same input.
- A `@pick` query cannot use another input. In a button, it can use `$column`.
- `{password}` cannot be used in `@var`.
- In the first query, `$name`, `:name` and `$1` are also read as inputs, as in a [script](../guide/parameters).

## Attach to an object

`@for` puts the extension in the menu of a kind of thing, and fills the [object placeholders](#object). Several kinds are separated by commas.

| Group | Words |
|---|---|
| Relations | `table`, `view`, `materialized view`, `foreign table`, or `relation` for all |
| Routines | `function`, `procedure`, `aggregate`, or `routine` for all |
| Parts of a table | `index`, `trigger`, `constraint`, `policy`, `rule`, `statistics` |
| Types | `type`, `enum`, `range`, `domain` |
| Other objects | `schema`, `sequence`, `extension`, `role`, `publication`, `server`, `foreign data wrapper`, `event trigger` |
| TimescaleDB, Citus | `hypertable`, `continuous aggregate`, `distributed table`, `reference table` |
| In PlumeSQL | `connection`, `file`, `directory`, `statement`, `my extension` |
| In a result | `column`, `column(<types>)`, `value(<types>)` |

`value` is for query extensions only.

An extension with `@for` has no **Run** of its own. It runs from the menu of the object. See [`@for`](../annotations/for) for each word.

## How a query extension runs

1. The form asks for the inputs.
2. `@confirm` asks its question.
3. The query runs on a connection of its own, and the rows open in a tab.

Because it has its own connection, it does not see an open transaction, a temporary table or a `set` of your script.

**Buttons.** A button asks for its own inputs, then its own question, then runs. **`@open`** replaces the rows with those of the clicked row and keeps a trail above them. **Back** and **Forward** move along the trail, and each step runs its query again.

**The timer.** `@refresh` takes `3s`, `30 seconds`, `5min` or `1h`. A number alone is seconds. The shortest is one second. It runs only while the tab is active and the window is visible. It uses the answers you gave, asks nothing again, and refreshes the step you are looking at.

## How a command extension runs

1. If it is your own and is new or changed, PlumeSQL shows the command and asks if it may run.
2. The form asks for the inputs, and `@confirm` asks its question.
3. The program starts in a terminal tab. It runs in the workspace directory, or in your home directory when no workspace is open.
4. When the program ends, the `@open-on-...` and `@alert-on-...` lines are used.

**No shell.** The line is split into words, with quotes respected. Pipes, redirects, `*` and `$VARIABLES` do nothing.

**Which program.** `psql`, `pg_dump`, `pg_restore`, `pg_dumpall` and `pg_isready` are taken from an installed PostgreSQL version that fits the server. If there is none, nothing runs, and the message names the version you need. Other programs are looked up on your `PATH`.

**No connection.** A command that uses no connection placeholder runs without a connection.

**Already running.** If the same command is still running, its tab is shown instead of a second start. A finished tab is used again, unless it is pinned.

**Stopping.** **Stop** asks first, and so does closing the tab of a running program. See [`terminal.confirmStop`](./settings/terminal).

### Options from outside: `@args`

With `# @args`, options can be added after the command: `pl psql --csv`, `psql('--csv')` in the Console, or **Run with Arguments…**.

- Without `@args`, giving options is an error.
- Options that choose the server, the database, the user or the password are refused.
- When a program and not a person gives an option that runs SQL or writes a file, PlumeSQL asks you first.

## The toolbar line

```sql
-- @toolbar [place] [icon] [label]
```

| Part | Values |
|---|---|
| Place | `start` (default), `end`, `left`, `left-top`, `left-below`, `left-bottom`, the same four with `right`, `statusbar`, `editor`, `results` |
| Icon | An `<svg ...>` on the same line, `<logo/>`, or `<kind/>`. Without one, a default icon. |
| Label | The text of the button. Without one, the name of the extension. |

`editor` puts the button above the SQL editor, and `results` in the header of a result. All other places are in the extensions toolbar. `results` together with `@for table` shows the button on results that read a table, and runs it for that table. The user can move or hide every button.

## Console entries

Each run writes one entry to the [Console](./console): the statement with its values, or the command line, and how it ended. Runs of a `@refresh` timer are not written.

Two settings turn this off.

## Limits

| Limit | Value |
|---|---|
| Commands in a command extension | 1 |
| Shortest `@refresh` | 1 second |
| Buttons on one column | 1 |
| Rows of a result | The same limits as for [any result](../guide/results) |
| Views of one query extension on one object | 1. Opening it again shows the open tab. |

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`actions.logQuery`](./settings/extensions#actions-logquery) | `on` | Write query extensions and their buttons to the Console |
| [`actions.logCommand`](./settings/extensions#actions-logcommand) | `on` | Write command extensions to the Console |
| [`extensions.commandOpensIn`](./settings/extensions#extensions-commandopensin) | `editor` | Where programs open |
| [`extensions.commandRememberPosition`](./settings/extensions#extensions-commandrememberposition) | `off` | Open where the last run was |

## Related

- [Annotations](../annotations/) - one page for each annotation, with examples
- [Annotation specification](./annotations) - the formal text of the format
- [Writing query extensions](../guide/writing-query-extensions) - a tutorial
- [Writing command extensions](../guide/writing-command-extensions) - a tutorial
- [Row buttons](../guide/row-buttons) - the same buttons in a script
