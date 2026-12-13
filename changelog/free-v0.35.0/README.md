# PlumeSQL 0.35.0

[![PlumeSQL 0.35.0: what's new, a tour of the release](media/overview.jpg)](https://youtu.be/P5lOZL0gSDg)

Five minutes of what is new: a color, a logo, icons and themes for the
window, Excel files you edit and query with SQL, a report made from a
script, and Claude Code changing a theme through PlumeSQL.

Open your CSV and Excel files as tables, edit them, and query them with
SQL. Turn a script into a report you can share. Put connections into
groups inside groups, give each one an icon, and switch a tab to another
database in two clicks. And make the window your own with icons, themes
and a color for each workspace.

## Highlights

- **CSV and Excel files open as tables.** A `.csv`, `.tsv` or `.xlsx`
  file opens in the same grid a query result has. Change the cells and
  Save writes them into the file.
- **Query a file with SQL.** One button copies a CSV file or the sheets
  of a workbook into temporary tables and opens a script on them. What
  you change with SQL can go back into the file.
- **Reports.** A script of queries becomes a Markdown document with each
  query's result as a table or a chart.
- **Groups inside groups.** Connection groups can hold other groups, like
  folders, and connections can have an icon.
- **Switch Database.** Move a tab to another database on the same server
  from the tab's connection menu.
- **A table's indexes, keys and constraints** are listed under the table
  in the Objects tree.
- **Did You Mean for more mistakes.** A misspelt table, function, type,
  PL/pgSQL variable or enum value is fixed with one click.
- **Icons and themes.** Choose an icon for any row, use a theme that
  carries icons, and save the look you have as a theme of your own.
- **Five new themes** in the Marketplace: two that change only the icons,
  and three that change the colors and the icons together.
- **A color for each window,** so you see at once which workspace you are
  in.
- **More for AI tools.** When you allow it, an AI tool such as Claude Code
  can work in the PlumeSQL window, on your screen.

## Spreadsheets and CSV files

### Open a CSV or Excel file as a table

A CSV file is a table saved as text: one row per line, the values
separated by commas (a TSV file uses tabs). Until now, opening one from
the Explorer showed its text. Now it opens as a grid, the same grid a
query result has: it sorts, filters and works with extensions such as
charts.

![An Excel workbook open as a grid, its sheets on a strip under the rows](media/excel-grid.webp)

- **Grid or Source.** A switch at the start of the tab's toolbar goes
  between the rows (**Grid**) and the file's text (**Source**).
- **Columns get a type.** PlumeSQL reads every value of a column. When all
  of them are numbers, dates or true/false, the column gets that type and
  sorts that way. A value such as the postal code `01001` stays text.
- **No header line?** Right-click a column header and uncheck **First Row
  Names the Columns**.
- **Excel workbooks too** (`.xlsx` and `.xlsm`). Excel does not need to be
  installed. The sheets are listed on a strip under the rows. **Table**
  reads the table on a sheet, with its first row as column names; **Sheet**
  shows every row and column under Excel's own names (columns A, B, C,
  rows from 1), so row 7 in the grid is row 7 in Excel. A cell with a
  formula shows the result Excel saved, and when you select it, its
  formula. PlumeSQL reads values, not formatting: a cell Excel shows as
  `20.0%` reads `0.2`. The older `.xls` format and
  workbooks protected with a password are not read.
- **Large files.** A CSV file over 8 MB used to be refused. It now opens
  as a grid (without the Source view, which is too large for the editor).
- **The marks** beside these files in the Explorer and on their tabs (CSV,
  TSV, and a new XLS) are now in color.

PlumeSQL reads these files as UTF-8, the encoding most files use today.
A file in another encoding shows some letters wrong.

### Change the cells and save them into the file

You edit a CSV file's rows the way you edit a table's: in a form
(double-click a row), or right in the cells. **Save** writes the changes
into the file.

- **Only what you changed is rewritten.** The other lines stay as they
  were, character for character. Either every change is written or none
  is.
- **It checks first.** If another program changed the file after PlumeSQL
  read it, or the file is read only, Save writes nothing and the Console
  (the panel at the bottom of the window that records what PlumeSQL did)
  says why.
- **Undo.** The Console's entry for a Save has an **Undo** button that
  puts the rows back. It is offered for your last 16 saves, and refused
  when the file was changed again since.
- **A column keeps its type.** In a column of numbers PlumeSQL refuses a
  word, and in a column of dates a date not written as `2026-12-12`, and
  it says why. Otherwise the file would quietly turn that column into
  text.
- **In an Excel workbook** you can change the values of cells, and Save
  writes them into the sheet. The formatting, the other sheets and the
  charts stay as they were. A date is written the way Excel stores it.
  Rows cannot be added or deleted, and a cell with a formula cannot be
  changed (it is marked **fx**). Save refuses a few cells it cannot write
  safely, such as a cell hidden inside merged cells or on a protected
  sheet, and names them in the Console. A workbook with macros (`.xlsm`)
  is read only. Excel calculates the formulas again the next time it opens
  the file.
- **Open in Excel.** On a Mac or a Windows computer with Excel installed,
  a workbook's tab has an **Open in Excel** button. When you save there
  and come back, the grid shows the saved file.
- **Nothing reaches a database.** PlumeSQL reads and writes these files
  on your computer. The tab needs no connection.

### Query a file with SQL

PlumeSQL could already load a CSV file into a table (**Import File as
Table** in the command palette). Now a data file's tab has a **Query with
SQL** button that does much more:

- It copies the file's rows into a **temporary table** and opens a new
  script with `select * from` that table, ready to run. A temporary table
  exists only for that script's connection: no one else sees it, and it
  is gone when the script closes or disconnects.
- For an Excel workbook you tick the sheets you want, and each becomes a
  table of the same script, so you can join them in one query.
- A column `_row` holds each row's number in the file (for a sheet, the
  row number Excel shows), so a row you find with SQL is easy to find in
  the file.
