---
outline: [2, 3]
title: "Data Files"
description: "Open Excel, CSV and TSV files as a grid, change their cells and save them back, and query a workbook with PostgreSQL."
---

# Data Files

A CSV, TSV or Excel file opens in PlumeSQL as a grid, the same one a query result has. You can sort and filter it, change it, draw a chart from it, or load it into a temporary table and query it with SQL. The first three need no connection.

## Open a file

<TourVideo name="data-files" />

Click the file in the Explorer. If it is not there, **Show All** at the top of the Explorer shows the files that are hidden.

| File | Opens |
|---|---|
| `.csv`, `.tsv` | As a grid. **Source** shows the text, **Grid** goes back |
| `.xlsx` | As a grid, with the sheets on a strip under the rows |
| `.xlsm` | The same, read only |
| `.xls`, a workbook with a password | Not read |

Excel does not have to be installed.

### Types

PlumeSQL reads all values of a column. If all are numbers, dates or booleans, the column has that type and sorts that way. A value such as `01001` stays text.

If a CSV file has no header line, right-click a column header and untick **First Row Names the Columns**.

### Sheets of a workbook

**Table** and **Sheet** at the end of the strip choose how a sheet is read:

- **Table** finds the table on the sheet. Its first row gives the column names; titles above it and empty rows and columns are left out.
- **Sheet** shows everything, under columns A, B, C and rows from 1, so row 7 is row 7 in Excel.

A cell with a formula shows the result that Excel saved, with **fx** beside it. Select it to see the formula and the cell's address. You see values, not their format: a cell that Excel shows as `20.0%` is `0.2`.

### Large files and other encodings

A CSV file over 8 MB opens as a grid, without **Source**. The files are read as UTF-8, so letters of another encoding show wrong. For such a file use [Import a file](./paste-and-import#import-a-file), which lets you choose the encoding.

## Change the file

Editing is the same as for a table: in the form or in the cells, with **New row**, **Paste**, **Edit** and **Delete**. See [Editing Data](./editing-data).

In the form, each change is written into the file at once. In the cells, changes wait for **Save**.

- Only the lines you changed are written again. The others keep every character. If one change is refused, none is written.
- If the disk fails while PlumeSQL writes, the file can be left half written. The error in the Console then names a second file that holds the complete new content.
- A column keeps its type: a word is refused in a column of numbers.
- If another program changed the file after PlumeSQL read it, **Save** writes nothing and the Console says why.
- **Undo** in the Console takes back the last save of a file, as long as the file was not changed again.
- A file over 1 GB can be read, not changed.

### In an Excel workbook

You can change the values of cells. The formatting, the other sheets and the charts stay as they were, and Excel calculates the formulas again when it opens the file.

What you cannot do:

- add or delete rows, or paste a block
- change a cell with a formula or an error value, or one hidden inside merged cells
- change a protected sheet, or a workbook with macros (`.xlsm`)

On a Mac or a Windows computer with Excel, **Open in Excel** opens the workbook there. Save in Excel and come back, and the grid shows the new values.

## Charts and formats

[Extensions](./result-views) work on a file as on a result. A file has no place for a comment line, so PlumeSQL remembers your choices for the file, and for a workbook, for each sheet. Nothing is written into the file.

## Query with SQL

<TourVideo name="file-sql" />

**Query with SQL**, above the grid, copies the rows into a temporary table and opens a script with a `select` from it.

![The question Load prices.csv into a temporary table, with the file, the connection, the name of the table, and the option to write changes back](/media/results-query-with-sql.webp)

1. Choose the connection and the name of the table. For a workbook, tick the sheets; each becomes a table.
2. Press **Load**. **Show details** lists everything that will be created.
3. Write your query. The sheets of a workbook can be joined with each other and with the tables of your database.

```sql
select o.customer, sum(o.quantity * p.price) as total
from orders o
join products p using (product_id)
group by o.customer
order by total desc;
```

The table is seen only by this script and is gone when its session ends. The database's own tables do not change. The rows do travel to the server of the connection. Connections that are read only, or where data changes are blocked, are not in the list.

Each table has a column `_row` with the number of the row in the file, so you can find a row again. In a workbook it is the number that Excel shows.

### Keep the file and the table the same

**Write what is committed to the table back into** the file is ticked at first. With it:

- **From the table to the file.** Change the table with `insert`, `update` or `delete`, and commit. PlumeSQL writes the same change into the file. After a rollback nothing is written.
- **From the file to the table.** Change the file in its grid and save. PlumeSQL runs the same change in the table and shows the SQL in the Console. If the script has a transaction open or a query running, it writes the SQL at the end of the script instead, for you to run.

To know what was committed, PlumeSQL adds small triggers to the temporary table, and only to it.

Limits:

- A sheet's table refuses `insert`, `delete` and a change of a formula, as the grid does.
- A change that comes from the table has no **Undo**.
- If another program changes the file, or you change its text in **Source**, the two are no longer kept the same. The Console says so, and **Load Again** above the script loads the file anew.

Untick the box to get a copy that never changes the file. **PlumeSQL: Toggle Update Query Table on Save** turns off the other direction.

### Save the script

PlumeSQL offers the file's name with `.sql` at the end, such as `prices.csv.sql`. After a restart the temporary table is gone, and **Load** above the script makes it again.

## Which one to use

| You want to | Use |
|---|---|
| Look at a file, or correct it | Click it |
| Ask it questions, or change it with SQL | **Query with SQL** |
| Put its rows into the database for good | [Import a file](./paste-and-import#import-a-file) |

## Related

- [Paste and Import](./paste-and-import) - rows into a table
- [Editing Data](./editing-data) - the form and the cells
- [Result Views](./result-views) - charts from the rows
- [The Console on a Result](./result-console) - JavaScript over the sheets
