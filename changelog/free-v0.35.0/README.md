# PlumeSQL 0.35.0

[![PlumeSQL: a tour for PostgreSQL professionals](media/overview.jpg)](https://youtu.be/Ljjnxsff8iM)

A video tour of PlumeSQL: 20 features in a little over nine minutes, a
chapter for each. To share it, use
[plumesql.com/tour](https://plumesql.com/tour).

This release makes the editor's suggestions smarter, fixes typos in names
with one click, lets you organize connections in folders with icons of
their own, and keeps very large results steady while they load.

## Highlights

- **A video tour on the Welcome tab.** Help ▸ Welcome now opens with a
  nine-minute tour of what PlumeSQL does. It plays right there.
- **Typos fixed with one click.** Misspell a table, a function, a
  variable or a value, and PlumeSQL offers the name you meant.
- **Better suggestions while you type.** Your own tables come before
  PostgreSQL's internal ones, and the list is wide enough to read.
- **Folders for connections.** Groups of connections can now hold other
  groups, and you move things by dragging.
- **An icon for each connection.** A rocket, a cloud, a flask or any
  emoji in place of the PostgreSQL elephant.
- **A report from a script.** A script of queries becomes a document
  with their results as tables and charts, a plain Markdown file you
  can share.
- **Your AI tool works inside PlumeSQL.** When you allow it, Claude
  Code or Cursor can open files, write into a script, run it and read
  the result in the PlumeSQL window, while you watch.
- **Icons of your choosing for anything in a tree.** Pick from over 2,000
  icons (animals, food, transport and more) or an emoji for a table, a
  folder, a file or a whole kind of object, and color each kind.
- **Themes with icons.** A theme from the Extensions tab can now carry
  icons as well as colors, and the Objects tree, the Explorer and the
  window's own buttons wear them, in color. Five come with this release.
- **A theme of your own in one step.** Save the colors and icons you
  use as a theme, then change it in a text file that checks, completes
  and repaints the window while you type.
- **A color and a logo for each window.** Give a workspace a color, and
  its title bar, status bar and strip of side tabs wear it, so you see
  at once which window you are in.
- **Views of connections, and views that tell where their rows come
  from.** Gather connections and groups in a view of your own, give any
  view an icon and a color, and fill it from the view itself.
- **Copy a saved password.** A password you saved in PlumeSQL can now be
  copied to the clipboard, after you confirm it is you.
- **Switch a tab to another database.** After you create a database, or
  whenever you need another one on the same server, pick it from the
  tab's connection menu instead of setting up a connection by hand.
- **A connection that comes back by itself.** When your database server
  was stopped and you start it again, the connection you are looking at
  turns available within seconds.
- **A table's indexes under its row.** Expand a table in the Objects tree
  and its indexes are listed right after its columns.
- **psql commands work as in psql.** `\df`, `\di` and `\dn` now answer
  the way PostgreSQL's own command-line client does.
- **SQL that runs when a tab connects.** Give a connection a query of
  your own, and every tab that connects to it shows the answer: a quick
  way to see which server you are on.
- **Very large results stay still.** The rows you are reading no longer
  move while millions more arrive.
- **CSV files open as a grid, and you can edit them there.** A `.csv`
  or `.tsv` file opens in the same grid a query's result has, with
  charts and other extensions, and its text one click away. Change
  cells, add and delete rows, and Save writes them into the file.
- **Excel workbooks open as a grid too.** An `.xlsx` file opens with its
  sheets on a strip under the rows, as a table or exactly as the sheet
  is laid out in Excel. The values in its cells can be changed.
- **Ask a file with SQL.** One button loads a CSV file, or the sheets of
  an Excel workbook, into temporary tables of your database and opens a
  script on them. What you change in a table with SQL is written into
  the file, and what you change in the file reaches the table.
- **Faster where it counts.** Grids scroll smoothly, a faraway
  database refreshes in less than half the time, an Excel sheet you
  already opened comes back at once, and large CSV files now open.
- **Extensions managed from one menu.** Add an extension to a result,
  choose how its view shows and take it off again, all from the result's
  menu.
- **PlumeSQL on Discord.** A place for questions, ideas and what you make
  with PlumeSQL. **Join Us on Discord**, in the Help menu and as a button
  in the title bar, opens it in your browser. Right-click the title bar to
  remove the button.

## Writing SQL

### Typos fixed with one click (Did You Mean)

PlumeSQL checks your script against your database as you type and
underlines mistakes. When the mistake is a misspelt name, the lightbulb
beside the line (or Quick Fix in the error's tooltip) now offers
**Did You Mean**, and one click replaces the typo with the right name.

It works for:

- a table (`from shop.ordres`),
- a type or a function,
- a variable inside a PL/pgSQL function (`return v_cont;`),
- one of the allowed values of an enum column (`status = 'shiped'`).

PlumeSQL offers a name only when exactly one existing name looks like
what you typed. For a misspelt column it offers the column PostgreSQL
itself suggests in its error, and when PostgreSQL suggests none, the
three closest column names.

A misspelt column written with its table's short name
(`o.orderd_at`) is now underlined whole. Before, only the `o` was
underlined, so pointing at the column showed nothing.

You can turn the suggestions off with this setting:

```setting
parser.suggestions
```

### Suggestions that put your things first

The list of suggestions that opens as you type (completion) changed in
three ways:

- **Your tables first.** After `from`, `join` or `update`, the schemas
  you created are listed before PostgreSQL's internal ones
  (`pg_catalog`, `information_schema`).
- **Pick a value from its table.** When a column points to another table
  (a foreign key) and you are about to type its value
  (`o.customer_id = `), the first suggestion is now **Pick from
  customer…**. Press Ctrl+Space and Enter, choose a row, and its id is
  written for you. Before, this suggestion was lower in the list when
  the query used short table names.
- **Temporary tables right away.** A temporary table you create inside
  an open transaction is suggested at once. Before, it appeared only
  after COMMIT or ROLLBACK. The internal schema PostgreSQL keeps
  temporary tables in (`pg_temp_...`) is no longer listed among your
  schemas.

### A suggestion list wide enough to read

The list used to have a fixed width and cut long suggestions short. Now
it grows to fit its longest suggestion, up to the width of the editor.
You can read a whole join condition, or the description of each JSON
operator.

- Each column shows its type next to its name (`price numeric(10,2)`).
  The rest of its definition (NOT NULL, a default value) is in the panel
  beside the list.
- A suggestion that still does not fit keeps its name whole; its
  description is the part that gets shortened.
- If you drag the edge of the list to a width you like, PlumeSQL keeps
  that width.

### A hint when a query needs an index

When a query filters or joins on a column of a large table (10,000 rows
or more) and no index helps with that column, the lightbulb now suggests
installing the free
[Performance refactors](https://github.com/hercstack/plumesql/tree/main/extensions/Performance/performance-refactors)
extension. Once installed, it writes the missing `CREATE INDEX` statement
above your query. It does not run it: you decide.

The suggestion appears from the second time you open the lightbulb on a
connection, because the first time PlumeSQL is still reading the sizes
of your tables.

```extensions
performance-refactors
```

## psql commands

psql is PostgreSQL's command-line client. Its short commands that start
with a backslash, such as `\d orders` to describe a table, also work in
a PlumeSQL script and on the line at the bottom of the Console. In this
release they answer the way psql does:

- **`\df`** (list functions) shows the same columns as psql: Schema,
  Name, Result data type, Argument data types and Type. It also finds a
  function when you give only its name. One difference from psql: an
  argument's default value is not shown.
- **`\di`** (list indexes) now lists your indexes and the table each
  belongs to. Before, it showed nothing. `\d` followed by an index's name
  shows how the index is defined.
- **`\dn`** (list schemas) lists every schema in the database. Before, it
  listed only the schemas on your search path.

Suggestions help here too: after `\d shop.` or `\df shop.` you get only
the objects of the `shop` schema, and choosing one writes
`\d shop.orders` correctly. The hint shown in an empty script now uses a
table of your own database as its example.

## Very large results stay still

This matters for results of more than about 600,000 rows:

- The rows you are looking at stay in place while the rest of the result
  is still arriving. Before, they slowly slid out of view.
- When you move down with the arrow keys, the selected row is fully
  visible. Before, its bottom edge could be cut off by a few pixels.

## Connection icons

A connection could already have a color. Now it can also have an icon in
place of the PostgreSQL elephant: one of 39 glyphs drawn in the
connection's color, such as a rocket, a cloud, a flask, a house, a cat
or a fox, or an emoji, which keeps its own colors.

- Choose it in the connection editor, under **Properties ▸ Icon**: the
  elephant comes first, then the glyphs, then a field where you type an
  emoji. The glyph grid works with the arrow keys.
- A group's editor has the same **Icon**. Its connections that have no
  icon of their own show the group's, as they do with its color.
- In the Connections tree, **Icon** in a connection's right-click menu
  lists the glyphs and **Emoji…**, and the **Icon** row of the connection's
  page in the Properties tab offers the glyphs (see below).
- **More…**, in each of these places, opens the icon gallery described
  under Icons of your choosing below, with over 2,000 more icons.

The icon shows where the elephant stood for that connection: in the
Connections tree, on the connection editor's tab, in the script toolbar
and the status bar, at the top of the Objects tab, in the Explorer's marks
of a script's connections and on a diagram's query cards. None of the
glyphs is one PlumeSQL already uses for something else, such as a file, a
table or the padlock of a read-only connection, so a connection never
looks like one of those.

Two things make a connection easier to tell apart at a glance:

- An icon that is not the elephant stands on a small square tinted in the
  connection's color, in each of the places listed above. A house or a
  chip on its own could be anything; on that square it reads as a
  connection. The elephant is shown as before, without the square.
- At the top of the Objects tab, a connection's color now tints the whole
  bar that names the connection. Before, the color was only a thin stripe
  at the bar's left edge, which was easy to miss.

## Icons of your choosing

### The icon gallery

Right-click a row in the Objects tab or in the Explorer and choose
**Icon…**. A dialog opens with PlumeSQL's own icons and the 2,181 icons of
Lucide, a free icon set: animals, food, nature, transport and more. Find
one by typing a word (cat, cloud, chart) or by picking a category, or
type an emoji instead. A color can go with it.

At the bottom of the dialog you choose two things:

- **Apply to:** only this row; for a folder, the folder and everything in
  it, however deep; or, in the Objects tab, every row of its kind, such
  as all tables in every schema.
- **Kept for:** this connection (in every folder you open with
  PlumeSQL), this workspace (the folder you have open), or everywhere.

A row's own icon wins over its folder's, and its folder's over its
kind's. The line under these choices says what the choice wears now and
where it is kept. **Remove** there takes that icon away wherever it is
kept and leaves the dialog open, so you can clear a row, its folder and
its kind one after another.

### A color for each kind of object

**Color the object kinds**, in Settings under Objects, colors the icons of
the Objects tab by kind, in hues taken from your color theme: tables
blue, views green, functions violet, indexes yellow, constraints red,
sequences and types gray. It is off unless you switch it on. A kind's
own icon and color come from the gallery, by choosing **All** and the
kind there (**All Tables**, for example), or from its folder's page in the
Properties tab.

### Product icon themes

VS Code has product icon themes, sets that redraw the icons of the
editor's own interface, such as Material Product Icons, Carbon and
Fluent. PlumeSQL now uses them for the icons of the kinds of objects
(tables, views, functions, indexes and the others) in the Objects tab, the
Object filter window, the Outline, a DDL viewer's header and tab and a
diagram's cards. Install one from Open VSX (the extension registry
VS Code's open builds use) or from a `.vsix` file, and choose it with
**Product Icon Theme…**, under Themes in the app menu or in the command
palette, which shows each theme on your tree before you pick it. A kind
the theme has no icon for keeps PlumeSQL's own. Open VSX in the
Extensions tab lists these themes, with a kind of their own in its
filter.

### Themes that carry icons

Until now a theme in the Extensions tab changed the window's colors.
From this release a theme can also carry icons, or carry icons alone.
Its icons can draw the kinds of objects in the Objects tab, the files and
folders in the Explorer, the editor tabs and Search, and the icons of
the window itself: the side tabs, the buttons of the title bar and the
status bar, the menu dots, Run and Cancel, a result's toolbar and the
rest. A theme may draw all of these or only some, down to a single
icon, and the icons it does not draw stay PlumeSQL's own.

Five such themes are published. Two carry icons alone:

- **Lucide Objects** draws in thin lines.
- **Duotone Objects** draws the same pictures with their main shape
  filled in a soft tint, which makes them easier to tell apart at a
  glance.

Three carry colors and icons together:

- **Blue Hour**, a dark theme in the blues of dusk.
- **Green Screen**, green on black like an old terminal, with the whole
  window written in the code font.
- **Paper and Ink**, a light theme of warm paper and dark ink, with
  comments in the trees written as small sepia notes.

The icons of Lucide Objects and Duotone Objects come in color: each kind of object in its own (tables blue, views
green, functions violet, indexes and triggers yellow, constraints and
policies red), files by what they hold (SQL blue, JSON yellow, images
violet, archives red), and buttons by what they do (Run green, Cancel
red, Refresh blue).

A theme's page says first what the theme changes: the window's colors,
the icons of database objects, the icons of files and folders, the
window's own icons. For a theme with icons it draws a sample Objects
tree as it is now and as it will look with the theme, and every kind of
object in the theme's picture beside PlumeSQL's own. **Preview** at the top of
the page puts the theme on for a look, its icons and, when it has them,
its colors, until you press **Stop Preview** or Escape. **Install and
Use** puts both on for good; when the theme holds several color themes,
you choose one. **Stop Using** takes both off: PlumeSQL's own icons come
back, and the Dark or Light color theme. Uninstall removes the theme.
The buttons beside each color theme lower on the page switch the colors
alone. The
icons of an installed theme are also listed in **Product Icon Theme…**
and, when they draw files, in **File Icon Theme…**, beside the VS Code
themes; **Browse Icon Themes…** in Product Icon Theme's list opens the
Marketplace at them. Colors and icons stay separate choices: you can
wear one theme's colors with another theme's icons.

While you use a theme's icons, they draw over the icons you chose
yourself in the icon gallery wherever the theme has a picture for them,
and so does a VS Code file icon theme in the Explorer. Your icons are
not deleted: stop using the theme and they are back. Where the theme's
picture has no color of its own, the color you chose still applies.

## A theme of your own

### Save the look you have as a theme

**Save Current Appearance as Theme…** (under Themes in the app menu, in
the command palette, and as the first row of **Select Color Theme** and
**Product Icon Theme…**) writes the window's look as a theme of your
own, in **My Extensions**. The theme has two plain text files: one with
the colors on screen, and one with the icons you use now, which holds
every kind of object as it looks, with the icon and color you chose for
it, every icon of the window by name, and the files of the icon theme
you use. PlumeSQL then switches to the new theme, so the window looks
the same, and opens the colors file for you to edit. This is also how
you make your own version of a theme you installed: use it, save the
appearance, and change the copy. If you use a
VS Code icon theme, it stays in use, because its pictures cannot be
written as simple shapes; the Console says which pictures were left out.

Type the id of a theme you already have in My Extensions and PlumeSQL
asks before it writes the current look over that theme's colors and
icons. Its name, version and README stay.

This command replaces **New Theme from Current Colors**, which saved
the colors alone.

### Help while you write a theme

In both files of a theme, the editor now helps as it does with SQL:

- **It checks as you type.** A color token the app does not know, a
  missing required color or a picture it cannot read is underlined at
  the place where it stands, and pointing at it gives the reason.
- **It completes.** Ctrl+Space lists what can stand where the cursor is:
  the color tokens a theme still lacks, every kind of database object,
  every name of the window's icons, the named colors.
- **It explains.** Pointing at a name says what it paints. In the icons
  file the hint also draws the icon, in its color.
- **The window follows your typing.** While the file of the theme you
  are using is open in the editor, the window repaints as you type,
  before you save. Text with a mistake in it keeps the last good look,
  and when you switch to another tab the window goes back to the saved
  file.

A color in the icons file can be one of six names (yellow, green, blue,
red, violet, gray), which follow whatever color theme is in use, or any
color written as a hex code such as `#ff8800`, which stays the same on
every color theme. Every color has a small square in front of it; click
the square to pick a color.

### A theme can style text

A color theme has a new section, `text`, that says how the words of a
place are written: in the interface's font or the code font, in which
weight, italic or upright, up to 3 pixels larger or smaller than your
own text size, and in which color. A place is one of three things:

- a part of the window: the title bar, the tabs, the sidebars, the
  editor's toolbar, the bottom panel or the status bar;
- a piece of a row in a tree (Objects, Explorer, Connections): its
  name, the comment under it, its statistics, or the count beside a
  folder;
- one kind of object in the Objects tree, such as tables or views: the
  name of the kind's folder and of the objects in it.

For example, this writes the comments under the rows of the trees
upright and a pixel smaller, and the names of tables in bold:

```json
"text": {
  "tree.comment": { "italic": false, "size": -1 },
  "objects.tables": { "weight": "bold" }
}
```

The code editor and the results grid are not affected: their font and
size stay the ones you set in Settings.

PlumeSQL's own themes in the Marketplace have new versions that use
this, all but PlumeSQL Classic: in most of them a comment under a row
of the trees is now written in the theme's comment color, the one the
editor writes a SQL comment in. Desktop 95 has a bold title bar, High
Contrast heavier names in the trees, and Retro statistics in the code
font. These versions need PlumeSQL 0.35.0.

### Theme Reference

**Help ▸ Theme Reference** (also in the command palette, and in the menu
and on the page of a theme of your own) opens a page that lists
everything the two files of a theme can say: every color token and what
it paints, the fonts, the shape, the `text` section, the kinds of
objects, the names of the window's icons and the maps for files and
folders. It has a list of sections on the left and a search. Every hint
in a theme's file ends with a **Reference** link that opens the page at
that entry.

## A color and a logo for each window

When several PlumeSQL windows are open, each on its own workspace (the
folder you opened), they look alike. Now a window can have a color of
its own.

- **Window color.** Pick a color and the bars that frame the window
  wear it: the title bar, the row of extension buttons under it when
  you have one, the strip of side tabs and the status bar. The rest of
  the window stays in the theme you use, and the color stays when you
  change the theme. The text and icons on the bars turn light or dark
  by themselves, whichever reads better on the color you picked.
- **Window logo.** Pick a picture that stands at the left end of the
  title bar. You choose it from the same gallery of icons a
  connection's icon comes from, and an emoji works too.
  **From a File…** in the gallery takes a picture of your own: an
  application's icon (an `.ico` file on Windows, an `.icns` file on
  macOS) or an image (PNG, SVG, JPEG, WebP or GIF). PlumeSQL keeps a
  small copy of the picture in its settings, so the logo stays if you
  move or delete the file.

Each of the two can be set for one workspace or for all of them
(Global). A workspace's own color or logo wins over the global one. The
commands **Workspace Color…**, **Global Color…**, **Workspace Logo…**
and **Global Logo…** in the command palette (F1) open the setting; you
find both under Settings, Appearance, as Window color and Window logo.
The color is picked from twelve ready colors or from the system's color
picker, and the crossed-out circle takes it off again.

A workspace's color and logo are kept with the rest of that workspace's settings,
outside your folder unless you chose to keep those settings in it.

## A home tab for each workspace

PlumeSQL opens a workspace (the folder you opened) on the tab you used
last. Now you can choose one tab that it opens on every time: the home
tab.

- **Choose it.** Right-click a tab and pick **Set as Home Tab**. A
  small house appears on the tab and, when the tab is a file, beside
  that file in the Explorer. Each workspace has one home tab, so
  choosing another tab moves the house there.
- **It always comes back.** Your other tabs open as before, and the home
  tab is the one in front. If you closed it, it opens again.
- **Go to it at any time.** **Go to Home Tab** in the command palette
  (F1) shows it, even when it is closed.
- **Change your mind.** Click the house, on the tab or in the
  Explorer, or right-click the tab and pick **Remove Home Tab**. Right
  after a click the house stays as an outline while the pointer is on
  it; click it again and the tab is the home tab again.

A script, a diagram, a connection's settings, an extension's page or the
Settings can be the home tab. A terminal cannot. A script you have not
saved yet is saved first. The choice stays on your computer and is not
shared with your team.

## A report from a script

A script that asks a server a few questions every morning can now write
its answers down. **Create Report**, in the script's right-click menu in
the Explorer (or **Create Report from This Script** in the command
palette, F1), makes a document beside the script: `morning.sql` gives
`morning.report.md`. It is a Markdown file, the plain text format GitHub
and Bitbucket show as a formatted page, so you can commit it and your
team reads it there.

Creating a report runs the script's queries that only read and writes
their answers into it. **Refresh Results** at its top runs them again
whenever you want the answers of now.

### What a report holds

- **Your comments, as text.** A comment line that starts with `#` is a
  heading, the rest are paragraphs and lists. Each statement stands
  under them as a block of SQL.
- **Results, as tables.** Under each statement that only reads (a
  `SELECT`, for example) stands its result: 50 rows at most unless you
  change it, with the connection's name, the time it was read and how
  long it took. A very long value is cut, and a binary value is written
  as its size. If the statement formats its result (a `-- @format` line
  that shows a date as "53 minutes ago", or a format extension), the
  table shows the formatted text.
- **Charts, as pictures.** A statement that opens on a chart (a line
  `-- @extension vega-lite open` above it, with the Vega-Lite extension
  installed) is drawn. The pictures are files in a folder beside the
  report (`morning.report/`), so they travel with it. The Explorer
  shows that folder when you choose **Show All Files** in its menu. A chart extension
  that draws neither an SVG nor a canvas gives no picture; the report
  then shows that statement's rows and says so.
- **Errors, where the result would be.** When a statement fails, the
  server's message stands in its place and the rest of the report still
  runs. The Console (the panel at the bottom of the window) says that the
  report has errors, with a button that opens it. A server that cannot
  be reached is said there once, not once for each statement.
- **Lines meant for PlumeSQL, in words.** A line such as
  `-- @connection prod`, which tells PlumeSQL where to run the script,
  reads "Connection is set to `prod` by an annotation in the script." A
  password written in such a line is written as `***`.
- **Several servers.** A script with `-- @connection` lines, each
  starting a part that runs on another connection, gives a report whose
  every result names the connection it came from.

### Only reading runs

A statement that changes something (an `UPDATE`, a `CREATE`) is shown in
the report, marked, and never run. The statements that read run on a
connection of the report's own that PlumeSQL opens read-only, so a
`SELECT` that calls a function that writes is refused by the server.

### Keeping it up to date

A report has two parts that age differently, and each has its own
button.

- **Refresh Results** asks the database again. It runs the statements
  that read and writes their results into the report. The small round
  arrow beside a statement does that for the one statement. Opening a
  report from the Explorer refreshes it, and so does the first time you
  see it after you start PlumeSQL. While it runs, the header counts the
  statements that have answered.
- **Update** rewrites the text from the script and runs nothing. You
  rarely need it, because it happens on its own each time you save the
  script. Results already read stay under the statements that did not
  change; a statement you changed says it was not run yet. The button
  appears in the report's header if you turn the update on save off.

### Reading it in PlumeSQL

The report opens formatted and read-only, with the SQL blocks folded.
Each has three small icons: show the SQL, run that statement again, and
go to it in the script. Tables look like the results grid, framed in the
color of the connection they came from when it has one.

- **An outline for moving around.** With a report open, the Properties
  side tab has an **Outline** page: the report's headings and, under
  each, its statements with what they gave (how many rows, a chart, an
  error). Click one to jump to it.
- **A menu of its own.** Right-click a statement or its result to
  refresh it alone, go to it in the script or copy its SQL. The rest of
  the menu is for the whole report, such as copying it as Markdown.
- **Its script's connection.** While a report is in front, the title
  bar, the Connections tree and the Objects tree show the connection of
  its script. To change it, change the script's.
- **In the Explorer** the report is a row right after its script. At
  the row's end, `read 2h ago` says when its results were last read,
  shown while the Explorer shows numbers on its rows (the setting
  **Statistics in the Explorer**). When the last refresh had errors,
  `1 error` in red stands there instead. An amber arrow pointing up
  means the script changed after the report was written: **Update from
  the Script**, in the row's right-click menu, rewrites the text. The
  same menu copies the report's path, opens it in your system's app for
  Markdown files, and cuts, copies or deletes it together with the
  folder of its pictures. With the mouse over the row, a button opens
  the report and another its script; the script's row has a button
  that opens its report.
- **It goes with its script.** A report belongs to its script by its
  name and folder alone: `morning.report.md` beside `morning.sql`. So
  it is renamed by renaming the script. Renaming a script in the
  Explorer or moving it to another folder moves its report too, and
  deleting a script asks whether to delete its report as well.
  Renaming or moving the report on its own (where the Explorer shows it
  as a file, in the Frequent or Pinned list or in a view) asks first,
  because it then becomes an ordinary Markdown file. Renaming or moving
  either of the two outside PlumeSQL unties them the same way.

The **Settings** button in the report's header leads to a **Reports**
section in Settings, where you choose how many rows and characters a
table holds, when results are refreshed, whether saving the script
updates the report, and how the SQL blocks look.

## The Connections tree

### Groups inside groups

A group can now hold other groups, as a folder holds folders, for
example **Production ▸ EU ▸ Frankfurt**. The groups inside a group are
listed first, then its connections, and the number beside a group counts
everything inside it.

- **New Group Inside…** in a group's right-click menu makes a group in it.
  The name is typed in place, right under that group.
- **New Connection…** is the first entry of a group's right-click menu.
  The connection editor opens with that group already filled in, so the
  new connection is saved into the group. The Connections pane's **⋯**
  menu, and a right click on the empty space of the tree, start with
  **New Connection…** too.
- Drag a connection onto any group to move it there, or onto the empty
  space of the tree to take it out of its group.
- Drag a group onto another group to put it inside, or onto the empty
  space to bring it to the top level. Everything inside it moves along:
  its groups, its connections and their settings. **Move Group to…** in
  its right-click menu does the same from the keyboard.
- **Rename group…** renames only the group's own level; the groups inside
  it keep their names.
- **Remove group** no longer leaves its connections without a group: what
  the group held, its connections and the groups inside it, moves up into
  the group around it, or to the top level.
- In the connection editor, typing `Production/EU` in **Group** puts the
  connection in the group EU inside Production.

A connection takes each property it does not set itself from the nearest
group around it that sets it: color, icon, the production guard, the
transaction options, session parameters, client tools and whether it is
checked automatically. **Read only** applies from any group around it.
The connection editor and the Properties tab say which group a value comes
from ("Inherited from group "Production""), with a link to that group's
editor, and a group's own editor now shows what it inherits from the
groups around it.

### No more Vault and Discovered folders

The tree no longer sorts connections into **Vault** and **Discovered**
folders: it holds your groups and your connections, and a connection
outside any group stands at the top level. Its kind is a small round mark
at the right of its row: the vault's mark, or a compass in the accent color
for a connection found in a file or in the environment. The tooltip of the
row names it in a highlighted line ("Discovered: its parameters live in
config/.env"), and when a connection is not available, why it is not
stands below in the error color.

The **Connection kind nodes** and **Connections tree order** settings are
gone with the folders. **Unhide Hidden Connections**, which was on the
Discovered folder's menu, is in the Connections pane's **⋯** menu.

### Quick changes without the editor

- Click a connection in the tree and the Properties tab shows its page:
  its name, description, icon, group, read only, production guard,
  transaction options, session parameters and availability check change
  there at once. What it connects to (host, port, database, user, SSL, the
  SSH tunnel) is shown there and changed in the editor, through
  **Edit Connection…** at the top of the page. A change to read only or to
  a session parameter offers to reconnect the tabs on that connection, as
  the editor does.
- A connection's right-click menu has **Rename**, **Color** (the editor's
  colors), **Icon** and **Properties**.
- **F2** on a connection renames it in place, as on a group or a file. It
  used to open the connection's editor; **Edit**, in the right-click menu
  and on the row, still does.
- With the pointer on a connection, **New Script**, **Browse Objects** and
  **Edit** appear at the right of its row, as an Objects row shows its own;
  a group shows **Edit group**.

### An SSH tunnel in a `.env` file

PlumeSQL finds connections in the files a project already has, such as
a `.env` file (a text file of `NAME=value` lines). Until now such a
connection could not go through an SSH tunnel, a way to reach a database
through another server you can sign in to; only a connection saved in
PlumeSQL could. Now the `.env` file can describe the tunnel itself:

```sh
PGHOST=localhost
PGDATABASE=app
PGUSER=app

PLUMESQL_SSH_HOST=bastion.example.com
PLUMESQL_SSH_USER=deploy
PLUMESQL_SSH_KEY_FILE=~/.ssh/id_ed25519
```

- The tunnel applies to the connections of that file. Their host and
  port are the database as the SSH server sees it, so `localhost` above
  is the SSH server itself.
- Other common names are recognized too: `SSH_HOST`, `SSH_USER` and
  `SSH_KEY`, and the same with `PG_SSH_`, `PGSSH`, `DB_SSH_`,
  `SSH_TUNNEL_` or `BASTION_` in front. A connection whose tunnel was
  read from one of these carries a warning that names the variable. If
  your file's `SSH_HOST` is for something else, the line
  `PLUMESQL_SSH_HOST=` (with nothing after the equals sign) turns the
  tunnel off for that file.
- With no key file and no password, the tunnel signs in with your SSH
  agent (the program that holds your unlocked keys).
- Point at a connection in the Connections tree and its tooltip now
  says when it goes through a tunnel, and through which server. This
  holds for connections saved in PlumeSQL too.

What PlumeSQL reads from each kind of project file is now written down
in one place:
[Connection files](https://github.com/hercstack/plumesql/blob/main/docs/CONNECTIONFILES.md).

## Copy a saved password

When you save a connection in PlumeSQL, its password is kept in the Vault,
PlumeSQL's encrypted store on your computer. Until now there was no way
to get that password back out, for example to send it to a colleague or
to paste it into another tool. Now there is:

- In the connection editor, **Copy** stands beside "Saved in the Vault."
  under the password field.
- A connection's right-click menu in the Connections tree has
  **Copy Password…**.

PlumeSQL asks before it copies:

- In the desktop app on macOS, the system asks for Touch ID or for your
  account's password, the way a browser does before it shows a saved
  password.
- In the desktop app on Windows and Linux, a confirmation window asks
  whether to copy.
- When you use PlumeSQL in a browser, PlumeSQL's own confirmation asks.

The password is copied, never shown on the screen. The Console (the panel
at the bottom that lists what PlumeSQL did) notes that the password of
that connection was copied, without the password itself. After that it is
on your clipboard like anything else you copy: PlumeSQL does not clear it.

Copy is offered only for a password PlumeSQL itself keeps. A connection
found in one of your files (a Discovered connection) has its password in
that file, where **Open source file** takes you. On Linux, copying needs
one of the usual clipboard tools installed: wl-clipboard, xclip or xsel.

## A tab and its connection

Every script tab works on one connection, shown beside the Run button. A
click on it opens a menu where you choose the connection. That menu has
three new entries, and Disconnect in it works differently.

### Switch Database…

In PostgreSQL a connection leads to one database, so working in another
database on the same server used to mean setting up another connection
yourself, even for a database you had just made with `CREATE DATABASE`.

**Switch Database…** lists the other databases on the tab's server. Pick
one and the tab moves to it:

- If you already have a connection to that database (same server, same
  user), the tab uses it.
- If you do not, PlumeSQL asks for a name and creates a new connection:
  a copy of the tab's connection that leads to the database you picked,
  in the same group. It offers the database's name; Escape creates
  nothing. The new connection is saved in the Vault, PlumeSQL's encrypted
  store, also when the tab's connection was one found in your files (a
  Discovered connection), because PlumeSQL does not write to those files.

The same is in the command palette as **Switch Database for This Tab…**.
**Open Database…** on a connection's right-click menu in the Connections
tree, which was there before, now asks for the new connection's name in
the same way.

### A connection that comes back by itself

When a database server is stopped, its connection turns red in PlumeSQL.
Starting the server again used to leave it red until you tested the
connection or ran something on it. Now PlumeSQL checks a red connection
again every 10 seconds while you are looking at it: the one the Objects
tree shows, or the one the tab in front uses. Once the server answers,
the red goes away and the Objects tree refreshes. It checks only while
the window is visible.

- A connection whose server refuses the sign-in, for example because of
  a wrong password, is not tried again and again, so that your account
  is not locked.
- A connection reached through an SSH tunnel (an encrypted link through
  another computer) is checked less often, up to 5 minutes apart.
- A connection or a group with automatic checks set to **Off** is left
  alone.

If you would rather not wait, press **Test** beside the red connection at
the top of the Objects tree. **Test Connection** is also in the tab's
connection menu and in the command palette. When the test fails, the
Console shows the error.

### Disconnect keeps the connection

Until now, **Disconnect** in this menu also made the tab forget which
connection it was using, so you had to choose it again. There are two
entries now:

- **Disconnect** closes the tab's link to the server and keeps the
  choice. The tab connects again the next time you run something in it.
- **No Connection** closes the link and leaves the tab with no
  connection chosen, as Disconnect did before.

### A warning before work is lost

When a tab's link to the server closes, PostgreSQL discards two things
that belong to it: a transaction you have not committed, and temporary
tables (tables that exist only while that link is open). PlumeSQL now
asks before that happens:

- With an open transaction, it says the transaction will be rolled back
  and that nothing in it is committed.
- With temporary tables, it lists them by name.

It asks when you choose Disconnect, No Connection, Switch Database… or
another connection for the tab, and for Disconnect in the tab's
Properties and in the Console. When there is nothing to lose, it asks
nothing. Closing a tab works as before and does not ask.

### Look at another database and leave your script alone

The Objects tree shows the database of the tab in front. So when a script
is in front and you click a different connection in the Connections tree
to see what it holds, PlumeSQL asks what to do. Until now there were two
answers besides Cancel: move the script to that connection, or open a new
script on it. Both changed your scripts.

The question has a third answer now, **Open Connection Tab**. It opens
that connection's own tab (the one where its settings are edited), and
while that tab is in front the Objects tree shows that connection's
database. Your script is not touched: it stays on its own connection,
with its open transaction and temporary tables as they were. Click the
script's tab and the Objects tree shows the script's database again.

The question also has **Next time**. Leave it on "Ask first", or choose
one of the three answers, and from then on the click does that without
asking. You change it back in Settings under Connections, Click, **With a
script on another connection**.

## SQL that runs when a tab connects

When several servers look alike, it is hard to tell which one a tab is
on. A connection can now run SQL of yours the moment a tab connects to
it, and show you the answer. A query such as
`select name from app.instance` then tells you where you are, every time.

**Where you set it.** Open the connection's editor (right-click the
connection, Edit) and find **Run on connect** in its Session section.
Write one statement or several. Set it on a group and every connection in
the group uses it; a connection's own command wins over its group's. In
Settings, under Connections, Session, the same field applies to every
connection that has no command of its own.

**Where the answer goes.** You choose, in the field named **The answer**
beside the command:

- **In the Console** (the panel at the bottom that records what the app
  did): the SQL and its result as a table. This is what you get unless
  you choose otherwise. A second choice does the same without the small
  notification in the corner.
- **In the tab's results, as a grid:** the answer is a normal results
  grid, with a **Run on connect** mark on it. A click on the mark opens
  the place the command is set in. When pressing Run is what connects the
  tab, you get two grids, the command's first and then your query's.
- **Not shown:** the command runs and nothing is displayed.

Two more fields decide whether the server's messages (a `NOTICE`, a
`RAISE` of your own) are shown, and how many rows of a result the Console
shows (50 unless you change it).

**What it does and does not do.**

- It runs on the tab's own connection, exactly as you wrote it. What it
  sets (`SET search_path`, for example) stays in force for that tab.
- Only a tab runs it. The checks PlumeSQL makes in the background, and
  the reading of a database's structure, never do.
- If the server refuses a statement, you see PostgreSQL's error in the
  Console and the tab stays connected.
- A command still running after 30 seconds is stopped.

**Nobody can slip a command in.** SQL that runs by itself on your servers
must be SQL you agreed to, so PlumeSQL asks when a command is saved, new
or changed:

- In the desktop app, your system confirms it is you (Touch ID or your
  account's password on macOS, a system dialog on Windows and Linux), the
  way Copy Password does. The prompt names where the command applies and
  shows how it begins. Removing a command asks nothing.
- A command that got into the settings some other way (a settings file
  edited by hand or synced from another computer, for example) does not
  run. The Console says so and offers **Review**, which shows the SQL in
  full and asks.
- A command is never read from a workspace's settings, so a project you
  cloned cannot bring one with it.

## The Objects tree

The Objects tree lists what a database holds. The small arrow on a table's
row expands its details under it.

- **Indexes under the table.** After the columns, a new **Indexes** section
  lists the indexes of the table (or materialized view). Each row says
  what kind of index it is and which columns it covers in order, for
  example `unique btree (tenant_id, created_at)`; a part of an index that
  is a calculation and not a plain column reads `expression`. A click on
  the row opens the index.
- **Keys, constraints and triggers under the table.** Each in a section of
  its own, shown only when the table has some:
  - **Constraints:** the primary key with its columns, unique constraints,
    checks with their condition, exclusion constraints.
  - **Foreign keys:** the table's keys to other tables, for example
    `(language_id) → public.language (language_id)`.
  - **Referenced by:** the other tables whose foreign keys point to this
    one, one row per table, with the columns and the key's name. A click
    on the row opens that table.
  - **Triggers**, **Policies** (row-level security) and **Rules**.

  A column shows **PK** or **FK** before its name when it is part of the
  primary key or of a foreign key, and an index that serves a key says so
  ("backs the primary key").

  With the pointer on one of these rows, or on a row of **Depends on** and
  **Used by**, a **Reveal in Tree** button appears beside Open DDL: it
  shows that object's own row in the tree, as the same entry in the row's
  right-click menu does.
- **Large sections start closed.** Every section under an object
  (Columns, Constraints, Referenced by, Indexes, Depends on, Used by and
  the others) starts open when it holds 25 rows or fewer and closed when
  it holds more, with its count on its title; a click on the title opens
  or closes it. Before, every section opened with the table you expanded,
  and **Depends on** and **Used by** can hold thousands of rows on a large
  database. A section you opened or closed yourself stays that way, also
  after a restart, whatever its size. The number is yours to change:
  **Open a row's sections up to**, in Settings under Objects, Tree.
- **Rows on partitions stand apart.** A large table is often split into
  parts: partitions, the chunks of a TimescaleDB hypertable (TimescaleDB
  is a PostgreSQL extension for time series), or child tables that
  inherit from it. Under **Referenced by** and **Used by**, the rows that
  stand on such a part of another table are now gathered under a title of
  their own, **On partitions**, with their count. It starts closed and
  opens with a click. The table those parts belong to stays in the list
  above it, once. On one table, **Referenced by** listed 232 rows; it
  now lists twelve tables and **On partitions 220**. This shows after the database's next
  Refresh, because PlumeSQL has to read which table each part belongs to.
- **Refresh uses a connection you already have open.** Opening a
  connection to a faraway server takes time of its own (close to a second
  on the remote server we measured, see Performance optimizations below). When you press Refresh and a script tab is
  already connected to that database and is not running anything, the
  refresh reads through that tab's connection instead of opening a new
  one. If the tab in front belongs to that database but has not connected
  yet, Refresh connects it, exactly as running a query in it would: the
  tab shows as connected, the Console records the connection, and it
  stays open for that tab until you disconnect it or close the tab. The
  next refresh and the tab's first query then start without that wait.
  While a refresh reads through a tab, that tab's Run waits until the
  refresh ends. The refreshes PlumeSQL starts on its own never connect a
  tab.
- **You can see that a refresh is running.** While it runs, the bar at the
  top of the Objects tree reads "Refreshing…" and counts the seconds, a
  thin stripe moves along its lower edge, and the Refresh button turns
  and does not take another click until the refresh ends. The tree stays
  usable meanwhile. When a refresh takes a second or more, its line in
  the Console says where the time went: connecting, checking for changes,
  reading and writing.
- **A count on every section.** Columns, Indexes, Depends on and Used by
  each show how many rows they hold, so you know what a click will bring.
  **Used by** no longer repeats what has a section of its own: the
  table's indexes, constraints, triggers, policies and rules.

## Views of your own

A view of your own (Show in View on a row, then New View…) now works the
same way for every kind of row, and for connections too.

- **Connections and groups.** A connection's or a group's right-click
  menu in Connections has **Show in View**. A group in a view shows
  everything inside it, and the view follows the group when you rename
  or move it.
- **An icon and a color.** **Icon** and **Color** in a view's tab menu
  give it a glyph from the connection icons or an emoji in place of the
  first letter of its name, and a color for it.
- **Where its rows come from.** A view of objects shows the connection it
  reads at its top, the same button as in the Objects tab, and its bar
  has the Refresh of the objects. A view of extensions has the Refresh of
  the Marketplace. Views of objects and of connections can collapse
  their folders and groups from their header.
- **Filled from the view.** Every view's bar says how many things it
  lists, and its **+** (Add to View…) lists what you can add, by typing:
  connections and groups, the objects of the connection, the files and
  scripts of the workspace, or your installed extensions.

- **Rows that work as in their tree.** In a view of files, a script
  unfolds into its statements as in the Explorer (unfolding it in the view
  does not unfold it in the Explorer), several files are selected with
  Shift or Cmd/Ctrl, and a file dragged onto a folder of the view asks
  **Move Here** or **Copy Here**, or goes onto a diagram.

A view leaves out what searches, filters or creates in the whole tree
(find, the filters, New Connection, New File): what it shows is your own
choice of rows.

## CSV and TSV files as a grid

A CSV file is a table saved as text: one row per line, the values
separated by commas. A TSV file is the same with tabs. Opening one from
the Explorer used to show that text. Now it shows the rows in the grid a
query's result has.

- **Grid and Source.** A switch at the start of the tab's toolbar goes
  between **Grid**, the rows, and **Source**, the file's text as before.
  PlumeSQL remembers, per file, which one you left it on. A file larger
  than 8 MB opens as **Grid** only (see Performance optimizations).
- **Columns get a type.** The first line names the columns. PlumeSQL
  then reads every value of a column, not a sample, and treats the column
  as a whole number, a decimal number, true or false, a date or a date
  with a time only when all of its values are one; anything else is text.
  A value with a leading zero, such as the postal code `01001`, stays
  text. Numbers then sort as numbers and line up on the right. The values
  themselves are shown exactly as the file has them.
- **A file with no header line.** Right-click a column header, or open
  the grid's **⋯** menu, and uncheck **First Row Names the Columns**. The
  first line is then a row like the others and the columns are named
  `column1`, `column2` and so on. PlumeSQL remembers this for the file.
- **Other separators.** In a `.csv` file PlumeSQL looks at the first line
  and uses whichever of comma, semicolon, tab and `|` splits it into the
  most values. A `.tsv` file is always read by tabs.
- **Sort, filter and charts.** The grid sorts and filters as a result's
  does, and extensions (add-ons from the Extensions tab, such as a bar
  chart or a format for a column) work on it too.
- **Edit the rows in a form or in the cells.** It works as it does for a
  table's rows, and the switch at the start of the edit buttons chooses
  how. The default for every tab is the **Editing a result** setting
  (Settings, Results).
  - **Form**, the default: double-click a row's cell or press **Edit**
    and a form opens with every column of the row; **New row** opens an
    empty one. **Update** or **Insert** writes the row into the file
    right away. **Delete** asks first, then deletes the row from the
    file. A block copied from a spreadsheet and pasted over the cells is
    written when you press **Paste**.
  - **Inline**: double-click a cell, or select it and type, to change its
    value. **New row** adds a row at the end and **Delete** marks the
    selected row. Nothing is written yet: a bar above the rows counts
    your changes, with **Revert** to drop them and **Save** to write
    them. A table's cells can also be saved one change at a time; a
    file's always wait for **Save**, which writes the file out again
    each time.
- **Save writes into the file itself.** The lines you did not change
  stay exactly as they were, character for character, and in a line you
  did change only the cells you changed are rewritten. Either every
  change is written or none is. If another program changed the file
  after PlumeSQL read it, Save writes nothing and the Console (the panel
  at the bottom that records what the app does) says why. The same holds
  for a file marked read only.
- **Undo a Save.** The Console's entry for a Save, or for a row written
  from the form, has an **Undo** button that puts the rows back as they
  were. It is offered until you close PlumeSQL or write that file again,
  and it is refused if another program changed the file since.
- **A column keeps its type.** A column read as numbers, as true or
  false, or as dates is edited the way a table's column of that type is.
  In the form, a number gets a number box, true or false a TRUE / FALSE
  switch, and a date a calendar to pick it from; a long text has a button
  that opens it in a tab of its own. A value that would make PlumeSQL read
  the column as text next time is refused, in the form, in the cells and
  when you paste, with the reason: a word in a column of numbers, a
  number with a leading zero such as `007`, `yes` in a true or false
  column, a date not written as `2026-12-12`. A table's column takes some
  of these (PostgreSQL reads `yes` as true); a file's does not, because
  the file would keep them as you typed them. A value already in the file
  is never refused.
- **What editing does not do.** Unlike a table's form, the form shows no
  SQL, offers no default values and does not pick a value from another
  table, since a file has none of these. While Source has unsaved changes
  the grid offers no editing, and says so above the rows. A file larger
  than 1 GB opens as a grid but cannot be edited there.
- **Your choices are kept apart from the file.** What you choose for a
  file (an extension, how its view shows, the answers you save in an
  extension's form, a column's format) is kept by PlumeSQL in its own
  settings folder, under the file's full path. It is not written into
  the CSV file, and no file is added beside it. When you rename or move
  the file in PlumeSQL, these choices go with it; when you do that
  outside PlumeSQL, they stay with the old name.
- **No database involved.** The file is read and written by PlumeSQL on
  your computer. Nothing is sent to a database, and the tab needs no
  connection, unless you press **Query with SQL** (described below).
- **Easy to spot.** The small **CSV**, **TSV** and **XLS** marks beside
  these files, in the Explorer and on their tabs, are now in colour.

## Excel workbooks as a grid

An Excel workbook, a file whose name ends in `.xlsx` or `.xlsm`, opens
from the Explorer in the same grid. Excel does not need to be installed.
The older `.xls` format and a workbook protected with a password are not
read.

- **Sheets on a strip.** The workbook's sheets are listed under the
  rows, in the order Excel has them. Click one to show it. A sheet that
  is hidden in Excel is listed in italics. PlumeSQL remembers which sheet
  you left the workbook on. A right click on the strip opens a menu with
  the same sheets, **Read as Table**, **Read as Sheet** and **Copy Sheet
  Name**.
- **Table or Sheet.** A switch at the end of that strip chooses how the
  sheet is read, and PlumeSQL remembers it for each sheet:
  - **Table**, the default, finds the table on the sheet. Its first row
    names the columns, and each column gets a type as in a CSV file. A
    title written above the table, and rows that are completely empty,
    are left out. This is the reading to sort, filter and chart.
  - **Sheet** shows the sheet as Excel lays it out: columns **A**, **B**,
    **C** from the first column, and every row from row 1, the empty
    ones too. Row 7 in the grid is row 7 in Excel.
- **Where you are on the sheet.** Above the rows PlumeSQL says which
  cells the grid shows, for example `Cells B4:E10`. Select a cell or a
  block of cells and a small box beside it gives the selection the way
  Excel names it, such as `C5` or `B5:D7`. Click the box to copy it.
- **Formulas.** A cell with a formula shows its result, the one Excel
  saved in the file. PlumeSQL does not calculate anything itself. Select
  one such cell and its formula appears beside the box, after an **fx**
  mark, for example `=D5/$D$6`.
- **Values, not looks.** PlumeSQL reads what a cell holds, not how Excel
  displays it: a cell Excel shows as `20.0%` reads `0.2`. Colours, fonts,
  column widths and charts are not read. Dates and times are shown as
  `2026-01-03 10:30:00`.
- **Extensions for each sheet.** A chart or a column format you add
  belongs to the sheet it was added on. It stays with that sheet when the
  sheet is renamed in Excel.
- **Change the values in the cells.** In an `.xlsx` workbook you can
  change what a cell holds, in the same way as in a CSV file: in the
  form it is written when you press **Update**, in the cells it waits in
  the bar above the rows until you press **Save**, and the Console's
  entry for it has an **Undo**. A column keeps its type as in a CSV
  file; a number is written in plain digits, without an exponent such as
  `1e5`, and with at most 15 digits not counting the zeros it starts with, the
  most Excel keeps exactly. Only the cells you
  changed are rewritten; the other sheets, the formatting, the charts and
  the rest of the workbook are copied as they are.
- **Dates and times.** Excel keeps a date as a number shown in a date
  format. A date, or a date with a time, that you type or pick from the
  calendar is now written the way Excel itself stores it: as that number,
  in the cell's own format. A cell formatted as a time takes a time. An
  empty cell in a column of dates gets the format of the column's other
  dates. A date before the first day the workbook can hold (1 January
  1900, or 1 January 1904 in some older Mac workbooks) is refused.
- **What cannot be changed here.** Rows cannot be added, deleted or
  pasted over. A cell that holds a formula cannot be edited: Excel
  calculates it. In the grid such a cell is slightly shaded and marked
  with a small "fx"; the form shows its value with the formula beneath
  it and says why it cannot be changed. Save
  refuses a cell that is hidden inside a merged cell and names it in the
  Console. A workbook with macros (`.xlsm`) is not edited at all.
- **Formulas are calculated by Excel, not by PlumeSQL.** After you
  change a cell that a formula uses, the formula still shows its old
  result in PlumeSQL. PlumeSQL marks the workbook so that Excel
  calculates every formula again the next time it opens the file.
- **Open in Excel.** On a Mac or a Windows computer with Microsoft Excel
  installed, a workbook's tab has an **Open in Excel** button beside
  **Query with SQL** (also in the command palette). It opens the file, as
  last saved, in Excel, which shows the formulas' new results. When you
  save there and come back to PlumeSQL, the grid shows the saved file
  again. Without Excel, right-click the file in the Explorer and choose
  **Open in Default App**.

## Ask a file with SQL

A CSV, TSV or Excel file's tab has a new button, **Query with SQL**. It
copies the file's rows (for a workbook, the sheets you choose, each its
own table) into a temporary table and opens a script with `select * from`
that table, ready to run. The `select` orders the rows by `_row` (below), so
they come in the file's order and a row you change stays in its place. A temporary table exists only for that script's
connection: no other user of the database sees it, and it disappears
when the script is closed or disconnected.

- **It asks first.** Before anything is sent, PlumeSQL shows what it is
  about to do: which file is loaded, that a temporary table is created
  and that none of your database's own tables is created or changed. In
  the same window you choose the connection (the database the table is
  made in) and whether changes you make to the table with SQL are written
  back into the file (a CSV, TSV or Excel file, but not an Excel file
  with macros, `.xlsm`). **Cancel** creates nothing.
- **Which database.** The window offers your connections, starting on
  the one of the tab you worked in last. Connections marked read only,
  and those set to refuse changes to data, are not offered.
- **The table's name.** The window shows the name before anything is
  created, and you can change it. It is proposed after the file:
  `people.csv` becomes `people`. A workbook's sheet is named after the
  file and the sheet: the sheet `Sales` of `report.xlsx` becomes
  `report_sales`. The names are written so that SQL needs no quotes
  around them. If your database already has a table or view with that
  name, the proposal is `people_file` instead, so your queries do not
  read the wrong one. A name you type is used exactly as typed. If it
  would need quotes in SQL, the window says so and **Load** waits until
  you change it. If a table or view of the database already has it, the
  window says so too when PlumeSQL already knows the database's objects;
  otherwise the Console says so and nothing is loaded.
- **What else is created.** The window is short. **Show details** lists
  everything that will be created, by name. When changes are written back
  into the file, that includes a function and two triggers on the
  temporary table, which tell PlumeSQL about every committed change, and
  for an Excel sheet the triggers that refuse what a sheet's table does not
  allow (below). Like the table, they exist only for the script's
  connection.
- **Every sheet at once.** For an Excel workbook with several sheets,
  the window lists the sheets, each with a box and the name of its
  table, such as `book_orders` and `book_products`. Every sheet you can
  see in Excel is ticked, so one **Load** gives you all of them as
  tables of the same script, and you can join them in one query. Untick
  the ones you do not need, or change a name. The box beside **Sheets**
  ticks or unticks them all, and a long list of sheets scrolls inside
  the window. A sheet you left out can
  be added later: open it and press **Query with SQL** again.
- **A row number.** The table gets one more column, `_row`. For a CSV or
  TSV file it is the row's number in the file. For an Excel sheet it is
  the row number Excel shows, so a row you find with SQL is easy to find
  in Excel. The number cannot be changed: the grid and the edit form show
  it read only, and an `update` that tries to change it with SQL is
  refused with an error that says why. A row you insert into a CSV or
  TSV file's table gets the next number.
- **Keep the script.** When you save the script, PlumeSQL offers the
  file's name with `.sql` added, in the same folder (`people.csv.sql`).
  The Explorer then shows the script right after its file.
- **After a restart.** A temporary table does not survive closing
  PlumeSQL or disconnecting. Your saved script is still there, and a bar
  above it says the file is not loaded, with a **Load** button that makes
  the table again.
- **Finish your transaction first.** If the script has a transaction
  open (you ran `begin` and have not yet run `commit` or `rollback`),
  PlumeSQL does not load a file into it and says so in the Console: a
  table made inside a transaction would disappear if you rolled it back.
- **Easy to find.** The Objects tab lists the table under **New in this
  session**, and the table's comment says which file it came from and
  when.
- **Large files.** PlumeSQL has no size limit of its own here. While the
  rows are sent, a bar above the script counts them, and **Cancel**
  stops the load and leaves no table behind.
- **Everything it ran is in the Console,** statement by statement.
- **The file follows the table,** unless you unticked that box when
  loading. When you change the table with SQL (`update`, `delete`,
  `insert`) or in its results, and the change is committed, PlumeSQL
  writes the same change into the file. A change you roll back is not
  written. This works through triggers (small programs the database runs
  when a row changes) that PlumeSQL adds to the temporary table only.
- **An Excel sheet follows its table cell by cell.** A change you commit
  to a sheet's table is written into those cells of the sheet. Their
  formatting stays, and Excel calculates the workbook's formulas again
  the next time it opens it. A sheet's table does not allow two things,
  because a sheet's grid in PlumeSQL does not either:
  - **Adding or deleting rows.** An `insert` or `delete` is refused with
    an error that says why, and the table's results have no **New row**
    or **Delete Row**.
  - **Changing a cell that holds a formula,** whose value Excel
    calculates. Such a cell is marked **fx** in the results and cannot
    be edited there, and the edit form shows its formula, so you see
    why. An `update` that changes one is refused, and the error names
    the cell.

  A sheet of more than 200,000 rows with empty rows among them, or one
  with more than 20,000 formulas, is loaded as a copy that does not
  follow the sheet, and the Console says so. Untick the box when loading
  if you want copies you can change freely.
- **The table follows the file too.** When you change the file in its
  grid (**Update** in the form, or **Save** after editing the cells),
  PlumeSQL makes the same change in the temporary table at once, in the
  script's connection. The tooltips of **Query with SQL** and of the
  **Save** button say so before you press them, and the Console shows
  the SQL that ran.
  It does not run when you have a transaction open in the script, or
  while a query is running there: PlumeSQL then writes that SQL at the
  end of the script for you to run, and the Console says why. To always
  get the SQL written instead, untick **Update Query Table on Save** in
  the grid's right-click menu (or the command palette); PlumeSQL
  remembers that for the file (for a workbook, for all its sheets).
- **You can see the connection is open.** While the script's connection
  holds the file's table, **Query with SQL** shows a small dot: green
  when the connection is open, amber while it has a transaction open,
  red when that transaction failed. Its tooltip says whether the table
  still follows the file.
- **When the two no longer match.** If you add a column to the table, or
  the file is changed somewhere else (in its Source view or another
  program), PlumeSQL can no longer tell which row is which. It then
  stops updating both and says so in the Console. A bar above the
  script then offers **Load Again**, which drops the temporary table and
  loads the file anew.

## An AI tool that works in your PlumeSQL window

PlumeSQL has an MCP server: a door on your own computer that an AI
tool you run, such as Claude Code or Cursor, connects to (**Help ▸
AI**, the **MCP server** page). Until now it answered one kind of
question: what your databases look like. In this release the same AI
tool can also learn about PlumeSQL itself and, when you allow it, work
in the PlumeSQL window the way you do. Everything it does there happens
on your screen.

Each step further is a switch of its own on the **MCP server** page,
and every one of them is off until you turn it on.

- **It knows PlumeSQL.** With the MCP server on, an AI tool can look up
  PlumeSQL's settings and what each is set to, the annotations a script
  understands, what an extension can do and how one is written, what a
  theme file may say, which extensions you have installed and what the
  Marketplace offers. This needs no further switch.
- **It knows how a table is used.** Besides what a table looks like,
  the AI tool now learns what PlumeSQL already knows about it: about
  how many rows it has and how large it is, how often it was read from
  start to end or through an index, how many rows were added, changed
  and deleted, when it was last read, and how often each of its indexes
  was used. These are the numbers PlumeSQL collects for the **Objects**
  tree; the AI tool's question does not reach your database. It also
  learns the group your connection is in, so it can tell numbers from
  production apart from numbers on your own copy: a table nobody read
  on production is probably unused, while on a local copy it may only
  mean that nobody used that copy. And it reads what your team wrote:
  the comments, the notes attached to a table on a diagram, and your
  own text in the Database Dictionary of the connection (the Markdown
  document PlumeSQL keeps up to date from your database). This needs no
  further switch either.
- **Ready-made requests, and tables to attach.** Your AI tool now
  offers five ready-made requests from PlumeSQL (in Claude Code they
  start with `/mcp__plumesql__`): explain a schema, write a query, make
  a query faster, write comments for the tables and columns that have
  none, and review a change to the structure before it runs. It can
  also offer your tables, views and functions to attach to a message
  (in Claude Code, type `@`), so the AI tool gets that table's
  description without first looking for it.
- **Window.** Turned on, the AI tool sees what you see: the open tabs,
  the script in front with its selection, which columns a result has
  and how many rows, the problems the editor marks, the Console. And it
  can change the window: open a file, start a new script, write into
  the script at the cursor, move the cursor or the selection, show,
  hide or move a side tab, change a setting or the theme. It can put an
  extension you have on a result, copy one to change it, and ask to
  install one from the Marketplace, which asks you first as an install
  does. What it writes into a script is not run.
- **Checking and proposing, without running.** With Window on, the AI
  tool can check a script without running it: whether each statement
  is written correctly, whether it reads, changes data or changes the
  structure, and which tables it names that PlumeSQL has not seen in
  your database, together with what the editor's own checks mark.
  Nothing is sent to your database for this. And it can propose changes
  to the structure instead of making them, such as a comment on a table
  or a new index: they wait with your own pending changes, where
  **Review Changes** shows them and **Run Changes** runs them. The AI
  tool cannot run them.
- **It reads a result as you do.** When it reads what a run returned,
  it now also learns how long each statement took, what each one did
  (for example `UPDATE 3`), and the messages the database sent, such as
  a NOTICE raised by a function.
- **You can follow and take back what it did.** Each change the AI tool
  makes is a line in the Console. A
  changed setting or theme has **Undo** on its line, and what it wrote
  into a script is one step of the editor's undo.
- **Result rows.** Off, the AI tool learns a result's columns and row
  count only. On, it may also read the first 20 rows of a result the
  window shows. Those rows go to the company whose AI tool you use.
- **Run.** Off, the AI tool cannot run anything: it can ask you, and
  the Console then shows the script's SQL with a **Run** button for you
  to press. On, it runs the script in front, or a part of it, and the
  commands of the command palette, on the same path as your own Run.
  The same rules hold as for you: a script or a connection that is read
  only stays read only, and when PlumeSQL asks before a statement that
  changes data, it asks you, on your screen. The AI tool cannot answer
  such a question itself. With Run on, it can also ask for a
  statement's plan through PlumeSQL's own **Explain** (how PostgreSQL
  intends to run it) and reads a summary: where the time goes, where
  PostgreSQL's guess of the number of rows was far off, and which
  tables are read from start to end. Explain Analyze runs the
  statement; one that changes data runs inside a transaction that is
  undone afterwards, as when you choose it from the Explain menu.
- **Run read-only statements.** A narrower permission: the AI tool may
  run one statement that only reads (a SELECT, WITH, EXPLAIN, SHOW,
  TABLE or VALUES) and read its first 50 rows. The statement runs in a
  tab named **AI query** that opens in front of you, on a connection
  that refuses changes.
- **Never on production.** Whatever is switched on, an AI tool runs
  nothing on a connection in the **Production** group, and nothing on
  a connection you have hidden from AI tools.
- **What stays yours alone.** An AI tool cannot change the switches
  described here, the questions PlumeSQL asks before a run or an
  install, the SQL that runs when a tab connects, or the terminal's
  program, and it is never shown a password.
- **The switches at a glance.** While the MCP server runs, a small icon
  beside its button in the title bar stands for each switch that is on:
  Window, Result rows, Run, Run read-only statements and Production
  connections. An icon appears when you turn its switch on and goes
  when you turn it off. Result rows, Run and Run read-only statements
  work only while Window is on, so their icons go with Window's. Point
  at an icon and it says what it lets an AI tool do. Click it and the AI
  page opens with that switch briefly highlighted, so you see where to
  turn it off; the MCP server's own button highlights the switch that
  turns the server on and off.
- **Several PlumeSQL windows.** Each open window now has its own MCP
  address: the first on the port you set (7434 unless you changed it),
  each later window on the next free port. Before, the MCP server of a
  second window did not start, because the port was taken. Your AI tool
  stays set up for the first address; it can tell you which window it
  works in, list the others, and switch to one of them. If the window
  it works in is closed, its next answer says so instead of carrying on
  silently in another workspace.

## A language for a value opened in a tab

A long value in a result, such as a query or a document stored in a text
column, can be read in a tab of its own: right-click the cell and choose
**Open Value in Tab**. Until now that tab showed plain text, or JSON when
the value was JSON. Now you can say what the text is.

- **Choose the language.** The tab's header has a button that names the
  language in use, **Plain Text** at first. Click it and choose
  **SQL**, **JSON**, **JavaScript**, **Python** or **Markdown**, and the
  value is coloured as that language at once. The same name stands in the
  status bar at the bottom of the window, and a click there opens the
  same list.
- **More languages.** The list also has every language you installed
  from Open VSX, a public catalogue of editor extensions, and **Find a
  Language on Open VSX…** to look for another, such as YAML or XML.
  Install it, then choose it from the list.
- **Remembered for the column.** PlumeSQL remembers your choice for the
  column the value came from: that column of that table or view on that
  connection, or that column of a CSV file or an Excel sheet. The next
  value you open from it is coloured the same way, from any row and any
  query. For a column that a query calculates, the choice is remembered
  for that column name in that saved script. The choices are kept for
  the workspace you are in.
- **Back to the default.** Choose **Automatic** to forget the choice.
- **Still read only.** The language only colours the text. The value
  cannot be edited in this tab.

**Open Value in Tab** also works on the grid of a CSV file or an Excel
sheet.

## Results in the Console

The Console is the panel at the bottom of the window. On its input line,
`results` gives the rows of the result you are looking at to a line of
JavaScript, for example `results.filter(r => r.price > 100)`.

- **CSV files and Excel sheets too.** `results` holds the rows of a CSV
  file's grid or of the Excel sheet that is showing, the same as a
  query's.
- **Several results.** When a script returns more than one result,
  `results` is now the one whose grid you last clicked in, and the first
  one until you click in any. It used to be the first one always.
  `results.all` lists them all.
- **Reading another one.** `await results.all[1].read()` gives the rows
  of the second result while you stay on the first. An Excel workbook
  works the same way with its sheets: `results.sheets` lists them and
  `await results.sheets[1].read()` reads the second sheet's rows without
  leaving the one you are on, so you can compare or combine two sheets.
  `.show()` in place of `.read()` switches to it instead. Type
  `help.results.all` or `help.results.sheets` on the Console's line for
  the full list.

## Extensions from one menu

An extension can change how a result looks: a chart beside the rows, a
format for a column. Until now, adding one went through a list in two
steps, taking it off was a second step of that list, and how its view
shows was mostly typed by hand as a word in a comment above the query.
Now one menu does it.

Right-click a column header of a result, or open the result's **⋯** menu,
and choose **Extensions**. It lists each extension applied to that
result, then **Add Extension…**.

- **Show** (for an extension that has a view, such as a chart) chooses
  how the view appears: **In Its Own Tab (default)**, **First, Before the
  Grid**, **Beside the Grid** or **Instead of the Grid**. The current one
  is checked, and the result changes at once. To go back, choose **In Its
  Own Tab (default)**.
- **Remove.** One entry for each way the extension is applied, named for
  what it undoes: **Remove from This Query**, **Detach from** a table,
  **Stop Applying Everywhere** and so on. On a CSV file it is **Remove
  from** the file.
- **Open the Extension** opens its page, and **More…** the other ways of
  applying it.
- **Add Extension…** lists only extensions that can change a result. It
  used to list every installed extension, including ones that work on
  something else, such as an export of the database's structure.
  Extensions from the Marketplace that you have not installed are listed
  too, under **Not installed (Marketplace)**: choosing one asks to
  install it first, as every install does, and then asks how to apply it.

In a script, **Show** and **Remove** change the `-- @extension` comment
line above the query, the same line you can write by hand, so the menu
and the line always agree. A chart's own **⋯** menu, the right-click menu
on a statement in the editor and the small **⧉** link above a statement
have the same **Show** and **Remove** entries.

## Images and other binary files

A file that is not text no longer fills the editor with unreadable
characters.

- **Images open as pictures.** A PNG, JPEG, GIF, WebP, BMP, ICO or AVIF
  file opens in its tab as the picture, fitted to the tab, on a checkered
  background where it is transparent. A click or Enter switches between
  fitted and actual size, and the line below says its size in pixels and
  on disk. SVG files open as text, as before.
- **A menu for the picture.** Right-click it for **Copy Image** (also
  ⌘C on macOS, Ctrl+C on Windows and Linux; it is copied as a PNG), **Fit
  to Tab** and **Actual Size**, **Copy Path**, **Copy Relative Path**,
  **Reveal in Explorer** and **Reveal in Finder** (**Reveal in File
  Explorer** on Windows, **Open Containing Folder** on Linux).
- **Other binary files say what they are.** The tab says the file is
  binary or in a text encoding the editor does not read, with **Open
  Anyway** to show it as text.

## Always see where your SQL runs

The left end of the title bar now names the connection of the tab you
are working in, so you can see where your SQL will run without looking
at the editor.

- **The connection and its group.** It shows the connection's icon and
  name, and the group it belongs to: **legendea in Production / EU**, or
  just **legendea** when it is in no group.
- **In the connection's color.** When the connection or its group has a
  color, the label takes it, so a production database stands out in red
  at a glance. Without a color it stays plain.
- **The transaction.** While a transaction is open (you ran `BEGIN` and
  have not yet committed or rolled back), it adds **in transaction** in
  amber, and **transaction failed** in red after an error inside it.
- **A click switches the tab's connection** in a script or a diagram.
  Some tabs belong to one connection and never change it: a connection's
  settings, a Database Dictionary (a Markdown document PlumeSQL keeps up
  to date from one database), a script's report, an object's definition,
  a saved result. There the label names that connection and offers no
  change.
- **Yours to hide.** Right-click the title bar and uncheck **Connection
  Environment**.
- **Or in the title's centre.** The **Connection in the title** setting
  (Settings, Appearance, Window; off unless you turn it on) adds the
  connection to the workspace's name in the middle of the title bar:
  **mathmodule @ legendea**, or with its group **mathmodule @ legendea
  in Production**.

## Partitioned tables read as one table

A partitioned table splits its rows into many smaller tables, its
partitions (one per month, for example). A table with hundreds of them
made a Database Dictionary and a diagram hard to read, because each
partition appeared as a table of its own.

- **In a Database Dictionary** (a Markdown document PlumeSQL keeps up to
  date from a database), the partitions now fold into one line of their
  table: how it is partitioned, how many partitions it has, and the first
  and the last, for example **Partitions:** `PARTITION BY RANGE (at)`,
  412 partitions: `events_2024_01` … `events_2026_12`. They no longer get
  a section, a line in the contents and a box in the relationship diagram
  each. A partition you wrote a comment on keeps its own section.
- **Your choice.** The Dictionary page's **Partitions** setting (under
  Tables) keeps them on **One line**, **Listed** (a folded table of every
  partition with the range of values it holds), or **Each a table**, as
  before.
