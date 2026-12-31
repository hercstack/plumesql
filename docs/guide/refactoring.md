---
outline: [2, 3]
title: "Refactoring"
description: "The lightbulb's rewrites: expand a star, add a join from a key, extract a subquery, wrap statements in a transaction, and more. What each does, the ones for a selection, those from extensions, and the settings."
---

# Refactoring

The lightbulb beside a statement lists what PlumeSQL can write for you there: rewrites of the query, new statements made from it, and fixes for what is marked. Each one changes the text and nothing else. You read it, and you run it.

## Open the list

1. Put the cursor in a statement.
2. Press `Cmd+.` / `Ctrl+.`, or click the lightbulb in the gutter.
3. Choose with the arrows and `Enter`.

The same list is in the right-click menu under **Refactorings**, and on a statement's row in the [Outline](./navigation#the-outline). One Undo takes a change back.

The bulb is red while the statement has a problem. A small dot on it means the list has something new.

![The lightbulb's list on select * from customer, with an extension's refactors in a submenu](/media/editor-refactor-groups.webp)

The list is grouped: **Quick Fix** for [problems](./checks), then **Extract**, **Inline**, **Rewrite**, **Write a Statement**, **Extensions** and **More Actions**.

## Rewrite a query

<TourVideo name="refactors" />

The list has only what fits the statement under the cursor.

| Refactor | What it does |
|---|---|
| **Expand * to columns** | Writes the column names, on one line or one per line |
| **Collapse column list to \*** | The way back, when all columns are listed |
| **Add column list** | Names the target columns of an `insert` |
| **Qualify columns with their table** | Writes the alias in front of each column |
| **Add GROUP BY with the select list's other columns** | Completes a query with an aggregate |
| **Add LIMIT 100** | Limits the rows. The number is a setting. |
| **Add ORDER BY the primary key** | Gives the rows a fixed order |
| **Join customer** and others | Adds a join to a table your foreign keys connect |
| **Rewrite join … as USING** / **as ON** | Changes how the condition is written |
| **Rewrite NOT IN as NOT EXISTS** | A form that `NULL` cannot break |
| **Remove trailing comma** | Removes it |

For example, on this query

```sql
select *
from rental r;
```

**Join customer c** writes:

```sql
select *
from rental r
join customer c on c.customer_id = r.customer_id;
```

## Extract and inline

**Extract subquery into a CTE** moves a subquery in `from` to the top of the statement and gives it a name. It is not offered when the statement already starts with `with`. **Inline the CTE** is the way back, for a CTE that is used once.

**Extract value into a parameter** replaces a compared value with a run parameter and keeps the value as its default:

```sql
select title from film where rating = 'PG';
```

becomes

```sql
-- @var $rating "Rating", "PG"
select title from film where rating = $rating;
```

The next run asks for it. See [Run parameters](./parameters).

## Check a change before it runs

| On | Refactor | What it does |
|---|---|---|
| A query | **Count the rows** | Writes a `count(*)` of it |
| `update`, `delete` | **Preview the rows it changes** | Writes a `select` with the same condition |
| `update`, `delete` with no `where` | **Add WHERE by the primary key** | Adds the condition with a parameter |
| `insert`, `update`, `delete` | **Add RETURNING \*** | The statement returns what it wrote |
| `insert` | **Add ON CONFLICT … DO NOTHING**, **… DO UPDATE** | Skips a row whose key exists, or updates it |
| A query on one table that has returned one row | **Update this row**, **Delete this row** | Writes the statement for that row, by its primary key |

