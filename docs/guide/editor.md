---
outline: [2, 3]
title: "The SQL Editor"
description: "An overview of PlumeSQL's SQL editor: completion, live checks, refactoring, navigation, formatting and running, with a link to the page of each."
---

# The SQL Editor

The editor is the one from Visual Studio Code, with the same keys. What PlumeSQL adds is PostgreSQL: it reads your SQL with PostgreSQL's own parser and knows your tables, keys, functions and settings.

This page shows the parts. Each has a page of its own.

## A first look

1. Open a new script with `Cmd+N` / `Ctrl+N` and choose a connection in the toolbar.
2. Type `select * from film where rating = '`. The list has the ratings of the enum. See [Completion](./completion).
3. Misspell a column. It is underlined before anything runs. See [Live checks](./checks).
4. Press `Cmd+.` / `Ctrl+.` for the fix and for rewrites of the query. See [Refactoring](./refactoring).
5. Press `Cmd+Enter` / `Ctrl+Enter`. The first press selects the statement, the second runs it. See [Running scripts](./running-scripts).

## Write

| You want to | Page |
|---|---|
| Get joins, columns, settings, JSON keys and values from the list | [Completion](./completion) |
| Add a running total or a ranking | [Window functions](./window-functions) |
| Save SQL you write often | [Snippets](./snippets) |
| Change the case, commas and line breaks | [Formatting](./formatting) |
| Write a function and test it | [Functions and procedures](./routines) |
| Write it in JavaScript or Python | [PL/V8 and PL/Python](./procedural-languages) |

## Check and change

| You want to | Page |
|---|---|
| Know what is marked, and why | [Live checks](./checks) |
| Rewrite a query, or make a new one from it | [Refactoring](./refactoring) |
| Go to a definition, find uses, rename | [Navigation](./navigation) |
| Read about a keyword or a function | [PostgreSQL documentation](./postgresql-docs) |

## Run

| You want to | Page |
|---|---|
| Run a statement, a selection or a script | [Running scripts](./running-scripts) |
| Fill in `$1` or `:name` when it runs | [Run parameters](./parameters) |
| Commit or roll back | [Transactions](./transactions) |
| Use `\d` and other psql commands | [psql](./psql) |

## Around the text

### Commands above a statement

The statement under the cursor has a small row of commands above it: **Run**, **Explain**, **Select**, **Copy**, and **Ask** when you use an AI tool. The cog at its end chooses which are shown. A script with two or more statements has **Run All** and **Select All** above its first line.

### The gutter

- A lightbulb lists fixes and rewrites. It is red when the statement has a problem.
- A second button formats the statement.
- A thin bar says what the statement changes: amber for data, violet for objects, red for a `truncate` or an `update` or `delete` with no `where`, grey for `do`, `call` and `execute`.
- In a script with several statements, a second number counts the lines of each statement.

### The toolbar

It starts with Run and the connection. Right-click it to choose the groups and buttons, or drag a group to another place.

### The status bar

It shows the number of problems, the last run, the parser's state, the connection and the cursor's place. Click an item for its options.

### Comments that work

A comment that starts with `-- @` is an annotation. It can label a parameter, choose a connection, add a button to a result or allow a check. See [Annotations](./annotations).

```sql
-- @var $rating "Rating", "PG"
select film_id, title
from film
where rating::text = $rating;
```

## Large scripts

Above 512 KB a script pauses the features that read all of it, such as the checks and folding, so a dump stays smooth to edit. A strip above the editor says so. **Enable anyway** turns them on for this tab, and **Choose…** changes what is paused.

## Settings

Fonts, line numbers, the minimap, word wrap and the rest are in **Settings > Editor**. These are looked for most:

| Setting | Default | What it does |
|---|---|---|
| [`editor.fontSize`](../reference/settings/editor#editor-fontsize) | `13` | Size of the text |
| [`editor.wordWrap`](../reference/settings/editor#editor-wordwrap) | `off` | Wraps long lines. `Alt+Z` switches it. |
| [`editor.minimap`](../reference/settings/editor#editor-minimap) | `off` | The small overview at the right |
| [`editor.lineNumbers`](../reference/settings/editor#editor-linenumbers) | `both` | Script and statement line numbers |
| [`editor.statementLensShow`](../reference/settings/toolbar-and-lenses#editor-statementlensshow) | `current` | Where the commands above a statement show |
| [`editor.largeScriptSize`](../reference/settings/editor#editor-largescriptsize) | `512` | Size in KB over which features pause |

All of them are in [Settings: Editor](../reference/settings/editor) and [Settings: Toolbar and lenses](../reference/settings/toolbar-and-lenses).

## Related

- [Quick start](./quick-start) - from a connection to a result
- [Results](./results) - what a query returns
- [Files and notes](./files-and-notes) - where scripts are kept
- [Keyboard shortcuts](../reference/shortcuts) - all of them