- **In a diagram**, New Diagram, adding a folder from the Objects tab and
  a schema frame's count leave the partitions out and take their table.
  A partition you add on its own is a box like any other. The box of a
  partitioned table says how it is partitioned and into how many, and
  the tables that reference another one name a partition's table once.
- The same goes for TimescaleDB's chunks, the pieces it splits a
  hypertable into. A table that inherits from another (`INHERITS`)
  stays a table of its own.

## Performance optimizations

We measured the parts of PlumeSQL that are used most, found where time
was lost, and removed it. The numbers below are from our own
measurements on one computer; yours will differ, but the direction is
the same.

| What | Before | Now |
|---|---|---|
| Check a faraway database for changes (Refresh) | about 3.1 s | about 1.3 s |
| Full refresh of a faraway database | about 7.5 s | 3.2 to 3.7 s |
| Slowest frames while scrolling a grid of 28,000 rows | 33 ms | 17 ms |
| One arrow key step in the Explorer with 6,000 files shown | 72 ms | 24 to 32 ms |
| Collapse Folders in that Explorer | 400 ms | 171 ms |
| A burst of fast typing in a script of 1,500 statements | 834 ms | 468 ms |
| Open a script of 1,500 statements | 173 ms | 114 ms |
| Come back to an Excel sheet you already looked at | about 800 ms | about 150 ms |
| Open a CSV file of 100,000 rows (22 MB) | refused | about 300 ms |
| Memory still used after closing a diagram of 300 tables, with a script open | about 80 MB | about 9 MB |

