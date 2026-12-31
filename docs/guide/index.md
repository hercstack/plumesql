---
outline: [2, 3]
title: "What PlumeSQL Is"
description: "PlumeSQL is a free desktop IDE for PostgreSQL alone. What it does, how it runs, and how this documentation is organized."
---

# What PlumeSQL Is

PlumeSQL is an IDE for PostgreSQL, and for PostgreSQL only. You write and run SQL in it, browse and change database objects, edit results, read query plans, draw diagrams and turn SQL files into small tools.

Supporting one database lets it go into detail. The editor reads your SQL with PostgreSQL's own parser, and your own server checks names and types while you type. The manual it opens is the one for the version you are connected to.

It is free and needs no account.

::: info PlumeSQL is in beta
A new version comes about every week, and features can still change. This documentation describes 0.37.0. What each version brings is in the [release notes](https://plumesql.com/releases/). If something is broken or missing, [open an issue](https://github.com/hercstack/plumesql/issues) or tell us on [Discord](https://plumesql.com/discord).
:::

## Start here

1. [Install](./install) PlumeSQL on macOS, Windows or Linux.
2. Follow the [Quick Start](./quick-start): ten minutes from an empty window to a chart.
3. Read [First Connection](./first-connection) if you want to use your own database at once.

There is also a [video tour](https://plumesql.com/tour).

## What it does

| Area | What you get | Start with |
|---|---|---|
| Writing SQL | Completion from your tables and keys, checks by your server, refactorings, formatting | [The Editor](./editor) |
| Running SQL | Scripts, parameters, one session per tab, transactions with buttons | [Running Scripts](./running-scripts) |
| Results | Filters, editing, comparing, copy and save, charts | [Results](./results) |
| Database objects | A tree of everything in the database, each object as SQL you can run again | [Objects](./objects) |
| Diagrams | Read a schema as a diagram, design tables on it, keep it as a file | [Diagrams](./diagrams) |
| Tools of your own | A SQL file with a few comments becomes a tool with buttons and forms | [Row Buttons](./row-buttons) |
| Extensions | Over 240 free extensions, each a plain text file you can read | [Extensions](./extensions) |
| AI tools | Claude Code, Codex and others beside your scripts, connected to PlumeSQL | [AI Tools](./ai-tools) |
| Safety | Read only connections, questions before changes on production | [Safety](./safety) |

## Two ways to run it

- **The desktop app** is a native window. It uses the webview of your operating system, so there is no browser inside it.
- **The `plumesql` command** starts the same program from a terminal. It opens the desktop app when it is installed, or the same interface in your browser. See [Command Line](./command-line).

Both use the same connections, settings and files, so you can move between them.

## How the documentation is organized

The **Guide** has a page for each thing you do: writing SQL, results, objects, connections, the window, extensions.

The **Annotations** pages describe the comments that turn a SQL file into a tool, such as `-- @button` and `-- @confirm`, one page for each. Start with [Annotations](../annotations/).

The **Reference** pages are for looking things up:

- [Settings](../reference/settings/): every setting, with its key, default and values
- [Keyboard shortcuts](../reference/shortcuts)
- [Console](../reference/console): the JavaScript line under the Console
- [Connection files](../reference/connection-files): which project files PlumeSQL reads connections from
- [PostgreSQL versions](../reference/postgresql-versions)

### Conventions

- Names of menus, buttons and settings pages are in **bold**, as they are in the app. **Settings > Editor** is the **Editor** page of Settings.
- Keys are written for macOS first, then for Windows and Linux: `Cmd+Enter` / `Ctrl+Enter`.
- Setting keys, such as `files.autoSave`, are what you write in a `settings.json` file.
- Most examples use Pagila, a sample database about film rentals. PlumeSQL can [set it up for you](./quick-start#_1-get-a-database).

## Related

- [Quick Start](./quick-start) - the first ten minutes
- [Editions](./editions) - what is free
- [FAQ](./faq) - short answers
- [Release notes](https://plumesql.com/releases/) - what changed in each version
