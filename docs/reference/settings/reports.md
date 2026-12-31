---
title: "Settings: Reports"
description: "Every Reports setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Reports

8 settings, under **Settings > Reports** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

## The report in PlumeSQL

### A report's SQL blocks {#reports-sqlblocks}

`reports.sqlBlocks`

Whether a report opens with the SQL of its statements hidden behind each block's toggle, or shown.

- **Default:** `hidden`
- **Values:** `hidden`, `shown`
- **Scope:** global or workspace
- **Since:** 0.35.0

Each block's toggle, and Unfold or Fold Every SQL Block in the report's right-click menu, change it for the report in front.

### A statement's refresh button {#reports-statementrefresh}

`reports.statementRefresh`

Shows, on the line of each SQL block of a report that reads, the button that runs that statement alone again, read-only, and writes its result.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.35.0

Off, the same is in the report's right-click menu: Refresh This Statement's Result.

### A statement's button to the script {#reports-statementsource}

`reports.statementSource`

Shows, on the line of each SQL block of a report, the button that opens the script with that statement selected.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.35.0

Off, the same is in the report's right-click menu: Go to Statement in the Script.

## The text, from the script

### The script's annotations in a report {#reports-scriptannotations}

`reports.scriptAnnotations`

How a report says an annotation that is about the script, such as `-- @connection prod`: `line` writes it in words where it stands (Connection is set to `prod` by an annotation in the script.), `code` keeps the line itself as SQL, `off` leaves it out.

- **Default:** `line`
- **Values:** `line`, `code`, `off`
- **Scope:** global or workspace
- **Since:** 0.35.0

A statement's own annotations, which shape its result (`@extension`, `@inputs`, `@format`, `@computed`, `@hide`), stay in its SQL block whatever this says. It applies from the report's next update.

### Update a report when its script is saved {#reports-updateonsave}

`reports.updateOnSave`

Rewrites a report's text from its script each time the script is saved, by hand or by auto save. Nothing is run: results already read stay under the statements that did not change, and a changed statement says it was not run yet.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.35.0

Off, the report keeps its text until Update from the Script (its header and its menu), or until its results are refreshed, which writes the report whole.

## The results, from the database

### Characters in a cell of a report's table {#reports-maxcellchars}

`reports.maxCellChars`

The most characters of one value a report writes into a table, from 10 to 5000; a longer value is cut and ends in an ellipsis. A binary value is never written: its cell says binary and its size. It applies from the next refresh of the results.

- **Default:** `200`
- **Scope:** global or workspace
- **Since:** 0.35.0

### Refresh a report's results when it is shown {#reports-refreshonshow}

`reports.refreshOnShow`

Runs a report's statements that read, each on a read-only connection, when its tab comes in front: the first time after PlumeSQL starts, every time, or never.

- **Default:** `first`
- **Values:** `first`, `always`, `off`
- **Scope:** global or workspace
- **Since:** 0.35.0

The report in front when PlumeSQL starts counts as shown: it is refreshed at the start unless this is off. Refresh Results in its header runs it at any time.

### Rows in a report's table {#reports-maxrows}

`reports.maxRows`

The most rows of a result a report writes as a table, from 1 to 1000. A result with more says so under its table. It applies from the next refresh of the results.

- **Default:** `50`
- **Scope:** global or workspace
- **Since:** 0.35.0