- **Refreshing a faraway database is faster.** PlumeSQL keeps a local
  copy of a database's structure and checks the server for changes when
  you refresh. On a server far from your computer, most of that time was
  spent waiting for many small questions to travel back and forth, one
  after another. PlumeSQL now sends them together. The two rows in the
  table were measured on a remote server with about 2,300 objects, where
  one trip to the server and back takes about 200 ms. Close to a second
  of what is left is opening the connection itself. A server on your own
  computer was already fast and stays so.
- **Grids scroll smoothly.** A frame is one redraw of the window; a
  smooth scroll needs a new one about every 17 ms. While scrolling
  through a large result or data file, the slowest frames took twice
  that. The grid now reuses the rows it has already drawn instead of
  building each one again as it comes into view, and does about a third
  of the work it did.
- **Dragging the scrollbar of a long result asks for less.** While you
  drag across millions of rows, PlumeSQL reads at most six pieces of the
  result at a time and always the ones you are looking at first. Before,
  nothing limited how many it asked for at once.
- **The Explorer and the Objects tree keep up with the keyboard.** With
  thousands of files or objects shown, each press of an arrow key made
  PlumeSQL go over every row. It now touches only the row you left and
  the row you reached, and an open folder of 40 or more rows that is
  scrolled out of view is not redrawn at all.
