# <img src="docs/images/logo.png" alt="" height="24"> PlumeSQL

> **The development environment for PostgreSQL professionals and AI agents.**
>
> A desktop IDE for PostgreSQL, and only PostgreSQL. It reads your SQL
> with PostgreSQL's own parser, has your server check it as you type,
> and turns a SQL file into a tool. An AI tool such as Claude Code works
> through it too: it reads your database's structure and PostgreSQL's
> documentation from PlumeSQL, and what it runs, it runs in the window,
> on your screen. Free, a 16 MB download, no account.

> [!IMPORTANT]
> **PlumeSQL is in beta.** A new release comes about every week, each
> adding features, and the app updates itself. Features can still change
> between releases. Something broken or missing?
> [Open an issue](https://github.com/hercstack/plumesql/issues), use
> Report a Bug in the app, or tell us on
> [Discord](https://plumesql.com/discord).

> [!NOTE]
> **PlumeSQL 0.35.0 is here**: CSV and Excel files open as a grid you
> edit and save into the file, and one button lets you query them with
> SQL. A script becomes a report, connection groups hold other groups,
> themes carry icons, and each workspace can have its own window color.
> When you allow it, an AI tool such as Claude Code works in the PlumeSQL
> window, on your screen.
> [What's in it](changelog/free-v0.35.0/README.md), or
> [the five-minute video](https://youtu.be/P5lOZL0gSDg).

[Download](https://github.com/hercstack/plumesql/releases) ·
[Videos](https://www.youtube.com/@plumesql) ·
[Extensions](extensions/) ·
[Discord](https://plumesql.com/discord) ·
[Discussions](https://github.com/hercstack/plumesql/discussions)

<p align="center">
  <a href="https://plumesql.com/tour"><img src="docs/images/tour-video.jpg" alt="PlumeSQL, a PostgreSQL IDE: the full tour, 23 features in use, one chapter each" width="640" /></a>
  <br />
  <sub><a href="https://plumesql.com/tour">The tour on YouTube</a>: 23 features in use, a chapter each, in just under twelve minutes.</sub>
</p>

<img src="docs/images/window.webp" alt="PlumeSQL with a query of a shop database and its result, the Explorer on the left and the Objects tree on the right, its tables wearing their comments' tags: owner sales, pii email and phone" width="100%" />

## Why PlumeSQL, and not another tool?

Most database tools work with many databases and treat them all alike.
PlumeSQL works with PostgreSQL alone, so it can use everything
PostgreSQL has:

- **It reads SQL the way your server does.** Completion and checks run
  on PostgreSQL's own parser, and your server checks names and types as
  you type, without running anything. A function's body in PL/pgSQL,
  JavaScript (PL/V8) or Python (PL/Python) is checked as you type,
  before you create it.
- **It sees your session.** Create a temp table, or a table in a
  transaction you haven't committed, and it's in the object tree and in
  completion at once. We found no other client that does this by
  default.
- **A SQL file becomes a tool.** A few comments turn a query into a
  monitor, a chart or a button for your team. More than 200 free
  [extensions](extensions/) are made this way: locks, bloat, EXPLAIN,
  charts, maps, PostGIS, pgvector, TimescaleDB.
- **Your spreadsheets, next to your tables.** CSV and Excel files open
  in the grid, and Query with SQL puts them into temporary tables you
  join with your database.
- **Every change read before it runs.** A table's Design, a diagram
  card or Properties write your changes into one script you read, and
  it runs when you say so.
- **Safe on production.** `-- @readonly` makes PostgreSQL itself refuse
  writes, an UPDATE without WHERE turns red before it runs, and a
  Production connection asks before anything changes data.
- **Design and document.** Sketch notes on a diagram and Make Tables
  turns them into tables with their keys. A Database Dictionary keeps
  what every table and column means in a Markdown file beside your code.
- **Your database for AI tools.** A built-in MCP server gives Claude
  Code or Cursor your real structure, from what PlumeSQL has already
  read. Anything more is a switch you turn on, and runs in the PlumeSQL
  window, where you see it. With the read on the database turned on, it
  was the fastest, the cheapest and the most often right of the tools we
  measured ([how](#ai-tools-measured)).
- **It works in your folder.** `plumesql .` opens the project you
  already have, finds its connections in `.env`, docker-compose, Django,
  Prisma, Rails or Spring, and keeps scripts, diagrams and extensions as
  plain files for git.
- **Feels like VS Code.** The same editor, shortcuts and command
  palette, and Import from VS Code for your settings, theme and
  connections.

At a glance, on macOS with Apple Silicon:

| | PlumeSQL Free | DataGrip | pgAdmin |
|---|---|---|---|
| Price | Free for all use | Free for non-commercial use; commercial from EUR 109 a year | Free, open source |
| Account | None | JetBrains Account | None |
| Telemetry | None | Mandatory on the free licence | None documented |
| Download | 16 MB | 1.03 GB | 235 MB |
| Installed | 45 MB | 2.6 GB | 726 MB |
| Databases | PostgreSQL | Many | PostgreSQL |
| Tree and completion see your temp and uncommitted tables | By default | With a single shared session switched on | No |

<sub>PlumeSQL's sizes are those of 0.34.0, measured on 7 December 2026; the other tools' prices, terms and sizes as read and measured on 14 October 2026.</sub>

### When your current tool is still the better choice

PlumeSQL is young. Keep what you have, or keep it beside PlumeSQL, if
you need databases other than PostgreSQL, schema compare with migration
scripts, a PL/pgSQL debugger, an AI chat inside the app, query history
or Git inside the app, or an Intel Mac or Windows or Linux on ARM
(PlumeSQL runs on Apple Silicon Macs, Windows x64 and Linux x86_64).

Trying it costs nothing: `plumesql .` opens the folder you already work
in, and nothing in it changes unless you ask.

Next on our list, subject to change: a PL/pgSQL debugger, a test runner
for your database, and a semantic layer grown from the Database
Dictionary. Tell us what you need on
[Discord](https://plumesql.com/discord) or in
[Discussions](https://github.com/hercstack/plumesql/discussions).

## A SQL file becomes a tool

Here's a whole extension: one SQL file, a query and a few `@` comments.
PlumeSQL turns it into a lock monitor you run from the Extensions tab or
pin to the title bar:

```sql
-- @description Backends waiting on a lock, and the backend holding it
-- @refresh 5s
select w.pid as waiter, b.pid as blocker, w.query as "waiting query"
from pg_catalog.pg_stat_activity w
     join lateral pg_catalog.unnest(pg_catalog.pg_blocking_pids(w.pid)) as bp on true
     join pg_catalog.pg_stat_activity b on b.pid = bp;

-- @button terminate blocker
-- @confirm Terminate backend $blocker? Any transaction it holds is rolled back, which is what releases the lock.
select pg_catalog.pg_terminate_backend($blocker);
```

It refreshes every five seconds and puts a Terminate button on every
row, which asks before it acts. To any other tool it's still just a SQL
file. It is a cut-down version of
[blocking-locks](extensions/Activity%20and%20Locks/blocking-locks/), one
of the extensions in this repository; [extensions/README.md](extensions/README.md)
shows how to write your own.

Everything else, feature by feature, is in the
[release notes](changelog/) and in the videos below.

## Install

Download from [Releases](https://github.com/hercstack/plumesql/releases):

| Platform | Package |
|---|---|
| macOS, Apple Silicon | `.dmg` |
| Windows | `.msi` or setup `.exe` |
| Linux | `.deb`, `.rpm` or `.AppImage` |

The app updates itself, and checks each update's signature before
installing it. The macOS app is signed and notarized by Apple: it opens
on the first double click. The Windows installer is not signed yet: if
SmartScreen stops it, choose More info and Run anyway.

The Welcome tab adds a `plumesql` command to your shell. Then:

```sh
plumesql .                         # this folder, in the desktop app
plumesql -browser .                # this folder, in a browser tab
plumesql postgres://user@host/db   # open and connect, like psql
plumesql --help                    # everything else
```

## See it in action

- [PlumeSQL: a tour for PostgreSQL professionals](https://plumesql.com/tour)
- [PlumeSQL 0.35.0: what's new](https://youtu.be/P5lOZL0gSDg)
- [PlumeSQL 0.34.0: what's new](https://youtu.be/-MiFUFIlw5g)
- [A Database Dictionary: what your tables mean, beside your code](https://www.youtube.com/watch?v=2Uz8z1mdHE8)
- [From a sketch to tables](https://www.youtube.com/watch?v=BkFgdYSZeFI)
- [PL/V8 and PL/Python: functions edited in their own language](https://www.youtube.com/watch?v=0uxkRM3ex2U)
- [DBA tools as extensions](https://www.youtube.com/watch?v=CL4u4m4qfKo)

More, about a minute each:
[Connections and objects](https://www.youtube.com/playlist?list=PLaGGK16T-VQw) ·
[The SQL editor](https://www.youtube.com/playlist?list=PLSE-xanBhbd8) ·
[Data and the grid](https://www.youtube.com/playlist?list=PLT3-TpTaniTc) ·
[Annotations and extensions](https://www.youtube.com/playlist?list=PLOpBX3NpZSy0) ·
[PostgreSQL extensions](https://www.youtube.com/playlist?list=PLHw_hYKYYgq4) ·
[Workspace](https://www.youtube.com/playlist?list=PLaIRU3PzWLLA) ·
[Diagrams and the Database Dictionary](https://www.youtube.com/playlist?list=PLJSKXWfnqeb8)

In the app, Help > Videos searches them all, step by step.

## AI tools, measured

We asked Claude Code 16 questions about a database's structure, the
kind a developer asks while working: what an INSERT into a table must
supply, which index serves a query, what a change would touch, which
tables are the largest, three queries to write. Each question was asked
five times, in a fresh session each time, through each tool on its own.
PlumeSQL had its **Run read-only statements** switch on (the AI page),
which lets an AI tool read from the database what PlumeSQL's copy of the
structure does not hold, such as sizes and statistics.

| Tool | Tokens | Cost | Time | Right answers |
|---|---|---|---|---|
| PlumeSQL, Run read-only statements on | 309,441 | $0.50 | 132 s | 74 of 80 |
| DBHub 2.3.0 | 381,149 | $0.76 | 186 s | 71 of 80 |
| psql, with web search | 432,101 | $0.63 | 190 s | 69 of 80 |
| PlumeSQL, the switch off (as installed) | 480,594 | $0.65 | 156 s | 53 of 80 |
| Postgres MCP Pro 0.3.0 | 517,257 | $0.77 | 207 s | 71 of 80 |

Tokens, cost and time are sums over the 16 questions of each question's
median of its five runs; right answers count all 80 answers. On 6
questions about PostgreSQL's and PostGIS's documentation, PlumeSQL used
the fewest tokens (134,305) and was the fastest, but there psql with web
search cost less ($0.16 against $0.20).

How: Claude Code with Claude Sonnet 5.5, on 2026-12-19, against a test
database of 234 tables in 12 schemas, with a development build of
PlumeSQL 0.36.0. The questions, with their answers and how each is
graded, were written before any run by an AI agent that had seen
neither the tools nor earlier results. AI agents graded every answer
first without knowing which tool gave it, and PlumeSQL with the switch
on stays first on right answers however their close calls are read. What this does not
show: other models, longer sessions, or your database. PlumeSQL was
improved on earlier sets of questions, while the other tools ran as they
ship, and in the measurement the statements PlumeSQL ran went through a
window nobody was watching. With the switch off, as PlumeSQL is
installed, it was still faster than the other tools, but psql cost less
and it got fewer answers right, mostly because it cannot read what only
the database holds: its sizes, its statistics and the rows themselves.

## Privacy

No account, no telemetry. Your connections and data stay on your
machine. Passwords live in your project files or an encrypted vault, and
never reach the interface. PlumeSQL goes online only for updates and
release notes, the extension catalog with its download counts and
comments, the video list, the PostgreSQL documentation pages you open,
Open VSX when you browse its themes and languages, and YouTube when you
press play. The MCP server for AI tools is off until you turn it on,
listens on your machine alone and answers only a client with its token;
with Result rows turned on, an AI tool may read a result's first rows,
and those rows go to the company whose AI tool you use. An extension's
chart libraries and map tiles come only from hosts you allow, and the
System page lists every host PlumeSQL reaches. Signing in to GitHub, to
comment on extensions and releases, is optional.

## How it is tested

PlumeSQL is tested against PostgreSQL itself, so a test passes only when
the server agrees:

- **On every PostgreSQL from 13 to 19, and on TimescaleDB and Citus.**
  When you open a table, a function or a view, PlumeSQL shows the SQL
  that creates it. A database holding every kind of object PlumeSQL
  shows, in many variants, is rebuilt from that SQL alone in an empty database on each of
  those servers. Every file has to run; the rebuilt database's SQL has to
  match the original's byte for byte; and on plain PostgreSQL its system
  catalog has to hold what the original's does, so a detail the SQL left
  out cannot go unseen.
- **The table editor's scripts, on every version.** More than 200
  changes to tables are made in the editor, its ALTER script runs on
  PostgreSQL 13 to 19, and the tables are read back: each must be what
  the editor said, field by field.
- **The app, driven as you would drive it.** More than 2,000 scenarios
  click and type through the running app in Chrome, and again in WebKit,
  the engine behind the desktop app on macOS and Linux.
- **Speed has budgets.** More than 150 performance scenarios (starting,
  scrolling a large result, typing in a long script, drawing a diagram)
  fail when they take longer than their budget.
- **More than 2,800 unit tests** cover the server and the interface.
- **Every extension in this repository** is installed in the running
  app, run on a disposable database, updated and removed; an error in
  the Console fails it.

At the end of each working day, everything above runs from start to
finish.

### What the budgets are for: 0.36.0, before and after

The same scenarios say what a change bought. Before 0.36.0 we profiled
typing, the Explorer and the diagrams, changed what the profiles named,
and measured again with the same tests on the same computer, in Chrome:

| What you do | Before | After |
|---|---|---|
| Type 60 characters quickly in a script of 6,000 lines (PlumeSQL's own work for all of them) | 0.55 s | 0.29 to 0.35 s |
| Press one key in a script of 1,500 statements | 16.3 ms | 10.3 to 11.1 ms |
| Press one key inside a function's body, in a file of 300 functions | 14.9 ms | 9.6 to 9.9 ms |
| Close a folder in an Explorer showing 6,000 files | 0.37 s | 0.09 to 0.11 s |
| Open it again | 0.38 s | 0.12 to 0.13 s |
| Drag a table on a diagram of 300 tables (time between two pictures) | 0.10 s | 0.05 s |
| Select All on that diagram | 0.87 s | 0.24 s |

"After" is the range over three to six runs; the diagram's rows are one
run each. What we measured and did not manage to make faster yet
(switching between two very large scripts, opening every folder of a
6,000-file workspace at once) is on the list for the next versions.

## Who makes it

PlumeSQL is made by [Vedran Bilopavlović](https://github.com/vbilopav)
and [Kristijan Soldo](https://github.com/kristijansoldo). Vedran has
worked with databases for 30 years and wrote
[NpgsqlRest](https://github.com/NpgsqlRest/NpgsqlRest), which serves
PostgreSQL functions, tables and SQL files as a REST API; PlumeSQL's
comment annotations are the same idea
([ACTIONSPEC.md §14.1](docs/ACTIONSPEC.md#141-other-vocabularies)).

Nothing here locks you in: a tool is a plain SQL file you can read and
run anywhere, and its format is an MIT specification. Every query
extension in this repository runs on PostgreSQL 13 to 19, TimescaleDB
and Citus on each push:

[![execute](https://github.com/hercstack/plumesql/actions/workflows/execute.yml/badge.svg)](https://github.com/hercstack/plumesql/actions/workflows/execute.yml)

## Help

- Questions: [Discord](https://plumesql.com/discord), or
  [Q&A in Discussions](https://github.com/hercstack/plumesql/discussions/categories/q-a)
- About an extension: its own thread under
  [Extensions](https://github.com/hercstack/plumesql/discussions/categories/extensions),
  where the comments from its page in the app also go
- About a release: its thread under
  [Announcements](https://github.com/hercstack/plumesql/discussions/categories/announcements),
  where the comments from its release notes in the app also go
- Bugs: [Issues](https://github.com/hercstack/plumesql/issues), or Report a Bug in the app
- Security: [SECURITY.md](SECURITY.md)

## License

Everything in this repository (extensions, specifications) is
[MIT](LICENSE). The PlumeSQL app is free to use and closed source; it
shows its terms on first run.
