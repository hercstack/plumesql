---
outline: [2, 3]
title: "Paste and Import"
description: "Paste rows from a spreadsheet into a PostgreSQL table, make a table from the clipboard, or import a CSV, TSV or JSON file, with a preview before anything is written."
---

# Paste and Import

Rows often come from a spreadsheet, a chat or a file. PlumeSQL reads them in three ways:

| You have | You want | Use |
|---|---|---|
| Copied rows | To change or add rows of a table | [Paste into a table](#paste-into-a-table) |
| Copied rows | A table made of them | [Paste as a table](#paste-as-a-table) |
| A CSV, TSV or JSON file | A table made of it | [Import a file](#import-a-file) |

For a workbook, or a file you want to go on editing, see [Data Files](./data-files).

## Paste into a table

1. Copy the rows in Excel, Google Sheets or a PlumeSQL result.
2. Open the rows of the table: run a query, or use **Browse Data**.
3. Click the cell where the paste should begin, and press `Cmd+V` / `Ctrl+V`. **Paste** above the grid does the same.

A dialog shows what the paste will do. Nothing has changed yet.

![The Paste dialog: update 6 cells in 2 rows and add 1 new row, with old and new values in the preview](/media/results-paste-dialog.webp)

The result has to be [editable](./editing-data#what-makes-a-result-editable). A table without a key takes new rows only.

### Update or add

- **Update from the selection** writes the block from the selected cell, right and down. One copied value fills the whole selected range. Rows past the end of the result become new rows, unless you untick that.
- **Add as new rows** only adds.

### Which value goes where

- JSON objects go by the names of their keys.
- If the first row is the column names, values go by those names, in any order.
- Otherwise they go by position, from the column in **First column goes to**.
- A generated column is skipped, and the dialog says so.

### How values are read

The format is detected and you can change it: tab, comma or semicolon separated, a JSON array, JSON objects, or a Markdown table.

| In the clipboard | In a column of | Becomes |
|---|---|---|
| `1.234,56` | numbers | `1234.56` |
| `31.12.2026.` | dates | `2026-12-31` |
| an empty field | any type that allows it | `NULL` |
| `1.234,56` | text | `1.234,56`, unchanged |

The decimal mark and the order of day and month are worked out from the values. Some cannot be: `01/02/2026` alone does not say which is the month, and `1,234` alone is read as 1234, with the comma between the thousands. Check them in the dialog and choose the right one.

A value the column cannot take is red, with the reason, and **Paste** waits until you correct it.

### When it is written

| Edit mode | What the button does |
|---|---|
| **Form** | **Paste** writes everything in one transaction. **Edit inline** makes the rows pending instead |
| **Inline** | **Add as Pending Changes**. Written when you press **Save** |
| **Save Each Change at Once** | **Paste and Save** writes everything in one transaction |

A paste that is written at once has one **Undo** in the Console for all its rows. If someone changed one of the rows since the dialog read it, the whole paste is refused.

**SQL** in the dialog shows the statements, to copy or to open as a script.

## Paste as a table

Copy the rows, then choose **Paste as Table…** in the editor's right-click menu, or **PlumeSQL: Paste as Table** in the command palette.

![The Paste as Table dialog: a temporary table with four columns, their types and first values](/media/results-paste-table.webp)

### Where the rows go

| Target | What you get |
|---|---|
| **Temporary table** | The default. Only this tab sees it, and it is gone when the session ends |
| **New table** | A table that stays, in the schema you choose |
| **Unlogged table** | A table that stays and is quick to fill. PostgreSQL empties it after a crash and does not replicate it |
| **Existing table** | Adds the rows to a table you name, through the Paste dialog |

**Add an id column (primary key)** gives the table a key, so you can edit its rows in the grid.

### Names and types

Column names are made from the first row: `First Name` becomes `first_name`, and accents are taken off. Each column gets the narrowest type that all its values fit: `integer`, `bigint`, `numeric`, `boolean`, `date`, `timestamp`, `jsonb`, `uuid` or `text`. A number with a leading zero, such as `007`, makes the column `text`.

Change any name or type in the dialog. If a value does not fit the type you chose, the dialog names it and **Create** waits.

**Create** makes the table and writes the rows in one transaction, then shows them. There is no **Undo** for it: drop the table if you do not want it. With a temporary table, go on in the same tab:

```sql
select c.customer_id, c.email, n.new_email
from customer c
join new_emails n using (customer_id);
```

In the **Objects** tree, **Paste as New Table** is on a schema and **Paste Rows…** is on a table, under **Data**.

## Import a file

Drop one CSV, TSV or JSON file on the window, or choose **PlumeSQL: Import File as Table** in the command palette. The same dialog opens, with the table named after the file.

![Importing a CSV file: the encoding, the separator, the decimal mark and the date order are detected](/media/results-import-file.webp)

**Encoding** shows when the file is not UTF-8. Its letters cannot say which encoding it is, so PlumeSQL guesses from the language of your system. Look at the values below and choose another if letters are wrong: Central European (Windows-1250 or ISO 8859-2), Western (Windows-1252) or Cyrillic (Windows-1251).

What happens when you drop a file:

- A `.csv`, `.tsv` or `.json` file with rows opens the dialog. **Open the File** opens it in a tab after all.
- A `.txt` file opens the dialog if it has at least two columns and two lines.
- A `.sql` file, or several files at once, open in tabs.
- With no connection, or one that is read only, the file opens in a tab and the Console says why.

A file can be up to 8 MB, and has the same row limit as a paste.

::: tip More than 10,000 rows
Raise [`results.pasteMaxRows`](../reference/settings/results#results-pastemaxrows), or use `copy`. PlumeSQL completes [COPY and its options](./completion), and `\copy` works in [psql](./psql).
:::

## Settings

These are the starting values of the dialogs. A change in a dialog is for that paste only.

| Setting | Default | What it does |
|---|---|---|
| [`results.pasteFormat`](../reference/settings/results#results-pasteformat) | `auto` | Format of the clipboard |
| [`results.pasteHeaders`](../reference/settings/results#results-pasteheaders) | `auto` | Whether the first row is the column names |
| [`results.pasteEmpty`](../reference/settings/results#results-pasteempty) | `null` | What an empty field means |
| [`results.pasteDecimal`](../reference/settings/results#results-pastedecimal) | `auto` | Decimal point or comma |
| [`results.pasteDates`](../reference/settings/results#results-pastedates) | `auto` | Order of day, month and year |
| [`results.pasteMaxRows`](../reference/settings/results#results-pastemaxrows) | `10000` | Most rows in one paste |

## Related

- [Editing Data](./editing-data) - one row at a time, and what makes a result editable
- [Data Files](./data-files) - open and edit Excel and CSV files in place
- [Results](./results) - copy rows out again