- **Typing in a large script.** The typing numbers were measured with
  PlumeSQL not checking your SQL against the server as you type, which is
  how connections in the Production group work. With that checking on
  and a database connected, typing in a script of 300 statements showed
  95 of every 100 letters within 24 ms.
- **An Excel sheet you already opened comes back at once.** Switching
  between the sheets of a workbook used to read the file again every
  time. PlumeSQL now keeps what it read: up to eight sheets of a workbook
  while its tab is open. The numbers are for a workbook with three sheets
  of 40,000 rows. When the file changes, for example after you save it in
  Excel, the sheet is read again; a file saved again with nothing changed
  is recognized and not read again.
- **Large CSV and TSV files open.** A `.csv` or `.tsv` file larger than
  8 MB did not open at all: PlumeSQL said the file was too large. It now
  opens as a grid. Such a file has no **Source** side, because its text
  is too large for the editor, and the Console says so once when the
  file opens. Smaller files keep both **Grid** and **Source**.
- **A search you typed over is stopped.** In the Search tab, each letter
  you type starts a new search through your files. The searches for the
  earlier letters used to keep running to the end in the background. They
  are now stopped as soon as you type on.
- **The numbers for a selection are read once.** When you select cells
  in a large result, the status bar shows their average, count and sum. While you
  kept changing the selection, PlumeSQL went on calculating the numbers
  for selections you had already left. It now stops those.
