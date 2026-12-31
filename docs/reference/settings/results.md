---
title: "Settings: Results"
description: "Every Results setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Results

24 settings, under **Settings > Results** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

## Text

### Results text size {#results-fontsize}

`results.fontSize`

The text size of every results grid, in pixels: query results, browsed tables, Messages, Problems and a value's peek. Rows get taller and columns wider with it.

- **Default:** `12`
- **Scope:** global only
- **Since:** 0.28.0

From 9 to 20. Text Size in a grid's right-click menu, in a result's dots menu and in the command palette changes it in steps. Zoom scales the whole window instead.

### Results font {#results-fontfamily}

`results.fontFamily`

The font of the results grids. Pick one installed on this computer, or type a CSS font-family list. Empty uses the interface font (`window.uiFontFamily`).

- **Default:** empty
- **Scope:** global only
- **Since:** 0.28.0

A monospaced font lines numbers up under each other. The editor's font is `editor.fontFamily`.

## Copy and Save

### Copy format {#results-copyformat}

`results.copyFormat`

The format a copy from a results grid uses: the copy shortcut, Copy Selection, Copy All, the header's copy button and the console's `copy()`. Also switched in a result's dots menu, under Copy Format.

- **Default:** `tsv`
- **Values:**
  - `tsv`: Tab separated, pastes into a spreadsheet.
  - `csv`: Comma separated (RFC 4180).
  - `json`: An array of arrays. Numbers, booleans, json values and NULL stay themselves.
  - `jsonObjects`: An array of objects keyed by column name, typed like `json`.
  - `markdown`: A Markdown table.
- **Scope:** global or workspace
- **Since:** 0.21.0

A grid extension can add formats of its own (SQL INSERT statements, say), named `<extension id>/<format id>`. While that extension is not installed or extensions are off, copies use `tsv`.

### Copy with headers {#results-copyheaders}

`results.copyHeaders`

Whether a copy starts with the column names, as the first line of tab or comma separated text or the first array of a JSON array.

- **Default:** `on`
- **Values:** `off`, `on`
- **Scope:** global or workspace
- **Since:** 0.21.0

A single cell always copies just its value. JSON objects always carry the names as keys, and a Markdown table always has a header row. Also Include Headers in the copy part of a result's dots menu.

### Copy row cap {#results-copymaxrows}

`results.copyMaxRows`

The most rows one copy puts on the clipboard, from a grid or the console. A larger copy takes only the first rows, and the Console says so.

- **Default:** `10000`
- **Scope:** global or workspace
- **Since:** 0.21.0

Saving to a file has no limit, except in a format a grid extension adds, which also reads at most this many rows. Copy As under Data, on a row in the Objects tab, follows the same limit.

### Save format {#results-saveformat}

`results.saveFormat`

The format a saved result uses: the header's save button, Save All and Save Selection in a result's dots menu, and the console's `results.save()`. Also switched in the dots menu, under Save Format.

- **Default:** `csv`
- **Values:**
  - `tsv`: Tab separated, a `.tsv` file.
  - `csv`: Comma separated, a `.csv` file. It starts with a byte order mark, so spreadsheets read accented characters correctly.
  - `json`: An array of arrays, a `.json` file. Numbers, booleans, json values and NULL stay themselves.
  - `jsonObjects`: An array of objects keyed by column name, a `.json` file typed like `json`.
  - `markdown`: A Markdown table, a `.md` file.
- **Scope:** global or workspace
- **Since:** 0.21.0

A grid extension can add formats of its own, named `<extension id>/<format id>`. A file in such a format holds at most `results.copyMaxRows` rows. The other formats have no row limit. While that extension is not installed or extensions are off, saves use `csv`.

### Save with headers {#results-saveheaders}

`results.saveHeaders`

Whether a saved file starts with the column names, as the first line of tab or comma separated text or the first array of a JSON array.

- **Default:** `on`
- **Values:** `off`, `on`
- **Scope:** global or workspace
- **Since:** 0.21.0

JSON objects always carry the names as keys, and a Markdown table always has a header row. An Objects row's Data, Export, follows it too. Also Include Headers in the save part of a result's dots menu.

## Paste

### Paste format {#results-pasteformat}

`results.pasteFormat`

How a paste into an editable result reads the clipboard. The Paste dialog shows the format and changes it for that paste.

- **Default:** `auto`
- **Values:**
  - `auto`: Detected from the text: JSON, a Markdown table, tab, comma or semicolon separated. A spreadsheet's copy reads as tab separated.
  - `tsv`: Tab separated, what a spreadsheet copies.
  - `csv`: Comma separated (RFC 4180).
  - `semicolon`: Semicolon separated, what a spreadsheet saves as CSV where the comma is the decimal mark.
  - `json`: An array of arrays, mapped by position.
  - `jsonObjects`: An array of objects, mapped by column name.
  - `markdown`: A Markdown table.
- **Scope:** global or workspace
- **Since:** 0.30.0

### Paste column names {#results-pasteheaders}

`results.pasteHeaders`

