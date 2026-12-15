# Run SQL file

A SQL file from the workspace run with psql on the tab's database, statement by statement, stopping at the first error.

![The terminal after running demo.sql: the first statement answers 692 airports, the second lists the five aircraft with the longest range, Airbus 380 first at 16100](media/run-sql-file-output.webp)

`demo.sql` holds two queries; psql runs them in order and prints each answer: 692 airports, then the five aircraft that fly farthest.

```sql
select count(*) as airports from postgres_air.airport;
select code, model, range from postgres_air.aircraft order by range desc limit 5;
```

## When to use it

- **Apply a migration or a seed script** exactly as the command line or a deploy script would.
- **Run a plain SQL dump** (the kind **Dump schema** or **Dump table** writes) on another database.
- **A script with psql's own commands** (`\set`, `\i`, `\copy`), which only psql understands.

## What it does

1. Asks which file to run: the workspace's files, newest first.
2. Asks first, naming the file, the database and the host.
3. Runs `psql --file` on the tab's connection, in a terminal of its own, with `ON_ERROR_STOP=1`, so it stops at the first error instead of carrying on, and `--echo-errors`, so the failing statement is printed beside its error.

## Settings

| Setting | Default | What it does |
|---|---|---|
| script | asked | The SQL file to run, picked from the workspace. |

## Options of your own

psql's own options go after the extension's name, as in any terminal:

- In PlumeSQL's terminal: `pl run-sql-file -v tenant=acme --single-transaction`
- On the Console's line: `run_sql_file('-v', 'tenant=acme', '--single-transaction')`
- From the menu of its toolbar button, of its row in the Extensions side tab or of its tab: **Run with Arguments…** asks for them in a box.

The terminal and the Console's line complete the option names and say what each one does; `pl help run-sql-file` lists them. They are added after the extension's own command.

- **The connection stays the tab's.** An option that would pick another server, database or user (`-h`, `-p`, `-U`, `-d`, a connection string) is refused, and so is one that could reach the password: a second `-f`, a backslash command in `-c` other than the ones that only read, a pipe in `-o` or `-L`, a `` ` `` in a value.
- **Some options ask first.** An SQL command (`-c`), a file to write (`-o`, `-L`) or an option PlumeSQL does not know asks before psql starts when a program gave it, not you at the terminal's prompt. On Windows PlumeSQL cannot tell who typed a command in its terminal, so there these options always ask.
- **Started by a program, psql skips your `~/.psqlrc`** (`-X`).

## Good to know

- **Each statement commits on its own**, as psql runs them. When every statement must land or none, put `begin;` at the top of the file and `commit;` at the end.
- **The password stays secret.** It reaches psql through the environment (`PGPASSWORD`), never the command line.
- **No setup.** PlumeSQL finds the PostgreSQL client tools on this machine and runs a psql new enough for the server, or, for a server in Docker here, the server's own image (System, Client tools).

## Requirements

PostgreSQL 13 or newer and a PostgreSQL client installation (or Docker) on this machine.