- **A slightly quicker start.** The code of the SQL editor is loaded when
  the first editor opens, not while the window starts.
- **A closed diagram gives its memory back.** PlumeSQL remembered the
  last key you pressed, and with it the place where you pressed it. When
  that place was a diagram you then closed, the whole diagram stayed in
  memory until you pressed another key. PlumeSQL now remembers only
  which key it was, so with another tab open the memory is given back as
  soon as the diagram closes.
- **Closed editors are let go.** Every SQL editor PlumeSQL closed stayed
  in memory, emptied, until you quit PlumeSQL, and PlumeSQL closes one
  each time you leave the tab of a script or a file. They are now removed
  with the editor.

## PlumeSQL on Discord

PlumeSQL now has a community on Discord, a free chat app: a place for
questions, ideas and what you make with PlumeSQL. Every way in opens
[plumesql.com/discord](https://plumesql.com/discord) in your browser.

- **Join Us on Discord** is in the Help menu, in the command palette and
  on the About page.
- A small Discord button now leads the buttons at the right end of the
  title bar. To remove it, right-click the title bar and uncheck **Join
  Us on Discord**; it stays in the Help menu.
- After this update the Console mentions it once, with a **Join Us on
  Discord** button. A new installation finds the link on the Welcome tab
  instead.

## Smaller changes

- **An outline of a Database Dictionary.** A Database Dictionary is a
  Markdown document PlumeSQL keeps up to date from a database. With one
  open, the Properties side tab now has an **Outline** page: the
  document's headings, with the tables, views, functions and types it
  describes under theirs. Click one to jump to it, or right-click it for
  the menu it has in the document (Browse Data, Open DDL, Edit Comment
  and more).
- **The right menu beside the text.** A right click in the empty margin
  of a Database Dictionary opened the app's general menu. It now opens
  the document's own.
- **Open in Default App.** Right-click a file in the Explorer and choose
  **Open in Default App** to open it in the program your system uses for
  that kind of file, as a double click in the system's file browser
  does: a workbook in Excel, a PDF in its viewer. The same entry is in
  the right-click menu of a tab that shows an image or another file that
  is not text. PlumeSQL does not open a file the system would run as a
  program, such as a script or an installer, and the Console says so.
- **Commands have the same names everywhere.** Commands such as **Check
  Connections**, **New Connection…** and **Cancel Query** are now spelled
  the same in the command palette as in the menus.
- **A shorter menu on diagrams.** Right-clicking an empty spot of a
  diagram opens a short menu right at the pointer: Add Note Here, Add
  Text Here, Add Shape Here, Paste Here, Fit the Diagram, Copy and Save,
  Show and Display Properties. Less common commands are grouped under
  **Insert Here**, **Layout Method**, **Select By** and, when something is
  selected, **Arrange**.
- **`-- @extension` suggests only what makes sense.** A comment line
  that starts with `-- @extension` attaches an extension to a query. Its
  suggestions now list only extensions that can be attached this way,
  and PlumeSQL warns you when the line names one that would do nothing.

## Fixed

Writing SQL:

- **A click at the end of a line no longer runs your query.** The small
  Run, Explain, Select and Copy links beside a statement stood so close
  to the end of the line that a click meant to place the cursor there
  could press Run. They now stand further from the text.
- **No false warning on a correct sum.** PlumeSQL warns when a join
  repeats rows and a sum would count them twice. It also warned about
  sums that were correct, such as `sum(oi.quantity * p.price)` over the
  lines of orders. It no longer does. A sum that really counts twice is
  still marked, and the warning now names the table that causes it.
- **The cursor lands after the closing quote.** After you pick a value
  from the suggestions, the cursor is placed after the quote or bracket
  that closes it, so you can keep typing.
- **JSON keys show an example value again** in the panel beside the
  suggestion list.
- **Descriptions beside the suggestion list break between words,** not
  in the middle of a word.
- **No stray space after a join written for you.** When PlumeSQL adds a
  join for you, it no longer leaves a space at the end of the new line.

Functions:

- **A syntax error in a PL/pgSQL function is marked in the right place.**
  PlumeSQL underlines a syntax error inside a function while you write
  it. The underline could land on an earlier line that had nothing to do
  with the mistake. It now stands where PostgreSQL itself reports the
  error.
- **The Outline stays put while you type in a function.** The Outline
  lists the parts of a function's body (its loops, conditions and
  statements). While a line was unfinished, most of the list vanished
  and came back on every keystroke. It now keeps the list until the line
  is complete.