- It asks first. A window shows the file, the connection, the table's
  name and what will be created. **Cancel** creates nothing.

![The question Query with SQL asks before it loads a file](media/query-with-sql.webp)

**The file and the table follow each other.** The box **Write what is
committed to the table back into** the file is ticked unless you untick
it:

- When you change the table with SQL (`update`, `insert`, `delete`) and
  commit, PlumeSQL writes the same change into the file. A change you roll
  back is not written. To know what you committed, PlumeSQL adds small
  functions and triggers to the temporary table only (a trigger is a piece
  of code the database runs when a row changes). **Show details** in the
  window lists each of them by name.
- When you change the file in its grid and save, PlumeSQL makes the same
  change in the table at once and shows the SQL in the Console. If the
  script has a transaction open or a query running, it writes that SQL at
  the end of the script for you to run instead.
- In an Excel sheet's table, `insert` and `delete` are refused, and so is
  a change to a cell with a formula, because the sheet's grid cannot take
  them either.
- What the table writes into a CSV file is written the way PostgreSQL
  gives it: a date with a time as `2026-12-12T10:00:00`, true/false as
  `true` and `false`. Such a write has no Undo.
- If the file is changed in another program or in its Source view,
  PlumeSQL can no longer match the rows. It stops and says so in the
  Console, and **Load Again** loads the file anew.

Save the script and PlumeSQL proposes the file's name with `.sql` added
(`prices.csv.sql`). After a restart the table is gone, and a bar above
the saved script offers **Load** to make it again.

## Reports

### A report from a script

Right-click a script in the Explorer and choose **Create Report** (or
**Create Report from This Script** in the command palette, F1). PlumeSQL
writes a Markdown document beside the script, `morning.report.md` for
`morning.sql`, and runs the script's queries into it. Markdown is the
plain text format GitHub shows as a formatted page, so you can commit the
report and your team reads it there.

