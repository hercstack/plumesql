# PlumeSQL 0.36.0

## Highlights

## What changed

Reusing queries in your scripts:

- **Run another file's queries with `-- @include`.** A line such as
  `-- @include checks/readings.sql` in a script runs the queries of that
  file where the line stands, as if they were written there. It works
  like `\ir` in psql (PostgreSQL's command-line tool), written as a
  comment. Keep a check in one file and use it in many scripts, or in
  every part of a script that runs on several databases: the queries run
  on the connection of the part the line is in. Your script's text does
  not change, and the file is read again on every run; when it is open
  in a tab, PlumeSQL runs what the tab shows, unsaved edits included.
  The path is relative to the script's folder. To reach a file
  elsewhere, start the path with `~files/` (the top of your workspace
  folder), `~scripts/` (Workspace Scripts) or `~global/` (Scripts, shared
  by all your workspaces). It works for every way of running: the whole
  script, a selection, one part of the script, a report. With the cursor
  on the line, Run selects it, and Run again runs that file's queries
  alone.
- **Give each file its own values.** When the file's queries have
  parameters, write their values on the line:
  `-- @include checks/company.sql $company='Northwind Foods'`. Those
  values are for that file's queries only; the script's own
  `-- @inputs` values do not reach them, and the file's own `-- @inputs`
  values serve as defaults. A value is sent to the server apart from
  the query, as a parameter, and never written into the SQL. If a query
  needs a value that nothing gives, nothing runs: the Console says which
  query needs which value and on which line to write it. Nothing runs
  either when a file is not there, or when a file includes itself, and
  the Console says which file and line. An included file cannot name a
  connection (a `-- @connection` line in it stops the run), and its other
  annotations, apart from `-- @inputs` and `-- @include`, are ignored. A
  `-- @readonly` line at the top of your script also covers the included
  queries.
- **Each result says which file it came from.** Results and messages of
  an included query show its file and line, such as `company.sql:2`;
  click it to open the file there. Clicking an error's message opens the
  included file at the line where the error happened.
- **Help while you write.** F12, or Ctrl+click (Cmd+click on macOS), on
  the path opens the file. Hovering over the line lists the queries it
  runs and the value of each parameter, with where it comes from. While
  you type the line, PlumeSQL suggests the `.sql` files beside your
  script, then the file's parameters. What would stop the run (a missing
  file, a missing value, a file that includes itself) is underlined on
  the line before you run anything.
- **Renaming a file keeps your scripts working.** When you rename or
  move an included file in PlumeSQL, the Console offers **Update**, which
  writes the new path on every `-- @include` line that named the file.
  A script with unsaved edits is left as it is, and the Console names it.
- **Reports run them too.** A report runs the included queries and shows
  their results where the line stands. The values on the line are said
  in a sentence, such as "In `checks/company.sql`, `$company` is
  `'Northwind Foods'`, by an annotation in the script.", and a query
  that is missing a value says so instead of a result.

![A script with two parts, North and South, each running checks/company.sql with its own company name and checks/readings.sql. The hover over the first include line shows the query it runs and that $company is 'Northwind Foods', given on this line. Below, each result names its file, such as company.sql:2 and readings.sql:2](media/include-files.webp)

Writing PL/pgSQL:

