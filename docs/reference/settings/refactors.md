---
title: "Settings: Refactors"
description: "Every Refactors setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Refactors

8 settings, under **Settings > Refactors** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

### Refactors offered {#editor-refactorsoff}

`editor.refactorsOff`

Choose which refactors the lightbulb and the editor's Refactorings menu offer, PlumeSQL's own and those of your refactor extensions. Uncheck one to stop offering it.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.23.0

In settings.json this is the list of refactors turned off, their ids separated by semicolons (`add-limit; inline-cte`). A refactor extension's refactor is written `<extension id>/<refactor id>`.

### Extensions not suggested {#editor-extensionsuggestionsoff}

`editor.extensionSuggestionsOff`

Extensions the lightbulb no longer suggests, whether to install one from the Marketplace or to use an installed one on a query. Answering Don't suggest it again, when a suggestion asks to install an extension, adds it here.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.24.0

The Console entry for that answer has Suggest again. Stored as extension ids separated by semicolons (`window-refactors; statistics-refactors`). To stop every suggestion, uncheck Use an extension on this query above.

### Group an extension's offers {#editor-refactorgroupextensions}

`editor.refactorGroupExtensions`

How the lightbulb and the editor's Refactorings menu list the refactors of an extension that has two or more for a statement.

- **Default:** `on`
- **Values:**
  - `on`: One row for the extension (Window function (7)) in the Extensions group, with its refactors in a submenu, in the lightbulb and in the menu alike. A single one stays in the list.
  - `off`: Every refactor of every extension in the list itself, in the Extensions group.
- **Scope:** global or workspace
- **Since:** 0.29.0

### Extensions' options {#editor-refactoroptions}

`editor.refactorOptions`

The options that refactor and model extensions declare. Set them under each extension's refactors in the list above, under its lenses in Extensions ▸ Lenses shown, or on the extension's page.

- **Default:** `{}`
- **Scope:** global or workspace
- **Since:** 0.24.0

A workspace value wins over the global one, and an option set nowhere keeps the extension's default. In settings.json it is an object keyed `<extension id>/<option key>`.

### LIMIT the refactor adds {#editor-refactorlimit}

`editor.refactorLimit`

How many rows Add LIMIT writes (`limit 100`).

- **Default:** `100`
- **Scope:** global or workspace
- **Since:** 0.23.0

### Alias of a joined table {#editor-refactorjoinalias}

`editor.refactorJoinAlias`

The alias PlumeSQL gives a table it joins for you: Join a related table, Join through a foreign key column, and the join and `exists` suggestions in completion.

- **Default:** `initials`
- **Values:**
  - `initials`: The table's initials: `customer_orders` gets `co`.
  - `table`: The table's name: `customer_orders` gets `customer_orders`.
  - `none`: No alias: the table's own name qualifies its columns.
- **Scope:** global or workspace
- **Since:** 0.23.0

An alias the query already uses gets a number (`co2`). With `none`, a table whose name the query already uses still gets an alias.

### Where a written query goes {#editor-refactorqueryplace}

`editor.refactorQueryPlace`

Where a refactor puts a new query it writes for you: Count the rows, Count by a column's values, Preview the rows a change touches, and the refactor extensions that follow this setting.

- **Default:** `above`
- **Values:**
  - `above`: Above the statement, in the same file.
  - `tab`: In a new unsaved tab, leaving the file as it is.
- **Scope:** global or workspace
- **Since:** 0.23.0

### Parameter style {#editor-refactorparamstyle}

`editor.refactorParamStyle`

How Extract value into a parameter and Add WHERE by the primary key write a run parameter: `$name` or `:name` (both are asked when the query runs).

- **Default:** `$name`
- **Values:** `$name`, `:name`
- **Scope:** global or workspace
- **Since:** 0.23.0