![A report: comments as text, each query's result as a table, and a chart](media/report.webp)

- **Your comments become the text.** A comment line that starts with `#`
  is a heading, the others are paragraphs.
- **Each query's result is a table** under the query, 50 rows at most
  unless you change it, with the connection's name and when it was read.
- **A chart becomes a picture.** A query that opens on a chart (a line
  such as `-- @extension vega-lite open` above it) is drawn into the
  report as a picture, kept in a folder beside the report.
- **An error stands where the result would be,** in PostgreSQL's words,
  and the rest of the report still runs.
- **Only reading runs.** Only `SELECT`, `WITH`, `VALUES` and `TABLE`
  statements that read are run, on a connection PlumeSQL opens read only.
  Every other statement, such as an `UPDATE`, a `SET` or a `CALL`, is
  shown in the report and marked as not run.

**Keeping it up to date.** **Refresh Results** at the top of the report
runs the queries again, and a small button beside each query runs only
that one. Opening a report from the Explorer (a click or Enter) refreshes
it when it is not open yet, and so does the first time you see it after
starting PlumeSQL (the setting **Refresh a report's results when it is
shown**). When you save the script, the report's text follows it; a query
you changed says it was not run yet until the next refresh.

**In the Explorer** the report is a row right after its script, with
when it was last read, or the number of errors in red. It goes with its
script: renaming, moving or deleting the script takes the report along
(deleting asks first).

## Connections

### Groups inside groups

A connection group can now hold other groups, the way a folder holds
folders, for example **Production ▸ EU ▸ Frankfurt**.

![The Connections tree with groups inside groups and connection icons](media/connection-groups.webp)

- **New Group Inside…**, in a group's right-click menu, makes a group in
  it.
- Drag a group onto another group to put it inside, or onto the empty
  space of the tree to bring it to the top. Everything in it moves along.
  **Move Group to…** in its menu does the same from the keyboard.
- **New Connection…** in a group's menu creates the connection in that
  group.
- In the connection editor, the **Group** field takes a path:
  `Production/EU`.
- A connection takes what it does not set itself (its color, icon,
  production guard, session parameters and more) from the nearest group
  around it that sets it, and **Read only** from any group around it. The
  connection editor names the group a value comes from, and a group's own
  editor shows what it takes from the groups around it.

The tree no longer has **Vault** and **Discovered** folders. Vault is
PlumeSQL's encrypted store of the connections you saved, and Discovered
are the connections PlumeSQL found in your project's files. A small round
mark at the end of each row now says which kind it is, and the row's
tooltip says where it comes from and, when it is not available, why.

### Change a connection right in the tree

- A connection's right-click menu has **Rename**, **Color**, **Icon** and
  **Properties**.
- **F2** renames a connection in place, as it does a file. It used to open
  the editor.
- With the pointer on a connection, buttons appear on its row: **New
  Script**, **Browse Objects** and **Edit**.
- **Properties** shows the connection's page in the Properties tab, where
  its name, description, icon, group, read only, production guard,
  transaction options and session parameters change at once, without
  opening the editor.

### An icon for each connection

A connection could already have a color. Now it can also have an icon in
place of the PostgreSQL elephant: one of 39 pictures (a rocket, a cloud,
a flask, a house, a cat and more) drawn in the connection's color, or an
emoji. **More…** opens a gallery of over 2,000 more.

Choose it under **Icon** in the connection editor, or from **Icon** in
the connection's right-click menu. A group can have an icon too, and its
connections without one of their own show it. The icon appears wherever
the elephant stood: in the Connections tree, beside a script's Run
button, in the status bar and at the top of the Objects tab, whose bar now
takes the connection's color.

### Switch a tab to another database

A connection in PostgreSQL leads to one database. To work in another
database on the same server, click the connection beside a script's Run
button and choose **Switch Database…**. It lists the server's other
databases:

- If you already have a connection to the one you pick (same server, same
  user), the tab moves to it.
- If not, PlumeSQL asks for a name and creates the connection for you, a
  copy of the tab's connection that leads to that database, in the same
  group. Escape creates nothing.

The command palette has it as **Switch Database for This Tab…**. Until
now this was done with **Open Database…** in the Connections tree, which
created the connection without asking for its name; it now asks too.

The same menu has two more new entries: **Test Connection**, and **No
Connection** (see Disconnect below).

### Disconnect keeps the connection, and asks before you lose work

**Disconnect**, in a tab's connection menu, now closes the tab's session
with the server and keeps the connection chosen: the tab connects again
the next time you run something. **No Connection** does what Disconnect
did before: it also leaves the tab without a connection.

When a session closes, PostgreSQL throws away a transaction you have not
committed and your temporary tables. PlumeSQL warned about an open
transaction only when you moved a script to another connection. It now
asks on Disconnect, No Connection, Switch Database… and when you choose
another connection for the tab: it says the open transaction will be
rolled back, and lists the temporary tables by name. When there is nothing
to lose, it asks nothing. Closing a tab works as before.

### A stopped server comes back by itself

When a database server stops, its connection turns red in PlumeSQL.
Starting the server again used to leave it red until you tested it. Now
PlumeSQL tries the connection you are looking at (the one the Objects tab
shows, or the one the tab in front uses) again every 10 seconds while the
window is visible, and the red goes away once the server answers. A
server that refuses your password is not tried again and again, so your
account is not locked. A connection through an SSH tunnel is tried less
often, up to 5 minutes apart.

To try at once, press **Test** beside the red connection at the top of
the Objects tab.

### Look at another database without moving your script

The Objects tab shows the database of the tab in front. So when a script
is in front and you click another connection in the Connections tree,
PlumeSQL asks what to do. Besides moving the script there or opening a new
script, there is now **Open Connection Tab**: it opens that connection's
own tab, and the Objects tab shows its database while that tab is in
front. Your script stays as it was, with its open transaction and
temporary tables. **Next time** in the same question makes your answer
the default; you change it in Settings, under Connections, **With a
script on another connection**.

### SQL that runs when a tab connects

A connection can now run SQL of yours each time a tab connects to it, for
example `select current_database(), current_user;` to see at once which
server you are on, or `set search_path = app, public;`.

- **Where:** in the connection editor, **Run on connect** in the Session
  section. Set it on a group and every connection in the group uses it;
  in Settings it applies to every connection without its own.
- **The answer** goes to the Console unless you choose the tab's results,
  or nothing.
- It runs on the tab's own session, so what it sets stays in force for
  that tab. A command still running after 30 seconds is stopped.

**Nobody can slip a command in.** PlumeSQL asks you when a command is
saved, new or changed: in the desktop app your system confirms it is you
(Touch ID or your password on macOS, a system dialog on Windows and
Linux), in a browser PlumeSQL's own question shows the SQL in full. A
command that got into the settings any other way does not run; the
Console says so and offers **Review**. A command is never taken from a
workspace's settings, so a project you clone cannot bring one along.

### Copy a saved password

A password you saved in PlumeSQL is kept in the Vault, encrypted, and
there was no way to get it back out. Now **Copy**, beside "Saved in the
Vault." in the connection editor, and **Copy Password…** in a
connection's right-click menu copy it to the clipboard. PlumeSQL asks
first: Touch ID or your password in the desktop app on macOS, a
confirmation on Windows and Linux and in a browser. The password is never
shown, and the Console records that it was copied, never the password.
On Linux this needs wl-clipboard, xclip or xsel installed.

### An SSH tunnel in a `.env` file

PlumeSQL finds connections in your project's `.env` files (text files of
`NAME=value` lines). Such a connection can now go through an SSH tunnel
(a way to reach a database through another server you can sign in to)
described in the same file:

