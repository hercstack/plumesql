# PlumeSQL 0.36.0

## Highlights

## What changed

PostgreSQL's documentation, inside PlumeSQL:

- **The documentation opens in a tab of PlumeSQL.** In the hover of a
  keyword, a function, an operator or a condition, the **PostgreSQL
  reference** link now opens the documentation's page in a tab of
  PlumeSQL, scrolled to the place it is about, which is marked. Until now
  it opened postgresql.org in your browser; the small icon beside the
  link still does. F12 on a keyword or on one of PostgreSQL's own
  functions opens the whole page too, where it showed only the syntax. The page is the one for
  the PostgreSQL version your connection's server runs, or for the latest
  release while PlumeSQL does not know that version yet.

![The hover over COPY in a script: "COPY · PostgreSQL reference" with a small icon to open it in the browser, then "COPY — copy data between a file and a table" and the command's syntax](media/docs-hover.webp)

- **Read it as in a browser.** A link to another page opens in the same
  tab, and ⌘-click (Ctrl+click on Windows and Linux) opens it in a tab of
  its own, behind the one you are reading. Go Back and Go Forward walk
  the pages you read. The picker in the tab's header shows the same page
  in another version of PostgreSQL, and says so when that version has no
  such page. **Find in the page** searches the page you see, and the SQL
  examples are colored as in the editor.
- **Open a link where you want it.** Right-clicking a link offers
  **Open**, **Open in New Tab**, which shows the new tab, **Open in
  Background Tab**, which leaves the page you are reading in front,
  **Open in Browser** and **Copy Link**. Shift+⌘-click
  (Ctrl+Shift+click on Windows and Linux) opens a link in a new tab you
  see at once, and a click with the middle mouse button opens it behind.
- **Links to the rest of the web open in your browser.** The
  documentation also links outside postgresql.org: the papers of its
  bibliography (mostly PDFs), the RFCs, Wikipedia, and in the release
  notes each change's commit. A click opens them in your browser, and
  the right click offers **Open in Browser** and **Copy Link**. The
  address shows when you rest the pointer on the link, and PlumeSQL
  opens only addresses that the documentation's page itself links to.
- **See where a link goes before you follow it.** Rest the pointer on a
  link for half a second and a small card shows the start of the page,
  or of the section the link points to, with buttons to open it. With
  the keyboard, move to a link with Tab and press ⌘K, then ⌘I (Ctrl+K,
  then Ctrl+I on Windows and Linux); Escape closes the card. The eye on
  the card turns these cards off. A page you have not read yet is
  downloaded for its card, as opening it would.
- **The pages you read are remembered.** PlumeSQL remembers the pages
  of the documentation you read, in every workspace, and lists them by
  when you read them in the new Documentation tab.
- **The Properties tab outlines the page.** For a documentation page,
  the Properties tab lists the page's sections and, under each, what it
  holds: its SQL examples, the terms it explains (a command's
  parameters, the settings, the glossary's words, psql's commands), its
  numbered tables and examples, and its notes and warnings. Half the
  pages of the documentation have a single heading, so on a page such
  as 2.6. Joins Between Tables in PostgreSQL 17 the outline lists its
  seven queries, and on 19.17. Developer Options its 33 settings. It
  marks the place you are reading, a click scrolls to one, and the
  Properties tab's menu (**Show SQL Examples**, **Show Terms**, **Show
  Tables and Examples**, **Show Notes**) turns each kind off.

![The COPY page with its outline in the Properties tab: the sections COPY, Synopsis with its SQL, Description and Parameters, under Parameters each parameter from table_name to LOG_VERBOSITY, FORMAT marked as the one shown at the top of the page, a note under NULL and an example under WHERE](media/docs-outline.webp)

- **A Documentation tab in the sidebar.** A new tab in the left sidebar,
  below Search, with an open book for its icon, keeps the documentation
  at hand even when no page of it is open. It shows the documentation of
  the version you work with: the version of the page in front, else the
  version of the server your script's connection runs, else the latest
  release, and its first line says which. Under its search field it
  lists **Pinned**, the pages and sections you pinned with a right click
  (**Pin to Top**), kept for every version and in every workspace;
  **Frequent**, the pages you read on the most days; **Recent**, the
  pages you read, by day (Delete, or **Remove from History** in the
  right click, removes one); and **Contents**, the table of contents of
  the whole documentation, from its parts down to their sections, with
  the page you are reading marked and its part opened. The contents
  come with a version downloaded whole (below); until then the tab
  recommends the download and offers it. The arrow keys walk and fold
  the list, Enter opens a page, and ⌘-click (Ctrl+click on Windows and
  Linux) or ⌘Enter opens it in a tab of its own.
- **From your table to how tables are made.** In a script, the hover of
  your own table, view, index or function ends with a small book icon
  that opens the reference page of the statement that creates such an
  object, such as CREATE TABLE or CREATE INDEX.
- **It works offline.** A page is downloaded from postgresql.org the
  first time you open it and kept on your disk, so it opens again without
  the network and after a restart. The System page lists it under
  Storage as PostgreSQL documentation, where **Clean** removes it.
- **Search the whole documentation.** The search field at the top of
  the Documentation tab, which **Search PostgreSQL Documentation…** in
  the command palette (F1) and the search button in a page's header take
  you to, finds a function, a type, a setting or a system catalog by its
  name anywhere in that version's documentation, and any word in the
  pages you have read. It lists the pages you read first, then the
  entries of the table of contents, then the places in the text, each
  group with its best answers on top: a contents entry titled exactly
  with your words comes before one that only mentions them, and in the
  text a rare word counts for more than a common one, and a section
  whose heading names your word counts for more than one that only
  mentions it. A place already listed in the table of contents or from
  the documentation's own index is not listed a second time. The words
  you searched for are marked in every answer, as in the Search tab, and
  in the pages of the documentation while they are in the search field.
  Each answer found in the text shows up to three lines of what it is:
  the setting, parameter, function or glossary word it explains
  (`work_mem (integer) Sets the base maximum amount of memory…`), or the
  sentence where the word stands. Enter opens the first at the place
  found: `jsonb_set` opens the JSON functions' page at the row of
  `jsonb_set`.

![The Documentation tab searching for join: in the sidebar the table of contents entries come first, 36.15.4. JOIN, 2.6. Joins Between Tables, 14.3. Controlling the Planner with Explicit JOIN Clauses, then the answers in the text, each with up to three lines of what it is, join_collapse_limit beginning with its setting; every join is marked, in the sidebar and in the page 7.2.1.1. Joined Tables opened beside it, in its text and in its SQL](media/docs-search.webp)

![The documentation tab on PostgreSQL 17, opened from the search for jsonb_set: the row of jsonb_set is marked, with its syntax, what it returns and two examples, and the version picker in the header reads PostgreSQL 17](media/docs-tab.webp)

- **Download a whole version in seconds.** **Download PostgreSQL
  Documentation** in the command palette, or the download button in the
  tab's header, puts the whole documentation of that version on your
  disk, so the search reads every page and every page opens offline. It
  downloads when you ask, or by itself once you have said so (below), as
  one file the PostgreSQL project publishes for each release on
  ftp.postgresql.org: about 4 MB for
  PostgreSQL 17 and later. For 13 to 16, whose documentation comes only
  inside the source code's package, that file is 28 to 34 MB, and only
  the documentation is kept from it. Where the project publishes a
  checksum beside the file, PlumeSQL checks the file against it, and it
  downloads only from postgresql.org's own https addresses.
- **The download carries on by itself.** It runs in the background, and
  the tab shows how far it got. If you quit PlumeSQL in the middle, it
  goes on when you start PlumeSQL again. If the network goes away, it
  waits and tries again on its own; the Console says so once, with **Try
  again** to try at once. With two PlumeSQL windows open, one downloads
  and the other shows its progress, and either can stop it.