Functions in Python and JavaScript (PL/Python, PL/V8):

- **Python: suggestions for a query written over several lines.** The
  columns of a query's rows are suggested even when the call that
  prepares the query is split over several lines.
- **Clearer warning in trigger functions.** When a trigger function sets
  a column the table does not have, the warning now says what will
  happen: the value is not saved, and in Python the trigger fails when
  it returns "MODIFY".
- **JavaScript: a cleaner tooltip** on such a column: the warning alone.

The Database Dictionary:

- **Contents reads as an outline.** A dictionary's **Contents** lists
  each schema and, under it, its tables, views, functions and other
  kinds of objects. The preview showed them all at one level, so the
  kinds stood beside the schemas instead of under them. They are now
  indented under their schema. The same is fixed for an indented list in
  any Markdown preview.
- **A function with an array parameter is a link.** In **Contents**, a
  function such as `drop(text[])` was shown as raw text, square brackets
  and address included, where the other functions were links. It is a
  link now, in any Markdown preview.
- **A click after a search works the first time.** After searching in a
  dictionary, the first click on a link in the document did nothing. It
  now follows the link.
- **A link to a column shows which table you landed in.** Following a
  link to a column put that column at the very top of the page, with the
  table's name hidden just above. The page now shows the table's heading
  with the column highlighted under it. The same holds for links inside
  any Markdown preview.