```sh
PGHOST=localhost
PGDATABASE=app
PGUSER=app

PLUMESQL_SSH_HOST=bastion.example.com
PLUMESQL_SSH_USER=deploy
PLUMESQL_SSH_KEY_FILE=~/.ssh/id_ed25519
```

`PGHOST` is then the database as the SSH server sees it. Common names
from other tools are read too, such as `SSH_HOST`, `PG_SSH_HOST` or
`BASTION_HOST`, with a warning on the connection that names the variable;
an empty `PLUMESQL_SSH_HOST=` line turns the tunnel off. Without a key
file or a password the tunnel signs in with your SSH agent. Everything
PlumeSQL reads from project files is described in
[Connection files](https://github.com/hercstack/plumesql/blob/main/docs/CONNECTIONFILES.md).

### See which connection you are working on

The left end of the title bar now names the connection of the tab you
are in, with its group: **shop in Production / EU**. It takes the
connection's color, so a production database stands out, and says **in
transaction** in amber while a transaction is open. A click on it
switches the script's connection. Right-click the title bar and uncheck
**Connection Environment** to hide it. If you have changed which buttons
your title bar shows, check it there to add it.

## The Objects tree

### Indexes, keys and constraints under a table

The arrow on a table's row in the Objects tab opened its columns,
**Depends on** and **Used by**. It now also lists, each in a section of
its own:

- **Constraints:** the primary key, unique constraints and checks with
  their condition.
- **Foreign keys:** where the table's keys point, such as
  `(customer_id) → shop.customer (customer_id)`.
- **Referenced by:** the tables whose foreign keys point to this one.
- **Indexes:** each with its kind and columns, such as
  `unique btree (order_id)`, and which key it serves.
- **Triggers**, **Policies** and **Rules**.

![A table expanded in the Objects tree: its columns with PK and FK, its constraints and indexes](media/objects-table.webp)

Columns that are part of the primary key or of a foreign key are marked
**PK** and **FK**. Every section shows how many rows it holds, and one
with more than 25 starts closed (the setting **Open a row's sections up
to**). With the pointer on one of these rows, a button shows that
object's own row in the tree.

### Partitioned tables read as one table

A partitioned table splits its rows into many smaller tables, such as one
per month. In a Database Dictionary and on a diagram each partition used
to appear as a table of its own. Now they fold into their table:

- **In a Database Dictionary**, one line under the table says how it is
  partitioned and how many partitions it has, with the first and the last.
  The Dictionary page's **Partitions** setting can list them all instead,
  or show each as a table as before.
- **On a diagram**, New Diagram and adding a folder take the partitioned
  table and leave its partitions out.
- **In the Objects tree**, rows that stand on a partition are gathered
  under **On partitions** in a table's **Referenced by** and **Used by**,
  after the database's next Refresh.

TimescaleDB's chunks (the pieces it splits a table into) are treated the
same way.

### A faster Refresh you can watch

**Refresh** reads what a database holds again. On a server far away it is
now more than twice as fast: in our measurement on a remote server with
about 2,300 objects, checking for changes went from about 3.1 s to
1.3 s, and a full refresh from about 7.5 s to between 3.2 and 3.7 s. When
a script tab is already connected to that database and is not busy,
Refresh reads through it instead of opening a new connection, which saves
the time a connection takes to open. While a refresh runs, the bar at the top of the
Objects tab counts the seconds.

## Writing SQL

### Did You Mean for tables, functions, variables and values

While you type, PlumeSQL asks your database whether each statement is
correct and underlines mistakes. When the mistake is a misspelt name, the
lightbulb beside the statement offers the right one, for example
**Replace with orders**, and a click fixes it.

![A misspelt table name and the fix PlumeSQL offers](media/did-you-mean.webp)

Until now this worked for columns only. It now works for:

- a table (`from shop.ordres`), a type or a function,
- a variable inside a PL/pgSQL function (`return v_cont;`),
- an allowed value of an enum column (`status = 'shiped'`).

PlumeSQL offers a name only when exactly one existing name looks like
what you typed. For a misspelt column it offers the one PostgreSQL itself
names in its error.

### Your own schemas first

The list of suggestions that opens as you type now shows your schemas
before PostgreSQL's internal ones (`pg_catalog`, `information_schema`),
and no longer lists the internal `pg_temp_…` schema. When you are about
to type the value of a column that points to another table (a foreign
key), **Pick from customer…** is now the first suggestion, also when
the query gives its tables short names (`o.customer_id = `).

### A suggestion list you can read

The list used to have a fixed width and cut long suggestions short. It
now grows to fit its longest suggestion, so you can read a whole join
condition. Each column shows its type beside its name (`price
numeric(10,2)`).

### A hint when a filter has no index

When a query filters or joins a table of 10,000 rows or more on a column
that no index helps with, the lightbulb suggests the free Performance
refactors extension. Installed, it offers to write the `CREATE INDEX`
statement above your query. Nothing runs: you decide. The hint appears
from the second time you open the lightbulb on a connection, because the
first time PlumeSQL is still reading the sizes of your tables.

```extensions
performance-refactors
```

## Icons and themes

### Icons of your choosing

Right-click a row in the Objects tab or in the Explorer and choose
**Icon…**. Pick one of PlumeSQL's icons or one of the 2,181 icons of
Lucide, a free icon set, by typing a word (cat, cloud, chart), or type
an emoji. Add a color if you like. The icon can go on that row, on a
folder and everything in it, or, in the Objects tab, on every object of
one kind (all tables, for example).

![The icon gallery](media/icon-gallery.webp)

**Color the object kinds**, in Settings under Objects, colors the icons
of the Objects tab by kind: tables blue, views green, functions violet,
indexes yellow, constraints red. It is off until you turn it on.

**Product icon themes** from VS Code (such as Material Product Icons) can
now draw the kinds of objects. Install one from Open VSX, the public
registry of VS Code extensions, and choose it under **Themes ▸ Product
Icon Theme…**.

### Themes that carry icons

A theme from the Extensions tab could change the window's colors. It can
now also carry icons, or carry icons alone: for the kinds of database
objects, for files and folders, and for the window's own buttons, such as
Run. Icons it does not draw stay PlumeSQL's own. Colors and icons are
separate choices, so you can use one theme's colors with another theme's
icons. The five new themes described under New in the Marketplace below
are of this kind.

A theme's page now says what the theme changes, and for a theme with
icons it draws a sample of the Objects tree as it is and as it will look.
**Install and Use** puts its colors and icons on together, and **Stop
Using** takes both off.

### Themes can style text

A theme can now say how the words of the window are written: in which
font, bold or not, italic or not, a little larger or smaller. For
example, a theme can write the comments under rows in the trees upright
and one pixel smaller, and table names in bold. The code editor and the
results grid keep the font and size you set in Settings.

### Save your look as a theme

**Save Current Appearance as Theme…** (under Themes in the app menu, in
the command palette and at the end of the **Select Color Theme** list)
saves the colors and the icons you use now as a theme of your own, in
**My Extensions** in the Extensions tab, and opens it for you to change. It replaces **New Theme from Current Colors…**, which saved the
colors only. Give it the name of a theme of your own and it updates that
theme, after asking.

While you edit your theme's files, PlumeSQL now underlines mistakes as
you type, and the window changes with every letter, before you save. The
icons file gets the same help the colors file had: suggestions,
explanations when you point at a name, and a square to pick each color.
**Help ▸ Theme Reference** lists everything a theme can set.

### A color and a logo for each window

When several PlumeSQL windows are open, each on its own workspace (the
folder you opened), they look alike. Now each can have its own color:
the title bar, the side tab strip and the status bar take it, and the rest
of the window keeps your theme. A logo can stand at the left end of the
title bar: an icon from the gallery, an emoji, or a picture file of your
own. Set them with **Workspace Color…** and **Workspace Logo…** in the
command palette, or for every window with **Global Color…** and **Global
Logo…**.

![A window in its own color, with a logo and the connection named in the title bar](media/window-color.webp)

### A home tab for each workspace

Right-click a tab and choose **Set as Home Tab**. A small house marks it,
and from then on the workspace opens with that tab in front, even if you
closed it. **Go to Home Tab** in the command palette takes you there.
Click the house to remove it.

## New in the Marketplace

Extensions are free add-ons from the Marketplace, in the Extensions tab.
The ones below are new or have a new version in this release. The themes
need PlumeSQL 0.35.0; the other new versions work on earlier releases
too.

### Two themes that change the icons

These change only the icons, so they go with any colors. They draw the
kinds of database objects, files and folders, and the window's own
buttons, each kind in its color: tables blue, views green, functions
violet, indexes yellow; SQL files blue, JSON files yellow; Run green,
Cancel red.

- **Lucide Objects** draws in thin lines, from the Lucide icon set.
- **Duotone Objects** draws the same pictures with their main shape filled
  in a soft tint, which makes them easier to tell apart at a glance.

![The Objects tree with Lucide Objects on the left and Duotone Objects on the right](media/icon-themes.webp)

```extensions
lucide-objects
duotone-objects
```

### Three themes with colors and icons

- **Blue Hour**, a dark theme in the blues of dusk with one sky-blue
  accent.

  ![PlumeSQL in Blue Hour](media/theme-blue-hour.webp)

- **Green Screen**, green on black like an old terminal, with the code
  font everywhere and square corners.

  ![PlumeSQL in Green Screen](media/theme-green-screen.webp)

- **Paper and Ink**, a light theme of warm paper and dark ink, with
  comments in the trees written as small sepia notes.

  ![PlumeSQL in Paper and Ink](media/theme-paper-and-ink.webp)

```extensions
blue-hour
green-screen
paper-and-ink
```

### New versions

- **Eighteen of the themes PlumeSQL publishes** use the new text styles: in most of
  them, the comment under a row in the trees is written in the color the
  editor uses for a SQL comment. Desktop 95 has a bold title bar, High
  Contrast heavier names in the trees, and Retro its numbers in the code
  font. PlumeSQL Classic is unchanged.
- **Size heatmap** (it tints each table by its size) can now use another
  color than red, or a scale from green through amber to red, with its
  new `color` option. In PlumeSQL 0.35.0 its mark in the Objects tree is
  a small square that fills up with the table's size (see Fixed).
- **Performance refactors** is the extension the new index hint suggests
  (see Writing SQL).
- **Explain plan** and **JSON refactors**: with a table written by a short
  name (`o.ship_city`), they now read the whole name, not only the `o`.

## AI tools

### More an AI tool can do, when you allow it

PlumeSQL's MCP server (MCP is the way AI tools such as Claude Code or
Cursor connect to other programs; **Help ▸ AI**) told an AI tool what your
databases look like. It can now tell more, and do more. What goes further
than reading is a switch on the **MCP server** page, off until you turn it
on.