A new query, such as the count or the preview, goes above the statement. [`editor.refactorQueryPlace`](../reference/settings/refactors#editor-refactorqueryplace) puts it in a new tab instead. The `update` and `delete` of one row are written below the query.

## Tables

In a `create table` the list has:

- **Add a column**
- **Add an identity primary key**
- **Add created_at and updated_at**
- **Add a reference to a table**

## Select columns first

<TourVideo name="selected-columns" />

Select two or more columns in the select list, and the lightbulb has refactors for them:

| Refactor | Writes |
|---|---|
| **Concatenate the selected columns** | `concat_ws(' ', ...)`, which skips `NULL`, or `\|\|`, which does not |
| **First that is not NULL** | `coalesce(first_name, last_name)` |
| **Filter by …** | `where first_name = $first_name and last_name = $last_name` |
| **Find duplicates of …** | A query with the values that occur more than once |
| **Profile …** | A query that counts rows, `NULL` and distinct values |

With one column selected, you can also filter on its rows that are, or are not, `NULL`.

![The list for two selected columns: coalesce, filter, concatenate, duplicates](/media/editor-column-offers.webp)

## Select statements first

Select two or more statements, with at least one that changes something:

| Refactor | What it does |
|---|---|
| **Wrap in a transaction** | `begin;` before and `commit;` after |
| **Try it and roll back** | `begin;` before and `rollback;` after, so nothing is kept |
| **Wrap in a DO block** | One PL/pgSQL block around them |

They are not offered when the selection has its own `begin` or `commit`, or a statement that cannot run in a transaction. See [Transactions](./transactions).

## Refactors from extensions

Free extensions add more. A single one stands in the list; an extension with several has a row of its own with a submenu, such as **Window function (7)**.

- [Refactor essentials](https://plumesql.com/extensions/refactor-essentials/), a pack of several
- [Window function refactors](https://plumesql.com/extensions/window-refactors/)
- [Performance refactors](https://plumesql.com/extensions/performance-refactors/)
- [JSON refactors](https://plumesql.com/extensions/json-refactors/)
- [Statistics refactors](https://plumesql.com/extensions/statistics-refactors/)
- [PostGIS refactors](https://plumesql.com/extensions/postgis-refactors/), [pgvector refactors](https://plumesql.com/extensions/pgvector-refactors/) and [TimescaleDB refactors](https://plumesql.com/extensions/timescaledb-refactors/)

When an extension you do not have fits the statement, the list may offer to install it. **Don't suggest it again**, in the question that follows, stops that. **Search Refactor Extensions** at the end of the list opens them all.

To write your own, see [Grid extensions](./writing-grid-extensions) and [Extension points](../reference/extension-points).

## Limits

- The refactors that need your keys or columns work from what PlumeSQL has read of your objects. Without a connection they are not offered.
- A statement that does not parse gets few refactors. Fix the error first.

## Settings

Turn single refactors off with **Refactor Settings**, at the end of the list.

| Setting | Default | What it does |
|---|---|---|
| [`editor.refactorsOff`](../reference/settings/refactors#editor-refactorsoff) | empty | Refactors not offered |
| [`editor.extensionSuggestionsOff`](../reference/settings/refactors#editor-extensionsuggestionsoff) | empty | Extensions not suggested |
| [`editor.refactorGroupExtensions`](../reference/settings/refactors#editor-refactorgroupextensions) | `on` | One row per extension, or every refactor in the list |
| [`editor.refactorOptions`](../reference/settings/refactors#editor-refactoroptions) | `{}` | Options of the extensions' refactors |
| [`editor.refactorLimit`](../reference/settings/refactors#editor-refactorlimit) | `100` | The number **Add LIMIT** writes |
| [`editor.refactorJoinAlias`](../reference/settings/refactors#editor-refactorjoinalias) | `initials` | Alias of a joined table: `initials`, `table`, `none` |
| [`editor.refactorQueryPlace`](../reference/settings/refactors#editor-refactorqueryplace) | `above` | Where a new query goes: `above` or `tab` |
| [`editor.refactorParamStyle`](../reference/settings/refactors#editor-refactorparamstyle) | `$name` | How a parameter is written: `$name` or `:name` |
| [`editor.statementGutter`](../reference/settings/toolbar-and-lenses#editor-statementgutter) | `refactor;format` | The buttons beside a statement |
| [`editor.lightbulb`](../reference/settings/toolbar-and-lenses#editor-lightbulb) | `on` | The bulb near the cursor, when the gutter has none |

## Related

- [Live checks](./checks) - the problems the list fixes
- [Navigation](./navigation) - rename a column everywhere
- [Formatting](./formatting) - layout, not content
- [Extensions](./extensions) - find and install them
