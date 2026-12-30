# <img src="docs/images/logo.png" alt="" height="24"> PlumeSQL

> **The development environment for PostgreSQL professionals and AI agents.**

A desktop IDE for PostgreSQL, and only PostgreSQL. It reads your SQL with
PostgreSQL's own parser, has your server check it as you type, and turns
a SQL file into a tool. An AI tool such as Claude Code can work through it
too, on your screen. Free, under 20 MB, no account.

[Download](https://github.com/hercstack/plumesql/releases) ·
[Videos](https://www.youtube.com/@plumesql) ·
[Extensions](extensions/) ·
[Discord](https://plumesql.com/discord) ·
[Discussions](https://github.com/hercstack/plumesql/discussions)

<table>
  <tr>
    <td width="50%"><a href="https://plumesql.com/tour"><img src="docs/images/tour-video.jpg" alt="PlumeSQL, a PostgreSQL IDE: the full tour, 59 features in use, one chapter each" /></a></td>
    <td width="50%"><a href="https://youtu.be/TzSpeqfxDw0"><img src="docs/images/tour-short.jpg" alt="PlumeSQL, a PostgreSQL IDE, in 90 seconds" /></a></td>
  </tr>
  <tr>
    <td align="center"><a href="https://plumesql.com/tour"><b>The full tour</b></a>: 59 features in use, a chapter each, 47 minutes</td>
    <td align="center"><a href="https://youtu.be/TzSpeqfxDw0"><b>PlumeSQL in 90 seconds</b></a></td>
  </tr>
</table>

What's new, release by release:
[0.37.0](https://youtu.be/sF3TwCsA6hQ) (9 minutes) ·
[0.36.0](https://youtu.be/kdgfxSzOQ6Q) ·
[0.35.0](https://youtu.be/P5lOZL0gSDg) ·
[0.34.0](https://youtu.be/-MiFUFIlw5g)

> [!NOTE]
> **PlumeSQL 0.37.0 is here**: your own AI tool beside your script,
> window functions picked from a list, buttons on the rows of a result,
> an editor that suggests what comes next, and one place for your own
> files.
> [What's in it](changelog/free-v0.37.0/README.md).

> [!IMPORTANT]
> **PlumeSQL is in beta.** A new release comes about every week and the
> app updates itself; features can still change. Something broken or
> missing? [Open an issue](https://github.com/hercstack/plumesql/issues),
> use Report a Bug in the app, or tell us on
> [Discord](https://plumesql.com/discord).

## Why PlumeSQL

Most database tools work with many databases and treat them all alike.
PlumeSQL works with PostgreSQL alone, so it can use everything PostgreSQL
has:

- **It reads SQL the way your server does.** Completion and checks run on
  PostgreSQL's own parser, and your server checks names and types as you
  type, without running anything. So is a function's body, in PL/pgSQL,
  JavaScript or Python, before you create it.
- **It sees your session.** A temp table, or a table in a transaction you
  have not committed, is in the object tree and in completion at once. We
  found no other client that does this by default.
- **A SQL file becomes a tool.** A few comments turn a query into a
  monitor, a chart or a button. More than 200 free [extensions](extensions/)
  are made this way: locks, bloat, EXPLAIN, charts, maps, PostGIS,
  pgvector, TimescaleDB.
- **The documentation where you work.** PostgreSQL's documentation, for
  your server's version, opens in a tab and answers in the editor's
  hovers, and so do the manuals of PostGIS, TimescaleDB and Citus;
  pgvector and 12 more extensions have theirs a click away.
- **Safe on production.** `-- @readonly` makes PostgreSQL itself refuse
  writes, an UPDATE without WHERE turns red before it runs, and a
  Production connection asks before anything changes data.
- **Your database for AI tools.** A built-in MCP server gives Claude Code
  or Cursor your real structure from what PlumeSQL has already read, and
  anything more is a switch you turn on. On questions about a database's
  structure, with **Run read-only statements** on, it was the fastest,
  the cheapest and the most often right of the tools we measured
  ([how](#ai-tools-measured)).
- **It works in your folder.** `plumesql .` opens the project you already
  have, finds its connections in `.env`, docker-compose, Django, Prisma,
  Rails or Spring, and keeps scripts, diagrams and extensions as plain
  files for git.
- **Feels like VS Code.** The same editor, shortcuts and command palette,
  and Import from VS Code for your settings, theme and connections.

<img src="docs/images/window.webp" alt="PlumeSQL with a query of a shop database and its result, the Explorer on the left and the Objects tree on the right, its tables wearing their comments' tags: owner sales, pii email and phone" width="100%" />

At a glance, on macOS with Apple Silicon:

| | PlumeSQL Free | DataGrip | pgAdmin |
|---|---|---|---|
| Price | Free for all use | Free for non-commercial use; commercial from EUR 109 a year | Free, open source |
| Account | None | JetBrains Account | None |
| Telemetry | None | Mandatory on the free licence | None documented |
| Download | 17 MB | 1.03 GB | 235 MB |
| Installed | 50 MB | 2.6 GB | 726 MB |
| Databases | PostgreSQL | Many | PostgreSQL |
| Tree and completion see your temp and uncommitted tables | By default | With a single shared session switched on | No |

<sub>PlumeSQL's sizes are those of 0.37.0, measured on 30 December 2026; the other tools' prices, terms and sizes as read and measured on 14 October 2026.</sub>

**When your current tool is still the better choice.** PlumeSQL is young.
Keep what you have, or keep it beside PlumeSQL, if you need databases
other than PostgreSQL, schema compare with migration scripts, a PL/pgSQL
debugger, an AI chat inside the app, query history or Git inside the app,
or an Intel Mac or Windows or Linux on ARM (PlumeSQL runs on Apple Silicon
Macs, Windows x64 and Linux x86_64). Next on our list, subject to change:
a PL/pgSQL debugger, a test runner for your database, and a semantic
layer grown from the Database Dictionary.

## A SQL file becomes a tool

A whole extension: one SQL file, a query and a few `@` comments. PlumeSQL
turns it into a lock monitor that refreshes every five seconds, with a
Terminate button on every row that asks before it acts:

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

To any other tool it is still just a SQL file. It is a cut-down
[blocking-locks](extensions/Activity%20and%20Locks/blocking-locks/);
[extensions/README.md](extensions/README.md) shows how to write your own,
and the [release notes](changelog/) tell the rest, feature by feature.

## Install

Download from [Releases](https://github.com/hercstack/plumesql/releases):

| Platform | Package |
|---|---|
| macOS, Apple Silicon | `.dmg` |
| Windows | `.msi` or setup `.exe` |
| Linux | `.deb`, `.rpm` or `.AppImage` |

The app updates itself and checks each update's signature first. The
macOS app is signed and notarized by Apple. The Windows installer is not
signed yet: if SmartScreen stops it, choose More info and Run anyway.

The Welcome tab adds a `plumesql` command to your shell:

```sh
plumesql .                         # this folder, in the desktop app
plumesql postgres://user@host/db   # open and connect, like psql
plumesql --help                    # everything else
```

## AI tools, measured

We asked Claude Code 16 questions a developer asks about a database's
structure (what an INSERT must supply, which index serves a query, which
tables are the largest, three queries to write), five times each, in a
fresh session, through each tool on its own:

| Tool | Tokens | Cost | Time | Right answers |
|---|---|---|---|---|
| PlumeSQL, Run read-only statements on | 309,441 | $0.50 | 132 s | 74 of 80 |
| DBHub 2.3.0 | 381,149 | $0.76 | 186 s | 71 of 80 |
| psql, with web search | 432,101 | $0.63 | 190 s | 69 of 80 |
| PlumeSQL, the switch off (as installed) | 480,594 | $0.65 | 156 s | 53 of 80 |
| Postgres MCP Pro 0.3.0 | 517,257 | $0.77 | 207 s | 71 of 80 |

<details>
<summary>How we measured, and what it does not show</summary>

**Run read-only statements** (the AI page) lets an AI tool read from the
database what PlumeSQL's copy of the structure does not hold, such as
sizes and statistics. Tokens, cost and time are sums over the 16 questions
of each question's median of its five runs; right answers count all 80
answers. On 6 questions about PostgreSQL's and PostGIS's documentation,
PlumeSQL used the fewest tokens (134,305) and was the fastest, but there
psql with web search cost less ($0.16 against $0.20).

Claude Code with Claude Sonnet 5.5, on 2026-12-19, against a test
database of 234 tables in 12 schemas, with a development build of
PlumeSQL 0.36.0. The questions, with their answers and how each is
graded, were written before any run by an AI agent that had seen neither
the tools nor earlier results. AI agents graded every answer first
without knowing which tool gave it, and PlumeSQL with the switch on stays
first on right answers however their close calls are read.

What this does not show: other models, longer sessions, or your
database. PlumeSQL was improved on earlier sets of questions, while the
other tools ran as they ship, and in the measurement the statements
PlumeSQL ran went through a window nobody was watching. With the switch
off, as PlumeSQL is installed, it was still faster than the other tools,
but psql cost less and it got fewer answers right, mostly because it
cannot read what only the database holds: its sizes, its statistics and
the rows themselves.

</details>

## Privacy

No account, no telemetry. Your connections and data stay on your
machine, and passwords live in your project files or an encrypted vault,
never in the interface. PlumeSQL goes online only for updates and release
notes, the extension catalog, the video list, the documentation you open,
Open VSX when you browse its themes and languages, and YouTube when you
press play; the System page lists every host it reaches. The MCP server
for AI tools is off until you turn it on, listens on your machine alone
and answers only a client with its token. With Result rows turned on, an
AI tool may read a result's first rows, and those rows go to the company
whose AI tool you use.

## How it is tested

Against PostgreSQL itself, so a test passes only when the server agrees:

- **On every PostgreSQL from 13 to 19, TimescaleDB and Citus,** a database
  holding every kind of object PlumeSQL shows is rebuilt from the SQL
  PlumeSQL writes for it, and must come back the same, byte for byte, and
  on plain PostgreSQL in its system catalog too.
- **More than 200 table changes** made in the table editor run on
  PostgreSQL 13 to 19 and are read back, field by field.
- **More than 2,000 scenarios** drive the running app in Chrome and in
  WebKit, the engine of the desktop app on macOS and Linux; **more than
  150 performance scenarios** fail when they take longer than their
  budget; **more than 2,800 unit tests** cover the server and the
  interface.
- **Every extension in this repository** is installed in the running app,
  run on a disposable database, updated and removed, and every query
  extension runs on PostgreSQL 13 to 19, TimescaleDB and Citus on each
  push: [![execute](https://github.com/hercstack/plumesql/actions/workflows/execute.yml/badge.svg)](https://github.com/hercstack/plumesql/actions/workflows/execute.yml)

All of it runs at the end of each working day.

<details>
<summary>What the budgets bought in 0.36.0, before and after</summary>

Before 0.36.0 we profiled typing, the Explorer and the diagrams, changed
what the profiles named, and measured again with the same tests on the
same computer, in Chrome:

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
run each. Switching between two very large scripts and opening every
folder of a 6,000-file workspace at once are not faster yet; they are on
the list for the next versions.

</details>

## Who makes it

[Vedran Bilopavlović](https://github.com/vbilopav) and
[Kristijan Soldo](https://github.com/kristijansoldo). Vedran has worked
with databases for 30 years and wrote
[NpgsqlRest](https://github.com/NpgsqlRest/NpgsqlRest), which serves
PostgreSQL functions, tables and SQL files as a REST API; PlumeSQL's
comment annotations are the same idea, and their format is an MIT
specification ([ACTIONSPEC.md](docs/ACTIONSPEC.md)), so a tool stays a
plain SQL file you can read and run anywhere.

## Help

Questions on [Discord](https://plumesql.com/discord) or in
[Q&A](https://github.com/hercstack/plumesql/discussions/categories/q-a);
an extension's or a release's own thread under
[Extensions](https://github.com/hercstack/plumesql/discussions/categories/extensions)
or [Announcements](https://github.com/hercstack/plumesql/discussions/categories/announcements),
where the comments from the app go too; bugs in
[Issues](https://github.com/hercstack/plumesql/issues) or with Report a
Bug in the app; security in [SECURITY.md](SECURITY.md).

## License

Everything in this repository (extensions, specifications) is
[MIT](LICENSE). The PlumeSQL app is free to use and closed source; it
shows its terms on first run.
