---
outline: [2, 3]
title: "Objects"
description: "The object tree of a PostgreSQL database: browse, filter, find, pin and hide objects, read their DDL and statistics, write scripts from the menu, and keep it all up to date."
---

# Objects

The **Objects** tab shows everything in the database of the script in front of you: schemas, tables, views, functions, types, roles and more. From a row you browse its data, read its DDL, change it, or write a script about it.

The tree is read from files on your computer, the **DDL snapshot**. That is why it opens at once, works before you connect, and does not query the server when you open a folder. A click on a table does: it shows the table's rows.

## Open it

Press `Cmd+Shift+D` / `Ctrl+Shift+D`. To go straight to an object by its name, press `Cmd+Shift+O` / `Ctrl+Shift+O` for **Go to Object**.

The tree follows the script: change to a script on another connection, and Objects shows that database. It also follows your cursor. Put the cursor on a table's name in the editor, and its row is highlighted in the tree.

## Read a row

A row has a kind, a name, and at its end the statistics PostgreSQL already keeps, such as rows and size. A comment stands under it. Expand a table to see what belongs to it:

![A table expanded in the tree: columns, constraints, foreign keys, referenced by, indexes, depends on and used by](/media/db-objects-table.webp)

| Section | What it lists |
|---|---|
| **Columns** | Types, `not null`, defaults, and the marks PK and FK |
| **Constraints**, **Foreign keys** | The keys and checks of the table |
| **Referenced by** | Tables whose foreign keys point here |
| **Indexes**, **Triggers**, **Policies**, **Rules** | What is defined on the table |
| **Depends on** | What this object uses |
| **Used by** | What uses it, function bodies included |

Look at **Used by** before you change or drop something. **Find All References** (`Shift+Alt+F12`) in the menu lists the places in your scripts and in the database.

### Open an object

| Do | What happens |
|---|---|
| Click a table or a view | Its rows open in a tab that the next click replaces |
| Click another object | Its DDL opens the same way |
| Double-click | The tab stays |
| Arrow keys, `Enter`, `Space` | The same without the mouse |

On a connection of the Production group the arrow keys show the DDL, so nothing runs until you click. **Clicks** in the menu changes what a click does.

**Properties** (`Cmd+Shift+Y` / `Ctrl+Shift+Y`) shows the facts of the selected object: its statistics, comment, tags, owner and options.

## Find and filter

