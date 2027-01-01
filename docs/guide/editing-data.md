---
outline: [2, 3]
title: "Editing Data"
description: "Change, add and delete rows of a PostgreSQL table in the grid or in a form: pending changes, the SQL before it runs, checks against other people's changes, and undo."
---

# Editing Data

You can change the rows of a table in its result, in the cells or in a form. PlumeSQL shows the SQL before it runs, and refuses to write over a change that someone else made in the meantime.

## Open a table's rows

There are two ways:

- Run a query that reads one table, such as `select * from film where length > 180`.
- Choose **Browse Data** on a table or a view in the **Objects** tree.

Browse Data reads the first 1,000 rows. If there are more, the line above the grid says `first 1,000 of about 16,044 rows`, and the number is a list to choose another limit from, or **All rows**. Your choice becomes the default ([`results.browseRows`](../reference/settings/results#results-browserows)).

If the rows can be edited, **New row**, **Paste**, **Edit** and **Delete** stand above the grid.

## Choose the form or the cells

The first button of that group shows the edit mode: **Form** or **Inline**. A click changes to the other. Its arrow opens the **Edit Mode** menu, with **Save Each Change at Once** and the settings.

| | **Form** | **Inline** |
|---|---|---|
| Good for | One row with many columns, long values | Many small changes |
| Where | A form with every column, its type and its comment | The cells of the grid |
| When it writes | With **Update** or **Insert** | When you press **Save** |

The button changes one tab. The default for all tabs is [`results.editMode`](../reference/settings/results#results-editmode).

## Edit in the cells

Switch to **Inline**, then type over a cell as in a spreadsheet.

![A grid in Inline mode with a new row on top, two changed cells, one deleted row, and a bar with 4 changes not saved, SQL, Revert and Save](/media/results-inline-edit.webp)

| Key | What it does |
|---|---|
| Any character | Starts a new value |
| `Enter`, `F2`, double-click | Edits the value that is there |
| `Enter` / `Shift+Enter` while editing | Keeps the value and moves down / up |
| `Tab` / `Shift+Tab` while editing | Keeps the value and moves right / left |
| `Esc` | Leaves the cell as it was |
| `Alt+Down` while editing | Opens the list, the calendar or the referenced table |
| `Delete` | Empties the selected cells |
| `Alt+Cmd+N` / `Ctrl+Alt+N` | Sets NULL |
| `Alt+N` | New row |
| `Cmd+Backspace` / `Ctrl+Delete` | Deletes the row |
| `Cmd+Z` / `Ctrl+Z` | Takes back the last change that is not saved |
| `Cmd+Enter` / `Ctrl+Enter` | Save |

**Set NULL**, **Set DEFAULT** and **Revert Cell** are in the cell's right-click menu.

### Pending changes

Nothing is written until you save. A changed cell is amber, a new row stands at the top with a **+**, and a deleted row is struck through. The bar above the grid counts them:

- **Save** writes all of them in one transaction. If one is refused, none is written.
- **Revert** takes all of them back.
- **SQL** shows what **Save** will run.

A new row marks in red the values it still needs. **Save** is not blocked by them, because a trigger may fill them.

### Values the column cannot take

A word in a number, a month 13, an enum label in the wrong letter case: the cell stays open and says why.

![A numeric cell with the text cheap in it, and under it the message: not a number. Correct it, or press Escape](/media/results-inline-refused.webp)

### Save each change at once

With **Save Each Change at Once** a cell is written when you leave it, a new row when you leave the row with its required values filled, and a deleted row after you confirm. If the server refuses a change, it waits in the bar.

On a connection that asks before data changes, everything waits for **Save**, whatever this says. See [Safety](./safety).

## Edit in the form

Double-click a row, or select it and press `Enter`. The form has a field for each column, with its type, its NOT NULL and its comment. `Cmd+Enter` / `Ctrl+Enter` writes the row; `Esc` closes the form.

What a field looks like depends on the column:

| Column | Field |
|---|---|
| Boolean | A switch |
| Enum | A list of its labels |
| Date, time, timestamp | A calendar button. You can also type `today`, `now`, `infinity` |
| Foreign key | A button that opens the referenced table, to choose a row |
| Array | One element per line |
| Any long value | A button that opens it in an editor tab |
| Generated | Shown, not editable |

**NULL** and **Default** stand beside a field where the column allows them. When you edit a row, an empty text field is an empty string, not NULL. In a new row, a column that you leave empty gets its default, or NULL.

A value over 100 kB is not shown in the field, only its size. Open it in a tab to edit it ([`results.inlineEditLimit`](../reference/settings/results#results-inlineeditlimit)).

**Edit inline** in the form goes on in the cells, with what you typed.

### Choose a foreign key's row

The pick button opens the referenced table in the grid, with its filters and sort. Select a row and press **Select**. You return to the form with the value in its field, and what you typed before is still there. In the cells, `Alt+Down` does the same.

## See the SQL first

**SQL** at the foot of the form, or on the bar in the cells, shows the statements. They follow as you type.

![The edit form with two fields changed and SQL open: an update with the key and xmin in its where clause](/media/results-row-edit-sql.webp)

```sql
-- Changes nothing if the row changed since it was read (xmin).
update "public"."customer"
set
    "email" = 'new.address@example.com'
where "customer_id" = '42' and xmin::text = '2909';
```

**Copy** and **Open as Script** take the SQL with you. Opened as a script, it runs only when you run it. Untick **Concurrency check** to leave the `xmin` condition out of the copied SQL. **Update** and **Save** always check.

## When someone else changed the row

PostgreSQL gives a row a new `xmin` each time it is changed. PlumeSQL remembers it when you begin to edit and compares it when you write:

- In the form, the write is refused and the form says that the row was changed or deleted.
- In the cells, the whole **Save** is refused, nothing is written, and the row is marked. The bar can also tell you before that: `1 row changed since the query ran`.

Run the query again to see the current values. On results over 50,000 rows, a row is checked from its first change instead of from the moment you began.

## Undo

Each row that you write has a line in the Console with its SQL and an **Undo** button. Undo writes the old values back, unless the row changed again in the meantime. After a delete, it brings back only that row, not the rows that went with it by `on delete cascade`.

The last 16 edits can be undone this way. In an open transaction, you can also [roll back](./transactions).

## Transactions

A write goes through the session of the tab. If you have a transaction open, your edits are part of it and nothing is committed until you commit. If not, each write is committed at once.

## What makes a result editable

The query has to read one table, so that a row of the result is one row of the table. It cannot have:

- a join, or a second table in `from`
- `distinct`, `group by`, `union`, `intersect` or `except`
- a subquery, a CTE or a function in `from`
- a function that returns several rows, such as `unnest`, in the select list

The result also needs the table's key: the primary key, or a unique index over NOT NULL columns. A table without any key can be edited in the form when the result has all its columns; the row is then found by all its values, and refused if two rows are the same.

Views are not editable. Neither is anything on a connection or in a file that is read only, or where data changes are blocked. A script turns editing off for its own results with [`@noedit`](../annotations/noedit).

If the buttons are missing, right-click a cell: **Paste** says why, for example `Paste (this query joins film with film_actor)`.

::: tip Edit the result of a join
Read the table alone, and put the other table in a subquery:

```sql
select f.*
from film f
where exists (
    select 1 from film_actor fa
    where fa.film_id = f.film_id and fa.actor_id = 1
);
```
:::

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`results.editMode`](../reference/settings/results#results-editmode) | `modal` | Edit in the form (`modal`) or in the cells (`inline`) |
| [`results.inlineSave`](../reference/settings/results#results-inlinesave) | `together` | Write all changes with **Save**, or `each` at once |
| [`results.inlineEditLimit`](../reference/settings/results#results-inlineeditlimit) | `100` | Largest value, in kB, shown in the form |
| [`results.browseRows`](../reference/settings/results#results-browserows) | `1000` | Rows that Browse Data reads; `0` is all |

## Related

- [Paste and Import](./paste-and-import) - many rows at once
- [Buttons on Rows](./row-buttons) - your own statements on a row
- [Transactions](./transactions) - commit and roll back
- [Safety](./safety) - what asks before a change
- [Data Files](./data-files) - the same editing in Excel and CSV files
