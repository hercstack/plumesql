---
outline: [2, 3]
title: "Running Scripts"
description: "Run one statement, a selection or a whole script. What happens on an error, how results are numbered, how to cancel, and how one script runs on several databases or includes other files."
---

# Running Scripts

Run sends SQL to the tab's connection, one statement after another. You choose how much: the statement at the cursor, a selection, or everything.

## Run the statement at the cursor

Press `Cmd+Enter` / `Ctrl+Enter`, or `F5`.

1. The first press selects the statement, so you see what will run.
2. The second press runs it.

To run at once, click **Run** in the small row of commands above the statement. That row also has **Explain**, **Select** and **Copy**, and **Ask** when you use an [AI tool](./ai-tools).

## Run a selection

Select any text and press `Cmd+Enter` / `Ctrl+Enter`. Exactly the selected text runs. Over two or more statements the row reads **Run Selection (3 statements)**.

![A selection of three statements, with Run Selection and Copy Selection above it](/media/editor-selection-lens.webp)

## Run the whole script

- **Run All**, above the first line of a script with two or more statements.
- Right-click, **Run**: **Run All**, **Run from Here** or **Run to Here**.
- **PlumeSQL: Run All Statements** in the command palette.

To make Run always take the whole script when nothing is selected, turn on [`run.wholeScript`](../reference/settings/editor#run-wholescript).

A statement under [`@button`](../annotations/button) or [`@open`](../annotations/open) is not run with the script. It belongs to a [button](./row-buttons).

## What color says before you run

A thin bar beside a statement says what it changes:

| Bar | The statement |
|---|---|
| None | Only reads |
| Amber | Changes data |
| Violet | Changes objects |
| Red | `truncate`, or an `update` or `delete` with no `where` |
| Grey | `do`, `call` or `execute`, whose effect is not known before |

What PlumeSQL asks before a run on a protected connection is in [Safety](./safety).

## Statement by statement

A script runs one statement at a time, each in its own transaction, as psql runs a file. PlumeSQL adds no transaction around it, so `vacuum` or `create index concurrently` can stand in a script.

### When a statement fails

The run stops at the first error. The statements after it do not run. The ones before it are done and stay done.

To make it all or nothing, write the transaction yourself:

```sql
begin;
update film set rental_rate = rental_rate + 1 where rating = 'PG';
update film set rental_rate = rental_rate - 1 where rating = 'R';
commit;
```

When a statement between `begin` and `commit` fails, the run stops before the `commit`. The transaction stays open, and PostgreSQL takes no other statement in it until you roll back.

**Wrap in a transaction** and **Try it and roll back** in the [lightbulb](./refactoring#select-statements-first) write that around a selection. While a transaction is open, the toolbar shows **tx** and buttons to commit and roll back. See [Transactions](./transactions).

### Cancel

While a script runs, the Run button is a **Cancel** button. **PlumeSQL: Cancel Query** in the command palette does the same. PostgreSQL stops the running statement, and the rest does not run.

## Results and messages

- Each statement that returns rows has its own result, numbered in the order of the run. See [Results](./results).
- **Messages** lists what the server said: errors, warnings, notices from `raise notice`, and the number of rows changed.
- An error that points at a place in the text is underlined there. Click it in **Messages** to go to the line. [`run.markers`](../reference/settings/editor#run-markers) decides which messages are underlined.
- The status bar shows the last run, such as `245 rows in 18 ms`.

## Explain

Click **Explain** above the statement:

| Choice | What it does |
|---|---|
| **Explain** | The plan. The statement does not run. |
| **Explain Analyze** | Runs it and shows the plan with real times |
| **Explain Analyze, Verbose** | The same, with more detail |
| **Explain Analyze as JSON** | The same, as JSON |

An `insert`, `update`, `delete` or `merge` is rolled back after an analyze.

::: warning
A `select` that calls a function which writes, and an `execute`, run as they are. What they change is kept.
:::

See [Query plans](./query-plans).

## Values for a run

`$1`, `$name`, `{name}` and `:name` in a statement are asked for in a form. See [Run parameters](./parameters).

## One script on several databases

An [`@connection`](../annotations/connection) line between two statements starts a section. Its statements run on that connection, up to the next such line:

```sql
-- @connection staging
select count(*) from rental;

-- @connection postgres://app:${APP_PASSWORD}@127.0.0.1:5432/pagila
select count(*) from rental;
```

- The value is a connection's name or a URL. `${APP_PASSWORD}` is read from the workspace's `.env` files or from the environment.
- Every line is resolved before anything runs. If one does not resolve, nothing runs.
- Sections run in the order of the text. The run stops at the first section that fails, and what ran before stays.
- Each connection keeps its own session, with its own open transaction.
- Each result says which connection it is from.

The window shows the connection of the section the cursor is in.

## Include another file

[`@include`](../annotations/include) runs another `.sql` file where the line stands, as if its statements were written there:

```sql
-- @connection staging
-- @include checks/customers.sql $store=1

-- @connection local copy
-- @include checks/customers.sql $store=2
```

- The path is relative to the script. `~files/` starts at the workspace's folder and `~global/` at your **Global Files**.
- Values on the line go to that file's parameters only.
- The file is read on every run, with unsaved changes when it is open in a tab.
- `F12` on the path opens it. Results name the file and line they came from.
- Nothing runs when a file is missing, includes itself, names a connection, or has a parameter without a value.

## Rows for COPY

`copy ... from stdin` takes its rows from the script, up to a line with `\.`, as in a dump:

```sql
create temp table codes (code text, name text);

copy codes from stdin with (format csv);
a,First
b,Second
\.
```

## Limits

- `F5` can be another key. `Cmd+Enter` / `Ctrl+Enter` always works.
- psql's own commands, such as `\d`, are answered by the editor and are not sent to the server. See [psql](./psql).
- A file with thousands of statements, such as a dump, is better run with [Run SQL file](https://plumesql.com/extensions/run-sql-file/), which uses psql.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`run.keybinding`](../reference/settings/editor#run-keybinding) | `F5` | A second key for Run |
| [`run.wholeScript`](../reference/settings/editor#run-wholescript) | `off` | Run takes the whole script when nothing is selected |
| [`run.parameters`](../reference/settings/editor#run-parameters) | `on` | Asks for `$1`, `$name`, `{name}`, `:name` |
| [`run.markers`](../reference/settings/editor#run-markers) | `where they point` | Messages underlined in the script |
| [`editor.statementLensShow`](../reference/settings/toolbar-and-lenses#editor-statementlensshow) | `current` | Where the commands above a statement show |
| [`editor.statementLens`](../reference/settings/toolbar-and-lenses#editor-statementlens) | run, explain, ask, select, copy, extensions | Which commands it has |
| [`editor.fileLensShow`](../reference/settings/toolbar-and-lenses#editor-filelensshow) | `on` | **Run All** above the first line |
| [`editor.statementMarks`](../reference/settings/toolbar-and-lenses#editor-statementmarks) | `on` | The bars beside statements |

## Related

- [Transactions](./transactions) - commit, roll back, savepoints
- [Safety](./safety) - what is asked before a run
- [Run parameters](./parameters) - the form and saved answers
- [Results](./results) - the grid
- [Reports](./reports) - a script and its results on one page