The window:

- **The Objects tab shows the connection of the tab you are in, for
  every tab.** With a connection's settings or a Database Dictionary
  open, the Objects tab showed whichever connection was used last. It
  now shows the connection being edited, or the one the dictionary is
  bound to. A dictionary not yet bound to a connection on your computer
  shows none, and a click on the Objects tab's header binds it.
- **A wide table in the Console is readable.** A table with many columns
  in the Console was squeezed until every value broke letter by letter.
  It now keeps its columns at a readable width and scrolls sideways.
- **Files made in the Terminal show up in the SQL Explorer right away.**
  When a program in PlumeSQL's own Terminal created files in your
  workspace (an AI assistant such as Claude Code, a build, or a simple
  `touch`), the SQL Explorer did not show them until you switched to
  another window and back, or restarted PlumeSQL. It now shows them a
  moment after you press Enter, every few seconds while the program
  works, and once more when it finishes.
- **A right click on a result's header opens the result's menu.** The
  line above a result's rows (the statement, the row count and the edit
  buttons) opened PlumeSQL's general menu, with Command Palette and
  Settings. It now opens the same menu as the **⋯** button at its end.
  The headers of Messages, of Problems and of a chart or another view
  open their own **⋯** menu the same way.
- **A renamed view's tab fits its name.** A view renamed to a shorter name
  kept the taller tab of its old name in the sidebar.
