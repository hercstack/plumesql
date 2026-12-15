# Dump schema

The whole database's structure (tables, views, functions, indexes, grants) as one SQL file, without a row of data.

![A PostgreSQL database dump open in PlumeSQL: the header says it was dumped from database version 17.10 by pg_dump 18.1, followed by the SET statements that start every dump](media/dump-schema-file.webp)

The file opens the moment it is written. After the settings every dump starts with, it holds a `CREATE` statement for each object of the database, in the order they can be created again, with comments naming each one.

## When to use it

- **Read the structure** of a database you did not build, top to bottom, with the editor's search and the Outline.
- **Compare two databases**: dump both and diff the files.
- **Create an empty copy** elsewhere: run the file on a new database.

## What it does

1. Runs `pg_dump --schema-only` on the tab's connection, in a terminal of its own.
2. Writes `<database>-ddl-<date>_<time>.sql` into the workspace folder and opens it in a tab.

It only reads, so it asks nothing first. Every run writes a new file.

## Settings

| Setting | Default | What it does |
|---|---|---|
| file | `{db}-ddl-{timestamp}.sql` | The file's name in the workspace, declared once so the command and the tab that opens agree. |

## Options of your own

pg_dump's own options go after the extension's name, as in any terminal:

- In PlumeSQL's terminal: `pl dump-schema --schema=sales --no-owner`
- On the Console's line: `dump_schema('--schema=sales', '--no-owner')`
- From the menu of its toolbar button, of its row in the Extensions side tab or of its tab: **Run with Arguments…** asks for them in a box.

The terminal and the Console's line complete the option names and say what each one does; `pl help dump-schema` lists them. They are added after the extension's own command.

- **The connection stays the tab's.** An option that would pick another server, database or user (`-h`, `-p`, `-U`, `-d`, a connection string) is refused.
- **A file of your own asks first.** `-f` / `--file` or an option PlumeSQL does not know asks before pg_dump starts when a program gave it, not you at the terminal's prompt. On Windows PlumeSQL cannot tell who typed a command in its terminal, so there these options always ask.

## Good to know

- **The password stays secret.** It reaches pg_dump through the environment (`PGPASSWORD`), never the command line.
- **No setup.** PlumeSQL finds the PostgreSQL client tools on this machine and runs a `pg_dump` new enough for the server, or, for a server in Docker here, the server's own image (System, Client tools).
- One file per object, for a repository, is **Dump objects**. The data is **Backup** or, for one table, **Dump table**.

## Requirements

PostgreSQL 13 or newer, a connection whose user may read every object, and a PostgreSQL client installation (or Docker) on this machine.
