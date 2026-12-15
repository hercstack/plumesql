# psql

PostgreSQL's own command line, already connected to the tab's database, one click from the extensions toolbar (the row under the title bar).

![A psql session inside PlumeSQL, connected to plumesql_demo: \dt postgres_air.* lists the two tables aircraft and airport, then a select of the five aircraft with the longest range, the Airbus 380 first at 16100](media/psql-session.webp)

A session on `plumesql_demo`: `\dt postgres_air.*` lists the schema's tables, and a plain `select` prints its rows the way psql always does.

## When to use it

- **psql's backslash commands**: `\d`, `\df+`, `\timing`, `\watch`, `\x`, and the rest.
- **`\copy`** to or from a file on your machine.
- **A script or a habit** that already lives in psql.

## What it does

Runs `psql` with the tab's connection (host, port, user, database) in a terminal of its own. Type as you would in any terminal; `\q` ends the session and the tab keeps what was printed.

## Options of your own

psql's own options go after the extension's name, as in any terminal:

- In PlumeSQL's terminal: `pl psql --csv -c "select count(*) from pg_class"`
- On the Console's line: `psql('--csv', '-c', 'select count(*) from pg_class')`
- From the menu of its toolbar button, of its row in the Extensions side tab or of its tab: **Run with Arguments…** asks for them in a box.

The terminal and the Console's line complete the option names and say what each one does; `pl help psql` lists them. They are added after the extension's own command.

- **The connection stays the tab's.** An option that would pick another server, database or user (`-h`, `-p`, `-U`, `-d`, a connection string) is refused, and so is one that could reach the password: `-f`, a backslash command in `-c` other than the ones that only read (such as `\d` and its family, `\l`, `\sf`, `\conninfo`), a pipe in `-o` or `-L`, a `` ` `` in a value.
- **Some options ask first.** An SQL command (`-c`), a file to write (`-o`, `-L`) or an option PlumeSQL does not know asks before psql starts when a program gave it, not you at the terminal's prompt; what you type yourself, in the terminal, on the Console's line or in the box, runs at once. On Windows PlumeSQL cannot tell who typed a command in its terminal, so there these options always ask.
- **Started by a program, psql skips your `~/.psqlrc`** (`-X`), so that file cannot change what the program's options do.

## Good to know

- **The password stays secret.** It reaches psql through the environment (`PGPASSWORD`), so it is never on the command line, in the terminal or in a shell history. psql is told not to prompt for one (`--no-password`): with no password to hand it says so instead of waiting.
- **No setup.** PlumeSQL finds the PostgreSQL client tools on this machine and runs a psql new enough for the server, or, for a server in Docker here, the server's own image (System, Client tools).
- Pinned to the end of the extensions toolbar as **psql** (`@toolbar end`); it also runs from its row in the Extensions side tab.
- PlumeSQL's own editor understands the common ones too: `\d`, `\dt`, `\df`, `\sf`, `\conninfo` answer in the editor without a terminal.

## Requirements

PostgreSQL 13 or newer and a PostgreSQL client installation (or Docker) on this machine.
