---
outline: [2, 3]
title: "psql"
description: "Type psql's backslash commands in a script and get the answer in place, run a real psql on the tab's connection in a terminal, and give it options with Tab completion."
---

# psql

There are two ways to use what you know from psql: its short commands typed in a script, answered by the editor, and the real program in a terminal, already connected.

## Backslash commands in a script

Type a command on a line of its own and press `Enter`:

```text
\d film
```

The answer is written below the line, and the line itself becomes a comment, so the script still runs:

```sql
-- \d film
create table public.film (
    ...
);
```

The answers come from what PlumeSQL has read of the database's objects. No query is sent.

| Command | Answers with |
|---|---|
| `\d` | The tables, views and sequences on the search path |
| `\d film` | The definition of `film` |
| `\dt`, `\dv`, `\dm` | Tables, views, materialized views |
| `\di`, `\ds`, `\dE` | Indexes, sequences, foreign tables |
| `\df` | Functions, procedures and aggregates |
| `\dn`, `\dx`, `\dT`, `\du` | Schemas, extensions, types, roles |
| `\sf film_in_stock` | The source of a function |
| `\sv customer_list` | The source of a view |
| `\conninfo` | The connection |
| `\?` | This list |

With a `+`, as in `\dt+`, the answer is the same.

### Patterns

They work as in psql. `*` is any text, `?` is one character, and a dot separates the schema:

```text
\dt public.*
\df film_*
```

A name without a schema is looked up along the search path. The commands and the names are completed as you type.

### Definition or comment

A definition is written as SQL you can edit and run. Type the command on a comment line, `-- \d film`, and the definition is written as a comment too. A list is always a comment.

### Limits

- Only the commands in the table are answered. Use the terminal for `\copy`, `\watch`, `\timing` and the rest.
- After a change made elsewhere, refresh the connection's objects to see it.

## psql in a terminal

<TourVideo name="psql" />

The free extension [psql](https://plumesql.com/extensions/psql/) opens a psql session on the tab's connection, in a terminal of its own. Start it from the extensions toolbar or from its row in the **Extensions** tab. `\q` ends it.

You need PostgreSQL's client programs on your machine, or Docker for a server that runs in Docker there. PlumeSQL finds a psql that is new enough for the server.

The password is given to psql by PlumeSQL. It is not on the command line and not in the shell's history.

### With options of your own

In PlumeSQL's [terminal](./terminal), `pl` runs an extension by its name:

```bash
pl psql --csv -c "select film_id, title from film limit 5"
```

On the line of the [Console](../reference/console):

```js
psql('--csv', '-c', 'select 1')
```

**Run with Arguments…**, in the menu of the extension's button, asks for them in a box.

### Complete the options

<TourVideo name="psql-options" />

Press `Tab` after `pl psql --` and the options are listed, in zsh with what each one does. This works in zsh and bash. `pl help psql` lists them too.

![The options of psql in the terminal, each with what it does](/media/editor-pl-psql-options.webp)

In a zsh with no startup file, completion can be off. Turn it on with:

```bash
autoload -Uz compinit && compinit
```

### What is refused

| Option | Why |
|---|---|
| `-h`, `-p`, `-U`, `-d`, a connection string | The connection is the tab's |
| `-f` | A file could reach the password or a shell. Use [Run SQL file](https://plumesql.com/extensions/run-sql-file/). |
| In `-c`, a backslash command that does more than show information | The same reason |
| `-o` into a program | The same reason |

When a program gives the options and not you, such as a script or an AI tool in the terminal, PlumeSQL asks before it runs SQL given with `-c`, writes a file or uses an option it does not know. psql then skips your `~/.psqlrc`. On Windows PlumeSQL cannot tell the two apart, so in the terminal there it always asks about these options.

## The other programs

These extensions run PostgreSQL's own programs in the same way, with their options after the name:

| Extension | Program |
|---|---|
| [Run SQL file](https://plumesql.com/extensions/run-sql-file/) | `psql` |
| [Backup](https://plumesql.com/extensions/backup/), [Dump schema](https://plumesql.com/extensions/dump-schema/) | `pg_dump` |
| [Backup globals](https://plumesql.com/extensions/backup-globals/) | `pg_dumpall` |
| [Restore](https://plumesql.com/extensions/restore/) | `pg_restore` |

```bash
pl backup --schema=public
```

## Related

- [Terminal](./terminal) - PlumeSQL's terminal and `pl`
- [Running scripts](./running-scripts) - `copy` from a script, `@include` instead of `\ir`
- [Completion](./completion#copy) - the options of `copy`
- [System](./system) - which client programs were found