![The AI page's switches, and the icons beside the MCP button that show which are on](media/ai-switches.webp)

- **Without a switch,** the AI tool now also learns how your tables are
  used (rows, size, how often they are read, which indexes are used),
  the notes on your diagrams and your text in the Database Dictionary,
  and how PlumeSQL itself works (its settings, extensions and themes).
  Three new ready-made requests appear in your AI tool: make a query
  faster, write comments for undocumented tables, and review a change to
  the structure. Your tables can be attached to a message (in Claude
  Code, type `@`).
- **Window:** the AI tool sees your open tabs and the script in front, and
  can open files, write into a script, check a script without running it,
  and propose structure changes that wait for you in **Review Changes**.
  What it writes is not run.
- **Result rows:** it may also read the first 20 rows of a result. Those
  rows go to the company whose AI tool you use.
- **Run:** it may run the script in front, on the same path as your own
  Run: a read-only connection stays read only, and every question PlumeSQL
  asks before a run is asked of you, on your screen.
- **Run read-only statements:** it may run one statement that only reads,
  in a tab named **AI query** on a connection that refuses changes, and
  read its first 50 rows.

Result rows, Run and Run read-only statements work only while Window is
on. An AI tool never runs anything on a connection of the Production
group or one you hid from AI tools, and it cannot change these switches. Every
change it makes is a line in the Console. While the MCP server runs, a
small icon beside its button in the title bar stands for each switch that
is on.

## Smaller new things

- **Extensions on a result from one menu.** Right-click a column header,
  choose **Extensions**, and add an extension, choose how its chart shows
  (in its own tab, before, beside or instead of the grid) or remove it.
  **Add Extension…** lists only extensions that work on a result, and
  those you have not installed yet.
- **A language for a value opened in a tab.** **Open Value in Tab** on a
  cell now has a language button: SQL, JSON, JavaScript, Python, Markdown
  or a language from Open VSX. PlumeSQL remembers it for that column.
- **Pictures open as pictures.** An image file (PNG, JPEG, GIF, WebP, BMP,
  ICO, AVIF) opens as the picture. Another file that is not text says so,
  with **Open Anyway**, instead of filling the editor with unreadable
  characters.
- **Open in Default App.** Right-click a file in the Explorer to open it
  in the program your system uses for it.
- **Views of connections.** **Show in View** on a connection or a group
  gathers it in a view of your own. Any view can now have an icon and a
  color, and **+** adds rows to it.
- **An Outline for a Database Dictionary.** With a dictionary open, the
  Properties tab has an **Outline** page listing its headings and tables.
- **The Console's `results`** also reads a CSV file or an Excel sheet,
  follows the result you last clicked, and `results.all` lists every
  result of the script.
- **psql commands complete.** After `\d shop.` you get only the objects of
  the `shop` schema. (psql is PostgreSQL's command-line client; its
  commands such as `\d orders` work in a PlumeSQL script.)
- **PlumeSQL on Discord.** Discord is a free chat app, and PlumeSQL now
  has a community there for questions and ideas. **Join Us on Discord**
  in the Help menu and the command palette, **Discord** on the About page
  and a button in the title bar open
  [plumesql.com/discord](https://plumesql.com/discord). If you have
  changed which buttons your title bar shows, right-click it and check
  **Join Us on Discord** to add the button.

## What changed

### Data files open as a grid

A `.csv`, `.tsv`, `.xlsx` or `.xlsm` file opened from the Explorer now
shows its rows, an image shows the picture, and another file that is not
text says so, with **Open Anyway**. The text of a CSV or TSV file is one
click away, under **Source**.

### Disconnect and F2 on a connection

**Disconnect** in a tab's connection menu now keeps the connection chosen;
**No Connection** is what Disconnect did. **F2** on a connection renames
it; **Edit** opens the editor.

### The Connections tree

The Vault and Discovered folders are gone, and so are the settings
**Connection kind nodes** and **Connections tree order**. **Unhide Hidden
Connections** is now in the Connections pane's **⋯** menu.

### Red connections are tried again

A red connection you are looking at is tried every 10 seconds, even with
**Check connections automatically** off. A connection or group whose own
check is set to **Off** is left alone.

### The Objects tree

Sections with more than 25 rows start closed. **Used by** no longer lists
a table's indexes, constraints and triggers, which have sections of their
own. The first Refresh after the update reads each database's structure
again in full, so it takes a little longer.

### Refresh may use your script's session

When you press **Refresh** and a script tab on that database is connected
and idle, the refresh reads through it, and that tab's Run waits a moment
until it ends. If the tab in front is on that database but not connected
yet, Refresh connects it.

### Suggestions

A column's suggestion shows its type; the rest of its definition is in the
panel beside the list. `-- @extension` suggests only extensions that can
be attached that way.

### The Console's `results`

With several results, `results` on the Console's line is now the one you
last clicked in, not always the first.

### The result's Extensions menu

**Extensions…** and the **Beside the Grid** switch became the
**Extensions** submenu described above.

### Save Current Appearance as Theme

It replaces **New Theme from Current Colors…**.

### Shorter diagram menu

A right click on an empty spot of a diagram shows a shorter menu that
opens at the pointer. The less common commands are grouped in it under
**Insert Here**, **Layout Method**, **Select By** and, when something is
selected, **Arrange**.

### Names of commands

Commands are spelled the same in the command palette as in the menus
(**Check Connections**, **New Connection…**, **Cancel Query**), and
"schema change" became "structure change" in tooltips and settings.

### Open VSX

In the Extensions tab, Open VSX lists languages only when you look for
one, each package says what PlumeSQL uses of it, and AI assistants are
left out, since PlumeSQL cannot use them. A new extension in the
Marketplace stays marked as new until you have seen its row.

### A second window's MCP server

The MCP server of a second PlumeSQL window did not start, because the
port was taken. Each window now has its own MCP server, the second one on
the next free port. Your AI tool stays set up for the first window and
can switch to another.

## Fixed

Writing SQL:

- **A misspelt column after a table's short name.** In `o.orderd_at`,
  only the `o` was underlined, so pointing at the column showed nothing.
  The whole name is underlined now.
- **A temporary table made inside an open transaction** was suggested only
  after COMMIT or ROLLBACK. It is suggested at once.
- **A click at the end of a line no longer runs your query.** The small
  Run, Explain, Select and Copy links beside a statement now stand further
  from the text.
- **No false warning on a correct sum.** PlumeSQL warned that a join
  repeats rows for sums that were correct, such as
  `sum(oi.quantity * p.price)`. A sum that really counts twice is still
  marked, and the warning names the table that causes it.
- **The cursor lands after the closing quote** of a value picked from the
  suggestions.
- **The panel beside the list of suggestions** shows a JSON key's example
  value again, and the definition of a foreign key column that has no
  comment. Its descriptions break between words, not inside one.
- **No stray space** at the end of a join PlumeSQL writes for you.

psql commands:

- **`\di`** found no index at all, and `\d` with an index's name said
  there was no such relation. `\di` now lists the indexes in the schemas
  on your search path, with their tables (`\di shop.*` lists those of
  another schema), and `\d` shows how an index is defined.
- **`\dn`** listed only the schemas on your search path. It lists every
  schema but PostgreSQL's own.
- **`\df`** shows psql's columns (Schema, Name, Result data type, Argument
  data types, Type), and `\df shop.restock` finds the function without
  its argument list.
- **`\dT`** no longer shows a column psql does not have, and `\du` heads
  its first column **Role name**, as psql does.

Results:

- **Very large results stay still.** In a result of more than about
  600,000 rows, the rows you were reading slowly slid away while the rest
  arrived, and the row selected with the arrow keys could be cut off at
  its edge.
- **A right click on a result's header** opened the app's general menu. It
  opens the result's own menu now, and the same holds for Messages,
  Problems and a chart's header.

Functions:

- **A syntax error in a PL/pgSQL function** is underlined where
  PostgreSQL reports it, not on an earlier line.
- **The Outline stays put while you type in a function.** It no longer
  empties and refills on every key.
- **PL/Python:** a query's columns are suggested when the call that
  prepares it is split over several lines.
- **Trigger functions:** the warning about a column the table does not
  have says what will happen, and in PL/V8 the tooltip shows the warning
  alone.

The Database Dictionary:

- **Contents** lists the kinds of objects under their schema, indented.
  The same is fixed for indented lists in any Markdown preview.
- **A function with an array parameter**, such as `drop(text[])`, is a
  link in Contents.
- **The first click after a search** follows the link.
- **A link to a column** shows the table's heading above the column.
- **A right click in the margin** opens the document's own menu.

The window:

- **The Objects tab follows a connection's editor and a Database
  Dictionary.** With either in front, it showed the connection used last;
  it now shows theirs.
- **Files made in the Terminal** (by an AI assistant, a build or `touch`)
  show up in the Explorer a moment later, instead of after switching
  windows.
- **A wide table in the Console** keeps readable columns and scrolls
  sideways.
- **Commit and Rollback** tooltips said "open 0s" for a transaction opened
  seconds ago. They show the right time.
- **After installing a theme from Open VSX** the list you were browsing
  stays open.
- **The Console is called the Console everywhere;** a few texts still said
  Log.
- **The MCP server's notice** is shown once, not on every start.
- **A renamed view's tab** fits its new name (desktop app on macOS and
  Linux).
- **Diagrams and a stuck Cmd or Shift key.** When the browser missed that
  you let go of Cmd or Shift (macOS's screenshot keys can cause this in
  Chrome), every later click on a diagram added a card to the selection.
  The library that draws diagrams was updated to a version that lets go
  of the key at the next key, click or turn of the wheel.
- **A graph drawn by an extension** told a screen reader about keys it
  does not have (Delete to remove a card). It now names the keys it has.
- **The Size heatmap** extension marked every table in the Objects tree
  with the same red dot. The mark is now a small square that fills up
  with the table's size, nearly empty and grey for the smallest table.
- **Closed diagrams and editors give their memory back.** A diagram you
  closed stayed in memory until you pressed another key, and every SQL
  editor PlumeSQL closed stayed there until you quit.

## Tell us what you think

Questions and ideas go to
[Discussions](https://github.com/hercstack/plumesql/discussions) or to our
community on [Discord](https://plumesql.com/discord), bugs to
[Issues](https://github.com/hercstack/plumesql/issues) or Report a Bug in
the app's menu. More videos are on
[YouTube](https://www.youtube.com/@plumesql).
