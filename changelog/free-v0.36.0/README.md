# PlumeSQL 0.36.0

[![PlumeSQL 0.36.0: what's new, a tour of the release](media/overview.jpg)](https://youtu.be/kdgfxSzOQ6Q)

Thirteen minutes of what is new: the options of psql (PostgreSQL's
command-line client) without memorizing them, advice from extensions
while you write, PostgreSQL's documentation and that of your database's
extensions inside PlumeSQL, an AI tool reading the same documentation,
and a highlighter.

PostgreSQL's documentation now opens in a tab of PlumeSQL, for the
version your server runs, and beside it the PostgreSQL Wiki and the
manuals of the extensions your database has (PostGIS, TimescaleDB and
more). Extensions from the Marketplace can mark problems in your SQL as
you write. The extensions that run psql and PostgreSQL's backup and
restore programs (pg_dump, pg_dumpall and pg_restore) take the program's
own options, and Tab lists them. And a highlighter marks what you read,
the way a pen marks paper.

## Highlights

- **PostgreSQL's documentation, inside PlumeSQL.** A hover's PostgreSQL
  reference link, or F12, opens the page for your server's version in a
  tab, at the place it is about. The new Documentation tab searches it,
  and a downloaded version opens offline.
- **The documentation of your database's extensions beside it.**
  PlumeSQL can download the documentation of 16 extensions (PostGIS,
  TimescaleDB, Citus, pgvector and more) and the PostgreSQL Wiki. With it
  downloaded, the hover over a PostGIS, TimescaleDB or Citus function
  reads it, for your version and offline.
- **Advice as you write.** An extension can mark problems in your SQL,
  with fixes you pick: PostgreSQL Don't Do This for the traps the
  PostgreSQL Wiki warns about, Naming convention checks for the names
  your script creates.
- **One naming convention, set once,** in **Settings ▸ Naming**, for
  every extension that follows it.
- **psql's options without memorizing them.** The extensions that run
  psql, pg_dump, pg_dumpall and pg_restore take the program's own
  options, Tab lists them, and the connection stays the one you chose.
- **A highlighter for what you read:** the documentation, a Markdown
  preview, a saved file, PlumeSQL's pages, with every highlight in one
  list.
- **AI tools read the same documentation** through PlumeSQL's MCP
  server (the way AI tools such as Claude Code work with PlumeSQL). On
  questions about a database's structure, with **Run read-only
  statements** on, PlumeSQL was the fastest, the cheapest and the most
  often right of the tools we measured.
- **The Connections tree tells you more:** a connection's details and
  notes without opening it, and connections shown only in the
  workspaces (the folders you open in PlumeSQL) they belong to.
- **The Explorer gathers your diagrams, reports, dictionaries and data
  files,** each kind in one place.
- **A result names the extensions that change it.**

## PostgreSQL's documentation, inside PlumeSQL

### The documentation opens in a tab of PlumeSQL

In the hover over a keyword, a function, an operator or an error
condition, the **PostgreSQL reference** link now opens the page in a tab
of PlumeSQL, at the place it is about, which is marked. Before, it
opened postgresql.org in your browser, as the small icon beside the link
still does. F12 on a keyword or on one of PostgreSQL's own functions
opens the whole page too, where it showed only an excerpt. The page is
for your server's version of PostgreSQL, else for the latest release.

![The hover over COPY in a script: "COPY · PostgreSQL reference" with a small icon to open it in the browser, then "COPY: copy data between a file and a table" and the command's syntax](media/docs-hover.webp)

### Read it as in a browser

A link to another page opens in the same tab, and ⌘-click (Ctrl+click on
Windows and Linux) opens it in a new tab behind; the right click also
offers **Open in New Tab**, **Open in Browser** and **Copy Link**. Go
Back and Go Forward walk the pages you read, the picker in the page's
header shows it in another version of PostgreSQL, and **Find in the
page** searches it. Links to other sites (the bibliography's papers, the
RFCs, Wikipedia) open in your browser.

Rest the pointer on a link for half a second and a card shows the start
of the page or section it leads to, with buttons to open it; for a page
you have not read yet, that downloads it. From the keyboard, Tab to the
link and press ⌘K, then ⌘I (Ctrl+K, then Ctrl+I on Windows and Linux).
The eye on the card turns these cards off.

### An outline of every page

For a page of the documentation, the Properties tab lists its sections
and, under each, its SQL examples, the terms it explains (a command's
parameters, the settings, psql's commands ...), its numbered tables and
examples, and its notes and warnings. Half the pages have a single
heading, and there the outline is how you find your way: on 2.6. Joins
Between Tables, it lists the page's seven queries. A click scrolls to
one, and the Properties tab's menu turns each kind off.

![The COPY page with its outline in the Properties tab: the sections COPY, Synopsis with its SQL, Description and Parameters, under Parameters each parameter from table_name to LOG_VERBOSITY, FORMAT marked as the one shown at the top of the page, a note under NULL and an example under WHERE](media/docs-outline.webp)

### A Documentation tab in the sidebar

A new tab in the left sidebar, below Search, keeps the documentation at
hand without a page open, for the version you work with (its first line
says which). Under its search field:

- **Pinned**: the pages and sections you pinned with **Pin to Top**, in
  a right click or a page's **More actions** menu;
- **Frequent**: the pages you read on the most days;
- **Recent**: the pages you read, by day (**Remove from History** takes
  one out);
- **Contents**: the table of contents of the whole documentation, with
  the page you read marked. It comes with a version downloaded whole
  (below); until then the tab offers the download.

What you pin and read is the same in every workspace. Opening a page
leaves the sidebars as they are: **Show in Documentation**, in the
page's **More actions** menu, shows it in the contents, and **Show When
a Page Opens**, in the Documentation tab's **···** menu, does so for
every page.

### Search the whole documentation

The search field at the top of the Documentation tab finds a function, a
type, a setting or a system catalog by its name anywhere in that
version, and any word in the pages you have read. **Search PostgreSQL
Documentation…** in the command palette and the search button in a
page's header take you there. The answers come best first, in groups: the
pages you read, the table of contents, the text. When no place holds
every word you typed, it shows those that hold the most of them. Your
words are marked in the answers and in the pages, and an answer from the
text shows up to three lines of what it is: the setting, parameter or
function it explains, or the sentence around your word. Enter opens the
first answer at its place: `jsonb_set` opens the JSON functions' page at
its row.

![The Documentation tab searching for join: in the sidebar the table of contents entries come first, 36.15.4. JOIN, 2.6. Joins Between Tables, 14.3. Controlling the Planner with Explicit JOIN Clauses, then the answers in the text, each with up to three lines of what it is, join_collapse_limit beginning with its setting; every join is marked, in the sidebar and in the page 7.2.1.1. Joined Tables opened beside it, in its text and in its SQL](media/docs-search.webp)

![The documentation tab on PostgreSQL 17, opened from the search for jsonb_set: the row of jsonb_set is marked, with its syntax, what it returns and two examples, and the version picker in the header reads PostgreSQL 17](media/docs-tab.webp)

### From your table to how tables are made

In a script, the hover of your own table, view, index or function ends
with a small book icon that opens the reference page of the statement
that creates it, such as CREATE TABLE or CREATE INDEX.

### Copy a code example in one click

A block of code has a copy button in its top right corner, shown when
you point at the block or reach it with Tab: in the documentation, on an
extension's page, in these release notes, in a Markdown file's preview
and in the Console (the panel at the bottom of the window where
PlumeSQL's messages and errors go).

### It works offline, and a whole version downloads in one file

A page comes from postgresql.org the first time you open it and stays on
your disk, so it opens again offline. **Download PostgreSQL
Documentation**, in the command palette or a page's header, puts a whole
version there, so the search reads every page: one file the PostgreSQL
project publishes for each release, about 4 MB for PostgreSQL 17 and
later. For 13 to 16 it is the source code's package, about 30 MB, from
which only the documentation is kept. It comes only from
postgresql.org's https addresses, checked against the project's checksum
where one is published.

It downloads in the background, the status bar showing how far it has
come (`Downloading PostgreSQL 17, 40%`); a click there opens **System ▸
Documentation**, where you can stop it. If you quit PlumeSQL, it goes on
at the next start; if the network goes away, it tries again by itself,
and the Console says so, with **Try again**.

### The versions your servers run, downloaded once you say so

When your connections run PostgreSQL versions whose documentation is not
on your disk, the Console recommends downloading them (about 15 MB on
disk each). **Download** gets them, and from then on a version your
connections reach downloads by itself; **Later** asks again at the next
start; **Don't Ask Again** leaves the pages read online. The setting
**Download PostgreSQL's documentation** keeps the answer. PlumeSQL knows
a connection's version from its last connect, so nothing is asked of
your servers. If the connections you already have run such versions, the
question comes on the first start of 0.36.0.

The new **System ▸ Documentation** page (System is in the app menu) has
the same choice. It lists each version your connections run or you
downloaded, with its connections, its release, when it was downloaded
and its size, and offers **Download**, **Update** (to its newest
release) and **Delete**. A deleted version is read online and does not
download by itself until you download it again.

## The PostgreSQL Wiki and the documentation of PostgreSQL extensions

### The PostgreSQL Wiki beside the documentation

The PostgreSQL Wiki (wiki.postgresql.org) is where the community writes
down its advice, in pages such as *Don't Do This* and *Lock Monitoring*,
and many ready-made queries. The first time you read the documentation
after PlumeSQL starts, the Console asks whether to add it (**Add**,
**Later**, **Don't Ask Again**; the setting **The PostgreSQL Wiki**).
**Add** downloads its useful categories (administration, performance,
monitoring, SQL, replication ...): about 300 pages and 5 MB, in about a
minute.

The wiki is then a book of its own in the Documentation tab, and the
search lists its answers under **On the PostgreSQL Wiki**. A wiki page
says that the community wrote it, that the PostgreSQL project does not
review it, and when it was last edited. **Update the Wiki**, in its
header, reads only the pages edited since; once the copy on your disk is
a week old, PlumeSQL looks by itself and says something only when a page
changed.

![The PostgreSQL Wiki's page Don't Do This in a PlumeSQL tab, its header reading "PostgreSQL Wiki · edited 2026-11-11 · by the community"; the Documentation tab beside it searches for serial, with answers from PostgreSQL's documentation and, below them, from the wiki, each with the lines around the word](media/docs-wiki.webp)

### The documentation of your database's extensions

An extension adds functions and types to a database: PostGIS for maps
and geometry, TimescaleDB for time series, Citus to spread a database
over several servers, pgvector to search AI embeddings, and more.
PlumeSQL now records the version of each extension a database has
installed when it reads the database's objects, and the Console offers
the documentation of that version (**Download**, **Later**, **Don't Ask
Again**; the setting **Download your extensions' documentation**):

- **PostGIS**: the manual of your minor version, from its newest release
  (3.5's for 3.5.2);
- **TimescaleDB** and its Toolkit: the SQL reference of Tiger Data,
  TimescaleDB's company, about 300 pages and 1 MB. Tiger Data documents
  only its newest releases, so this is one book whatever version you
  have, and each page says since which release a function exists;
- **Citus**: docs.citusdata.com for your minor version, or the newest of
  your major version the site has;
- **pgvector, pgvectorscale, pg_cron, pg_partman, pgAudit, pg_repack,
  HypoPG, plpgsql_check, pgTAP, pg_hint_plan, H3, pg_stat_monitor and
  Orafce**: the documents the project keeps on GitHub, as they were at
  the release you have installed.

While you work on that database, each is a book of its own in the
Documentation tab. Its search field, **Search the documentation**, reads
them and the wiki too, each under a heading of its own (**In the PostGIS
3.6 documentation**). Their downloads show in the status bar too. If
TimescaleDB's or Citus's site changes so that PlumeSQL can no longer
read it, **Update** leaves the copy on your disk as it was, and
the Console says the site changed.

### Hovers that read an extension's documentation

With an extension's documentation on your disk, the hover over one of
its functions shows what it does and its arguments with their types, for
your version and without the network. This works for PostGIS,
TimescaleDB (`create_hypertable`, `time_bucket` ...) and Citus
(`create_distributed_table` ...), the last two with an example. On a
view of `timescaledb_information` or a metadata table of Citus, it says
what that holds. Without the copy on disk, the hover reads the
extension's website, as before. A TimescaleDB function newer than your
database's release says so, in the hover and in the list of suggestions
(`Since TimescaleDB 2.20.0, newer than the 2.17.2 this database has.`).

And for a function that takes its arguments in more than one form, the
hover now shows the form your call uses, by how many arguments it
passes, where it showed the first form.

![The hover over create_hypertable in a script: since TimescaleDB 0.1.0, what the function does, and its arguments with their types and what each is for, read from TimescaleDB's documentation on disk](media/docs-timescaledb-hover.webp)

### The extensions' documentation on the System page

**System ▸ Documentation** lists, below PostgreSQL's versions, the wiki
and the documentation of each extension your connections' databases have,
with the connections and the versions installed (`20 connections, 2.17.2
to 2.30.2`), its size, **Update** and **Delete**. A connection you have
not opened since PlumeSQL started counts too, from what PlumeSQL
recorded when it last read its objects. The other extensions PlumeSQL
has documentation for follow, each with **Download**, to read its newest
documentation before you install it; such a book is named like
**pgvector (newest)**.

A database whose objects PlumeSQL last read with an earlier release has
no extension versions recorded yet: its rows say so, until that
connection's objects are refreshed.

![System ▸ Documentation's list of extension documentation: HypoPG (newest), pgvector 0.8.6, PostGIS 3.6, TimescaleDB, Citus, H3, Orafce and pg_cron, each row with its icon, the connection and installed version that use it (postgres, 3.6.4), its state and Download, Update or Delete](media/docs-extensions.webp)

### Every page says which documentation it is from

The rows of the Documentation tab and of the System page, and a page's
header, carry the icon of their documentation: PostgreSQL's elephant,
the wiki's W, or a puzzle piece for any extension's. To tell the
extensions apart, set **Icons of the extensions' documentation** to
**each** in Settings: each then shows a picture of what it does (a globe
for PostGIS, a chart for TimescaleDB, connected servers for Citus ...).
The five Marketplace themes that draw pictures (Lucide Objects, Duotone
Objects, Blue Hour, Green Screen, and Paper and Ink) have new versions
that draw all of these but the elephant, and the Documentation tab's
own icon and the download in the status bar too.

## Advice from extensions as you write

### Extensions can mark problems in your scripts

Until now only PlumeSQL's own checks marked your SQL as you write. Now an
extension from the Marketplace can too, in the same way. It puts dots
under the words (a wavy line for a likely mistake), a hover that says
why, a fix in the Quick Fix list where the better form is certain, and a
row in the **Problems** tab whose Code names the check, such as
`dont-do-this/serial`. The checks run sandboxed, with no access to your
database or the network.

A check's hover can link to the page that explains it: a page of
PostgreSQL's documentation opens in a PlumeSQL tab, and so does a page of
the PostgreSQL Wiki when PlumeSQL can show it; other links open in your
browser.

Two extensions use it; both need PlumeSQL 0.36.0:

- [PostgreSQL Don't Do This](https://github.com/hercstack/plumesql/tree/main/extensions/Correctness/dont-do-this)
  marks the traps the PostgreSQL Wiki's page *Don't Do This* warns about:
  `DEFAULT 'now'` (read once, so every row gets the same moment),
  `serial`, `timestamp` without a time zone, `char(n)`, `money`,
  `SELECT *` in a view, `OFFSET` without `ORDER BY` (and `LIMIT` without
  it where the rows go on, as into an `INSERT` or a view), and a
  `BETWEEN` that ends a range of timestamps at midnight. Turned on in its
  options, it marks a division of two whole numbers too (`7 / 2` is 3).
- [Naming convention checks](https://github.com/hercstack/plumesql/tree/main/extensions/Modeling/naming-checks)
  marks the names your script creates that break your naming convention
  (below): the wrong case or capitals, a table name not plural, not
  singular or without your prefix, a key or an index not named as
  PostgreSQL would name it (or your template), a name past your limit or
  PostgreSQL's 63 bytes, and a reserved word.

```extensions
dont-do-this
naming-checks
```

When a mark is meant, the Quick Fix list offers **Allow … in This
Query** and **in This File**, which write a line such as
`-- @allow dont-do-this/serial`. To turn a check off everywhere, uncheck
it in **Settings ▸ Checks**, under **Extensions' checks**. The Checks
section of the
[extension guide](https://github.com/hercstack/plumesql/blob/main/docs/GRIDJSSPEC.md)
says how to write such an extension.

![A table definition with dots under serial, timestamp, money, char(3) and offset and a wavy line under 'now', whose hover says 'now' in a DEFAULT is read once; below, six rows in the Problems tab, five with a fix such as Write timestamptz](media/checks-hover.webp)

### One naming convention, set once

The new **Settings ▸ Naming** holds how you name things, for the
workspace or for all of them: the case (snake_case, camelCase or
PascalCase), whether a script writes names in lower case or capitals,
plural or singular table names, a table prefix, how keys and indexes are
named, and the longest name. Every extension that follows the convention
reads these values, and its Marketplace page shows them under Settings,
where you can change them too.

![The Settings section of an extension's page that follows the naming convention, with a Naming Settings link and the Case, Letters, Table names, Table prefix, Key and index names, template and Longest name fields](media/naming-settings.webp)

Naming conventions, the extension that marks names on your diagrams, in
the Objects tab and in a Database Dictionary, is now called
[Naming convention marks](https://github.com/hercstack/plumesql/tree/main/extensions/Modeling/naming-conventions).
Its version 1.1.0, for PlumeSQL 0.36.0, follows **Settings ▸ Naming**,
and the Case, Table names and Table prefix you set in its earlier
version hold until you set them there. With its new option **Mark key
and index names** on yes, it also marks a table whose keys or indexes
break the convention, with a badge saying which: **pk**, **fk**, **idx**
or **check**.

```extensions
naming-conventions
```

## psql, backups and restores

### Your own options for psql, pg_dump and pg_restore

Six extensions run PostgreSQL's programs on the connection you are
using:
[Psql](https://github.com/hercstack/plumesql/tree/main/extensions/Backup%20and%20Tools/psql)
and
[Run SQL file](https://github.com/hercstack/plumesql/tree/main/extensions/Backup%20and%20Tools/run-sql-file)
run psql;
[Backup](https://github.com/hercstack/plumesql/tree/main/extensions/Backup%20and%20Tools/backup)
and
[Dump schema](https://github.com/hercstack/plumesql/tree/main/extensions/Backup%20and%20Tools/dump-schema)
run pg_dump;
[Backup globals](https://github.com/hercstack/plumesql/tree/main/extensions/Backup%20and%20Tools/backup-globals)
runs pg_dumpall;
[Restore](https://github.com/hercstack/plumesql/tree/main/extensions/Backup%20and%20Tools/restore)
runs pg_restore. They now take the program's own options after their
name. In PlumeSQL's terminal, where `pl` runs an extension by its name,
that is `pl psql --csv -c "select 1"`. On the Console's line (the input
at the foot of the Console, where you type JavaScript), it is
`psql('--csv', '-c', 'select 1')`. **Run with Arguments…** asks for them
in a box: it is in the menu of the extension's toolbar button and of its
row in the Extensions tab, and in its tab's header while its program is
not running. Their version 1.1.0 brings it, and needs PlumeSQL 0.36.0:

```extensions
psql
run-sql-file
backup
dump-schema
backup-globals
restore
```

### Tab lists the options

In the terminal with zsh or bash, Tab after `pl psql -` or `pl psql --`
lists the psql options it takes, in zsh with what each one does;
`pl help psql` lists them all. On the Console's line they are suggested
as you type, and resting the pointer on one explains it.

In a zsh whose completion system is off (one with no startup file, say),
Tab after `pl` completes nothing, yet the line the terminal prints when
it opens said it completes extension names. It now says how to turn
completion on: `autoload -Uz compinit && compinit`.

![PlumeSQL's terminal after Tab on pl psql's long options: psql's long options listed one per line, each with what it does, such as --csv "CSV output" and --output "write query output to a file (asks first when a program gives it)"](media/pl-psql-options.webp)

### The connection stays the one you chose

An option that would connect elsewhere (another server, port, database,
user or connection string) is refused. So is one that could reach the
connection's password or a shell, such as psql's `-f`, a backslash
command other than those that only show information (`\d`, `\l`, `\sf`
and the like) or `-o` into a program. The refusal says why, and nothing
runs.

When the options come from a program in the terminal (a script, or an
AI agent such as Claude Code) and not from you at its prompt, PlumeSQL
asks you before it runs SQL given with `-c`, writes a file (`-o`,
pg_dump's `-f`), uses an option it does not know, or restores with any
option. psql then also skips your `~/.psqlrc`. PlumeSQL tells you and a
program apart on macOS and Linux; on Windows it cannot, so there every
`pl` command counts as a program's. Options given on the Console's line
or in the **Run with Arguments…** box are not asked about.

### Your own command extensions ask before their first run

A command extension runs a program on your machine. One of your own (in
My Extensions, your workspace or your scripts) now asks once before it
runs, showing the command, the environment variables it sets and the
connection. Your yes holds for that exact text: whatever changes the
file (you, another editor, a program, an AI tool), it asks again, and a
run that differs from what you approved is refused. In the desktop app
the question is a dialog of the app, confirmed on macOS with Touch ID or
your password. Extensions installed from the Marketplace do not ask:
their install showed what they run, and PlumeSQL checks that their files
are still the ones installed.

### An extension's page says how to run it by name

The page of an extension you run by its name now shows the line for the
terminal (`pl psql`) and for the Console's line (`psql()`), with copy
buttons. For one that takes options, a folded list says what each does,
which PostgreSQL versions have it when not all of them do, and which
ones ask first when a program gives them.

![The Psql extension's page: under "Run it from the terminal or the Console", the lines pl psql and psql() with copy buttons, and the unfolded list "psql's options it takes (28)" with -c, --command, -l, --list, --csv and more, each with what it does](media/extension-run-options.webp)

### The next run reuses a finished run's tab

Before, once a command extension's program had finished, the next
extension you ran opened one more tab beside it: psql, a backup and a
restore left three tabs. Now the next run takes over the finished run's
tab, as VS Code reuses a finished task's terminal. A tab whose program
still runs is never taken, a tab you pinned (right-click it, **Pin
Tab**) is kept, and a run that cannot start leaves the old tab as it
was. A run set to open in the Panel or a sidebar (**Opens In**) takes
over a finished run's terminal there.

## A highlighter for what you read

### Mark text the way you would on paper

The title bar's new **Highlighter** button, beside the Discord link,
opens a small window with five pens (yellow, green, pink, orange and
blue) and an eraser. Click a pen, then select text: it is highlighted in
that color, and the pen is put down again. While a pen is in your hand
the pointer is a pen in its color, and Escape puts it down. If you chose
your own title bar buttons, right-click the title bar to add it.

It works in the documentation, a Markdown file's preview, a saved file
in the editor, a database object's SQL, and PlumeSQL's Settings, System,
About and Welcome pages and a connection's settings. Over anything else,
such as a diagram or a CSV file's grid, the pens are dimmed, and a
script you have not saved yet has to be saved first.

![A Markdown note in PlumeSQL with three lines highlighted in yellow and a part in the middle in green; above it the Highlighter window with five pens in yellow, green, pink, orange and blue, an eraser, the Strength slider at 100 % and the line Pick a pen, then select text](media/highlighter.webp)

### Erase, overlap, lighter or stronger

Click the eraser, then a highlight, to remove it. A new stroke over an
older one takes the part they share. The **Strength** slider makes every
highlight lighter or stronger, earlier ones too; a double-click on it
returns it to 100%.

### Every highlight in one list

Once you have made one, the Explorer shows a **Highlights** group: a row
per paragraph or statement, its highlights in their colors and the
document's name under it. A click opens the document at the highlight,
the X on the row removes it.

PlumeSQL keeps highlights on your computer, never in the file you marked
nor in your project's folder. Those in a workspace's files show in that
workspace; the rest (in the documentation, your shared scripts,
PlumeSQL's pages, a database object's SQL) show in every workspace.

![The Explorer's Highlights group: a row with a query whose words from orders are highlighted in blue, under it orders.sql; below, a paragraph of notes.md highlighted in yellow and green; the same from orders is highlighted in the script open beside it](media/highlighter-explorer.webp)

## AI tools

### AI tools read PostgreSQL's documentation

PlumeSQL's MCP server has a new `docs` tool: an AI tool searches the
documentation and reads a page, or only the section it needs, for a
PostgreSQL version it names or the one a connection runs. It reads the
pages on your disk, so a page read once is not downloaded again.

### AI tools read the documentation of your database's extensions

Through the MCP server's `docs` tool, an AI tool asks for an extension's
documentation by its name (`postgis`, with the connection's name before
it when you have several) and gets the version that database has
installed, as PlumeSQL last read it, without contacting the server. It
can also ask which documentation is on your disk. A long page answers
with its beginning and a list of its parts, so the AI tool reads one
option of a command or one setting, not the whole page.

### AI tools ask about a whole database in one question

Through the MCP server, an AI tool can now list objects of any kind
(tables, views, indexes, triggers, functions, types, and foreign keys,
the links from one table's rows to another's) by a condition, such as
tables with no primary key, foreign keys with no index or what uses a
type. It also chooses what it is told about each: columns, keys,
indexes, comments. PlumeSQL answers from what it last read of the
database, without contacting the server. Before, an AI tool could list
objects only by their kind and name.

### AI tools can read the database itself, with one switch

With **Run read-only statements** on (a switch on the AI page,
**Help ▸ AI**, off until you turn it on), an AI tool reads from the
database what PlumeSQL's copy of its structure does not hold, such as a
table's size, PostgreSQL's statistics or a server setting. Each read is one statement that only
reads, run in a tab named AI query that you see, and never on a
connection of the Production group (the Connections tree's ready-made
group for production servers). Before, this also needed **Window** on,
the switch that lets an AI tool read and change PlumeSQL's window.

While **Run read-only statements** is off, the AI page offers it beside
the Claude Code command (**Turn On**), and an AI tool that asks for
something only the database knows is told so in one line.

### Measured against other tools

We asked Claude Code 16 questions about a test database's structure,
five times each, through PlumeSQL with **Run read-only statements** on,
DBHub, Postgres MCP Pro (two other MCP servers for PostgreSQL) and psql
with web search. PlumeSQL used the fewest tokens (309,441; DBHub
381,149), cost the least ($0.50; psql $0.63), was the fastest (132 s;
DBHub 186 s) and gave the most right answers (74 of 80; DBHub and
Postgres MCP Pro 71). With the switch off, as PlumeSQL is installed, it
was still faster than the others, but psql cost less and it got fewer
answers right (53 of 80). On questions about the documentation, PlumeSQL
used the fewest tokens and was the fastest, but psql with web search
cost less. How it was measured, and what it does not show, is in
[the README](../../README.md#ai-tools-measured).

### An AI tool can color your connections and put them in groups

While **Window** is on, an AI tool such as Claude Code can now give a
connection or a group a color and an icon, and move a connection to
another group. The Connections tree shows it at once, and the Console
says what it was before, with **Undo**. A move that would take away a
protection the old group gave is refused, and the AI tool is told why.
Leaving the Production group is such a move, and so is going to a group
that is not read only, guards changes less strictly or runs other Run on
connect commands (the SQL a tab runs right after it connects). A
connection's name, description, notes, workspaces, read only, guards and
where it connects stay yours alone to change.

## The Connections tree

### Choose several connections at once

⌘-click (Ctrl+click on Windows and Linux) adds a connection to the
selection; Shift-click, or Shift with the Up and Down arrows, takes every
connection in between. Drag them onto a group to move them all, or
right-click one for a menu that acts on all of them: **Move to Group…**,
**Pin to Top**, **Workspaces**, **Delete** for those in the Vault
(PlumeSQL's own store of connections) and **Hide** for the others.

### A connection's details, without opening it

An arrow in front of each connection unfolds what it is: its notes,
description, color, icon and workspaces, where it connects and whether
it is read only. Where it connects means the host, port, database, user,
SSL and SSH tunnel (another machine the connection goes through), and
for a connection found in a project file, that file. A color or an icon
taken from its group says so ("Red, by its group").

Double-click the description (or press F2) to write it, and the color,
the icon, the workspaces or read only to choose another. Double-clicking
where it connects opens the connection's editor at that section, or the
file it was found in. What you unfold comes back with the workspace.

![The Connections tree with the empty groups Development, Local and Staging and the group Production, its connection billing unfolded into a formatted note ending in 2 hours, its description, "Red, by its group", the icon Cloud, the workspace shop (this one), host, port, database, user, read only and a folded Objects line](media/connection-details.webp)

### Another connection's objects, in the tree

A connection's details end with **Objects**: unfold it to browse that
connection's tables, views, functions and the rest, as in the Objects tab,
without changing which connection a tab uses; what you open from there
opens on that connection. It reads the copy of the database's structure
PlumeSQL keeps on your computer (the DDL snapshot), so it never contacts
the server, and offers **Build Snapshot** when there is no copy yet.

### Notes on a connection, with an end

A note says what is happening to a connection now ("the migration runs
until noon, do not touch"); the description says what it is.
Double-click **Add a note…** among its details to write one, and set its
end from its right-click menu: in 1, 2 or 4 hours, at the end of today or
tomorrow, in a week, at a time you type, or **No End**. An ended note
turns gray and stays until you delete it.

While a note holds, an amber mark follows the connection's name in the
tree, beside Run and in the status bar, its tooltip showing the notes.
The Console shows them the first time a tab connects to it after
PlumeSQL starts. A group's notes (**Add Note…** in its menu) show on every
connection in it. Notes, like descriptions, are never handed to an
extension or an AI tool.

Notes and descriptions are Markdown now: bold, italic, code, lists,
quotes and headings show formatted in the tree, and a link shows its
words, its address in the tooltip. Both take several lines; in the tree,
Shift+Enter starts a new one and Enter saves.

### Connections for some workspaces only

Until now every connection in your Vault showed in every workspace.
Right-click a connection, a group or a selection and choose
**Workspaces**: **Every Workspace** (the default), **Only This
Workspace**, or tick the ones it belongs to. A connection without a choice of its own follows its group.

In other workspaces it is left out of the Connections tree and of every
list of connections to pick from (beside Run, in the status bar, in the
Objects tab, after `-- @connection`). It is left out of **Check Every
Connection** and the automatic check too, and of what the MCP server
gives an AI tool. A tab that uses it keeps it, and a script's
`-- @connection` line still finds it. PlumeSQL knows a workspace by its
folder's location: after you move or rename the folder, choose its
workspaces again.

A strip under the tree's header counts the connections of other
workspaces it hides, with **Show All** (shown dimmed) and **Filter
Again**. A new filter button beside the search button is lit while the
tree hides anything; its menu shows or hides the connections of other
workspaces and those not available. An AI tool cannot turn on the
connections of other workspaces.

## The Explorer

### Diagrams, reports, dictionaries and data files in one place

Under **Frequent**, the Explorer has four new groups: **Diagrams**,
**Reports**, **Database Dictionaries** and **Data Files** (CSV, TSV and
Excel files). Each gathers its files from your workspace, inside folders
you have not opened too, and diagrams and reports also from Scripts and
Workspace Scripts; each file stays in its own folder as well. A group
shows once it has a file, starts folded and says how many it holds.
Right-click it to hide it, and check it under **Roots** in the
Explorer's **···** menu to bring it back.

### A shorter Explorer menu

The **···** menu had grown to around twenty rows. The switches you set
once now stand one level down, in **Roots**, **Show on Rows** and
**Sort By**. Nothing was removed, and every switch keeps its setting.

![The Explorer with the groups Diagrams, Reports, Database Dictionaries and Data Files at the top, Data Files unfolded to three CSV and TSV files; beside it the Explorer's menu, with Roots unfolded to Frequent, Scripts, Workspace Scripts, Workspace Files, Diagrams, Reports, Database Dictionaries and Data Files, each checked](media/explorer-menu-roots.webp)

### A file with several connections unfolds into them

PlumeSQL finds connections in your project's files, such as a `.env`
file, a Docker Compose file or an `appsettings.json`. A file that
defines two or more now unfolds in the Explorer, like a script into its
queries: a row for each connection, in the file's order, with the
variable or service it was found under, its name and its line. A click
opens the file with that line selected; a click on the row's icon shows
the connection in the Connections tree. Past four connections, where the
file's row left the rest out, it shows a stack of icons and the number.

![The Explorer with a .env file unfolded into six rows (SALES_URL sales, BILLING_URL billing, and so on, each with its line number) and a Compose file below it; the row of PAYMENTS_URL is selected, and the .env file is open beside it with line 6 selected](media/connection-file-rows.webp)

## The SQL editor

### A hint when a table name could mean two tables

PostgreSQL looks up a table written without its schema along the
connection's search path and takes the first schema that has it, without
a word. With the search path `sales, public` and an `orders` table in
both, `from orders` reads `sales.orders`, while a session or a function
with another search path reads `public.orders`.

Such a name now has three small dots under it (views count too). Its
hover says which table is read and which has the same name, and
**Quick Fix**, ⌘. (Ctrl+. on Windows and Linux), writes the schema you
mean in front of it. A temporary table that hides a permanent one gets
the hint too. Nothing is sent to the server. To turn it off, set **Hint
at names the search path chooses between** to off in Settings, or write
`-- @allow search-path` above the query or at the top of the file.

![The hover over orders in "from orders": "orders is sales.orders: the search path (sales, public) finds it first. public.orders has the same name, and a session or a function with another search path reads that one instead."](media/search-path-hint.webp)

### Did You Mean finds a name in other capital letters

A table made as `"Invoices"`, in double quotes, keeps its capital letter,
so `select * from invoices` cannot find it, and Did You Mean (the
editor's fix for a misspelled name) offered nothing. It now offers
`Replace with "Invoices"`. The same works the other way round, and for
types and functions.

### Fix in the Problems tab shows the fixes first

A click on a row's **Fix** applied the first fix at once, even out of
sight. It now scrolls the editor to the problem, selects its words and
opens the Quick Fix list there: Enter applies the fix, Escape changes
nothing.

![The Quick Fix list open under CustomerOrder, and below it the Problems tab with a fix in each row's Fix column](media/problems-fix.webp)

## Writing PL/pgSQL

### The whole block comes first

PL/pgSQL is PostgreSQL's own language for functions and procedures. In
the body of a function, a procedure or a DO block written in it, where a
new statement begins, typing `if` now lists the whole block,
`if … then … end if;`, before the plain word: Enter writes it, and Tab
moves from the condition to what goes inside. Before, the plain word
came first, so Enter wrote only `if`. The same holds for the loops,
`case`, `begin` with an exception handler, `raise`, `return` and the
other statements with a ready-made form, but not inside a query, such
as a SELECT's CASE.

![A DO block with "if" typed on an empty line after a SELECT INTO: the list shows four IF blocks first (if then … end if, if then … elsif … else … end if, and two guards that raise an exception), then the plain word if](media/plpgsql-blocks.webp)

### More ready-made forms

New ones: guards that raise an exception when `not exists (select …)`
or `not found`, `elsif`, `exit when`, `continue when`, an exception
handler, loops over a query built with `format` and over an array's
positions, a loop that reads a cursor to its end, a `case` of
conditions, `return next`, `insert … returning … into` and
`get stacked diagnostics`.

### Words explained as PL/pgSQL

Where a statement begins in such a body, a word's description comes
from the manual's PL/pgSQL chapter: `begin` starts a block, not a
transaction, and `execute` runs a command built at run time, not a
prepared statement.

## Loading and exporting rows with COPY

### COPY completed step by step

COPY moves rows between a table and a file or a program (`copy … from`
loads them, `copy … to` writes them out). The list of suggestions now
follows the statement, and a space opens it at each step. It offers
your tables or `( … )` for a query; then `from` or `to` (`to` alone
after a query); then `stdin` after `from` or `stdout` after `to`, a file
on the server or `program` (a command the server runs); then
`with ( … )`. No view is offered, since COPY refuses one unless a
trigger on the view takes the rows. A materialized view is offered only
on PostgreSQL 19, the first version that copies one out.

### Only the options and values your server takes

Inside the parentheses the list offers only the options the server
accepts for that statement, and none already written. The ones for
loading (such as `freeze`) come with `from`, `force_quote` with `to`,
`quote` and `escape` with `format csv`, and the newer ones from their
version: `default` from PostgreSQL 16, `on_error` from 17,
`reject_limit` from 18, `force_array` from 19. Before, only the server
said what did not fit, when the statement ran.

After an option come its values, by the same rules: for example `json`
for `format` with `to` on PostgreSQL 19 (one JSON object per row, or one
array with `force_array`), `match` for `header` with `from` (the file's
first line must name the columns), `set_null` for `on_error` on 19, and
the table's columns inside `force_quote`, `force_not_null` or
`force_null`. Without a connection every option the statement takes is
offered, its description naming the version it came in. A ready-made
`copy … to json` form joins the others, unless the server is older than
PostgreSQL 19.

## Reusing queries in your scripts

### Run another file's queries with `-- @include`

A line such as `-- @include checks/readings.sql` runs that file's queries
where the line stands, as if they were written there: psql's `\ir`
written as a comment. Keep a check in one file and use it in many
scripts, or in every part of a script that runs on several databases, on
the connection of each part.

The path is relative to the script's folder, or starts with `~files/`
(your workspace folder), `~scripts/` (Workspace Scripts) or `~global/`
(Scripts, shared by all your workspaces). The file is read on every run,
with its unsaved edits when it is open in a tab. Every way of running
takes the line, a report included; with the cursor on it, Run selects
the line and Run again runs that file alone. In a connection's Run on
connect command the line stays a comment, so what runs is the text you
approved.

### Values for each included file

Give the file's parameters their values on the line:
`-- @include checks/company.sql $company='Northwind Foods'`. They reach
that file's queries only; your script's `-- @inputs` do not, and the
file's own `-- @inputs` are its defaults. A value goes to the server as
a parameter, never written into the SQL.

Nothing runs, in any part of the script, when a query needs a value
nothing gives, or when a file is missing, includes itself or names a
connection: the Console says which file and line. The file's other
annotations, apart from `-- @inputs` and `-- @include`, are ignored, and
your script's `-- @readonly` covers the included queries too.

### Results name their file, and the editor helps

Results and messages of an included query show its file and line, such
as `company.sql:2`, and a click opens the file there.

In the editor, F12 or ⌘-click (Ctrl+click on Windows and Linux) on the
path opens the file, and the hover lists the queries the line runs and
where each value comes from. The list of suggestions offers the `.sql`
files beside your script and then the file's parameters, and what would
stop the run is underlined before you run anything.

![A script with two parts, North and South, each running checks/company.sql with its own company name and checks/readings.sql. The hover over the first include line shows the query it runs and that $company is 'Northwind Foods', given on this line. Below, each result names its file, such as company.sql:2 and readings.sql:2](media/include-files.webp)

### Renames and reports

When you rename or move an included file in PlumeSQL, the Console offers
**Update**, which writes the new path on every line that named it (a
script with unsaved edits is left as it is, and named). A report shows
the included results where the line stands and says the line's values in
a sentence.

## Scripts that run on several connections

### The top of the script is on none of them

A script can run its parts on different databases, each under a
`-- @connection` line. The comments above the first such line belong to
no part, yet with the cursor there the window kept showing the database
the cursor had visited last.

Now the connection beside Run, in the status bar and in the title bar
shows a stack of icons and the count, such as "20 connections", and its
tooltip lists each with its line. The Objects tree asks you to put the
cursor in a part, and the tab shows no connection's icon. Nothing is
disconnected: move into a part and its database is as you left it.

### Counted in the Explorer and in the report

A script's row in the Explorer fits four connection icons, so a script
naming twenty looked like one naming four. Past four it now shows a
stack and the number, and its tooltip counts how many are connected and
how many are not. The report of such a script showed in the title bar
the connection the script's tab was on; it now shows the stack and the
number too.

![A script on six databases with the cursor in its top comments: the title bar, the connection beside Run and the Objects tree show "6 connections" with a stack of icons, and the script's row in the Explorer shows the stack and the number 6](media/script-head.webp)

## Reports

### Tables that read like the results grid

In 0.35.0 a long value wrapped onto several lines inside its cell. Now
each row stays on one line, in the grid's font: a long value is cut
short with "…" and shown whole on hover, and a wide table scrolls
sideways in its own box. When a connection has a color, the header row
of its tables takes a tint of it, so the tables of a report on many
databases stand apart. A query that found no rows says "No rows" (in
PlumeSQL; on GitHub the file shows the column names alone).

![A report on three databases: under each heading, a table with its header row tinted in its connection's color (red, green, amber), the times shown as "1 hour ago", and the last table saying "No rows"](media/report-tables.webp)

### Stop a refresh, or choose when it happens

While the results refresh, **Refresh Results** turns into **Stop**, which
cancels the queries still running on their servers. What already came is
written into the report, the other queries keep their last results, and
a stopped query is neither an error nor a sign that its connection is
unavailable. If a connection failed just before you pressed **Stop**,
the Console says so.

Beside it, a button says when the results refresh by themselves: **When
First Shown** (after you start PlumeSQL), **Every Time Shown** or **Only
on Request**. A click on it offers the three, and your choice is saved
for the workspace in the setting **Refresh a report's results when it
is shown**, without a trip to Settings.

### Smaller changes

- The header says "Results read 1 minute ago", the time of the last
  refresh, where it said "written 1 minute ago", the time the file was
  written, which also moved when only its text was updated from the
  script.
- An annotation at the top of a script, such as
  `-- @format time_ago = fmt.ago(value)`, reads as a sentence ("Column
  `time_ago` is shown as `fmt.ago(value)`, by an annotation in the
  script.") where it was a block of SQL.
- The button that shows a query's SQL is the trees' arrow, where it was
  a triangle that looked like Play.

## Results

### Results stay when a tab moves to another connection

When you choose another connection for a script tab, or another database
with **Switch Database**, the results on screen now stay whole: you can
scroll to the end, sort, filter and save them, and `results` on the
Console's line reads them. A line above them names the connection they
came from, and so does each result's header. They are read only and
stay until you run something on the tab or close it (or nobody reads
them for two hours). When PlumeSQL no longer holds a result's rows,
`results` says so.

Before, nothing said where they came from; scrolling past the rows
already loaded, sorting and filtering failed; and `results` gave an
empty list. Worse, the old results could still be edited, and a saved
change went to the new connection's database, if it had a table of that
name.

Changes you typed into a result and did not save are now named in the
question PlumeSQL asks before the switch: **Cancel** keeps them,
**Switch** discards them. In a script whose parts run on different
connections (`-- @connection` lines), a result of another part than the
cursor's is read only in the same way.

![Results under the line "These rows are from postgres (.env); the tab runs on reports now. They stay, read only, until the next run.", with postgres (.env) and its icon in the result's header](media/moved-results.webp)

### A result names the extensions that change it

An extension can show a column's values differently, add a column or draw
the rows as a chart. When any does, the bar above the result now shows
**⧉ Extensions (1)** (or 2, 3 …) at its right end, an Explain or Explain
Analyze of the statement included. Its tooltip says why each applies
(named above the query or at the top of the file, set to apply
everywhere, or applied once). Its menu, the same as **Extensions** in the
grid's right-click menu, has a part for each: its name, which opens its
page, **Show** for one that draws a view, a way to take it off such as
**Remove from This Query**, and **More…**, then **Add Extension…**.

In the SQL editor, such a statement no longer has three dots under its
first word, so the hover there shows the keyword's help again. The line
above the statement lists **⧉ Extensions (1)** or more, even for one,
with the same menu, and names each extension by its name (Explain plan)
where it showed its id (explain-plan).

![A result with a Bars tab and its paid column as Yes and No; the ⧉ Extensions (2) menu lists Bar chart and Yes and No, each with why it applies and how to take it off, then Add Extension…](media/result-extensions.webp)

## The Console

### Rows in the Console look like a result, and open in a tab

On the Console's line, `results.filter(r => r.status === 'late')` picks
rows from the result on screen. A list of rows is now drawn the way the
results grid draws them: its font and header, NULL in the grid's color,
numbers on the right, and a value over 40 characters cut short, the
whole text in its tooltip.

Under it, **Open in New Tab** (in place of **Copy as Markdown**) opens
the rows in the results grid, in a tab where you sort, filter, save and
use extensions as on any result. Rows taken from a result keep its column
types; others get theirs from their values, as a CSV file's do. The tab
holds up to 100,000 rows as they were printed (the expression never runs
again) and comes back after a restart. The button is there for the last
30 tables printed, until PlumeSQL restarts, and reads **Show Tab** while
the tab is open. A click on the expression above the grid takes you back
to the tab you typed it on.

![A tab of five late orders named after results.filter(r => r.status === 'late'); below, the Console with the same rows as a table, NULL in color, and Show Tab under it](media/console-tables.webp)

## PlumeSQL's terminal

### Type a file's name to open it

In the terminal with zsh or bash, a file's name typed alone, such as
`notes.sql`, `.env` or `README`, opens it in a tab. A program or an
extension of that name still runs, and so does `./build.sh`. With zsh,
the shell macOS starts by default, a path works too (`docs/schema.md`),
for the kinds of file PlumeSQL opens: SQL, Markdown, JSON, CSV, Excel,
YAML, text and a few more. Tab at the start of the line offers them.
With bash it works for a name without a folder, from bash 4 on
(the bash that comes with macOS is 3.2).

### `pl open`, with your scripts one Tab away

`pl open` opens files too, and Tab after it offers files and folders,
not commands. With zsh it also offers your two script folders,
`~global/` and `~scripts/`, named as in `-- @include`: `pl open gl` and
Tab writes `~global/`, and Tab again lists its scripts. With zsh,
`~global` and `~scripts` work anywhere in the terminal (`cd ~global`);
in any shell, `$PLUMESQL_GLOBAL_SCRIPTS` and `$PLUMESQL_SCRIPTS` hold
the two folders.

## Your database's objects

### Collations and text search in the Objects tree

A collation decides how text is sorted and compared, for example without
regard to upper and lower case; a text search configuration and its
dictionaries decide how full-text search splits text into words. Those
you make in a database now have folders in their schema in the Objects
tree (Collations, Text search configurations, Text search dictionaries).
Each opens on the SQL that creates it, with its comment and its owner,
and its **Script** menu offers rename and drop. Those PostgreSQL comes
with (hundreds of collations) and those an extension brings are not
listed.

### The access that objects made later will get

`ALTER DEFAULT PRIVILEGES` decides who gets access to the objects made
from then on. A schema's SQL now also shows what is set for objects made
in it, and a role's SQL what is set for objects that role makes anywhere
in the database, access taken from everyone (PUBLIC) included. Both
follow **Include privileges** (Snapshot settings), on unless you turned
it off.

## Pages and tabs

### Text size and width from the page's header

The pages you read in a tab (the documentation, a Markdown preview, the
release notes, the references, an extension's page, the AI page, a
report, a Database Dictionary) have a **View** button in their header.
Its menu sets the text size and the width: **Readable Width**, a column
of comfortable length, or **Full Width**, across the whole tab. Before,
the width could not be changed. Settings, System and the settings of a
connection or a group have the button with the text sizes. The same
choices are under **View** in a page's right-click menu, and a change
applies to every page.

### One header for every page

A report's and a Database Dictionary's header was a thin strip, while
Settings, System, the AI page and the references had a taller one whose
description could take several lines. The pages now share one header:
an icon, the title, one line under it, then the search and the buttons.

### A right click shows what you can do where you clicked

In 0.35.0 a right click in some places showed PlumeSQL's general menu
(Command Palette, New Script, Settings and so on), which had nothing to
do with what was under the pointer. Now a report's or a Database
Dictionary's header shows its own menu, and so does a Markdown preview.
A page such as Settings or a reference offers **Copy**, **Copy Code**,
**Search the Page** and **View**. The bottom panel's header shows the
menu of the tab it shows, and the connection, the parser, the
search_path and the selection in the status bar open the menu a click
opens. The bar you drag to resize a pane, and the dimmed window behind
a dialog, show no menu.

### A tab shows its connection's icon

When you have chosen an icon for a connection, or for its group, the tab
of a script on it shows the icon after the "SQL" label, in the
connection's color. Before, a tab showed only the color, so the tabs of
connections with the same color, such as those of one group, looked
alike. A result opened with **Open in Tab** shows it too, and the
default elephant adds nothing. In a script on several connections, the
tab shows the icon of the part the cursor is in.

![Four script tabs: north.sql with a red rocket after its SQL label, south.sql with a green cloud, west.sql in yellow with no icon because its connection has the default one, and sites.sql, a script on two connections with the cursor in its south part, with the green cloud](media/tab-connection-icons.webp)

## Updates

### A download in one window shows in the others

In the desktop app every PlumeSQL window is a program of its own.
Before, pressing **Download Update** in one window left the others
offering it too, and pressing it there downloaded the same update again.
Now the others show **Downloading** with its percent in the status bar,
the app menu and the System page, start no second download, and then say
the update is downloaded in the other window. Once that window restarts
to update or is closed, they offer **Restart to Update**, which restarts
the window you press it in into the new version. If the downloading
window is closed before it finishes, the others offer **Download
Update** again about half a minute later.

![A PlumeSQL window whose status bar reads Downloading 42%… beside See Notes, and whose Console says Another PlumeSQL window is downloading PlumeSQL 0.37.0](media/update-other-window.webp)

## Speed

### Typing, folding and diagrams are quicker

While you type, the **Problems** tab, the marks under the code, the
quick fixes and the toolbar used to be worked out again on every key.
Now they wait for the short pause when you stop, and the script is
divided into its statements again only from where you edited. Folding
or unfolding a folder in the Explorer used to read the folders from the
disk again; now a folder is read the first time you open it. On a
diagram, a line that did not move is no longer drawn again.

| What you do | Before | After |
|---|---|---|
| Type 60 characters quickly in a script of 6,000 lines (PlumeSQL's own work for all of them) | 0.55 s | 0.29 to 0.35 s |
| Press one key in a script of 1,500 statements | 16.3 ms | 10.3 to 11.1 ms |
| Press one key inside a function's body, in a file of 300 functions | 14.9 ms | 9.6 to 9.9 ms |
| Close a folder in an Explorer showing 6,000 files | 0.37 s | 0.09 to 0.11 s |
| Open it again | 0.38 s | 0.12 to 0.13 s |
| Drag a table on a diagram of 300 tables and about 600 lines (19 pictures in 20 drawn within) | 0.10 s | 0.05 s |
| Select All on that diagram | 0.87 s | 0.24 s |
| Move between its tables with the arrow keys (19 key presses in 20 answered within) | 0.14 s | 0.09 s |

A ms is a thousandth of a second. Each number was measured in Chrome on
one computer, by the same test before and after; "after" is the range
over three to six runs, the diagram's rows are one run each.

## Fixed

### Writing SQL

- **Help in a function's body without a connection.** With no connection,
  or before PlumeSQL had read the database's objects, a PL/pgSQL body
  offered no PL/pgSQL words, blocks or variables, and Go to Definition
  (F12), Find All References and Rename did nothing on a variable. They
  work now, connected or not.
- **Suggestions after FROM fit the spot.** After FROM or JOIN, the list of
  suggestions offered every keyword, and built-in functions that merely
  held your letters (`from cart` listed cardinality). It now offers tables
  and views, functions that return rows (yours, and built-in ones such as
  generate_series), schemas, and LATERAL, ONLY and ROWS, with your
  functions that return a single value last. PostgreSQL's own names match
  from the start of the name or of one of its parts, yours still by letters
  anywhere (`oi` finds order_item). Likewise in a query string inside a
  PL/V8 or PL/Python function (one written in JavaScript or Python).
- **A function is listed once after FROM,** not a second time with its
  parameters by name (`f(p_id => …)`), a form a select list still offers.
- **Suggestions where a statement begins in a PL/pgSQL body.** After `if`
  on a new line, the list also offered names that merely held those
  letters, such as information_schema and isfinite. It now offers what can
  begin a statement there: the language's blocks and statement words, SQL's
  commands, and the function's own parameters and variables.
- **No list of columns after a decimal point.** In `set cost = 5.95`, the
  list opened at `5.` with the table's columns, as if 5 were a table's
  short name. A number's dot opens no list now.
- **The list of suggestions narrows as you type.** Opened over long rows
  (after `from shop.`, say), it kept that width when only short ones were
  left, and in a narrow editor it covered the sidebar. It narrows with its
  rows now; a width you dragged it to is kept.
- **A fix for a misspelled column in a PL/Python or PL/V8 query string.**
  When the server's check found one
  (`plpy.prepare("select … where ship_cty = $1")`), the Quick Fix list
  offered only to allow the error. It offers Change to ship_city now. In
  SQL too, this fix keeps the column as you wrote it: `orderd_at` becomes
  `ordered_at`, not `o.ordered_at`.
- **⌘. leaves the text where it is.** In a short editor, ⌘. (Ctrl+. on
  Windows and Linux) on a line near the top or bottom scrolled the text
  before the Quick Fix list opened. A line already in view stays put now.
- **No passing problem after you pick a value.** After Pick from customer…
  in the list of suggestions, the status bar said 1 problem for a moment,
  counting the condition as it was before the pick. It counts the script
  as it is now.
- **No "Model is disposed!" error** in the Console when you switch tabs
  right after selecting text in a SQL editor.
- **No "Illegal value for lineNumber" error** when another program made a
  script on several connections longer while it was open. The script
  shows the new text.
- **No error from Go to Definition in a PL/V8 or PL/Python body** when you
  edited the body (a line removed, say) while the answer to F12 or a ⌘
  hover (Ctrl on Windows and Linux) was still loading: the late answer put
  "Illegal value for lineNumber" in the Console. It is dropped now.

### Results

- **Result tabs in a narrow area** were drawn over each other when
  extensions added several. They shorten with "…" now, the one you are
  looking at last; in a narrow strip the others show their close button
  when you point at them (right-click still offers **Close**), and the
  extensions button can shrink to **⧉ 4**.
- **A data file's header in a narrow pane.** In a results area under 900
  pixels wide, the header above a data file's grid (a CSV file, a
  workbook's sheet) dropped its row count, read time, Cells, address and
  formula, which nothing else shows. Now the read time goes first, then
  Cells, and the formula is cut to fit; the row count and the address
  stay, and **Query with SQL** keeps its icon.
- **A data file's read time in milliseconds:** `Read in <1 ms` or
  `Read in 6 ms`, where it said `Read in 00:00:00.000`.
- **The grid's highlight goes out with the pointer.** A cell's row number
  and column header stayed lit after the pointer moved off the cells (right
  of the last column, below the last row, onto the header) until it left
  the grid.
- **No red edge while you type a number.** A number cell showed the red
  edge (a value the column will not take) at `6.` on the way to 6.45, and
  at a lone `-`, `1e`, a half-typed date or an unfinished UUID or JSON
  value. It now waits while more typing could still make a value, and
  comes at once for text nothing can mend (`6.2.`); Enter, Tab or a click
  away still refuse `6.`. A form's fields do the same.
- **Menus open under their buttons.** Near the window's right edge, the
  menus of a result's Edit Mode, Copy and Save arrows, its ⧉ Extensions
  button, a column's filter button and a form's list of choices opened
  wholly to the left of their button. They open under it now.
- **Run beside Edited runs on the statement's own connection.** In a
  script on several connections, the Run button beside a result's Edited
  mark (shown when the query changed in the editor since it ran) ran the
  statement on the connection of the part the cursor was in. It runs on
  the statement's own now, with that connection's guards, as ⌘Enter
  (Ctrl+Enter on Windows and Linux) on the statement does.

### Reports

- **Opening a report follows its refresh setting.** Set to refresh only on
  request, a report opened again from the Explorer ran its queries anyway.
  Opening it now follows **Refresh a report's results when it is shown**,
  as bringing its tab to the front does.
- **A report's caption keeps its look when a name has an underscore.** A
  caption such as "10 rows · my_db · 119 ms" showed underscores at each end
  and lost its quiet style and the connection's icon. An underscore inside
  a word no longer starts or ends italics, as on GitHub, in any Markdown
  PlumeSQL shows.
- **A report's answer brings a connection's name back from red.** When the
  check of whether a connection answers had marked it unavailable (a slow
  server can miss its 3 seconds), the report's queries it then answered
  left its name red in the Connections tree. An answer clears the red now,
  as a run's does.

### The terminal

- **Open files show what a program in the terminal changed.** When Claude
  Code or another program in PlumeSQL's terminal changed a file open in a
  tab, the tab showed the old text until you left the window and came back.
  Open files are now checked when an AI agent finishes its turn or a longer
  command ends: a file without unsaved edits shows the new text, and one
  with unsaved edits keeps them and is marked as changed on disk, its auto
  save paused, and the Console says so.
- **PostgreSQL's tools reach a database through an SSH tunnel.** On such
  a connection, a command extension such as Psql gave the program the
  database's own host, often a name only the SSH host knows, so it failed
  ("could not translate host name"). The program now goes through
  PlumeSQL's tunnel, by a socket file only your user can open. A port on
  127.0.0.1 serves instead on Windows, in Docker, for a command that
  writes the connection as a URL, and for programs other than
  PostgreSQL's. The terminal says which.
- **Tab after `pl` in bash runs nothing hidden in an extension's name.**
  Tab after `pl ` completes your extensions' names, and a name like
  `x$(cmd)` made bash run `cmd`. Names are completed quoted now, exactly as
  they are.

### AI tools

- **A hidden connection's results stay hidden.** With **Window** on, an
  AI tool can read a tab's results (row counts, columns, notices and
  errors), but not a hidden connection's (the Production group's, or one
  you hid from AI tools). Yet it could read them in a
  script on several connections, from another connection's part, or after
  the tab moved to another connection. Each result is now judged by the
  connection it ran on.
- **A group inside Production counts as Production in the editors.** For a
  connection in a group inside Production (Production/EU, say), the
  connection editor and the Properties tab did not say it was hidden from
  AI tools already, though it was. They say so now.

### Extensions

- **Links in an extension's README open.** On an extension's page (from
  the Marketplace, or from Open VSX, the public registry of VS Code
  extensions), a web link was plain text. It opens in your browser now,
  with **Open in Browser** and **Copy Link** on a right click; a link to
  another extension opens its page.
- **Extensions load when PlumeSQL starts.** Right after a start with
  several extensions, some stopped with "ran longer than 2000 ms", and what
  they add was missing: the time to prepare the sandbox their code runs
  in counted as theirs. Their 2 seconds (the default) now start when their
  code runs.
- **A command or query extension's tab says so.** Its header read COMMAND
  ACTION or ACTION; it reads COMMAND EXTENSION or QUERY EXTENSION now, and
  the Run menu's **Run Action** is **Run Extension**, as in the command
  palette.

### Themes

- **A theme of your own follows its file.** When the theme the window wore
  (one in My Extensions) changed on disk while open in a tab, the tab
  showed the new text but the window kept the old colors. It repaints now,
  as when you save the file in PlumeSQL.
- **No red in a theme of your own.** A see-through color (eight digits,
  such as `#1e1e2ecc`) turned pure red in the editor: as the panel color,
  in the command palette, the list of suggestions, the find box and the
  tooltips; as the selection color, in the selection. The editor shows the
  color now; the Marketplace's themes were not affected.

### Your database's objects

- **What the SQL of a table, a sequence or a domain left out.** Run on
  another database, the SQL PlumeSQL shows for such an object could make a
  different one, with nothing to say so. It left out:
  - a sequence's `OWNED BY`, when its column does not take its values from
    it;
  - a column default that a partition or an inheriting table set for
    itself;
  - a column's storage, statistics target, `n_distinct` and compression;
  - a table's settings for large values (TOAST) and the index it is
    clustered on;
  - the names of a domain's CHECK constraints;
  - from PostgreSQL 18, the name of a column's NOT NULL constraint, its NO
    INHERIT and its NOT VALID.

  They are in it now. PlumeSQL reads your objects again at its first check
  of a database after the update, with nothing for you to do.
- **A table's SQL follows a change of its replica identity.** After
  `ALTER TABLE … REPLICA IDENTITY USING INDEX` named another index, the
  table's SQL kept the old one until something else in its schema changed.
  It follows at PlumeSQL's next check now, and so do the index a table is
  clustered on and a sequence's `OWNED BY`.
- **A PostgreSQL 18 key WITHOUT OVERLAPS opens on SQL that runs.** The SQL
  of its index (`CREATE UNIQUE INDEX … USING gist`) is one PostgreSQL
  refuses; it is now the statement that creates the constraint, which makes
  the index.
- **New in this session leaves out the temporary schema.** After CREATE
  TEMP TABLE, the Objects tree's New in this session listed the session's
  temporary schema (pg_temp_3, say) beside the table. It lists the table
  alone now.

### Connections

- **A connection through an SSH tunnel is not marked unavailable too
  soon.** Opening the tunnel could use up most of the 3 seconds PlumeSQL
  waits to see whether a connection answers (**Connection check timeout
  (ms)**), above all with several checked at a start. The name then went
  red ("context deadline exceeded") though the database was there.
  Through a tunnel the check gets up to 10 seconds more now, and a tunnel
  too slow to come up is named in the message.
- **An empty group looks empty.** A connection group with nothing in it
  (such as the ready-made Staging) showed an open arrow, so the connection
  listed after it, in no group, looked like its content. It shows no arrow
  now.
- **A connection's warning in its row's tooltip.** The ⚠ on a connection
  found in your files (such as "host db is only reachable inside the
  compose network") said why on the sign alone, which the row's buttons
  cover when you point at the row. The row's tooltip says it now.
- **The Connections tree's menus in one case.** Edit group, Rename group…,
  Remove group, Move to group… and Open source file read in Title Case now,
  like the menus' other entries, and the group and connection editors say
  them the same way.

### The window

- **A message answered on its card counts as read.** A button pressed on a
  message's card in the window's corner left the message new, so the
  Console button kept its dot. A card that only showed, or that you closed
  with its X, still counts as new until the Console is on screen.
- **No tooltip from a button that slid under the pointer.** When buttons
  shifted under a pointer at rest (after Rollback, as the transaction's
  buttons go), the one that slid there showed its tooltip. A tooltip waits
  until you move the pointer now.
- **The System page keeps a row out from under its title.** A row reached
  with the keyboard, a search match or Page Down could stop half under the
  section title at the top. It stops below it now.
- **Two windows keep each other's memory.** Each PlumeSQL window wrote the
  whole file of what PlumeSQL remembers across workspaces, so one window
  could undo the command palette's recent commands, the videos marked
  watched or a language suggestion turned off that another had just
  written. A window now writes only what it changed.
- **Settings from another PlumeSQL version are not errors.** A setting in
  settings.json that this version does not know, or a value it refuses,
  was reported as an error, calling the workspace's file "local". It is a
  quiet note in the Console now, naming the workspace's or the global
  file, and the default applies. A setting switched back to its default is
  taken out of settings.json, unless a global value would then apply
  instead, so another version finds less to report.

### The desktop app on macOS

- **⌘Enter runs a script's value form after a click inside it.** A click on
  one of the form's checkboxes (such as **Save in the script**) or on a
  field's **NULL** left the keyboard nowhere, and ⌘Enter did nothing until
  you clicked a field. It runs the form now.
- **⌥F5 keeps stepping through compared results.** After a click on
  **Next difference** or **Previous difference**, ⌥F5 and ⇧⌥F5 did nothing
  until you clicked the grid. The buttons leave the keyboard there now.
- **Right-click menus open whole.** With the cursor in the Console's line,
  a right-click on the Console's tab or on an Extensions row opened its
  menu inside that line, cut off at the bottom panel's edge.

### The desktop app on macOS and Linux

- **A click on a control in Settings lands.** In a Settings row that was
  not selected, a click on a checkbox or a button could miss: selecting the
  row unfolds its whole description above the controls, which moved the
  control down before the mouse button came up. The row is selected when
  the click ends now.

## Tell us what you think

Questions and ideas go to
[Discussions](https://github.com/hercstack/plumesql/discussions) or to our
community on [Discord](https://plumesql.com/discord), bugs to
[Issues](https://github.com/hercstack/plumesql/issues) or Report a Bug in
the app's menu. More videos are on
[YouTube](https://www.youtube.com/@plumesql).
