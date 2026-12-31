---
outline: [2, 3]
title: "Table Design"
description: "Create and change a PostgreSQL table in a form: columns, keys, checks and indexes. PlumeSQL writes the script, says what may fail, lock or rebuild, and runs it only when you say so."
---

# Table Design

Create a table, or change one, in a form. PlumeSQL turns your edits into a script of `create table` and `alter table` statements that you read before anything runs.

Nothing you type in the form reaches the database. The edits wait as **pending changes**, together with new objects, grants and comments, until you press **Run Changes**.

## Open the form

<TourVideo name="table-design" />

| For | Do this |
|---|---|
| A table you have | Right-click it in [Objects](./objects) and choose **Edit Table**, or press **Design** beside **DDL** at the top of its tab |
| A new table | **New > Table…** in the same menu, or **New Table…** in the command palette (`F1`). Type a name, or `schema.name` |

![The Design of an orders table: a grid of columns with changed cells marked, keys and checks below, and the selected column's Properties at the right](/media/db-table-design.webp)

The form has three grids: **Columns**, **Keys and checks** and **Indexes**. What a grid has no room for is in the **Properties** tab, for the row you are on: a foreign key's table, an identity's numbers, what an index includes.

A changed cell is marked, and ↺ puts the old value back. If your role does not own the table, a warning says that the run will fail.

## Columns

Each column has a name, a type, **Not null**, a default, an identity and a comment. The type field offers PostgreSQL's types and your own.

| Do | How |
|---|---|
| Add a column | **Add Column** |
| Move through the grid | Arrow keys. `Enter` writes and goes down |
| Copy a column | `Shift+Alt+Down` |
| Move a column | `Alt+Up`, `Alt+Down` |
| Add several | Paste a list of columns |
| Write a long default or comment | ⤢ in the field opens it in a tab of its own |

Paste columns one on each line, as they stand in a `create table` or a spreadsheet. The name, the type and `not null` are taken; a default is left out, so write it in the grid:

```sql
loyalty_points integer not null,
last_visit timestamptz,
notes text
```

When you change a type that PostgreSQL cannot convert by itself, write the conversion in **Using** in Properties, for example `amount::numeric(12,2)`.

## Keys, checks and foreign keys

**Add Unique**, **Add Check** and **Add Foreign Key** stand above the second grid. A key's columns and a check's condition are written in the grid, with completion of the table's columns. A foreign key's table, columns, **On delete** and **On update** are in Properties.

A check looks like the condition of a `where`:

```sql
rental_rate >= 0 and rental_duration > 0
```

When a foreign key has no index, the form says so and offers **Add Index**. On a large table, turn on **Validate after commit** for a check or a foreign key: it is added first without reading the table, and the rows are checked afterwards.

## Indexes

An index has a name, its keys, **Unique**, a method (`btree`, `hash`, `gin`, `gist`, `brin`, `spgist`) and a **Where** for an index of some rows only. Keys can be expressions and have an order:

```sql
lower(last_name), create_date desc
```

In Properties, **Include** adds columns that the index carries beside its keys. **Build concurrently** builds it after the other changes with `create index concurrently`, so that writes to the table go on meanwhile.

## What the form warns about

Problems stand at the top of the form and on the row they are about. An error is something PostgreSQL would refuse, and **Run Changes** does not start while there is one. For example:

- a foreign key to columns with no primary key or unique constraint;
- a type change of a column that a view uses. **Recreate the Views Around It** drops the views before the change and makes them again after it, with their grants and comments. It cannot do this for a materialized view, or for a view with triggers or rules;
- a column used in a check or a default that the table does not have, with the name you may have meant;
- something your PostgreSQL version does not have yet, such as a virtual generated column before PostgreSQL 18.

▲ on a row says what the change costs. The script repeats it as a comment above the statement:

| In the script | What it means |
|---|---|
| `LOSES DATA` | A column or a table is dropped, or values are converted |
| `MAY FAIL ON THE DATA` | It fails if a row does not fit: a `null` under a new `not null`, a duplicate under a new key |
| `LOCKS THE TABLE AND MAY REWRITE IT` | Others wait for the table until it is done |

### Moving a column

PostgreSQL cannot move a column of an existing table. If you move one, the form warns that the whole table has to be made again: the rows are copied into a new table while nobody can read or write it. Keys, indexes, triggers, policies, grants, comments and views are made again too. **Put the Order Back** takes the move back.

![The warning that a new column order rebuilds the table, with the button Put the Order Back](/media/db-rebuild-warning.webp)

PlumeSQL refuses the rebuild when something would be lost, for example when the table is in a publication or is partitioned.

## Review and run

**Review Changes** opens the script. The status bar shows the number of pending changes from any tab.

![The Changes tab: the script with a rename and column changes in one transaction, a comment that a type change may fail on the data, and the button Run Changes](/media/db-changes-tab.webp)

A small example of what the form writes, for a new column with a check on `film`:

```sql
BEGIN;
SET LOCAL lock_timeout = '5s';

-- Columns
ALTER TABLE public.film
  ADD COLUMN age_limit smallint;

-- Keys and checks
-- MAY FAIL ON THE DATA: every row is checked
ALTER TABLE public.film ADD CONSTRAINT film_age_limit_check CHECK (age_limit >= 0);

COMMIT;
```

**Run Changes** does this:

1. It reads the tables again. If somebody changed one meanwhile, it stops, and your edits are written again over the table as it is now.
2. It asks you, every time.
3. It runs the script on a connection of its own, in one transaction: everything or nothing. Only what cannot be in a transaction, such as a concurrent index, runs after it. If one of those fails, the changes before it are already saved.
4. It refreshes the tree. If you renamed something, the Console offers to update the scripts that use the old name.

Undo in PlumeSQL does not take back what the database did.

### Check the data first

**Checks…** in the ⋯ menu beside **Run Changes** opens read-only queries that count the rows a change would fail on. A 0 means there are none.

### Take changes back

- `Cmd+Z` / `Ctrl+Z` takes back the last edit.
- **Discard Table Changes** drops all pending edits of one table. The Console keeps an **Undo**.
- **Discard Changes** in the ⋯ menu drops everything that is pending.

### Edit the script by hand

You can type in the script. It then stops following the form. **Run Changes** asks and runs it as you wrote it, without the check that somebody changed a table meanwhile. To go back, **Write Again from the Editor** writes the generated script again. Save it with `Cmd+S` / `Ctrl+S` if you want to keep it as a migration.

## Other new objects

**New** in an object's menu and the **+** at the top of Objects make more than tables:

| Choice | What you get |
|---|---|
| **View…**, **Sequence…**, **Enum Type…**, **Schema…** | A script with the `create` statement started |
| **Function…**, **Procedure…** | The same, in PL/pgSQL, SQL, or another language the database has. See [Routines](./routines) |
| **Trigger Function…** | On a table: the function and its trigger |
| **Extension…** | A list of what your server can install and this database does not have |

These scripts are pending changes too. One **Run Changes** makes all of them, each after what it needs. An existing function is changed through **Edit Function**.

## Limits

These are shown and kept, but not edited in the form: row level security policies, the partitions of a table, and a trigger beyond turning it on and off. Use **Script** in the object's menu, and see [Permissions](./permissions) for policies and triggers. PostgreSQL cannot turn an existing column into a generated one, and the form says so.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`tableEdit.lockTimeout`](../reference/settings/objects#tableedit-locktimeout) | `5s` | How long a run waits for a table's lock before it gives up |
| [`tableEdit.newTableColumn`](../reference/settings/objects#tableedit-newtablecolumn) | `identity` | The first column of a new table: an identity, a `uuid` or none |
| [`tableEdit.keyName`](../reference/settings/objects#tableedit-keyname) | `entity` | Its name: `customer_id`, `id` or `customers_id` |
| [`tableEdit.keyType`](../reference/settings/objects#tableedit-keytype) | `bigint` | An identity's type |
| [`tableEdit.identity`](../reference/settings/objects#tableedit-identity) | `always` | `generated always` or `by default` |
| [`tableEdit.referenceName`](../reference/settings/objects#tableedit-referencename) | `key` | The name of a new reference column |
| [`tableEdit.onDelete`](../reference/settings/objects#tableedit-ondelete) | `no action` | A new foreign key's `on delete`, on diagrams and from sketches |

## Related

- [Diagrams](./diagrams) - change columns and draw foreign keys on cards
- [Data model](./data-model) - from a sketch to tables
- [Permissions](./permissions) - owner, grants and row level security
- [Refactoring](./refactoring) - changes the lightbulb writes in a script
- [Checks](./checks) - what PlumeSQL says about an `alter table` you write yourself
