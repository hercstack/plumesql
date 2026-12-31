---
outline: [2, 3]
title: "Writing Command Extensions"
description: "Build a PlumeSQL command extension step by step: a pg_dump of one table that runs in a terminal on your connection, with inputs, a question, and what happens when it ends."
---

# Writing Command Extensions

A command extension is one command line, saved in a file. PlumeSQL fills in the connection, asks what the file asks, and runs the program in a terminal. This page builds one that backs up a single table with `pg_dump`.

## Build one

### 1. Create the file

1. Open the **Extensions** side tab and choose **New Extension…**.
2. Choose **Command extension**.
3. Type the id `table-backup`.

PlumeSQL creates `table-backup.plumesql.run` in **My Extensions** and opens it. Replace its text with this:

```bash
# @description Back up one table to a file
# @var table "Table"
# @env PGPASSWORD={password}
pg_dump --host={host} --port={port} --username={user} --dbname={db} --no-password --table={table} --file={table}.sql
```

Save it and choose **Run Extension**. PlumeSQL shows the command and asks if it may run it, because the file is new. Then it asks for the table. The program runs in a terminal and its file is written into your workspace.

- Lines that start with `#` are the header. Annotations start with `# @`.
- Names in braces are filled in. `{host}`, `{port}`, `{user}` and `{db}` come from the connection.
- `{password}` works only in an `@env` line. This keeps the password out of the command line, which other programs on your computer can read.

### 2. Name the file once

The name of the file is needed in the command, in the question and in the message at the end. Give it a name:

```bash
# @var file={table}-{date}.sql
```

With `=` directly after the name, `@var` does not ask. It defines a value, here `rental-2026-08-07.sql`. `{date}` is today.

### 3. Offer a list

Let the user choose the table from the database:

```bash
# @pick table select format('%I.%I', schemaname, tablename) as table, pg_catalog.pg_size_pretty(pg_catalog.pg_total_relation_size(format('%I.%I', schemaname, tablename)::regclass)) as size from pg_catalog.pg_tables where schemaname not in ('pg_catalog', 'information_schema') order by 1
```

The query stays on one line. The value is taken from the column with the input's name, here `table`. The other columns help to choose.

### 4. Ask first, and say how it ended

```bash
# @confirm "Back up {table}?", "Writes {file} from {db} on {host}."
# @open-on-success {file}
# @alert-on-failure "Backup failed", "The terminal says why. {file} is missing or not complete."
```

- `@confirm` asks before the program starts.
- `@open-on-success` opens the file when the program ends with exit code 0.
- `@alert-on-failure` shows a message for any other exit code.

### 5. The whole file

```bash
# @description Back up one table to a file
# @var table "Table"
# @pick table select format('%I.%I', schemaname, tablename) as table, pg_catalog.pg_size_pretty(pg_catalog.pg_total_relation_size(format('%I.%I', schemaname, tablename)::regclass)) as size from pg_catalog.pg_tables where schemaname not in ('pg_catalog', 'information_schema') order by 1
# @var file={table}-{date}.sql
# @env PGPASSWORD={password}
# @confirm "Back up {table}?", "Writes {file} from {db} on {host}."
# @open-on-success {file}
# @alert-on-failure "Backup failed", "The terminal says why. {file} is missing or not complete."
# @toolbar Table backup
pg_dump --host={host} --port={port} --username={user} --dbname={db} --no-password \
        --format=plain --table={table} --file={file}
```

A `\` at the end of a line continues the command on the next line.

## There is no shell

PlumeSQL starts the program directly. It splits the line into words and respects quotes, and that is all. This makes values safe: a database name with spaces is one argument, whatever it contains.

It also means these do not work:

| You wrote | What to do |
|---|---|
| `pg_dump ... > dump.sql` | Use the program's own option, `--file=dump.sql` |
| `pg_dump ... \| gzip` | Use `--compress=9`, or call a shell |
| `$HOME/backups` | Write the path, or ask for it with `@dir` |
| `*.sql` | Ask for one file with `@file` |
| Two commands | Write two extensions |

If you need a shell, start one: `bash -c "..."`. Then be careful. Values are put into the text that the shell reads, so a value with a quote or a `;` in it can change the command. Do not put typed values in there.

## PostgreSQL programs

For `psql`, `pg_dump`, `pg_restore`, `pg_dumpall` and `pg_isready`, write the name without a path. PlumeSQL looks for an installed version that fits the server, because an older `pg_dump` refuses a newer server. If there is none, nothing runs and the message names the version you need. The [System page](./system) lists the client tools PlumeSQL found.

Other programs are looked up on your `PATH`.

The editor completes the options of the PostgreSQL programs and explains them when you hover over one.

::: tip SSH tunnels
If the connection goes through an SSH tunnel, `{host}` and `{port}` are the address of the tunnel on your computer. The command needs no change.
:::

## Ask for values

| You want | Write |
|---|---|
| A typed value | [`# @var name "Prompt", "default"`](../annotations/var) |
| An existing file | [`# @file name "Prompt"`](../annotations/file) |
| A directory | [`# @dir name "Prompt"`](../annotations/dir) |
| One of a few fixed values | [`# @choices name a = what it means, b`](../annotations/choices) |
| A value from the database | [`# @pick name select ...`](../annotations/pick) |
| An explanation behind a **?** | [`# @help name text`](../annotations/help) |

