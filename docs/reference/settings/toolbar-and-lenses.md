---
title: "Settings: Toolbar and Lenses"
description: "Every Toolbar and Lenses setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Toolbar and Lenses

14 settings, under **Settings > Toolbar and Lenses** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

## Lens and gutter

### Statement marks (what a command changes) {#editor-statementmarks}

`editor.statementMarks`

Shows a thin colored bar beside each statement that changes something, so you see what it would do before you run it.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Violet: a change to objects (DDL). Amber: a change to data. Red: a dangerous change, which is a `TRUNCATE`, or an `UPDATE` or `DELETE` with no `WHERE` of its own. Grey: `DO`, `CALL` or `EXECUTE`, whose effect cannot be seen in advance. A statement that only reads gets no bar. Hover a bar to see what it found. Also switched from the Properties tab's Editor page and the command palette.

### Statement lens {#editor-statementlensshow}

`editor.statementLensShow`

A statement's commands in a SQL tab you can edit, such as Run, Explain, Select and Copy, ending with a cog for their settings:

- **Default:** `current`
- **Values:**
  - `on`: A row of its own above every statement. Each takes a line.
  - `current`: Only for the statement the cursor is in and the one under the mouse, in the empty line or comment right above it, otherwise after its first line. They take no line of their own, so nothing moves. Where they do not fit a small mark stands in for them, and they open when the mouse goes to it.
  - `hover`: The same, only for the statement under the mouse.
  - `off`: None.
- **Scope:** global or workspace
- **Since:** 0.21.0

Which commands it holds is set by `editor.statementLens`. A script larger than `editor.largeScriptSize` pauses the lens (`editor.largeScriptPauses`). Also chosen on the Properties tab's Editor page, in the lens menu and on the Welcome page; the command palette switches it on and off.

### File lens {#editor-filelensshow}

`editor.fileLensShow`

Shows Run All and Select All above the first line of a SQL tab you can edit, when it holds two or more statements.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.26.0

Run All selects the whole text and runs every statement in turn, as psql runs a file. It asks for confirmation wherever any other run would. Its label counts the statements, and apart from them the buttons (-- @button, -- @open), which a run skips. When the first statement starts on line 1, Run All and Select All join the start of that statement's lens row. Also switched from the lens menu, the Properties tab's Editor page and the command palette (Toggle Editor Setting…, then File Lens).

### Statement lens commands {#editor-statementlens}

`editor.statementLens`

Which commands the statement lens shows above each statement, as a semicolon-separated list in display order:

- **Default:** `run;gap;explain;ask;gap;select;copy;extensions`
- **Values:**
  - `run`: Runs the statement, or the selection when one touches it.
  - `explain`: A menu of EXPLAIN variants, only on statements EXPLAIN accepts: a query, `INSERT`, `UPDATE`, `DELETE`, `MERGE`, `CREATE TABLE AS`, `CREATE MATERIALIZED VIEW`, `EXECUTE` or `DECLARE`. The Explain Analyze variants roll back a statement that writes.
  - `ask`: Named after your AI tool, such as Ask Claude Code. A menu of questions for your AI tool about the statement, such as Fix This Error, Explain and Make It Faster. A question is written into the prompt box under the tool, and you send it. A tool that is not running is started first. Only while an AI tool is set up on the AI page, and not on a connection hidden from AI tools.
  - `select`: Selects the statement.
  - `copy`: Copies the statement.
  - `format`: Formats only this statement, or every statement a selection touches, first asking how while `format.ask` is on.
  - `refactor`: Lists the statement's refactors and fixes.
  - `extensions`: The grid extensions that apply to the statement: one item, `⧉ Extensions (3) ▾`, its tooltip naming each; its menu has a section for each extension (its name opens it) and Add Extension… at its end.
  - `gap`: A small space between groups of commands.
- **Scope:** global or workspace
- **Since:** 0.21.0

An empty list hides the statement lens. A command the gutter shows beside a statement is left out of its lens (`editor.statementGutter`). The cog at the end of the lens edits this list.

### Selection lens commands {#editor-selectionlens}

`editor.selectionLens`

Which commands the lens of a selection across two or more statements shows, as a semicolon-separated list in display order. It takes the place of the first selected statement's lens, and the lenses of the other selected statements are empty while the selection lasts:

- **Default:** `run;copy`
- **Values:**
  - `run`: Run Selection: runs exactly the selection, as the toolbar's Run does. Its label counts the statements.
  - `copy`: Copy Selection: copies the selection.
- **Scope:** global or workspace
- **Since:** 0.34.0