Whether the first row of tab or comma separated text, or the first array of a JSON array, is the column names: it is not written, and the values go to the columns it names, in any order.

- **Default:** `auto`
- **Values:**
  - `auto`: It is when every field in it is a column's name.
  - `on`: It always is.
  - `off`: It never is: every row is data, mapped by position.
- **Scope:** global or workspace
- **Since:** 0.30.0

Also First row is the column names in the Paste dialog, for one paste.

### Paste empty fields {#results-pasteempty}

`results.pasteEmpty`

What an empty field in tab or comma separated text means. A copy writes NULL as an empty field, so what it copied reads back the same.

- **Default:** `null`
- **Values:**
  - `null`: NULL where the column allows it; in a NOT NULL column, the empty string for a type that has one.
  - `blank`: The row form's rule: a text column's empty field is the empty string, another type's is NULL where allowed.
- **Scope:** global or workspace
- **Since:** 0.30.0

Also Empty fields in the Paste dialog, for one paste.

### Paste decimal mark {#results-pastedecimal}

`results.pasteDecimal`

How the clipboard writes a number. A copy from a spreadsheet shows the numbers as its locale does (`1.234,56` in a Croatian Excel), and a number column reads them by this.

- **Default:** `auto`
- **Values:**
  - `auto`: Detected from the clipboard: `1,5` is a comma, `1.5` a point. A lone `1,234` could be either and reads as a point.
  - `point`: `1,234.56`
  - `comma`: `1.234,56`
- **Scope:** global or workspace
- **Since:** 0.30.0

Also in the Paste dialog, for one paste. A text column keeps what it was given.

### Paste date order {#results-pastedates}

`results.pasteDates`

How the clipboard writes a date. A date or timestamp column reads it by this and sends the server `2026-12-31`, whatever its DateStyle.

- **Default:** `auto`
- **Values:**
  - `auto`: Detected from the clipboard: dots are day first, and a part past 12 tells the day. `01/02/2026` alone says nothing and is left to the server.
  - `dmy`: Day first: `31.12.2026`
  - `mdy`: Month first: `12/31/2026`
  - `ymd`: Year first: `2026-12-31`
- **Scope:** global or workspace
- **Since:** 0.30.0

Also in the Paste dialog, for one paste.

### Paste row cap {#results-pastemaxrows}

`results.pasteMaxRows`

The most rows one paste may write. A paste over more is refused in the Paste dialog, with the reason.

- **Default:** `10000`
- **Scope:** global or workspace
- **Since:** 0.30.0

## Browsing and editing

### Mark the rows a window function read {#results-windowrows}

`results.windowRows`

With one cell selected in a column made by a window function (`sum(amount) over (...)`), the grid colors the rows calculated together with it and, stronger, the ones it was calculated from. The status bar counts them and Properties says the rest. It is worked out from the rows of the result, without asking the server.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.37.0

### Browse row limit {#results-browserows}

`results.browseRows`

How many rows Browse Data reads when it opens a table or view, so a click on a huge table stays quick. 0 reads every row.

- **Default:** `1000`
- **Scope:** global or workspace
- **Since:** 0.21.0

The limit is part of the query itself, so Copy Command and Refresh show it. The row picker in a browsed table's header changes it for that tab and saves your choice here; tabs already open keep their own limit.

### Editing a result {#results-editmode}

`results.editMode`

How an editable result's rows are edited: in the row form, one row at a time, or inline in the grid's cells, as in a spreadsheet. The mode switch at the start of the results bar's edit buttons changes it for one tab (a click goes to the other mode, its arrow holds the Edit Mode menu, as do a cell's right click and the result's ... menu), and the row form's Edit inline turns a tab to the cells with what was typed in the form. A data file's grid (a CSV or Excel file) follows it too, the row form writing into the file at once.

- **Default:** `modal`
- **Values:**
  - `modal`: The row form: every column with its type and flags, each Update written at once.
  - `inline`: The cells: type over a value, each row checked against changes others made since editing began; when the changes are written is the next setting.
- **Scope:** global or workspace
- **Since:** 0.30.0

### Saving inline changes {#results-inlinesave}

`results.inlineSave`