- **Commit and Rollback show the right time.** Their tooltips say how
  long the transaction has been open. For a transaction opened seconds
  ago they said "open 0s".
- **One word for changes to tables.** Some texts said "schema changes"
  and others "structure changes" for the same thing (creating or
  altering tables and other objects). The tooltips of Commit and
  Rollback, a connection's Properties page and the Settings label for
  the lock hint now say "structure changes", as the Console did.
- **The list of VS Code themes stays open.** After you install a theme
  from Open VSX (the public registry of VS Code extensions), the list
  you were browsing no longer closes.
- **The Console is called the Console everywhere.** A few tooltips and
  messages still used its old name, Log.
- **No repeated notice about the AI connection.** With the built-in
  server for AI tools (MCP) turned on, each restart added the same
  "The MCP server is running" message to the Console. Now it is said
  once.
- **The Size heatmap shows sizes in the Objects tree.** The Size heatmap
  extension from the Marketplace marks each table by how large it is.
  On a diagram the marks went from faint to strong, but in the Objects
  tree every table got the same red dot, the smallest like the largest.
  The tree now shows a small square: nearly empty with a grey outline
  for a small table, and filled with the mark's color (red, unless you
  chose another in the extension's settings) for the largest one in the
  database.

## Tell us what you think

Questions and ideas go to
[Discussions](https://github.com/hercstack/plumesql/discussions) or to our
community on [Discord](https://plumesql.com/discord), bugs to
[Issues](https://github.com/hercstack/plumesql/issues) or Report a Bug in
the app's menu. More videos are on
[YouTube](https://www.youtube.com/@plumesql).
