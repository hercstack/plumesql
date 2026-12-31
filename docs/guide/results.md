---
outline: [2, 3]
title: "Results"
description: "The results grid of PlumeSQL: moving and selecting, sort, filter, freeze, peek at a value, follow a foreign key, copy and save, large results, result tabs and Messages."
---

# Results

Every statement that returns rows shows them in a grid under the editor. This page is about the grid itself. What you can do with the rows from there has pages of its own:

| You want to | Page |
|---|---|
| Change rows, add or delete them | [Editing Data](./editing-data) |
| Paste rows, or import a file | [Paste and Import](./paste-and-import) |
| Put a button on every row | [Buttons on Rows](./row-buttons) |
| See the rows as a chart, a map or a pivot | [Result Views](./result-views) |
| Read an `EXPLAIN` | [Query Plans](./query-plans) |
| Compare two results | [Compare](./compare) |
| Work on the rows with JavaScript | [The Console on a Result](./result-console) |
| Open an Excel or CSV file | [Data Files](./data-files) |
| Make a document from a script | [Reports](./reports) |

## The results pane

A run fills up to three tabs, and extensions can add more:

- **The grid**, named after its statement (`SELECT film`). A script with several statements shows its results one under another, each with its number. Drag the line between two of them to resize; double-click it to fold the one below. Click the line again to unfold it.
- **Messages**: what the server said. See [Messages](#messages).
- **Problems**: what PlumeSQL found in the script. See [Checks](./checks).

The button at the right end of the tabs shows two of them side by side, and **Split Vertically** in the menu puts one above the other. A tab you close comes back with the next run.

The header over a grid names the statement. Click the name to select the statement in the editor. After it come the number of rows and the time; a click copies either one.

### Edited

Change a query after you ran it, and the header says **Edited**, with **Run** beside it. The rows are still the answer to the old text. Moving the query or adding a comment does not count as a change.

### After you change the connection

The rows stay on the screen when the tab moves to another connection. A line above them says where they came from. You can scroll, sort, filter and save them, but not edit them, until the next run.

## Move and select

Click a cell, drag over a range, click a row number for the row, or a column's header for the column. The corner selects everything.

| Key | What it does |
|---|---|
| Arrows, `PageUp`, `PageDown` | Move by a cell or a page |
| `Shift` with any of them | Extend the selection |
| `Home`, `End` | First and last column |
| `Cmd+Home`, `Cmd+End` / `Ctrl+Home`, `Ctrl+End` | First and last cell |
| `Cmd` or `Ctrl` with an arrow | To the edge in that direction |
| `Cmd+A` / `Ctrl+A` | Select everything |
| `Cmd+C` / `Ctrl+C` | Copy the selection |
| `Space` | Peek at the value |
| `Shift+Enter` | Open the value in a tab |
| `Enter` | Follow a foreign key, or press the button of a cell that is one |
| `Esc` | Close the peek, or clear the selection |

With more than one cell selected, the status bar shows the average, the count and the sum. The **Properties** tab says more: where a column comes from, how many of its values are NULL or distinct, and how long the longest one is. For numbers and dates it also shows the smallest and the largest. These numbers come from the rows already read, and only the rows that the filter shows; the database is not asked again. Distinct values are counted up to 100,000.

If the selected value was made by a window function, the grid colors the rows it was calculated from. See [Window Functions](./window-functions).

## Sort

Right-click a column header and choose **Sort Ascending** or **Sort Descending**. From a cell, the same is under **Column: name**.

![A result sorted by a column, with the note Sorted in PlumeSQL: seats, descending above the grid](/media/results-sort.webp)

The whole result is sorted, not only the rows you see, and the query does not run again. A line above the grid says **Sorted in PlumeSQL**. Click it to reverse the order, or its × to go back to the order the server sent.

- One column at a time. For more, use `order by`.
- NULL values come last in an ascending sort and first in a descending one.
- Text does not follow the database's collation. When that matters, use `order by`.
- Up to 1,000,000 rows. Above that the menu shows the sort unavailable: filter first, or sort in the query.
- A computed column cannot be sorted.

## Filter

Right-click a header or a cell and open **Filter** for that column:

| Item | Keeps the rows where |
|---|---|
| **To This Value** | the column equals the selected cell |
| **By Value…** | the column holds what you type |
| **To NULL**, **To NOT NULL** | the column is, or is not, NULL |
| **Remove Filter** | takes the column's filter off |

For text, JSON, XML and `uuid` columns, **By Value…** finds the text anywhere in the value, in any letter case, and marks it in the cells. This is also the way to find something in a result. For other types the value has to be equal.

Each filter is a chip above the grid, with the count beside it, such as `12 of 3,520 rows`. Click a chip to change it. Filters on several columns work together: a row has to pass all of them.

The filter runs over the rows already read. It does not change your SQL and does not ask the database. A very large result shows the first 1,000,000 matches and says so. A computed column can be filtered in results of up to 20,000 rows.

## Columns and rows

### Width and height

Drag the edge of a header to resize a column, and double-click it to fit the rows in view. Drag the lower edge of a row number to make one row taller, so a long value wraps; double-click it to fit the content. A second double-click resets either one.

### Hide columns

Choose **Hide This Column** on a header. A thin seam stays where hidden columns were. **Columns** in the menu lists all of them, and **Show All Columns** brings them back. Hidden columns are left out of **Copy All** and **Save All**.

### Freeze

**Freeze Column at Start** and **Freeze Column at End** keep a column in view while you scroll sideways. On a row, **Freeze Row at Top** and **Freeze Row at Bottom** do the same for scrolling down. Select several to freeze them together. **Unfreeze** items are in the same menu.

### Format values

**Format** in the menu shows numbers with a thousands separator, as money or as percent, dates as "3 hours ago", booleans as Yes and No, and so on. **Add Computed Column** adds a column that the grid calculates. In a script both are written as a line above the query, so they stay with it:

```sql
-- @format amount = fmt.currency(value, 'USD')
select payment_id, customer_id, amount, payment_date
from payment
order by payment_date desc
limit 100;
```

See [`@format`](../annotations/format) and [`@computed`](../annotations/computed).

### Text size

**Text Size** in the grid's menu makes the text of all grids bigger or smaller. The font is in [Results settings](../reference/settings/results#results-fontfamily).

## Look at one value

Select a cell and press `Space`. The value opens over the grid, whole, with **Wrap** and **Copy**. `Esc` closes it.

`Shift+Enter`, or **Open Value in Tab**, opens the value in an editor tab. JSON gets its colors, folding and an outline there.

## Follow a foreign key

<TourVideo name="result-links" />

A value of a foreign key column is a link. Click it, or select it and press `Enter`, and the row it points to opens in a tab.

In that tab the next links open in the same place, and **Back** and **Forward** walk the way you came: `Alt+Cmd+-` and `Alt+Shift+Cmd+-` on macOS, `Alt+-` and `Alt+Shift+-` elsewhere. **Browse Referenced** in a header's menu opens the whole referenced table.

In [inline editing](./editing-data#edit-in-the-cells) the values are not links, because a click there selects a cell to edit.

## Copy

`Cmd+C` / `Ctrl+C` copies the selection. The **Copy** button above the grid copies all rows.

The arrow beside the button chooses the format. The choice is kept for the next time.

| Format | What it gives |
|---|---|
| **Tab separated** | Pastes into a spreadsheet. The default |
| **Comma separated** | CSV |
| **JSON array** | An array of arrays |
| **JSON objects** | An array of objects with the column names as keys |
| **Markdown table** | For a document or an issue |

**Copy As** in the menu uses another format once. **Include Headers** decides whether the column names come first; a single cell is always copied as its value alone. Extensions can add formats, for example [Rows as SQL](https://plumesql.com/extensions/rows-as-sql/).

A copy takes up to 10,000 rows ([`results.copyMaxRows`](../reference/settings/results#results-copymaxrows)). If the result is longer, the Console says that only the first rows were copied.

A copy follows what you see: the filter, the sort and the visible columns.

## Save to a file

In the desktop app, the **Save** button writes all rows to a file, and **Save Selection...** in the menu writes the selected ones. The arrow has the same formats as **Copy**, with CSV as the default. There is no row limit, except in a format that an extension added.

## Large results

<TourVideo name="light" />

There is no row limit on a query. Rows show as they arrive, and you can scroll to the last one.

PlumeSQL keeps the first 32 MB of a result in memory and the rest in a file on your disk, which is deleted with the result. It always leaves 2 GB of the disk free. If a result would go below that, PlumeSQL stops storing rows, counts the rest, and the header says so: `3,000,000 rows · spooled first 2,100,000 (disk reserve)`.

**Cancel** stops a running query. The session stays, with its temporary tables. If a transaction was open, PostgreSQL marks it as failed: run `rollback`, or `rollback to` a savepoint, before anything else. If the server does not answer within 10 seconds, PlumeSQL closes the connection, and the session's temporary tables and transaction are lost.

## Open a result in a tab

**Open in Tab**, on the bar above the grid or in the menu, copies the result into a tab of its own. It stays there while the script runs other things.

After a restart the tab comes back without its rows, and PlumeSQL runs the query again when you open the tab. A statement that changes the database, such as `insert ... returning`, is not run again: the tab says so and waits for **Refresh**, which asks first. Both use a connection of their own, so they do not see the temporary tables of the script.

The tab has:

- **Refresh**: runs the query again.
- **Focus Command**: goes to the statement in the script.
- **Open as Script**: opens the query in a new script.
- **Compare With**: puts another result beside it. See [Compare](./compare#compare-two-results).

**Add to Diagram…** puts the result on a [diagram](./diagrams), beside your tables.

## Messages

**Messages** shows what the server sent: notices, warnings, errors, and a line for each command that returns no rows. Each part has its own column: the severity, the SQLSTATE code, the message, the detail, the hint. A click on a message goes to its place in the script.

Try it with a notice:

```sql
do $$
begin
    raise notice 'There are % films', (select count(*) from film);
end
$$;
```

Right-click a header of the grid to choose the columns; drag a header to move it. When a run ends with an error, **Messages** comes to the front.

`SELECT 3` and similar lines are not shown for statements that return rows, because the grid says the same. **Show Command Tags** in the menu turns them on.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`results.fontSize`](../reference/settings/results#results-fontsize) | `12` | Text size of the grids |
| [`results.copyFormat`](../reference/settings/results#results-copyformat) | `tsv` | Format of a copy |
| [`results.copyHeaders`](../reference/settings/results#results-copyheaders) | `on` | Column names in a copy |
| [`results.copyMaxRows`](../reference/settings/results#results-copymaxrows) | `10000` | Most rows in one copy |
| [`results.saveFormat`](../reference/settings/results#results-saveformat) | `csv` | Format of a saved file |
| [`results.spoolMemory`](../reference/settings/results#results-spoolmemory) | `32 MB` | How much of a result stays in memory |
| [`results.spoolReserve`](../reference/settings/results#results-spoolreserve) | 2 GB | Disk space always left free |
| [`results.spoolDir`](../reference/settings/results#results-spooldir) | empty | Folder for the rest; empty is the system's temporary folder |
| [`messages.columns`](../reference/settings/results#messages-columns) | | Columns of Messages |

## Related

- [Editing Data](./editing-data) - change the rows of a table
- [Result Views](./result-views) - charts, maps and pivots
- [Running Scripts](./running-scripts) - what runs, and in what order
- [Keyboard Shortcuts](../reference/shortcuts) - every key
- [Results Settings](../reference/settings/results) - every setting of the grid