- **Object find** (`Cmd+F` / `Ctrl+F` in the tree) searches names, comments, columns and parameters.
- **Object filter** (the funnel) has a check for each schema and each kind of object. Uncheck what you do not want to see. **Show all** brings everything back.
- **Find by Tag** in the ⋯ menu lists objects by the [tags](./dictionary#tags) in their comments.
- **Search in Files** (`Cmd+Shift+F` / `Ctrl+Shift+F`) can search the DDL of every object, for example for each function that mentions a column.

### Pin and hide

**Pin** in an object's menu keeps it at the top. **Hide** hides the object, all of its kind, or its schema. Hidden rows come back through the **Object filter**.

Two groups at the top fill themselves: **Frequent** holds what you open most, and **New in This Session** what appeared since PlumeSQL started.

![The group New in This Session at the top of the tree, with a schema and its tables](/media/db-new-in-session.webp)

### Functions by language

Functions written in C, and PostgreSQL's internal ones, are left out of the tree; completion still knows them. The ⋯ menu can group functions by language and hide those that belong to an extension.

## DDL

**Open DDL** shows the statement that creates the object, with its grants, comments and indexes. It is a script that runs again, checked on PostgreSQL 13 to 19. A folder opens all its objects as one document.

You can copy it, compare two objects with **Compare Selected**, or write it out to files with [dump-tree](#write-the-tree-to-files). How it is laid out is set in [Snapshot settings](../reference/settings/snapshot).

## Statistics

Rows, size, scans, dead rows, and the last vacuum and analyze come from PostgreSQL's own statistics. No table data is read. The number of rows is the estimate that `analyze` keeps.

A folder shows the sum of what is in it, and **Order Objects by Size** in the ⋯ menu puts the largest first. **Refresh All Statistics** reads them again.

| Setting | What it chooses |
|---|---|
| [`stats.treeMetrics`](../reference/settings/objects#stats-treemetrics) | What a row shows |
| [`stats.ddlMetrics`](../reference/settings/objects#stats-ddlmetrics) | What Properties shows |

## Scripts from the menu

**Script** in an object's menu writes a statement about it into a new tab, on the same connection. **Copy > Script** puts it on the clipboard. What a template cannot know becomes a [parameter](./parameters), so a run asks for it.

| Object | Some of its scripts |
|---|---|
| Table | `select`, `select` with joined tables, `insert` (also with `on conflict` and `returning`), `update`, `delete`, `merge`, `create index`, `alter`, `grant`, `analyze`, `vacuum`, `truncate`, `drop` |
| Materialized view | `refresh`, and `refresh concurrently` |
| Function, procedure | `select` or `call`, `grant execute` |
| Sequence | `nextval`, `setval`, `restart` |
| Schema | `set search_path`, `create table` |
| Trigger, constraint | `enable`, `disable`, `validate` |
| Any of them | `comment on` |

For example, `select` with joins on `rental` follows its foreign keys:

```sql
select r.rental_id, r.rental_date, c.first_name, c.last_name
from rental r
join customer c on c.customer_id = r.customer_id
limit 100;
```

## More from the menu

| Menu | Leads to |
|---|---|
| **Edit Table**, **New** | [Table design](./table-design): change or create objects in a form |
| **Edit Function**, **Edit Procedure** | [Routines](./routines) |
| **Diagram** | [Diagrams](./diagrams) |
| **Dictionary** | [Database Dictionary](./dictionary) |
| **Data** | [Paste rows](./paste-and-import), copy or export a table's rows |
| **Properties** | Owner, grants and triggers: [Permissions](./permissions) |
| **Documentation** | PostgreSQL's page about this kind of object |

Select several rows with `Cmd`+click / `Ctrl`+click or `Shift`+click to use a menu on all of them. [Extensions](./extensions) add their own rows, such as [Table details](https://plumesql.com/extensions/table-details/) and [Dependents](https://plumesql.com/extensions/object-dependents/).

## Refresh

The snapshot is read the first time you open a connection. After that PlumeSQL asks the server what changed and reads only that.

| When | What happens |
|---|---|
| You run DDL in PlumeSQL | The tree catches up by itself |
| You press Refresh | The server is asked now. `Shift`+click rebuilds the snapshot from nothing |
| **Refresh** in an object's menu | Only that object, its kind or its schema |
| You come back after a long time | A snapshot older than 12 hours is checked |
| Other people change the database | Turn on [`schema.autoRefresh`](../reference/settings/snapshot#schema-autorefresh), from every 15 seconds to every 5 minutes |

### Objects of your session

<TourVideo name="session" />

Temporary tables belong to one session, and the tree shows those of the tab in front. Inside a transaction it shows what you have made but not committed, marked amber:

```sql
begin;
create table film_review (
  film_id integer references film,
  review  text
);
-- film_review is in the tree now, marked as uncommitted
rollback;
-- and gone again
```

PlumeSQL reads this through your own transaction behind a savepoint, so it does not disturb it. Turn it off with [`schema.refreshInTx`](../reference/settings/snapshot#schema-refreshintx).

### A large database

Leave schemas out with [`schema.systemSchemas`](../reference/settings/snapshot#schema-systemschemas), for one connection or for all. A schema that is left out is not read.

## Write the tree to files

`plumesql dump-tree` writes every object to its own file, for a repository or a comparison:

```bash
export PGHOST=127.0.0.1 PGDATABASE=pagila PGUSER=postgres
plumesql dump-tree -out objects
```

This makes files such as `objects/public/tables/film.sql`, with the same text that `pg_restore` prints. The connection comes from PostgreSQL's `PG*` environment variables, and `pg_dump` and `pg_restore` must be installed. Existing files are written over, and files of dropped objects are not deleted. See [Command line](./command-line).

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`schema.click`](../reference/settings/objects#schema-click) | `data` | What a click on a table or a view opens |
| [`schema.followCursor`](../reference/settings/objects#schema-followcursor) | `on` | The tree follows the editor's cursor |
| [`schema.objectComments`](../reference/settings/objects#schema-objectcomments) | `on` | Comments under the rows |
| [`schema.sortObjects`](../reference/settings/objects#schema-sortobjects) | `name` | The order of objects |
| [`schema.hiddenLanguages`](../reference/settings/objects#schema-hiddenlanguages) | `c, internal` | Functions left out by their language |
| [`schema.sectionAutoOpen`](../reference/settings/objects#schema-sectionautoopen) | `25` | Sections with more rows start folded |
| [`stats.show`](../reference/settings/objects#stats-show) | `on` | Statistics |
| [`schema.refreshOnChange`](../reference/settings/snapshot#schema-refreshonchange) | `on` | Catch up after your own DDL |
| [`schema.staleAfter`](../reference/settings/snapshot#schema-staleafter) | `12h` | When an old snapshot is checked |

A connection can have its own snapshot settings in its editor.

## Related

- [Table design](./table-design) - create and change tables in a form
- [PostgreSQL extensions](./postgresql-extensions) - TimescaleDB, Citus, PostGIS and pgvector in the tree
- [Navigation](./navigation) - go to an object from a script
- [Objects settings](../reference/settings/objects) - every setting of the tree
- [Snapshot settings](../reference/settings/snapshot) - what is read, and how the DDL looks