When inline editing writes what you change: together, when you press Save, or each change at once, as you finish it. Save Each Change at Once in the Edit Mode menu (the arrow of the results bar's mode switch) changes it for one tab.

- **Default:** `together`
- **Values:**
  - `together`: Every change waits, marked, until Save writes them all in one transaction, all or nothing, or Revert takes them back without touching the database.
  - `each`: A cell is written when you finish editing it (Enter, Tab, a pick), a new row when you leave it with every required value given, a deleted row once you confirm; each checked against changes others made since editing began.
- **Scope:** global or workspace
- **Since:** 0.30.0

Where the production guard for data changes is not allow (the connection's, its group's or the global one), changes wait for Save whatever this says. Inside a transaction you opened, each change is written into it and nothing is committed. A change the server refuses stops the writing at once: it and what follows wait in the bar for Save or Revert.

### Inline edit limit (kB) {#results-inlineeditlimit}

`results.inlineEditLimit`

Values larger than this, in kilobytes, are not edited inside the row form, because a very large value in a text box can freeze the app. The field shows the value's size instead, and its expand button opens the value in an editor tab.

- **Default:** `100`
- **Scope:** global or workspace
- **Since:** 0.21.0

0 removes the limit.

## Large results

### Result kept in memory before spilling {#results-spoolmemory}

`results.spoolMemory`

How much of a result is kept in memory before the rest is written to disk. Rows on disk are just as available, so this only trades memory against disk writes.

- **Default:** `32 MB`
- **Values:** `8 MB`, `32 MB`, `128 MB`, `512 MB`, `2 GB`
- **Scope:** global or workspace
- **Since:** 0.21.0

Each tab keeps its last result. Raise it on a machine with plenty of memory and a slow or network disk. Where the rest goes is `results.spoolDir`.

### Free disk space to keep (bytes) {#results-spoolreserve}

`results.spoolReserve`

The free disk space, in bytes, PlumeSQL always leaves when it writes results to disk. If storing more rows would go below it, PlumeSQL stops storing rows and only counts the rest, and the result's stats line says so.

- **Default:** `2147483648`
- **Scope:** global or workspace
- **Since:** 0.21.0

This is not a limit on result size: results are kept whole, in memory up to `results.spoolMemory` and on disk beyond that. The default, 2147483648, is 2 GiB.

### Result spill folder {#results-spooldir}

`results.spoolDir`

The folder where large results are written while a tab holds them. Empty uses the system temp folder; pick a disk with more room if that one is small.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.19.0

The files are deleted when the tab runs its next query, closes or disconnects. Global only: a workspace cannot choose where PlumeSQL writes.

## Messages and Problems

### Message grid columns {#messages-columns}

`messages.columns`

Which columns the Messages grid shows, as a comma-separated list in display order. You can also change them in the grid: right-click a header (or use its ellipsis button) to show or hide columns, and drag a header to move it.

- **Default:** `statement,time,level,code,message,duration,detail,hint,location`
- **Values:**
  - `statement`: The command the row came from.
  - `time`: When the message arrived.
  - `level`: Severity: `ERROR`, `WARNING`, `NOTICE` and so on.
  - `code`: The SQLSTATE error code.
  - `message`: The message text.
  - `duration`: The command's run time, on its completion row.
  - `detail`: The server's detail.
  - `hint`: The server's hint.
  - `position`: Where in the statement the error is, in characters.
  - `internalPosition`: The same, inside an internal query.
  - `internalQuery`: The internal query that failed, such as one a PL/pgSQL function ran.
  - `location`: Where: the context, such as the PL/pgSQL call stack.
  - `schema`: The schema of the object involved.
  - `table`: The table involved.
  - `column`: The column involved.
  - `dataType`: The data type involved.
  - `constraint`: The constraint involved.
  - `file`: The server source file that reported it.
  - `line`: The line in that source file.
  - `routine`: The server source function that reported it.
- **Scope:** global or workspace
- **Since:** 0.20.0

All but `statement`, `time` and `duration` are fields of the server's message, shown as received. An empty list shows the default columns. Changes made in the grid are saved for the workspace, or globally when none is open.

### Problems grid columns {#problems-columns}

`problems.columns`

Which columns the Problems tab shows, as a comma-separated list in display order. You can also change them in the grid: right-click a header (or use its ellipsis button) to show or hide columns, and drag a header to move it.

- **Default:** `line,severity,code,condition,message,detail,hint`
- **Values:**
  - `line`: The script line where the problem is.
  - `severity`: Severity: `ERROR`, `WARNING` and so on.
  - `code`: The SQLSTATE error code.
  - `condition`: The error's condition name, as a PL/pgSQL exception handler writes it.
  - `message`: The message text.
  - `detail`: The server's detail.
  - `hint`: The server's hint.
  - `position`: Where in the statement the error is, in characters.
  - `internalPosition`: The same, inside an internal query.
  - `internalQuery`: The internal query that failed, such as one a PL/pgSQL function ran.
  - `where`: The context, such as the PL/pgSQL call stack.
  - `schema`: The schema of the object involved.
  - `table`: The table involved.
  - `column`: The column involved.
  - `dataType`: The data type involved.
  - `constraint`: The constraint involved.
  - `file`: The server source file that reported it.
  - `routine`: The server source function that reported it.
- **Scope:** global or workspace
- **Since:** 0.21.0

The Note and Fix columns appear on their own when a problem has one. An extension file's Problems keep their own four columns. An empty list shows the default columns. Changes made in the grid are saved for the workspace, or globally when none is open.

### Show command tags in Messages {#messages-showcommandtags}

`messages.showCommandTags`

Whether Messages also lists the completion tag (like `SELECT 3`) of commands that return rows. It repeats the row count the results already show.

- **Default:** `off`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Commands that return no rows (`UPDATE 10`, `CREATE TABLE`, a `DO` block) always show their tag, because it is their only answer. Notices, warnings and errors always show. Also Show Command Tags in the Messages dots menu.