- **PlumeSQL offers the versions your servers run.** When your
  connections run PostgreSQL versions whose documentation is not on your
  disk, the Console names them and recommends downloading them; each
  takes about 15 MB on your disk. **Download** downloads them, and from
  then on, when your connections reach a server of a version you do not
  have yet, its documentation downloads by itself. **Later** asks again
  the next time you start PlumeSQL. **Don't Ask Again** keeps the
  documentation online: a page comes from www.postgresql.org the first
  time you open it, and no version is downloaded whole. PlumeSQL takes a
  server's version from the last time that connection connected, so
  nothing is asked of your servers for this. If you already use PlumeSQL
  and your connections run such versions, the question comes on the
  first start of 0.36.0.
- **Manage the documentation on the System page.** **System**, in the
  app menu, has a new **Documentation** page. It shows what downloads by
  itself (ask first, automatically, or never) and lists each version
  your connections run, and any other version you have downloaded, with
  the connections that run it, its release, when it was downloaded and
  its size. **Download** downloads a version. **Update** downloads the
  version's newest release when one has come out since, and says so when
  you have it already. **Delete** removes the version from your disk; it
  is then read online, and it does not download by itself until you
  download it again.
- **AI tools can read it too.** The MCP server (the way AI tools such as
  Claude Code work with PlumeSQL) has a new `docs` tool: an AI tool
  searches the documentation and reads a page, or only the section it
  needs, for a PostgreSQL version it names or for the version one of
  your connections runs. It reads the same pages on your disk, so a page
  read once is not downloaded again.

The PostgreSQL Wiki and the documentation of your extensions:

- **The PostgreSQL Wiki beside the documentation.** The PostgreSQL Wiki
  (wiki.postgresql.org) is where the community writes down its advice:
  pages such as *Don't Do This*, *Lock Monitoring* and *Disk Usage*, and
  many ready-made queries. The first time you read the documentation
  after starting PlumeSQL, the Console asks whether to add it: **Add**,
  **Later** (it asks again the next time PlumeSQL starts) or **Don't Ask
  Again** (the new setting **PostgreSQL Wiki**). **Add** downloads
  the pages of its useful categories, such as administration,
  performance, monitoring, SQL and its ready-made queries, replication,
  backup and indexes: about 300 pages and 5 MB on your disk, in about a
  minute. The Documentation tab shows the wiki as a book of its own, its
  pages under their categories. A wiki page opens in a PlumeSQL tab
  whose header says that the community wrote it, that the PostgreSQL
  project did not review it, and when it was last edited. The search
  answers from the wiki too, under **On the PostgreSQL Wiki**, after the
  answers from PostgreSQL's documentation. **Update the Wiki** downloads
  only the pages edited since, and once the wiki on your disk is a week
  old, PlumeSQL looks by itself and says something only when a page
  changed.