An empty list hides the selection lens: each selected statement keeps its own lens. It shows wherever the statement lens shows (`editor.statementLensShow`), as a row or at the cursor and under the mouse. Run Selection is left out while the gutter shows Run beside the selection (`editor.statementGutter`). Also set from the lens cog's menu (Selection Lens), the Properties tab's Editor page and the command palette (Toggle Editor Setting…, then Selection Lens, which turns it off or back to both).

### Extensions left out of the lens {#editor-lenshiddenextensions}

`editor.lensHiddenExtensions`

Grid extensions left out of the statement lens, as a semicolon list of their ids. They still apply to your queries; they only lose their lens item.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.26.0

Don't Show in the Lens, in an extension item's menu, adds one here. To bring one back, use Show Again on its Console entry or in the lens cog's menu (Extensions in the Lens). Hovering the statement's underlined first word still names a hidden extension.

### Gutter buttons {#editor-statementgutter}

`editor.statementGutter`

Buttons in the gutter beside each statement, one per line, each command at most once. Written as a semicolon-separated list: the first entry stands on the statement's first line of code, the second on the line below it, and so on:

- **Default:** `refactor;format`
- **Values:**
  - `refactor`: The lightbulb: the statement's refactors and fixes, the same list as `⌘.` or `Ctrl+.`. It turns red while the statement has a problem. A statement with nothing to list has no lightbulb, and the next button stands in its place.
  - `run`: Runs the statement, or the selection when one touches it, colored like the statement marks.
  - `explain`: A menu of EXPLAIN variants, on statements EXPLAIN accepts. A selection touching the statement is explained instead when it is one statement EXPLAIN accepts.
  - `select`: Selects the statement.
  - `copy`: Copies the statement.
  - `format`: Formats the statement, or every statement a selection touches. Right-click it for the other ways to format.
  - `none`: Leaves its line empty, as in `refactor;none;format`.
- **Scope:** global or workspace
- **Since:** 0.23.0

There are six commands, so a statement has up to six buttons. A statement shows only the buttons of the lines it has from its first line of code on. A selection across statements has its own buttons on its first line of code, in place of theirs: the lightbulb, Run and Format. A command in the gutter is left out of that statement's lens. With `refactor` anywhere in the list, the floating lightbulb (`editor.lightbulb`) is off. Right-click any other button for the EXPLAIN variants, on statements EXPLAIN accepts. Where the buttons show is `editor.statementGutterShow`: beside every statement, or only beside the one at the cursor and the one under the mouse. Also set on the Properties tab's Editor page (Gutter buttons) and in the lens cog's menu.

### Gutter buttons show {#editor-statementguttershow}

`editor.statementGutterShow`

Where the gutter buttons (`editor.statementGutter`) appear.

- **Default:** `current`
- **Values:**
  - `current`: Beside the statement the cursor is in and the one under the mouse, so they are there to click without filling the gutter.
  - `always`: Beside every statement.
- **Scope:** global or workspace
- **Since:** 0.24.0

A button that warns shows on every statement either way: the lightbulb of a statement with a problem, and the Run button of a dangerous statement. Also on the Properties tab's Editor page, and in its Gutter buttons menu as On Every Statement.

### Editor lightbulb {#editor-lightbulb}

`editor.lightbulb`

Shows a small lightbulb near the cursor when there is a quick fix or a refactor for the code there. Click it for the list. When off, only the bulb is hidden: `⌘.` (`Ctrl+.` on Windows and Linux) still opens the list.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Used only while no gutter button is the lightbulb. With `refactor` in `editor.statementGutter`, the gutter has the bulb and this one stays off. The bulb never covers your code. It takes a free spot nearby, or the gutter, where a gutter button makes room for it. Also on the Properties tab's Editor page, and in its Gutter buttons menu as Floating Lightbulb.

## Toolbar

### Toolbar buttons {#editor-toolbarbuttons}

`editor.toolbarButtons`

Which tools stand as buttons on the editor toolbar. Easiest to change on the toolbar: right-click the bar for whole groups, or a group for its single buttons. Written as a semicolon-separated list of these ids:

