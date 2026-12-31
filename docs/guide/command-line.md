---
outline: [2, 3]
title: "Command Line"
description: "The plumesql command: open a folder or a file, start with a connection, use a browser, write a database's SQL to files, and run extensions with pl."
---

# Command Line

`plumesql` starts PlumeSQL from a terminal. It takes a folder, files, or a connection in the same form as `psql`.

The installed app adds the command when it first starts. If it is missing, open **System > Integration** and choose **Add the plumesql command**. See [Install](./install#the-plumesql-command).

## In short

```text
plumesql [flags] [directory] [postgres://...]
plumesql [flags] FILE...
plumesql dump-tree [-out DIR]
```

```bash
plumesql                                      # the folder you are in
plumesql ~/projects/shop                      # another folder
plumesql notes.sql                            # one file, without a workspace
plumesql postgres://app@127.0.0.1/pagila      # connected from the start
plumesql -h 127.0.0.1 -U postgres -d pagila   # the same, as in psql
plumesql -browser .                           # in a tab of your browser
```

::: warning Flags come first
Write the flags before the folder: `plumesql -browser .` and not `plumesql . -browser`.
:::

## Which window opens

1. If the desktop app is installed, the command hands the folder to it and ends.
2. If not, PlumeSQL starts here and opens a window of Chrome, Chromium, Edge or Brave without the browser's bars.
3. If none of these is installed, it opens a tab in your browser.

In the last two cases the command keeps running and prints its address. `Ctrl+C` stops it.

| Flag | What it does |
|---|---|
| `-browser` | Opens a normal tab of your browser, also when the desktop app is installed |
| `-app` | Opens the window without browser bars, also when the desktop app is installed |
| `-no-open` | Starts the server and opens nothing |

## Folder and files

| Argument | What it does |
|---|---|
| A folder, or `-dir DIR` | Opens it as the [workspace](./workspace) |
| Nothing | Opens the folder you are in |
| One or more files | Opens them, without a workspace |

## Start with a connection

The flags are those of `psql`:

| Flag | What it is |
|---|---|
| `-h HOST` | Server. As in `psql`, `-h` is not help |
| `-p PORT` | Port |
| `-U USER` | User |
| `-d DB` | Database, or a whole URL, or a `key=value` string |

A URL can also stand alone, as in the examples above.

PlumeSQL reads the usual variables too: `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, `PGPASSWORD`, `PGSSLMODE`. A flag wins over what `-d` says, and both win over a variable.

```bash
PGHOST=127.0.0.1 PGDATABASE=pagila plumesql
```

Do not write a password in a command. Other programs can see it, and the shell keeps it in its history. Use `~/.pgpass` or `PGPASSWORD`.

The connection is selected when the window opens. It is not saved unless you save it.

## Server flags

The first three count when PlumeSQL runs without the desktop app.

| Flag | Default | What it does |
|---|---|---|
| `-port N` | `7433` | The port. `0` takes a free one |
| `-port-fallback` | off | Takes a free port when the one you asked for is busy |
| `-host ADDR` | `127.0.0.1` | The address to listen on |
| `-version` | | Prints the version and ends |
| `--help` | | Prints the help and ends |

### Use it from another computer

To use PlumeSQL on a machine that you reach with SSH, leave it on `127.0.0.1` and forward the port:

```bash
# on the server
plumesql -no-open -port 7433 ~/projects/shop

# on your computer
ssh -L 7433:127.0.0.1:7433 app@example.com
```

Then open the address that the first command printed. It carries a token, which is new at each start. Without it the page opens, but the server refuses every request.

::: warning Do not open it to a network
With another `-host`, everyone who can reach the address and has the token can use your connections, and the traffic is not encrypted. The SSH way has neither problem.
:::

## Write the database to files

`dump-tree` writes the SQL of every object to a file of its own:

```bash
PGHOST=127.0.0.1 PGUSER=postgres PGDATABASE=pagila plumesql dump-tree -out schema
```

```text
schema/public/table/film.sql
schema/public/table/rental.sql
schema/public/view/customer_list.sql
```

Put the folder in Git, and the difference between two runs is what changed in the database.

- The connection comes from the `PG*` variables only.
- `-out` is `objects` if you do not give it. The folder is made if needed.
- Existing files are written over. Files of objects that no longer exist are **not** deleted. For a clean copy, delete the folder first.
- It needs `pg_dump` and `pg_restore` that are at least as new as the server.

## In the terminal of PlumeSQL

These work only in the [terminal](./terminal) inside PlumeSQL, because they talk to the window around it. `pl` is the short form. It is there on macOS and Linux.

| Command | What it does |
|---|---|
| `pl NAME [ARGUMENTS]` | Runs an extension |
| `pl --wait NAME` or `pl -w NAME` | Runs it, waits, and ends with its exit code |
| `pl open FILE...` | Opens files in this window |
| `pl help` | Lists the names you can run |
| `pl help NAME` | Says what one takes |

The long forms are `plumesql run NAME`, `plumesql open FILE...`, `plumesql extensions` and `plumesql help NAME`. On Windows use these.

```bash
pl psql
pl psql --csv -c "select * from store" > stores.csv
pl --wait backup && echo done
```

`--wait` stands before the name. What comes after the name goes to the extension.

### Arguments

The extensions for psql, backup, restore and dumps take the options of the program they run. PlumeSQL refuses:

- options that choose a connection, such as `-h` or `-d`. The connection is the one of the tab in front
- options that could show the password
- in psql: `-f`, and commands with a backslash that do more than show information

To run a file with psql, use the extension [Run SQL file](https://plumesql.com/extensions/run-sql-file/).

When a program gives the command, and not you at the prompt, PlumeSQL asks before it runs SQL, writes a file or restores.

### Names alone

In `zsh` and `bash` you can type less:

```bash
current-activity        # an extension, if no program has this name
reports/late.sql        # opens the file (zsh; in bash the name without a folder)
cd ~global              # the folder of Global Files (zsh)
```

In every shell, `$PLUMESQL_GLOBAL_SCRIPTS` is the folder of Global Files that show everywhere, and `$PLUMESQL_SCRIPTS` the folder of those for this workspace.

## Related

- [Terminal](./terminal) - the terminal inside PlumeSQL
- [Connections](./connections) - all ways to connect
- [Objects](./objects) - the same SQL, in a tree
- [Writing Command Extensions](./writing-command-extensions) - your own commands for `pl`
