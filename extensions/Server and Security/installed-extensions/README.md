# PostgreSQL extensions

Which PostgreSQL extensions does this database use, which of them have an update waiting, and what else could it install? Update or install one on its row, or copy its statement.

![PostgreSQL extensions of a test database: hstore 1.7 with 1.8 available and update on its row, pg_cron and plpgsql installed and current, then the ones not installed, each with install](media/installed-extensions-list.webp)

`hstore` in this database is still at version 1.7 while the server offers 1.8, so it sits at the top with **update** on its row. `pg_trgm` and `plpgsql` are current. Below them, every extension the server could install here and does not yet use, each with what it is for: 59 rows on a stock PostgreSQL 17. The last column, to the right of the picture, holds each row's statement: `ALTER EXTENSION hstore UPDATE;` for hstore, `CREATE EXTENSION amcheck;` and so on for the rest.

These are PostgreSQL's own extensions (the `CREATE EXTENSION` kind, such as PostGIS, pg_trgm or pgvector), not PlumeSQL's.

## When to use it

- **After upgrading PostgreSQL**: the server's files are new but each database keeps its old extension versions until someone runs `ALTER EXTENSION ... UPDATE`. The top of this list is that to-do list.
- **"Can I use fuzzy search / UUIDs / a key-value column here?"**: see what the server offers before you ask for it to be installed.
- **Getting to know a database**: the extensions it uses say a lot about what it does (PostGIS: maps; pg_partman: partitions; pg_stat_statements: someone watches performance).

## How to read it

Installed extensions first (those with an update at the very top), then the ones the server offers but this database has not installed:

| Column | Meaning |
|---|---|
| extension | Its name. |
| installed | The version in this database; empty when not installed. |
| available | The version the server's files offer. |
| status | `update available`, `installed`, `not installed`, or `installed, no longer offered`: the server's files for it are gone, as after an upgrade that left an extension out. |
| update, install | The buttons (below), on the rows that have something to do. |
| schema | Where its objects live. |
| description | What it is for, in the extension's own words. |
| statement | `ALTER EXTENSION ... UPDATE;` for an update, `CREATE EXTENSION ...;` for an install. |

## Buttons

Each one asks first, runs the statement of its row, and the list runs again after it.

- **update** moves the extension to the version the server offers (`ALTER EXTENSION ... UPDATE`). It can take a lock and, on a large database, run for a while, so choose the moment.
- **install** adds the extension to this database (`CREATE EXTENSION`). One that needs another extension first is refused by the server, which names it.

## Try it

Open the **Extensions** side tab, find **PostgreSQL extensions** and press its **Run**. Press **install** on a small one such as `citext`: its row moves up among the installed ones. To run a statement at another moment, copy it from the last column into a script.

To see an update waiting on a **test database**, install an older version on purpose:

```sql
create extension hstore version '1.7';
-- run PostgreSQL extensions: hstore is at the top, with update on its row
```

## Good to know

The list is per database: an extension installed in another database of the same server shows as `not installed` here. It reads `pg_extension` and `pg_available_extensions`, and only reads; the buttons write. The Marketplace's own extensions that need a PostgreSQL extension (PostGIS, pgvector, TimescaleDB, Citus) say which in their requirements.

## Requirements

PostgreSQL 13 or newer. Reading the list needs no privilege; updating and installing need the right to create in the database, and a superuser for an extension that is not marked trusted.
