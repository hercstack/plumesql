---
title: "Settings: Outline"
description: "Every Outline setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Outline

7 settings, under **Settings > Outline** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

### Click on an object {#outline-click}

`outline.click`

What a click on an object row of the Outline does: a table, a function or another object a statement reads or writes.

- **Default:** `find`
- **Values:**
  - `find`: Selects where the object stands in the script.
  - `data`: Browses its rows, or opens its DDL when it has none.
  - `ddl`: Opens its DDL.
  - `nothing`: Only selects the row.
- **Scope:** global or workspace
- **Since:** 0.22.0

A statement's own row always goes to the statement. Enter does what a click does. When a click browses rows and a double click does something else, the click waits a moment for a possible second click. Also in the row's right-click menu, under On Click.

### Double click on an object {#outline-dblclick}

`outline.dblclick`

What a double click on an object row of the Outline does.

- **Default:** `ddl`
- **Values:**
  - `ddl`: Opens its DDL.
  - `data`: Browses its rows, or opens its DDL when it has none.
  - `find`: Selects where the object stands in the script.
  - `nothing`: Nothing.
- **Scope:** global or workspace
- **Since:** 0.22.0

Space does what a double click does. Also in the row's right-click menu, under On Double-Click.

### Refactors in the Outline {#outline-refactors}

`outline.refactors`

How a statement's refactors (the lightbulb's list) show in the Outline.

- **Default:** `bulb`
- **Values:**
  - `bulb`: A small lightbulb at the end of the statement's row, on the row under the mouse and the selected one. Click it, or press ⌘. (Ctrl+. elsewhere) on the row, to list them.
  - `nodes`: Listed under the statement when its row is expanded, in a Refactorings group; a click applies one. ⌘. (Ctrl+. elsewhere) on the row expands it.
  - `off`: None in the Outline. The editor's lightbulb and ⌘. still offer them.
- **Scope:** global or workspace
- **Since:** 0.24.0

Also in the Outline menu and in a statement's right-click menu, under Refactors.

### Format in the Outline {#outline-format}

`outline.format`

How a statement's format variants (Default, Compact, Expanded and the rest, your own `format.variants` included) show in the Outline. Each formats that statement alone.

- **Default:** `button`
- **Values:**
  - `button`: A small Format button at the end of the statement's row, on the row under the mouse and the selected one. Click it, or press ⇧⌥F (Shift+Alt+F elsewhere) on the row, to list them.
  - `nodes`: Listed under the statement when its row is expanded, in a Format group. ⇧⌥F (Shift+Alt+F elsewhere) on the row expands it.
  - `off`: None in the Outline.
- **Scope:** global or workspace
- **Since:** 0.24.0

Also in the Outline menu and in a statement's right-click menu, under Format.

### Automatic expand {#outline-autoexpand}

`outline.autoExpand`

As the cursor moves, expands the statement under it in the Outline, with its CTEs and objects, and collapses the others. When off, you expand and collapse rows yourself.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Also the button in the Outline header, next to the up and down arrows, and Automatic Expand in the Outline menu.

### Tags {#outline-tags}

`outline.tags`

Shows an object's and a column's tags (the `@key: value` lines at the end of its comment) as chips after its name in the Outline, each key in its color (`tags.keys`). A pending comment's are shown as they will be, the chips' borders dashed. When off, the comment is still in the row's tooltip.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.34.0

Also Tags in the Outline menu.

### Descriptions {#outline-descriptions}

`outline.descriptions`

Under the Properties tab, a panel saying what the property under the mouse or in focus means and what changing it does.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.31.0

Also Show Descriptions in the Properties tab menu.