This one restores a file and asks for all it needs:

```bash
# @description Restore a custom-format backup into this database
# @file dump "Backup to restore"
# @var jobs "Parallel jobs", "4"
# @choices mode --exit-on-error = stop at the first error, --no-owner = go on after errors and set no owners
# @var mode "When something fails", "--exit-on-error"
# @env PGPASSWORD={password}
# @confirm "Restore into {db}?", "Restores {dump} into {db} on {host}. Objects that already exist cause errors."
pg_restore --host={host} --port={port} --username={user} --dbname={db} --no-password --jobs={jobs} {mode} {dump}
```

A choice can be a whole option, as `mode` is here. It is always one argument.

## Attach it to an object

With `@for`, the command is in the right-click menu of that kind of object, and the object's name is filled in:

```bash
# @description Definition of the table this was opened on, as pg_dump writes it
# @for table
# @var file={name}.sql
# @env PGPASSWORD={password}
# @open-on-success {file}
pg_dump --host={host} --port={port} --username={user} --dbname={db} --no-password --schema-only --table={object} --file={file}
```

The words are the same as for query extensions, without `value`. See [Attach to an object](../reference/actions#attach-to-an-object).

## Take options from the user

[`@args`](../annotations/args) lets whoever runs it add options after the command:

```bash
# @description An interactive psql on this connection
# @args
# @env PGPASSWORD={password}
psql --host={host} --port={port} --username={user} --dbname={db} --no-password
```

Saved as `my-psql`, it runs in PlumeSQL's terminal as:

```bash
pl my-psql --csv -c "select count(*) from film"
```

- Options that choose another connection are refused, and so are those that could show the password or start a shell.
- When a program, such as an AI tool, gives an option that runs SQL or writes a file, PlumeSQL asks you first.
- A published extension with `@args` needs `"plumesql": ">=0.36.0"` in its manifest.

## Where it opens and how it stops

The program gets a tab in the editor area. The user can choose the panel or a sidebar instead, with **Opens In** in the extension's menu. A later run uses the tab of a finished one again, unless the tab is pinned.

**Stop** ends the program, after a question. So does closing its tab. PlumeSQL sends `Ctrl+C` first, and ends the program if it does not react. What the program has already done stays done.

## Test it

1. **Start harmless.** While you write, use `--version` or `--schema-only` in place of the real work, or a database you can lose.
2. **Read the question about the command.** The first run and every run after a change shows the command and its environment. Check that the words are split as you meant.
3. **Decline every question once.** Nothing must start.
4. **Make it fail.** Give a table that does not exist, and see that the message at the end is right.
5. **Read the Console.** It has the full command line of each run. The password is never in it.

## Common mistakes

| What you see | Why | What to do |
|---|---|---|
| `A command action runs ONE command` | There is a second command line | End the first line with `\`, or make a second extension |
| `{password}` is marked | It stands outside `@env` | Use `# @env PGPASSWORD={password}` |
| The program waits for a password | It does not read `PGPASSWORD`, or `@env` is missing | Add the line, and `--no-password` so it fails instead of waiting |
| A comment inside the command is marked | It would become an argument | Put it above the command |
| `@open-on-success` reports a missing file | The program wrote somewhere else | Use the same `{file}` in both places |
| `@alert-on-done` beside `@alert-on-success` is marked | `-on-done` covers every ending | Use one or the other |

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`extensions.commandOpensIn`](../reference/settings/extensions#extensions-commandopensin) | `editor` | Where programs open |
| [`extensions.commandRememberPosition`](../reference/settings/extensions#extensions-commandrememberposition) | `off` | Open where the last run was |
| [`actions.logCommand`](../reference/settings/extensions#actions-logcommand) | `on` | Write each run to the Console |

## Related

- [Query and command extensions](../reference/actions) - the complete reference
- [Annotations](../annotations/) - one page for each annotation
- [Terminal](./terminal) - the terminal the programs run in
- [Writing query extensions](./writing-query-extensions) - run SQL instead of a program
- [Publishing extensions](./publishing-extensions) - send it to the Marketplace