![The PostgreSQL Wiki's page Don't Do This in a PlumeSQL tab, its header reading "PostgreSQL Wiki · edited 2026-11-11 · by the community"; the Documentation tab beside it searches for serial, with answers from PostgreSQL's documentation and, below them, from the wiki, each with the lines around the word](media/docs-wiki.webp)

- **The documentation of your database's extensions.** An extension
  adds functions and types to a database: PostGIS for maps and
  geometry, TimescaleDB for time series, Citus to spread a database over
  several servers, pgvector to search AI embeddings, and many more.
  PlumeSQL now records which version of each extension your databases
  have installed, and when a database has one whose documentation
  PlumeSQL can get, the Console asks once to download it (the new
  setting **Extensions**: ask, download automatically, or never). It
  downloads the documentation of the version you have:
  - **PostGIS**: its manual for your minor version (3.5's for 3.5.2);
  - **TimescaleDB** and its Toolkit: Tiger Data's SQL reference, about
    300 pages and 1 MB. Tiger Data documents only its newest releases,
    so this is one book whatever version you have, and each page says
    since which release a function exists;
  - **Citus**: docs.citusdata.com for your minor version, or the newest
    of your major version the site has;
  - **pgvector, pgvectorscale, pg_cron, pg_partman, pgAudit, pg_repack,
    HypoPG, plpgsql_check, pgTAP, pg_hint_plan, H3, pg_stat_monitor and
    Orafce**: the documents the project keeps on GitHub, as they were at
    the release you have installed.

  Each is a book of its own in the Documentation tab, the search answers
  from it, and AI tools read it through the MCP server's `docs` tool.
  An AI tool asks for it by the extension's name (`postgis`, with the
  connection's name before it when you have several) and gets the documentation of the version that
  database has installed, as PlumeSQL last read it, without contacting
  the server.
  It can also ask which documentation is on your disk, and gets the
  list: PostgreSQL's versions, the wiki and each extension's.
  A long page answers with its beginning and a list of its parts, so the
  AI tool reads one option of a command or one setting, not the page.
- **AI tools ask about a whole database in one question.** Through the
  MCP server an AI tool can now list any kind of object (tables, views,
  indexes, foreign keys, triggers, functions, types) by a condition, such
  as tables with no primary key, foreign keys with no index, or what
  uses a type, and choose what it is told about each: columns, keys,
  indexes, comments. It answers from what PlumeSQL last read of the
  database, without contacting the server. Before, it read one schema
  or one object at a time.
- **AI tools can read the database itself, with one switch.** With
  **Run read-only statements** on (the AI page, off until you turn it
  on), an AI tool reads from the database what PlumeSQL's copy of its
  structure does not hold, such as how large a table is, the statistics
  PostgreSQL keeps, or a setting of the server. Each read is one
  statement that only reads, run in a tab named AI query that you see,
  and never on a connection of the Production group. Before, it needed
  **Window** turned on too. While it is off, the AI page offers it
  beside the Claude Code command, with **Turn On**, and an AI tool that
  asks for something only the database knows is told so in one line,
  instead of searching for it.
- **Measured against other tools.** We asked Claude Code 16 questions
  about a test database's structure, five times each, through PlumeSQL
  with **Run read-only statements** on, DBHub, Postgres MCP Pro (two
  other MCP servers for PostgreSQL) and psql with web search. PlumeSQL
  used the fewest tokens (309,441; DBHub 381,149), cost the least
  ($0.50; psql $0.63), was the fastest (132 s; DBHub 186 s) and gave
  the most right answers (74 of 80; DBHub and Postgres MCP Pro 71).
  With the switch off, as PlumeSQL is installed, it was still faster
  than the others, but psql cost less and it got fewer answers right
  (53 of 80). On questions about the documentation, PlumeSQL used the
  fewest tokens and was the fastest, but psql with web search cost less.
  How it was measured, and what it does not show, is in
  [the README](../../README.md#ai-tools-measured).
- **Hovers that read your extension's documentation.** With an
  extension's documentation on your disk, resting the pointer on one of
  its functions shows what the function does, its arguments with their
  types, and an example, from the documentation of the version you have
  and without the network: PostGIS's functions, TimescaleDB's
  (`create_hypertable`, `time_bucket` ...) and Citus's
  (`create_distributed_table` ...); on a view of
  `timescaledb_information` or a metadata table of Citus, what it
  holds. When a TimescaleDB function came in a
  newer release than the one your database has, the hover and the
  completion say so (`Since TimescaleDB 2.20.0, newer than the 2.17.2
  this database has.`). For a function that takes its arguments in more
  than one form, the hover now describes the form your call uses,
  judged by how many arguments it passes, where it always described the
  first form.

![The hover over create_hypertable in a script: since TimescaleDB 0.1.0, what the function does, and its arguments with their types and what each is for, read from TimescaleDB's documentation on disk](media/docs-timescaledb-hover.webp)

- **Every extension's documentation on the System page.** System ▸
  Documentation now lists, below PostgreSQL's versions, the wiki and the
  documentation of each extension your connections' databases have: its
  connections and the version each has installed (`20 connections,
  2.17.2 to 2.30.2`; the tooltip lists every connection with its
  version), its size, **Update** and **Delete**. It counts every
  connection, also one you have not opened since you started PlumeSQL,
  from what PlumeSQL recorded the last time it read that connection's
  objects. Below them come the other extensions PlumeSQL has
  documentation for, each with **Download**, to read its newest
  documentation before you install it; such a book is named with
  "(newest)", as in **pgvector (newest)**, and shows in the
  Documentation tab whatever connection you are on. A connection whose
  objects PlumeSQL last read with an older version has no extension
  versions recorded yet: its row says so, and the versions are recorded
  the next time that connection's objects are refreshed.
- **Every page says which documentation it is from.** Every row of the
  Documentation tab carries the icon of its documentation: PostgreSQL's
  elephant, the wiki's W, or one puzzle piece for the documentation of
  any extension, which tells you the page comes from an extension. That
  holds for the pages of the contents, for **Pinned**, **Frequent** and
  **Recent**, and for every search result and each group of results; a
  section inside a page keeps its own mark. The same icons stand on the
  System page and in a page's header. If you would rather tell the
  extensions apart, set **Icons of the extensions' documentation** to
  **each** in Settings: every extension's documentation then shows a
  picture of what the extension does (a globe for PostGIS, a chart for
  TimescaleDB, connected servers for Citus, a hexagon for H3 and so on).
  The new versions of the five themes in the Marketplace that draw
  pictures (Lucide Objects, Duotone Objects, Blue Hour, Green Screen and
  Paper and Ink) draw all of these in their own colors, the shared
  puzzle piece and the download in the status bar included, and the
  Documentation tab's icon with them.
- **One search for all the documentation you have.** The search in the
  Documentation tab also searches the PostgreSQL Wiki and every
  extension's documentation you have downloaded. Each one's results come
  under a heading of their own (**On the PostgreSQL Wiki**, **In the
  PostGIS 3.6 documentation**) with its icon. The field now says
  **Search the documentation**, and its tooltip lists everything it
  searches.
- **Show in Documentation.** Opening a page of the documentation leaves
  the sidebars as they are. To see the page in the Documentation tab's
  contents, choose **Show in Documentation** in the page's **More
  actions** menu, or **PlumeSQL: Show in Documentation** in the command
  palette. To have the Documentation tab come into view every time a
  page opens, check **Show When a Page Opens** in the Documentation
  tab's **···** menu.
- **Bookmark the page you are reading.** Right-click a page of the
  documentation, or open its **More actions** menu, and choose **Pin to
  Top**: the page goes to **Pinned** at the top of the Documentation
  tab, one click away from then on. On a pinned page the same place
  offers **Unpin from Top**.
- **Copy any code example with one click.** Every block of code in the
  documentation now has a copy button in its top right corner. It shows
  when you point at the block, or when you reach the button with the Tab
  key, and copies the code exactly as written; the button turns green
  for a moment to say it worked. The same button is on the code blocks
  of an extension's page in the Extensions tab, of these release notes
  in PlumeSQL, of a Markdown file's preview and of the Console.
- **See how far a download has come.** While the documentation of a
  PostgreSQL version, the wiki or an extension downloads, the status bar
  says which one and how far it has come (`Downloading PostgreSQL 17,
  40%`, or for an extension, whose pages are counted as they arrive,
  `Downloading TimescaleDB, 120 pages`), however you started it,
  including the Console's **Download**. A click on it opens System ▸
  Documentation, where you can stop it.
- **A redesigned site does not break what you have.** If TimescaleDB's
  or Citus's documentation site changes so that PlumeSQL can no longer
  read its pages, **Update** leaves the documentation on your disk as it
  was, and the Console says that the site changed.

![System ▸ Documentation: the Documentation tab on the left with PostGIS 3.6, TimescaleDB, pgvector 0.8.6 and HypoPG (newest), each with its own icon (Icons of the extensions' documentation set to each); on the right the list of extension documentation, each row with its icon, its connection and installed version (postgres, 3.6.4), its state and Download, Update or Delete](media/docs-extensions.webp)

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
  script, a selection, one part of the script, a report. A connection's
  Run on connect command is the one exception: there the line stays a
  comment, so what runs is the text you approved. With the cursor on
  the line, Run selects it, and Run again runs that file's queries
  alone.
- **Give each file its own values.** When the file's queries have
  parameters, write their values on the line:
  `-- @include checks/company.sql $company='Northwind Foods'`. Those
  values are for that file's queries only; the script's own
  `-- @inputs` values do not reach them, and the file's own `-- @inputs`
  values serve as defaults. A value is sent to the server apart from
  the query, as a parameter, and never written into the SQL. If a query
  needs a value that nothing gives, nothing runs, in any part of the
  script: the Console says which query needs which value and on which
  line to write it. Nothing runs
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
- **Choose from the report when it refreshes by itself.** Beside
  **Refresh Results**, a button says in words when the results refresh
  by themselves: **When First Shown** (the first time the report is
  shown after you start PlumeSQL), **Every Time Shown** or **Only on
  Request**. A click on it offers the three choices of the setting
  **Refresh a report's results when it is shown**, so you no longer go
  to Settings for them. Your choice is saved for the workspace.
- **The header says when the results were read.** In 0.35.0 a report's
  header said "written 1 minute ago", the time its file was last
  written, which also changes when only its text is brought up to date
  with the script. It now says "Results read 1 minute ago", the time its
  results were last refreshed, as the report's row in the Explorer does,
  and its tooltip shows both times. A report never refreshed says "No
  results read yet".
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

- **Your diagrams, reports, dictionaries and data files in one place.**
  The Explorer now has four more groups at the top, under **Frequent**:
  **Diagrams**, **Reports**, **Database Dictionaries** and **Data
  Files** (CSV and TSV files and Excel workbooks). Each lists every file
  of its kind, wherever it is saved, also inside a folder you have not
  opened, so you no longer have to look for them in the tree.
  A group appears only once there is at least one such file, starts
  folded and says how many files it holds. A report looks there as it
  does under its script: how long ago its results were read, and its
  errors if it has any. Each file stays in its own folder too. To hide a
  group, right-click it and choose **Hide Diagrams** (or Reports,
  Database Dictionaries, Data Files); to show it again, check it under
  **Roots** in the Explorer's **···** menu, or in the Explorer filter.
- **A shorter Explorer menu.** The Explorer's **···** menu had grown to
  more than twenty rows. The switches you set once and leave alone are
  now one level down, in three groups: **Roots** (which groups the
  Explorer shows, and Clear Frequent), **Show on Rows** (File
  Statistics, Descriptions, Connections, Statements) and **Sort By**
  (Name, Size, Modified). Nothing was removed, and every switch keeps
  the setting it had.

![The Explorer with the groups Diagrams, Reports, Database Dictionaries and Data Files at the top, Data Files unfolded to three CSV and TSV files; beside it the Explorer's menu, with Roots unfolded to Frequent, Scripts, Workspace Scripts, Workspace Files, Diagrams, Reports, Database Dictionaries and Data Files, each checked](media/explorer-menu-roots.webp)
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

- **Text size and width in the header of every page.** A page you read
  in a tab (the documentation, a Markdown file's preview, the release
  notes, the references, an extension's page, a report, a Database
  Dictionary) has a **View** button in its header, before its settings.
  Its menu makes the text smaller or bigger or brings back the default
  size, and sets the width: the text in a column of comfortable length,
  which can leave a wide margin on the right in a wide window, or across
  the whole tab. On Settings, System and the settings of a connection or
  a group, its menu has the text sizes. Until now the text size was in a
  page's right-click menu, the command palette, Appearance and Settings,
  and the width could not be changed. The same choices are under
  **View** in a page's right-click menu, and in its ⋯ menu where it has
  one. A change applies to every page.
- **Every page's header has the same height.** The header of a report
  and of a Database Dictionary was a thin strip, lower than the others,
  and Settings, System, the AI page and the references had a taller one
  whose description could take several lines. Every page now has the
  same header: its icon, its title with what kind of page it is, one
  line under them (cut short when it does not fit, the whole text in its
  tooltip), then its search and its buttons. In a narrow tab, the
  buttons of a report and of a Database Dictionary keep only their
  icons, and the title stays.
- **A right click shows what you can do where you clicked.** In 0.35.0
  a right click in some places showed PlumeSQL's general menu (Command
  Palette, New Script, Settings, Welcome, Join Us on Discord and so on),
  which had nothing to do with what was under the pointer. Now:
  - the header of a report shows the report's menu (**Refresh
    Results**, **Update from the Script**, **Open Script** and the
    rest), and the header of a Database Dictionary the dictionary's;
  - a page such as Settings, System, the connection editor or a
    reference shows **Copy** for the text you selected, **Copy Code**
    on a block of code, **Search the Page** and the text size and width;
  - the preview of a Markdown file shows **Copy**, **Copy Code**,
    **Preview**, **Split** or **Source**, **Reveal in Explorer**, **Copy
    Path**, **Copy Relative Path**, the text size and width and the
    Markdown settings;
  - the header of the bottom panel shows the menu of the tab it shows;
  - in the status bar, the connection, the parser, the search_path and
    the selection open the same menu a click opens, and anywhere else
    the status bar shows the list of buttons you can place in the title
    bar, the list that decides which of them the status bar carries;
  - the bar you drag to resize a pane shows no menu, and neither does
    the dimmed window behind an open dialog.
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

The Connections tree:

- **Choose several connections at once.** Hold Cmd (Ctrl on Windows and
  Linux) and click to add a connection to the selection, or hold Shift
  and click (or press Shift with the Up and Down arrows) to take every
  connection in between. Drag them into a group together, or right-click
  one of them for a menu that acts on all of them: Move to group, Pin to
  Top, Workspaces, Delete (for the ones in the Vault, PlumeSQL's own
  store of connections) and Hide (for the ones found in your project's
  files). Escape lets the selection go.
- **See a connection's details without opening it.** Each connection has
  an arrow in front of its name (or press the Right and Left arrows).
  Unfolded, it shows its notes, its description, its color, its icon, the
  workspaces it belongs to, where it connects (host, port, database, user,
  and SSL and the SSH tunnel when they are set; for a connection found in
  a project's file, that file) and whether it is read only. You change
  most of them right there: double-click the description to write it, and
  double-click the color, the icon, the workspaces or read only to choose.
  A color or an icon that comes from the connection's group says so
  ("Red, by its group"). Double-clicking where it connects opens the
  connection's editor at that setting, or the file the connection was
  found in. What you unfold is unfolded again when you come back to the
  workspace.
- **Another connection's tables, views and functions, right in the
  tree.** A connection's unfolded details now end with **Objects**.
  Unfold it to browse that connection's objects (its schemas, tables,
  views, functions and the rest) as in the Objects tab, without changing
  which connection a tab uses. A table or a function you open from there
  opens on that connection. The objects come from the copy of the
  database's structure that PlumeSQL keeps on your computer (the DDL
  snapshot), so unfolding them never contacts the server. When there is
  no such copy yet, it says **No DDL snapshot yet** with a **Build
  Snapshot** button, and the right-click menu of Objects has **Refresh
  Snapshot**. What you unfold there is apart from the Objects tab, and
  it comes back when you return to the workspace. From the keyboard,
  Down or Right goes into it, and Up from its first line, Left or Escape
  comes back to Objects. The five themes in the Marketplace that draw
  pictures (Lucide Objects, Duotone Objects, Blue Hour, Green Screen and
  Paper and Ink) give Objects the same picture as the Objects tab, from
  their new versions on.
- **Notes on a connection, with an end.** A note says what is happening
  to a connection right now ("the migration runs until noon, do not
  touch"), apart from its description, which says what the connection
  is. Double-click **Add a note…** among its details to write one. A
  note's right-click menu sets when it ends: in 1, 2 or 4 hours, at the
  end of today or of tomorrow, in a week, at a time you type, or never.
  Past its end a note turns grey and stays until you delete it. A
  connection with notes that still hold has an amber note mark after its
  name in the tree, and so does its name beside Run and in the status bar
  when a script runs on it; their tooltips show the notes. The first
  time a tab connects to it after PlumeSQL starts, the Console shows its
  notes once. A group can have notes too (**Add Note…** in its
  right-click menu), which every connection in it shows. Any connection
  can have notes, also one found in a project's file. Notes, like
  descriptions, are never given to an extension or to an AI tool.
- **Notes and descriptions take Markdown.** Write `**bold**`, `*italic*`,
  `` `code` ``, lists, quotes and headings, and the tree shows them
  formatted, at the size of its lines. A link shows its words, with its
  address in its tooltip; clicking it opens nothing. Both are written on
  as many lines as they need: in the tree, Enter saves and Shift+Enter
  starts a new line, and the description field in the connection editor
  and in the Properties tab now takes several lines too. Where formatting
  cannot show, such as a tooltip or the line under a folded connection,
  you read the words without the marks.
- **Connections that belong to some workspaces only.** A workspace is a
  folder you open in PlumeSQL, and until now every connection in your
  Vault showed in every workspace. Now you can say where each belongs:
  right-click it, a group or several selected connections, and choose
  **Workspaces**: Every Workspace (the default, as before), Only This
  Workspace, or tick the workspaces it belongs to, among this one and
  the ones you opened recently. A connection can belong to several, and
  one with no choice of its own follows its group. In a workspace it
  does not belong to, it is left out of the Connections tree, of the
  connection lists beside Run, in the status bar and in the Objects tab,
  of the names offered after `-- @connection`, and of the connections an
  AI tool (such as Claude Code) is given through PlumeSQL's MCP server,
  the way AI tools read from PlumeSQL; **Check Every Connection** and the
  automatic check leave it out too. A tab that already uses such a
  connection keeps it, and while a tab uses it, the tree shows it and
  the MCP server and **Check Every Connection** count it in as well. A
  script's `-- @connection` line still finds it. Connections found in a
  project's files already belong to the workspace they were found in.
  PlumeSQL knows a workspace by its folder's location: after you move or
  rename the folder, choose its workspaces again.
- **A filter in the tree's header.** A strip under the header says how
  many connections of other workspaces are hidden, with **Show All**,
  which shows them greyed, and then **Filter Again**. The new filter
  button beside the search button is highlighted while the tree hides any
  connection, and its menu turns on or off the connections of other
  workspaces and the ones that are not available. An AI tool cannot
  change whether the connections of other workspaces show, since that
  would change which connections it is given.

![The Connections tree with the strip "Filtered: 1 of other workspaces hidden" and Show All under its header; the connection billing is unfolded: a note with "Migration" in bold, "orders" as code and a list item, ending in 2 hours, its description with "billing" in bold, its color "Red, by its group", its icon "Cloud", its workspace "shop (this one)", then its host, port, database, user and read only](media/connection-details.webp)

The SQL editor:

- **A hint when a table name could mean two tables.** PostgreSQL finds a
  table written without its schema by looking through the schemas listed
  in the connection's search path, in order. When two of those schemas
  each have a table of that name, PostgreSQL uses the first one without
  saying so. For example, with the search path `sales, public` and an
  `orders` table in both, `from orders` reads `sales.orders`, while a
  session or a function with another search path reads `public.orders`.
  Such a name now has three small dots under it. Point at it to see
  which table is read and which other table has the same name; the
  **Quick Fix** (⌘. on macOS, Ctrl+. on Windows and Linux) writes the
  schema you mean before the name. A temporary table that hides a
  permanent table of the same name gets the hint too. PostgreSQL's own
  parser and the list of your database's objects PlumeSQL already holds
  answer it; nothing is sent to the server. To turn it off, set **Hint at
  names the search path chooses between** to off in Settings, or write
  `-- @allow search-path` above the query or at the top of the file.

![A script with "from orders" and three dots under orders; its hover reads "orders is sales.orders: the search path (sales, public) finds it first. public.orders has the same name, and a session or a function with another search path reads that one instead." with Quick Fix... under it](media/search-path-hint.webp)

- **Did You Mean finds a name written with other capital letters.** A
  table made as `"Invoices"`, in double quotes, keeps its capital letter,
  so `select * from invoices` cannot find it. The problem's **Did You
  Mean** and the Quick Fix list offered nothing for it; they now offer
  `Replace with "Invoices"`, which writes the name in quotes. The same
  works the other way round (`"Orders"` written for a table `orders`), and
  for types and functions.
- **Fix in the Problems tab shows the fixes before one is applied.** A
  click on a row's **Fix** applied the first fix at once, even when that
  part of the script was out of sight. It now scrolls the editor to the
  problem, selects the words it is about and opens the Quick Fix list
  there, the one ⌘. (Ctrl+. on Windows and Linux) opens: Enter applies
  the fix, Escape leaves the script as it was.

![A script with CustomerOrder selected on its line and the Quick Fix list open under it: Rename to customer_order, Allow naming-checks/case in This Query, Allow naming-checks/case in This File; below, the Problems tab with two rows, Rename to customer_order and Rename to order_items_qty_idx in the Fix column](media/problems-fix.webp)

Advice from extensions, while you write:

- **Extensions can now point out problems in your scripts as you
  write.** Until now only PlumeSQL's own checks did that. Now an
  extension from the Marketplace can do it too, in the same way: three
  small dots under the start of the words (a wavy line for what is
  likely a mistake),
  a hover that says why, and where the better form is certain, a fix in
  the Quick Fix list. Each one is also a row in the **Problems** tab,
  whose Code names the extension and its check, such as
  `dont-do-this/serial`. The checks read your script inside PlumeSQL and
  send nothing to the server. A check can link to the page that
  explains its reason at length: its hover names the check as that
  link, and a page of PostgreSQL's documentation or of the PostgreSQL
  Wiki opens in a PlumeSQL tab.
- **Two extensions that use it**, each needing PlumeSQL 0.36.0:
  - [PostgreSQL Don't Do This](https://github.com/hercstack/plumesql/tree/main/extensions/Correctness/dont-do-this)
    marks the traps the PostgreSQL wiki's page *Don't Do This* warns
    about: `DEFAULT 'now'` (read once, so every row gets the same
    moment), `serial`, `timestamp` without a time zone, `char(n)`,
    `money`, `SELECT *` in a view, `OFFSET` without `ORDER BY` (and
    `LIMIT` without it where the rows go on to something else, such as
    an `INSERT` or a view), a `BETWEEN` that ends a range of timestamps
    at midnight,
    and, when you turn it on in its options, a division of two whole
    numbers (`7 / 2` is 3). Each of these checks except `SELECT *` in a
    view links to its section of the wiki's page or to PostgreSQL's
    documentation.
  - [Naming convention checks](https://github.com/hercstack/plumesql/tree/main/extensions/Modeling/naming-checks)
    marks names that break your naming convention (below): a name in
    another case (`CustomerOrder` where you write snake_case) or in
    capitals (`ORDERS` where you write lower case), a table name that is
    not plural or not singular, a key or an index whose name is not the
    one PostgreSQL itself would give it (or your template's), a name
    longer than your limit or than PostgreSQL keeps (63 bytes), and a
    name that is a reserved word.
- **When a mark is meant.** For one query or one file, the Quick Fix
  list offers **Allow … in This Query** and **in This File**, which write
  a line such as `-- @allow dont-do-this/serial`. To turn a check off
  everywhere, uncheck it in Settings ▸ Checks, under Extensions' checks.
- **Writing such an extension.** The Checks section of the
  [extension guide](https://github.com/hercstack/plumesql/blob/main/docs/GRIDJSSPEC.md)
  says how.

![A script creating a table events with three small dots under serial, timestamp, money, char(3) and offset, and a wavy line under 'now'; its hover reads "'now' in a DEFAULT is read once, when the statement runs: every row gets that moment, not its own. now() is read for each row. (dont-do-this/default-now)"; below, the Problems tab lists six rows, each with its fix, such as Write timestamptz, and its code, such as dont-do-this/timestamp](media/checks-hover.webp)

- **One naming convention, set once.** The new **Settings ▸ Naming**
  holds how you name things: the case (snake_case, camelCase or
  PascalCase), whether a script writes names in lower case or in
  capitals (PostgreSQL keeps `ORDER_ITEMS` as `order_items` either way,
  so this is only how a script spells it), plural or singular table
  names, a prefix for table names, how keys and indexes are named, and
  the longest name. Set it for the workspace or for all of them. Every
  extension that follows it reads the same values, and its page in the
  Marketplace shows them under Settings, where you can change them too.
- [Naming convention marks](https://github.com/hercstack/plumesql/tree/main/extensions/Modeling/naming-conventions),
  the extension that marks names on your diagrams, in the Objects tab
  and in a Database Dictionary, was called Naming conventions. From its
  version 1.1.0, which needs PlumeSQL 0.36.0, it follows the convention in
  Settings ▸ Naming, and the Case, Table names and Table prefix you set
  in its earlier version keep holding until you set them there. It can
  also mark a table whose keys or indexes are not named by your
  convention, with a second badge that says which: **pk**, **fk**,
  **idx** or **check**. That one stays off until you set its option
  **Mark key and index names** to yes.

![The Settings section of Naming convention checks' page: Global and Workspace, the line "It follows your naming convention: the same values as the Naming settings, read by every extension that follows it." with a Naming Settings link, then Case snake_case, Letters lower, Table names any, Table prefix empty, Key and index names postgresql, the name template and Longest name 63, each with what it does](media/naming-settings.webp)

Results:

- **Results stay when you switch a tab's connection.** When you choose
  another connection for a script tab, or another database with **Switch
  Database**, the results on screen now stay with all their rows: you can
  scroll to the last row, sort, filter and save them, and read them in the
  Console as before. A line above them says which connection they came
  from and which one the tab runs on now, and each result's header names
  that connection, with its icon. They are read only: you cannot edit
  them or paste into them, because the tab now runs on another database.
  They stay until you run something on the tab or close it (or until
  nobody has read them for two hours). Until now the results stayed on
  screen with nothing saying where they came from, and scrolling past the
  rows already loaded, sorting and filtering them failed.
- **Unsaved changes are named before the switch.** When you have typed
  changes into a result and not saved them, the question PlumeSQL asks
  before it switches the tab's connection now names them, as it names an
  open transaction and temporary tables. **Cancel** keeps everything;
  **Switch** discards the changes.
- **The same rule in a script on several connections.** In a script with
  `-- @connection` lines, a result of a part on another connection than
  the one the cursor is in is read only, until you put the cursor back in
  its part. Its header shows its connection's icon beside its name.

![The result of SELECT orders after the tab moved to the connection reports: above it the line "These rows are from postgres (.env); the tab runs on reports now. They stay, read only, until the next run.", and postgres (.env) with its icon in the result's header, before "800 rows"](media/moved-results.webp)

- **A result says which extensions change it.** An extension can change
  how a result looks: show a column's values differently, add a column,
  or draw the rows as a chart. When one or more do, the bar above the
  result now shows **⧉ Extensions (1)**, **⧉ Extensions (2)** and so on,
  at its right end beside the row count. Point at it to see each
  extension's name and why it applies: it is named above the query, in
  the file's first lines, set to apply everywhere, or applied to this
  result once. Click it for a menu with a part for each extension: its
  name, which opens its page; why it applies; **Show**, for one that
  draws a view, which chooses where the view opens; a way to take it off, such as **Remove from
  This Query** or **Stop Applying Everywhere**; and **More…**. At the
  end, **Add Extension…** applies another one. It is the same menu as
  **Extensions** when you right-click the grid. Until now the result
  did not say which extensions had changed it.
- **No more dots under a statement's first word.** In the SQL editor,
  a statement that an extension applies to had three small dots under
  its first characters, and hovering there showed the extensions
  instead of help for the SQL keyword. The dots are gone, and the hover
  shows the keyword's help again. The line above the statement still
  lists its extensions, now always as **⧉ Extensions (1)** or more, also
  for a single one, and its menu has the same parts as the result's.

![A result with a Bar chart tab and the paid column shown as Yes and No: the bar above it shows "⧉ Extensions (2)", and its menu lists Bar chart (named above this query, Show, Remove from This Query, More…), Yes and No (attached to global, Stop Applying Everywhere, More…) and Add Extension…](media/result-extensions.webp)

The Console:

- **Rows printed in the Console look like a query's results.** The
  Console is the panel at the bottom of the window where you can type
  JavaScript, for example `results.filter(r => r.status === 'late')` to
  pick rows from the result on screen. When the answer is a list of rows,
  it is now drawn as the results grid draws rows, as a report's tables
  already are: the grid's font and header, a line between rows, NULL in
  the grid's color, numbers aligned to the right, and a value longer than
  40 characters cut short, with the whole text when you hover over it.
- **Open those rows in a tab of their own.** Under such a table, **Open in
  New Tab** takes the place of **Copy as Markdown**. It opens the rows in
  a new tab, in the results grid, where you sort, filter, copy, save and
  use extensions on them as on any result. Rows taken from a result keep
  its column types; other rows get theirs from their values, as a CSV
  file does. A tab holds up to 100,000 rows. It keeps the rows as
  they were printed (the expression never runs again), and it comes back
  after a restart. The Console says that the tab opened, and while the
  tab is open the button reads **Show Tab** and brings it to the front,
  so a second click does not open a second tab. Above the grid, the
  expression is the result's name: its copy button copies the
  expression, and a click on it takes you back to the tab you typed it
  on (when it is still open), with the Console showing where the rows
  were printed.

![A tab named after results.filter(r => r.status === 'late') showing five late orders in the results grid, with the expression as the result's name; below it, the Console with the same rows drawn as a table with NULL in color and numbers on the right, Show Tab under it, and the line "Opened results.filter(r => r.status === 'late') in a tab: 5 rows."](media/console-tables.webp)

psql, backups and restores, with options of your own:

- **Give psql and the other PostgreSQL programs your own options.**
  Six extensions run one of PostgreSQL's programs for you, on the
  connection you are using: Psql (psql, the command-line client), Run SQL
  file (psql), Backup and Dump schema (pg_dump), Backup globals
  (pg_dumpall, for the server's roles and tablespaces) and Restore
  (pg_restore). You can now add the program's own options after the
  extension's name, as you would after the program's:
  `pl psql --csv -c "select 1"` in PlumeSQL's terminal,
  `psql('--csv', '-c', 'select 1')` on the Console's line, or **Run with
  Arguments…**, which asks for them in a box: in the menus of the
  extension's toolbar button and of its row in the Extensions tab, and in
  its tab's header while its program is not running. Update the six
  extensions in the Extensions tab to get it (their version 1.1.0 needs
  PlumeSQL 0.36.0).
- **Tab lists the options and says what each does.** In PlumeSQL's
  terminal (zsh and bash), Tab after `pl psql -` lists psql's short
  options and after `pl psql --` its long ones; in
  zsh each comes with a short description. (zsh completes after `pl`
  only when its completion system is on, as it is in most setups; in a
  zsh where it is not, the line PlumeSQL's terminal prints when it opens
  now says how to turn it on.) On the Console's line they
  are suggested as you type, and hovering over one explains it.
  `pl help psql` lists them all.
- **The connection stays the one you chose.** An option that would
  connect elsewhere (another server, port, database or user, or a
  connection string) is refused, and so is one that could reach the
  connection's password or start a shell command: psql's `-f`, a
  backslash command other than the ones that only show information (such
  as `\d`, `\l` and `\sf`), output piped into a program with `-o`, a
  backquote. The refusal names the option and says why, in the terminal,
  on the Console's line or in the box, and nothing runs.
- **Options a program gives ask you first.** When the options come from a
  program running in PlumeSQL's terminal (a script, or an AI agent such as
  Claude Code) rather than from you typing at its prompt, PlumeSQL asks
  you before it runs SQL given with `-c`, writes a file (such as `-o` or
  pg_dump's `-f`), uses an option it does not know, or restores with any
  option at all. On macOS and Linux PlumeSQL tells the two apart by the
  process that asked; on Windows it cannot, so it always asks there. A
  psql started by a program also skips your `~/.psqlrc` (on Windows, every
  one started from the terminal). Options you give on the Console's line
  or in the Run with Arguments… box are not asked about.

![PlumeSQL's terminal after typing pl psql -- and Tab: psql's long options listed one per line, each with what it does, such as --csv "CSV output" and --output "write query output to a file (asks first when a program gives it)"](media/pl-psql-options.webp)

- **A new or changed command extension asks before its first run.** A
  command extension runs a program on your machine. One of your own (in
  My Extensions, in your workspace or among your scripts) now asks once
  before running it, and shows what it runs: the command with the
  file's own `-- @var` values in place, each environment line
  (`-- @env`) with its value, and the connection. Your yes holds for
  that exact text: when the file changes, whether you, another editor, a
  program or an AI tool changed it, it asks again. PlumeSQL reads the
  file itself when it runs it and refuses a run that differs from what
  you approved. In the desktop app the question comes from the app, not
  from the page: a dialog of the app shows all of it, and on macOS you
  then confirm with Touch ID or your password. A file whose command and
  environment are too long for that dialog to show whole (over 40 lines
  or 3,000 characters) is not run there, and the Console says to shorten
  it. Extensions installed from the Marketplace do not ask, since their
  install already showed what they run and PlumeSQL checks that their
  files are still the ones installed. Your own command extensions
  therefore ask once after this update.
- **An extension's page shows how to run it by its name.** For an
  extension you run by its name (not one that runs from a table's or a
  result's menu), the page now lists the line to type in PlumeSQL's
  terminal (`pl psql`) and on the Console's line (`psql()`), each with a
  copy button. For one that takes your options, a folded line such as
  "psql's options it takes (28)" opens the list: what each option does,
  the PostgreSQL versions that have it when not all of them do, and which
  ones ask first when a program gives them.

![The Psql extension's page: under "Run it from the terminal or the Console", the lines pl psql and psql() with copy buttons, and the unfolded list "psql's options it takes (28)" with -c, --command, -l, --list, --csv and more, each with what it does](media/extension-run-options.webp)

- **The next run uses the tab of a run that has finished.** A command
  extension opens a tab where its program runs. When that program had
  finished, the next extension you ran opened one more tab beside it, so
  running psql, a backup and a restore one after another left three
  tabs. Now the next run takes over the finished run's tab, in the same
  place, the way VS Code reuses the terminal of a finished task. A tab
  you pinned (right-click it, **Pin Tab**) is kept, so pin a run whose
  output you want to keep. A tab whose program still runs is never
  taken, and when the new run cannot start, the old tab keeps what it
  showed. An extension set to open in the Panel or a sidebar (its
  **Opens In** choice) takes over a finished run's terminal there in the
  same way.

PlumeSQL's terminal:

- **Type a file's name to open it.** In PlumeSQL's terminal, typing a
  file's name and pressing Enter, such as `notes.sql`, `.env` or
  `README`, opens it in a tab, as `plumesql open notes.sql` already did.
  With zsh, the shell macOS starts by default, a path works too
  (`docs/schema.md`), and Tab at the start of the line offers SQL,
  Markdown, JSON, CSV, Excel, YAML and text files among the commands;
  each further Tab goes to the next one. A program or an extension with
  the same name still runs, and a file you start as a program, such as
  `./build.sh`, still runs too. If your own zsh settings already open a
  kind of file with another program this way (`alias -s md=code`), yours
  is kept. With bash it works for a name without a folder, from bash 4
  on; the bash that comes with macOS (3.2) cannot do it.
- **`pl open`, with your scripts one Tab away.** `pl open` opens files
  too, and Tab after it offers only files and folders, not every
  command; each further Tab goes to the next. It also offers `~global/`
  (the scripts shared by all your workspaces) and `~scripts/` (this
  workspace's scripts, once it has one), the names the Explorer gives
  them, so you never have to type the `~`: `pl open gl` and Tab writes
  `~global/`, and Tab again lists the scripts in it. A script opened this
  way opens in the same tab as from the Explorer. With zsh, `~scripts`
  and `~global` work everywhere in the terminal: `cd ~global` goes there,
  and a script typed by its path opens. In any shell the variables
  `$PLUMESQL_SCRIPTS` and `$PLUMESQL_GLOBAL_SCRIPTS` hold their folders.

AI tools:

- **An AI tool can color your connections and put them in groups.** An
  AI tool you use with PlumeSQL, such as Claude Code, can now give a
  connection or a group a color and an icon, and move a connection to
  another group, when you ask it to. It can while **Window** is on in
  the MCP server's settings (the AI page, MCP server). The tree shows
  the change at once, and the Console records what it was before, with
  an **Undo** button that puts it back (offered until you change it
  yourself). A move that would take away a protection the connection has
  from its group is refused, and the AI tool is told why: leaving the
  Production group, or moving to a group that is not read only when the
  old one was, that guards changes to the structure or the data less
  strictly (guards set in Settings count too), that does not ask before
  a commit when the old one did, that lets the SQL editor ask the server
  while you type when the old one did not, that differs in Run on
  connect, or that runs commands with another installation of
  PostgreSQL's programs (psql, pg_dump). Everything else about a
  connection stays yours alone to change: its name, description, notes,
  workspaces, read only, guards and where it connects. Until now an AI
  tool had no way to change any of this.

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

A highlighter for what you read:

- **Mark text the way you would on paper.** The title bar has a new
  **Highlighter** button, beside the Discord link. It opens a small
  window with five pens (yellow, green, pink, orange and blue) and an
  eraser. Click a pen, then select text with the mouse: the text you
  selected is highlighted in that color, and the pen is put down again.
  Each stroke takes one click on a pen. While a pen is in your hand the
  pointer is a pen in its color, and Esc puts it down without marking
  anything.
- **Where it works.** In the pages of the documentation, in the preview
  of a Markdown file, in the text of a saved file in the editor (a
  script or any other), in the SQL of a database object, and on
  PlumeSQL's own pages: Settings, a connection's settings, System, About
  and Welcome. Over anything else (a diagram, the grid of a CSV or Excel
  file, a picture) the pens are dimmed and the window says that nothing
  in the tab can be highlighted. A script you have not saved yet has to
  be saved first, and the window says so.
- **Removing and overlapping.** Click the eraser, then a highlight, to
  remove it. When a new stroke crosses an older one, the new color
  covers the part they share and the rest of the older one stays.
- **Lighter or stronger.** The **Strength** slider in the same window
  makes every highlight lighter or stronger at once, those you made
  earlier too. A double-click on it returns to the strength it started
  with.

![A Markdown note in PlumeSQL with three lines highlighted in yellow and a part in the middle in green; above it the Highlighter window with five pens in yellow, green, pink, orange and blue, an eraser, the Strength slider at 100 % and the line Pick a pen, then select text](media/highlighter.webp)

- **Every highlight in one list.** Once you have made one, the Explorer
  shows a **Highlights** group. Each row is a paragraph or a statement
  with its highlighted parts in their colors, and under it the name of
  the document it is in. Click a row to open that document at the
  highlight; the X on the row removes it. The pen on the group's own row
  opens the Highlighter window from there.
- **Nothing is written into your files.** Highlights are kept by
  PlumeSQL on your computer, never in the file you marked and never in
  your project's folder. Those in a workspace's files show in that
  workspace; those in the documentation, on PlumeSQL's pages and in a
  database object's SQL show in every workspace.

![The Explorer's Highlights group: a row with a query whose words from orders are highlighted in blue, under it orders.sql; below, a paragraph of notes.md highlighted in yellow and green; the same from orders is highlighted in the script open beside it](media/highlighter-explorer.webp)

Updates:

- **An update downloading in one window shows in the others.** In the
  desktop app, every PlumeSQL window is a program of its own. Until now,
  when you pressed **Download Update** in one window, the others knew
  nothing about it: they kept offering **Download Update**, and pressing
  it there downloaded the same update a second time. Now the other
  windows show **Downloading** with its percent in the status bar, the
  app menu and the System page, as the window that downloads does; none
  of them starts a second download. When the download is finished they say
  that the update is downloaded in the other window. After that window
  restarts to update, or is closed, the other windows offer **Restart to
  Update**, which restarts that window into the new version. The Console
  says each of these steps once. If the window that was downloading is
  closed before it finishes, the others offer **Download Update** again
  about half a minute later.

![A PlumeSQL window whose status bar reads Downloading 42%… beside See Notes, and whose Console says Another PlumeSQL window is downloading PlumeSQL 0.37.0](media/update-other-window.webp)

Speed:

- **Typing in a long script is lighter.** While you type, PlumeSQL keeps
  several things beside your code up to date: the Problems list, the
  marks under the code, the quick fixes, the toolbar. They used to be
  worked out again on every key you pressed. Now they wait for the short
  pause when you stop typing, and the script is divided into its
  statements again only from the place you edited, not from its first
  line. We measured the work PlumeSQL does for one key, before and after
  the change, in the same script on the same computer: in a script of
  1,500 statements it fell from 16.3 to about 10.5 thousandths of a
  second, and inside the body of a function, in a file of 300 functions,
  from 14.9 to about 9.8.
- **Folding a folder in a big Explorer is quicker.** With 6,000 files
  showing, closing a folder took about 0.37 seconds and now takes about
  0.1; opening it again took 0.38 and now takes about 0.13. PlumeSQL used
  to read the folders from the disk again each time; now it reads a
  folder only the first time you open it. When you come back to the
  window, save a file or run a program in the terminal, and the files
  turn out to be the same as before, the Explorer is left as it is.
- **A big diagram moves more smoothly.** On a diagram of 300 tables and
  about 600 lines, dragging a table drew a new picture about every 0.1
  seconds and now draws one about every 0.05; **Select All** took 0.87 seconds and now
  takes 0.24; while you move from table to table with the arrow keys,
  the wait for the next picture fell from 0.14 to 0.09 seconds. A line
  that did not move is no longer drawn again.

| What you do | Before | After |
|---|---|---|
| Type 60 characters quickly in a script of 6,000 lines (PlumeSQL's own work for all of them) | 0.55 s | 0.29 to 0.35 s |
| Press one key in a script of 1,500 statements | 16.3 ms | 10.3 to 11.1 ms |
| Press one key inside a function's body, in a file of 300 functions | 14.9 ms | 9.6 to 9.9 ms |
| Close a folder in an Explorer showing 6,000 files | 0.37 s | 0.09 to 0.11 s |
| Open it again | 0.38 s | 0.12 to 0.13 s |
| Drag a table on a diagram of 300 tables (time between two pictures) | 0.10 s | 0.05 s |
| Select All on that diagram | 0.87 s | 0.24 s |

A ms is a thousandth of a second. Each number was measured in Chrome
on one computer, by the same test before and after; "after" is the
range over three to six runs, the diagram's rows are one run each.

## Fixed

Writing PL/pgSQL:

- **Help inside a body without a connection.** In a script with no
  connection, or before PlumeSQL had read the database's objects, the
  body of a function or a DO block got SQL's words alone: no PL/pgSQL
  words, no ready-made blocks and no variables in the list, and Go to
  Definition (F12), Find All References and Rename did not work on a
  variable. All of them work now, with or without a connection.

Reports and scripts:

- **A report set to refresh only on request no longer refreshes when you
  open it again.** With **Refresh a report's results when it is shown**
  set to only when you ask, closing a report and opening it again from
  the Explorer ran every one of its queries on their servers. Opening a
  report now follows that setting, as switching to its tab does: the
  first time after you start PlumeSQL, every time, or only when you
  press **Refresh Results**.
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
- **PostgreSQL tools work on a connection through an SSH tunnel.** An
  SSH tunnel is how PlumeSQL reaches a database that only another
  machine, the SSH host, can reach. When a command extension (an
  extension that runs a program, such as psql or pg_dump, in PlumeSQL's
  terminal) ran on such a connection, the program was given the
  database's own host, often a name only the SSH host knows, and failed
  with "could not translate host name". Now psql, pg_dump and the other
  PostgreSQL programs get a private way in that leads through PlumeSQL's
  tunnel: a socket file in a folder only your user can open. Other
  programs, a program run in Docker, a command that writes the
  connection as a URL, and every program on Windows get a port on your
  machine instead, open on 127.0.0.1 only, as `ssh -L` does. The
  terminal says which it is and where it leads, and it closes when the
  program ends. Starting the program connects to the SSH host once.
- **Tab after `pl` in bash no longer runs a command hidden in an
  extension's name.** In PlumeSQL's terminal with bash, pressing Tab
  after `pl ` completes the names of your extensions. A name written
  like `x$(cmd)` made bash run `cmd` when you pressed Tab; names are now
  completed quoted, exactly as they are.
- **AI tools no longer read the results of a connection hidden from them
  in a script on several connections.** With the MCP server's **Window**
  on, an AI tool can read the results a tab shows, except those of a
  connection it is not given (such as one of the Production group, or
  one you hid from AI tools). In a script whose parts run on several
  connections, PlumeSQL judged every result by the part the cursor was
  in, so the results of a hidden connection's part could be read while
  the cursor stood in another part. Each result is now judged by the
  connection it ran on.

The SQL editor:

- **No "Model is disposed!" error after switching tabs.** With text
  selected in a SQL editor, switching to another tab right after could
  show the error "Model is disposed!" in the Console. For the lightbulb,
  PlumeSQL checks in the background which refactors the selection
  offers, and waits for what extensions offer; when the tab had been
  switched meanwhile, the check read an editor that was gone. It now
  reads the editor before it waits, and stops when the editor is gone.

Results and the Console:

- **A change saved in old results no longer goes to another database.**
  After you switched a tab's connection, the results of the previous
  connection could still be edited, and a change you saved in them was
  written through the tab's new connection, into the other database,
  wherever it had a table of the same name. Such results are read only
  now.
- **The Console no longer answers an empty list for rows on screen.**
  After you switched a tab's connection, `results` in the Console gave an
  empty list (`Array(0)`) although the rows were on screen. It reads them
  now. When PlumeSQL no longer holds the rows of a result, `results` says
  so and asks you to run the query again, instead of an empty list.
- **Result tabs no longer overlap in a narrow results area.** When
  several extensions added their own tabs beside a result (a chart, a
  profile, a data check) and the results area was narrow, the tab names
  were drawn over each other. Now each name is shortened with "…" as
  space runs out, and the tab you are looking at keeps more of its
  name. A tab you are not looking at shows its close button only when
  you point at it, so its name gets that room; right-clicking the tab
  still offers **Close**. In a very narrow area the extensions button
  shows only the number, **⧉ 4**.

Extensions:

- **Links in an extension's README open.** On an extension's page in the
  Marketplace, and on the page of a package from Open VSX, a link in its
  README to a web page was plain text. A click now opens it in your
  browser, and the right click offers **Open in Browser** and **Copy
  Link**. A link to another extension opens that extension's page.
- **Extensions no longer fail to load when PlumeSQL starts.** With
  several extensions installed, the Console could show "The .plumesql.js
  file ran longer than 2000 ms and was stopped" for some of them right
  after the start, and what they add to results or to the SQL editor was
  missing until you restarted. The extensions had not been slow:
  PlumeSQL counted the time it took to prepare the safe place an
  extension runs in as the extension's own time. An extension now gets
  its 2 seconds from the moment it starts to run.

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

- **A table's SQL follows a change of its replica identity.** After
  `ALTER TABLE … REPLICA IDENTITY USING INDEX` named another index, the
  table's SQL went on naming the old index until something else in its
  schema changed.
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

  All of them are in the SQL now, and changing only the index a table
  is clustered on, or only a sequence's `OWNED BY`, shows in that SQL at
  PlumeSQL's next check, like any other change. The first time PlumeSQL
  checks a database after the update, it reads all of its objects again,
  so the fixed SQL shows with nothing for you to do.
- **A PostgreSQL 18 key WITHOUT OVERLAPS opens on SQL that runs.** For a
  primary key or a unique constraint `WITHOUT OVERLAPS`, the SQL of its
  index (`CREATE UNIQUE INDEX ... USING gist`) was refused by every
  server. It is now the statement that creates the constraint, which
  makes the index.

Connections:

- **A connection through an SSH tunnel no longer shows as not available
  right after a start.** When PlumeSQL starts, it checks the connections
  your open tabs use. Each check gave up after 3 seconds (the **Connection
  check timeout** setting), and for a connection through an SSH tunnel
  (one that reaches the database through another server first), setting
  up the tunnel could take most of that time, above all when several
  were checked at once. The connection then showed in red as not
  available, with the message "context deadline exceeded", although the
  database was there. A check through a tunnel now gets up to 10 seconds
  more, and when the tunnel is what did not come up in time, the message
  says so.

The desktop app on macOS:

- **⌘Enter runs a script's form after a click inside it.** When a script
  asks for values before it runs, a click on one of the form's
  checkboxes (such as **Save in the script**) or on a field's **NULL**
  left the keyboard nowhere, and ⌘Enter did nothing until you clicked a
  field again. It now runs the form.
- **Alt+F5 keeps stepping through compared results.** After a click on
  the **Next difference** or **Previous difference** button above two
  compared results, Alt+F5 and Shift+Alt+F5 did nothing until you
  clicked the grid. The buttons now leave the keyboard in the grid.
- **Right-click menus are no longer cut off.** With the cursor still in
  the Console's line, a right-click on the Console's tab or on a row of
  the Extensions tab opened its menu inside that line, cut off at the
  edge of the bottom panel. The menu now opens whole.

## Tell us what you think

Questions and ideas go to
[Discussions](https://github.com/hercstack/plumesql/discussions) or to our
community on [Discord](https://plumesql.com/discord), bugs to
[Issues](https://github.com/hercstack/plumesql/issues) or Report a Bug in
the app's menu. More videos are on
[YouTube](https://www.youtube.com/@plumesql).