- **The whole block comes first.** In the body of a function, a
  procedure or a DO block (`do $$ … $$`), where a new statement begins,
  typing `if` now lists the whole block first, `if … then … end if;`,
  and the plain word `if` after it. Press Enter and the block is
  written: type the condition, press Tab and write what goes inside.
  Until now the plain word came first, so Enter wrote only `if`. The
  same goes for the loops (`for` over a query, over a range of numbers,
  over a query built with `format`, over an array's positions;
  `foreach` over an array's elements; `while`; `loop`), `case`, `begin`
  with an exception handler, `raise`, `return` and the other statements
  that have a ready-made form. Inside a query, such as after the `then`
  of a SELECT's CASE, no block is offered.
- **More ready-made forms.** New: an `if not exists (select …) then
  raise exception … end if;` guard and one over `not found`, `elsif …
  then`, `exit when …;`, `continue when …;`, an exception handler, a
  loop that reads a cursor until FETCH finds no more rows, a `case` whose
  branches each test a condition, `return next`, `insert … returning …
  into` and `get stacked diagnostics`.
- **Words explained as PL/pgSQL.** Where a statement begins in such a
  body, the description the list shows for a word comes from the
  PL/pgSQL chapter of the PostgreSQL manual: `begin` starts a block
  there, not a transaction, and `execute` runs a command built at run
  time, not a prepared statement.

![A DO block with "if" typed on an empty line after a SELECT INTO: the list shows four IF blocks first (if then … end if, if then … elsif … else … end if, and two guards that raise an exception), then the plain word if](media/plpgsql-blocks.webp)

Loading and exporting rows with COPY:

- **COPY is completed as you type, for your server's version.** COPY
  moves rows between a table and a file or a program: `copy … from`
  loads rows into a table, `copy … to` writes them out. Until now the
  list offered two ready-made forms and nothing more. Now it follows the
  statement. After `copy` it offers your tables and `( … )` for a query,
  but no view, which COPY does not read, and a materialized view only on
  PostgreSQL 19, the first version that copies one out. After the table
  it offers `from` and `to`, after a query `to` alone; after `from`,
  `stdin`, a file on the server or `program`, a command the server runs
  (after `to`, `stdout` in place of `stdin`); then the options, in
  `with ( … )`. A space opens the list at each of these places.
- **Only the options your COPY takes.** Inside the parentheses the list
  names only what the server accepts for that statement: the options
  for loading (such as `freeze` and `on_error`) only with `from`,
  `force_quote` only with `to`, `quote` and `escape` only with `format
  csv`, and the newer ones only from the version that brought them
  (`default` from PostgreSQL 16, `on_error` from 17, `reject_limit` from
  18, `force_array` from 19). An option already written is not offered
  again. Until now only the server said what did not fit, when the
  statement ran.
- **Each option's values.** After `format`: `csv`, `text`, `binary`,
  and `json`, new in PostgreSQL 19, which writes one JSON object per row
  and works only with `to`. With `json` the list offers the three
  options it takes: `encoding`, `log_verbosity` and `force_array`, which
  writes the rows as one JSON array. After `header`, `match` (the file's
  first line must name the columns) with `from`, from PostgreSQL 15;
  after `on_error`, `set_null` from 19. Inside the parentheses of
  `force_quote`, `force_not_null` or `force_null`, the table's columns.
  An option that takes text, such as `delimiter`, leaves the cursor
  between its quotes.
- **Without a connection** the list offers every option the statement
  takes, and each one's description says from which version. A
  ready-made `copy … to json` form joins the others, offered unless the
  tab's server is older than PostgreSQL 19.

Scripts that run on several connections:

- **The top of such a script no longer pretends to be on one of them.**
  A script can run its parts on different databases, each part under a
  `-- @connection` line, and PlumeSQL follows the cursor from part to
  part. The comments at the top, above the first of those lines, belong
  to no part, but with the cursor there the window kept showing whichever
  database the cursor had visited last. Now, in a script that names more
  than one connection, the connection beside the Run button, in the
  status bar and in the title bar shows a small stack of icons and how
  many there are, such as "20 connections", and its tooltip lists each
  connection with its line. The Objects tree shows no database there and
  tells you to put the cursor in a part to see its objects. The script's
  tab shows no single connection there either: no connection's icon, and
  the connections' color only when all of them have the same one. Its
  tooltip says how many connections the script runs on. Nothing is disconnected on the way: move
  into a part and its database is back as you left it.
- **The Explorer shows how many connections a script runs on.** A
  script's row shows a small icon for each connection it names, but only
  the first four fit, and a script naming twenty looked like one naming
  four. A script naming more than four now shows a stack of icons and the
  number, and the tooltip counts how many are connected and how many are
  not before listing each line.
- **The report of such a script shows all of its connections.** A report
  (the document PlumeSQL makes from a script, new in 0.35.0) showed in
  the title bar whichever connection the script's tab was on. It now
  shows the stack of icons and the number, like the top of the script,
  and the Objects tree says to put the cursor in one of the script's
  parts to see that database's objects.

![A script on six databases with the cursor in its top comments: the title bar, the connection beside Run and the Objects tree show "6 connections" with a stack of icons, and the script's row in the Explorer shows the stack and the number 6](media/script-head.webp)

Reports:

- **A report's tables look like the results grid.** In 0.35.0 a long
  value wrapped onto several lines inside its cell, breaking at any
  character when it had no spaces. Now each row stays on one line, in the
  grid's font. A long value is cut short with "…" and shown whole when
  you hover over it, and a table wider than the tab scrolls sideways
  inside its own box. Tables and pictures use the whole width of the
  tab; the text around them keeps a comfortable reading width.
- **Each table wears its connection's color.** When a connection has a
  color, its tables already had a border in that color; now their header
  row takes a tint of it too, so in a report on many databases you can
  tell the tables apart at a glance. The header text keeps your theme's
  color, so it stays readable whatever the connection's color is.
- **"No rows" where a query found nothing.** A query that returns no rows
  used to show only its column names. Now a row under them says "No
  rows". This is how PlumeSQL shows the report; the report file itself is
  unchanged, so GitHub shows the column names alone, as before.
- **Stop a refresh.** While the results refresh, the **Refresh Results**
  button at the top of the report turns into **Stop**. Stop cancels the
  queries still running on their servers. The results that already came
  are written into the report, and the other queries keep the results
  they had. A stopped query is not reported as an error, and its
  connection is not marked as unavailable.
- **Choose from the report when it refreshes by itself.** The arrow
  beside **Refresh Results** offers the three choices of the setting
  **Refresh a report's results when it is shown**, so you no longer go to
  Settings for them: the first time the report is shown after you start
  PlumeSQL, every time it is shown, or only when you ask. Your choice is
  saved for the workspace.
- **An annotation at the top of a script is a sentence in its report.**
  A line such as `-- @format time_ago = fmt.ago(value)` at the top of a
  script changes every result, and its report showed it as a block of
  SQL. It is now a sentence, such as "Column `time_ago` is shown as
  `fmt.ago(value)`, by an annotation in the script.", like the script's
  other annotations.
- **The button that shows a query's SQL is an arrow.** It was a small
  triangle that looked like a Play button beside the SQL; it is now the
  arrow the trees use, pointing right, and down while the SQL is shown.

![A report on three databases: under each heading, a table with its header row tinted in its connection's color (red, green, amber), the times shown as "1 hour ago", and the last table saying "No rows"](media/report-tables.webp)

Files that define connections:

- **A file with several connections unfolds into them.** PlumeSQL finds
  connections in your project's files: a `.env` file, a Docker Compose
  file, an `appsettings.json` and others. In the Explorer, a file that
  defines two or more connections now has an arrow, like a script with
  several queries. Unfold it to see a row for each connection, in the
  order of the file, with the variable or service it was found under, the
  connection's name and its line number. Click a row to open the file
  with that line selected, or click the connection's icon on the row to
  show it in the Connections tree.
- **More than four are stacked.** Such a file showed an icon for each of
  its first four connections and left the rest out. It now shows a stack
  of icons and the number; the tooltip names each connection, and a
  click on the stack lists them so you can show the one you pick in the
  Connections tree.

![The Explorer with a .env file unfolded into six rows (SALES_URL sales, BILLING_URL billing, and so on, each with its line number) and a Compose file below it; the row of PAYMENTS_URL is selected, and the .env file is open beside it with line 6 selected](media/connection-file-rows.webp)

Tabs:

- **A tab shows its connection's icon.** When you have chosen an icon
  for a connection, or for the group it is in, the tab of a script on
  that connection now shows the icon after the small "SQL" label, in the
  connection's color. Until now a tab showed only the connection's color,
  so the tabs of connections with the same color, such as connections
  that take their color from one group, looked alike. A result you open
  with **Open in Tab** shows it too. A connection with the default
  elephant icon adds nothing, so its tabs stay as wide as before. When a
  script has a color of its own (a `-- @color` line), the tab takes the
  script's color and the icon keeps the connection's. In a script that
  runs on several connections, the tab shows the icon of the part the
  cursor is in.

![Four script tabs: north.sql with a red rocket after its SQL label, south.sql with a green cloud, west.sql in yellow with no icon because its connection has the default one, and sites.sql, a script on two connections with the cursor in its south part, with the green cloud](media/tab-connection-icons.webp)

Your database's objects:

- **Collations and full-text search settings in the Objects tree.** A
  collation decides how text is sorted and compared, for example without
  regard to upper and lower case. A text search configuration and its
  dictionaries decide how PostgreSQL's full-text search splits text into
  words and which words it leaves out. The ones you make in a database
  now have their folders in the schema they belong to (Collations, Text
  search configurations and Text search dictionaries), and each opens on
  the SQL that creates it, with its comment and its owner; a
  configuration's SQL also says which dictionaries it uses for each kind
  of word. The Script menu of their rows offers rename and drop. The
  hundreds that PostgreSQL comes with, and the ones an extension brings,
  are not listed.
- **The access that objects made later will get.** `ALTER DEFAULT
  PRIVILEGES` decides who gets access to the tables, functions and other
  objects made from then on. A schema's SQL now ends with the access set
  for what is made in that schema, and a role's SQL with the access set
  for what that role makes anywhere in the database, access taken away
  from everyone (PUBLIC) included. Both follow the setting **Include
  privileges** (Snapshot settings), which is on unless you turned it off.

## Fixed

Writing PL/pgSQL:

- **Help inside a body without a connection.** In a script with no
  connection, or before PlumeSQL had read the database's objects, the
  body of a function or a DO block got SQL's words alone: no PL/pgSQL
  words, no ready-made blocks and no variables in the list, and Go to
  Definition (F12), Find All References and Rename did not work on a
  variable. All of them work now, with or without a connection.

Reports and scripts:

- **A report's caption keeps its look when a database name has an
  underscore.** Under each table a report writes a quiet caption, such as
  "10 rows · my_db · 2026-12-14 12:56:22 · 119 ms". When the connection's
  name had an underscore, like `my_db`, the caption showed an underscore
  at each end and lost its quiet style and the connection's icon. An
  underscore inside a word no longer starts or ends italics, as on
  GitHub, wherever PlumeSQL shows Markdown.
- **No error when a script on several connections changes on disk.**
  When such a script was open and another program changed its file into
  a longer one, the Console showed the error "Illegal value for
  lineNumber" once you came back to the window. The script now shows the
  new text without an error.

The terminal and AI tools:

- **Open files show what a program in the terminal changed.** When an AI
  agent such as Claude Code, running in PlumeSQL's terminal, changed a
  file you had open in a tab, the tab kept showing the old text until you
  switched to another window and back. Now PlumeSQL checks your open files
  when the agent finishes its turn and waits for you, and when a longer
  command you ran there (a build, a script) finishes. A file without
  unsaved edits shows the new text. A file with unsaved edits keeps them:
  its tab is marked as changed on disk, its auto save pauses, and the
  Console says so.

Themes:

- **A theme of your own changed outside PlumeSQL shows its new colors.**
  When the window wore one of your own themes (from My Extensions), you
  had its file open in a tab, and the file changed on disk (an AI agent
  edited it, or another editor did), the tab showed the new text but the
  window kept the old colors. The window now takes the new colors as soon
  as the tab shows the new text, just as when you save the file in
  PlumeSQL.
- **No more red in a theme of your own.** A theme file may give a color
  some transparency, with an eight-digit value such as `#1e1e2ecc`. The
  editor could not read such a color and painted it pure red instead: a
  see-through panel color turned the command palette, the list of
  suggestions, the find box and the editor's tooltips red, and a
  see-through selection color turned the selection red. The editor now
  shows the theme's color. The themes in the Marketplace were not
  affected.

The SQL of your database's objects:

- **A table's SQL no longer leaves out some of its settings.** When you
  open a table, a sequence or a domain, PlumeSQL shows the SQL that
  creates it. Run on another database, that SQL made an object that
  differed from the original, with nothing to say so, because it left
  out:
  - a sequence's tie to the column it belongs to (`OWNED BY`), when the
    column does not take its values from that sequence;
  - a default that a partition, or a table that inherits from another,
    set for itself on a column it takes from its parent (the parent's
    default came back instead);
  - a column's storage, statistics target, `n_distinct` and compression;
  - a table's settings for its large values (TOAST) and the index it is
    clustered on;
  - the names of a domain's CHECK constraints;
  - on PostgreSQL 18 and later, the name of a column's NOT NULL
    constraint, and its NO INHERIT and NOT VALID.

  All of them are in the SQL now. The first time PlumeSQL checks a
  database after the update, it reads all of its objects again, so the
  fixed SQL shows with nothing for you to do.
- **A PostgreSQL 18 key WITHOUT OVERLAPS opens on SQL that runs.** For a
  primary key or a unique constraint `WITHOUT OVERLAPS`, the SQL of its
  index (`CREATE UNIQUE INDEX ... USING gist`) was refused by every
  server. It is now the statement that creates the constraint, which
  makes the index.

## Tell us what you think

Questions and ideas go to
[Discussions](https://github.com/hercstack/plumesql/discussions) or to our
community on [Discord](https://plumesql.com/discord), bugs to
[Issues](https://github.com/hercstack/plumesql/issues) or Report a Bug in
the app's menu. More videos are on
[YouTube](https://www.youtube.com/@plumesql).