- **Default:** `md-heading;md-bold;md-italic;md-strike;md-code;md-link;md-bullet;md-numbered;md-task;md-quote;md-codeblock;select-stmt;select-stmt-prev;select-stmt-next;comment-line;comment-block;format-selection;gridjs-format;json-format;json-format-short;json-format-compact;json-format-sorted;save;undo;redo;cut;copy;paste;find;replace`
- **Values:**
  - `md-heading`: Markdown heading, a level deeper on each click.
  - `md-bold`: Markdown bold.
  - `md-italic`: Markdown italic.
  - `md-strike`: Markdown strikethrough.
  - `md-code`: Markdown inline code.
  - `md-link`: Markdown link.
  - `md-bullet`: Markdown bulleted list.
  - `md-numbered`: Markdown numbered list.
  - `md-task`: Markdown task list.
  - `md-quote`: Markdown quote.
  - `md-codeblock`: Markdown code block.
  - `select-stmt`: Select Command: the statement at the cursor.
  - `select-stmt-prev`: Select Previous Command.
  - `select-stmt-next`: Select Next Command.
  - `select-all`: Select All. Not in the default list.
  - `select-line`: Select Line. Not in the default list.
  - `select-bracket`: Select to Bracket. Not in the default list.
  - `comment-line`: Toggle Line Comment.
  - `comment-block`: Toggle Block Comment.
  - `json-format`: Format JSON, indented by `editor.jsonIndent`.
  - `json-format-short`: Format JSON, keeping short objects and arrays on one line.
  - `json-format-compact`: Put the whole JSON document on one line.
  - `json-format-sorted`: Format JSON with the object keys sorted.
  - `gridjs-format`: Format an extension's JavaScript file.
  - `format-selection`: Format the selected SQL.
  - `save`: Save.
  - `undo`: Undo.
  - `redo`: Redo.
  - `cut`: Cut.
  - `copy`: Copy.
  - `paste`: Paste.
  - `find`: Find.
  - `replace`: Replace.
- **Scope:** global or workspace
- **Since:** 0.21.0

Buttons keep the toolbar's order, whatever the order of the list. A button shows only where it applies, such as the Markdown tools in a Markdown file's source. A tool left out of the list waits in the `...` menu. An empty list leaves only that menu. Run and the connection readout always show. The toolbar saves this for the workspace when one is open, otherwise globally.

### Toolbar group sides {#editor-toolbarlayout}

`editor.toolbarLayout`

Which side of the editor toolbar each tool group sits on, and in what order. Easiest to change on the toolbar: drag a group by its grip and drop it where the caret shows. Written as a `left:` and a `right:` part, each a comma-separated list of these group ids:

- **Default:** `left:markdown,selection,comments,file,clipboard;right:search`
- **Values:**
  - `markdown`: Markdown tools.
  - `diagram-pointer`: A diagram's pointer tools: Hand, Select and Select by.
  - `selection`: Selection tools.
  - `comments`: Line and block comment toggles.
  - `format`: Formatting.
  - `file`: Save, Undo and Redo, on a diagram too.
  - `diagram-objects`: A diagram's Add Objects, Add Note, Add Text, Add Area and Remove from Diagram.
  - `diagram-tracing`: A diagram's Trace: Highlight, Focus and what it follows.
  - `diagram-view`: A diagram's fit and zoom.
  - `diagram-arrange`: A diagram's Auto Layout, Layout Method, Align, Bring to Front, Send to Back, Lock, Snap to Grid and Show Grid.
  - `diagram-show`: A diagram's relation and dependency lines, line jumps, notes, Minimap and Display Properties.
  - `diagram-export`: A diagram's Copy Diagram and Save Diagram, each with its format.
  - `clipboard`: Cut, Copy and Paste; on a diagram its objects' and notes', with Duplicate.
  - `search`: Find and Replace; Find on a diagram too.
- **Scope:** global or workspace
- **Since:** 0.21.0

Example: `left:markdown,selection;right:search`. You can also right-click a group and choose Move to the Left Side or Move to the Right Side. A group missing from the list still shows, right after the group that usually comes before it. Saved globally, so the toolbar looks the same in every workspace. Restore Default Layout in the toolbar's menu resets it, together with the buttons and the floating groups.

### Large toolbar buttons {#editor-toolbarlargebuttons}

`editor.toolbarLargeButtons`

Larger toolbar buttons and icons, on the bar and on floating groups, for easier reading and clicking. Also in the toolbar's right-click menu.

- **Default:** `off`
- **Values:** `off`, `on`
- **Scope:** global or workspace
- **Since:** 0.21.0

### Floating toolbar groups {#editor-toolbarfloats}

`editor.toolbarFloats`

The tool groups you dragged off the editor toolbar to float over the editor, and where each one sits. To dock a group again, drag it back onto the bar, press Enter on its grip, or choose Dock All Toolbars from the toolbar's right-click menu.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.21.0

Written as a semicolon list of `group@x,y`, in pixels from the window's top left corner, such as `search@900,80`. Saved globally, so the floating groups are the same in every workspace and file. Empty means every group is docked.

### Wrap toolbar on narrow widths {#editor-toolbarwrap}

`editor.toolbarWrap`

When the editor toolbar is too narrow for its buttons, wraps them onto a second row. Off keeps a single row, where the right side's groups can cover the left side's.

- **Default:** `off`
- **Values:** `off`, `on`
- **Scope:** global or workspace
- **Since:** 0.21.0

Run and the connection readout always show. Also in the toolbar's right-click menu.
