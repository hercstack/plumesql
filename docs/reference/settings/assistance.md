---
title: "Settings: Assistance"
description: "Every Assistance setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Assistance

21 settings, under **Settings > Assistance** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

## Completion

### Editor JSON, array and range operators {#editor-typeoperators}

`editor.typeOperators`

After a json, jsonb, array or range column the completion offers its type's operators, each with what it does and gives; after a run, the keys, paths and positions its last result holds.

- **Default:** `on`
- **Values:**
  - `on`: A column of such a type picked from the list opens its operators right behind the name, and so do Ctrl+Space and an operator's first character; `data->'` offers the keys.
  - `off`: No operators, keys or positions in the list, and a picked column opens nothing.
- **Scope:** global or workspace
- **Since:** 0.29.0

### Editor JSON in strings {#editor-jsonstrings}

`editor.jsonStrings`

Read a string that holds JSON as JSON: its keys, values and numbers in the JSON viewer's colors, and its braces and brackets matching in pairs.

- **Default:** `on`
- **Values:**
  - `on`: A string that opens with an object or a JSON array, '{"a": 1}', is colored as JSON and its braces match.
  - `off`: Every string is one color, JSON or not.
- **Scope:** global or workspace
- **Since:** 0.29.0

### Editor date picker {#editor-datepicker}

`editor.datePicker`

A calendar button behind a string that holds a date, a timestamp or a time, for the string under the caret: it opens the forms' date picker on the value and writes the pick back.

- **Default:** `on`
- **Values:**
  - `on`: '2026-01-01', '2026-01-01 10:30:00' and a range's bounds get the button when the caret is in them; the Quick Fix list and the context menu offer Pick a date too.
  - `off`: No button, no menu entry: a date in a string is text to type.
- **Scope:** global or workspace
- **Since:** 0.29.0

### Editor enum values {#editor-enumvalues}

`editor.enumValues`

Inside a string that goes to an enum column (compared with it, set to it, inserted into it, or cast to the enum), the completion lists the enum's labels in their order, read from the DDL snapshot.

- **Default:** `on`
- **Values:**
  - `on`: Typing the quote after `rating = ` lists G, PG, PG-13 ... ; Ctrl+Space inside the quotes does too.
  - `off`: No list: an enum label is text to type.
- **Scope:** global or workspace
- **Since:** 0.29.0

### Editor pick from a key's table {#editor-keypicker}

`editor.keyPicker`

A value for a column with a foreign key (or for its table's one primary key column), compared with it, set to it or inserted into it, can be picked from the table it comes from: the table opens in pick mode and Select writes the value into the script.

- **Default:** `on`
- **Values:**
  - `on`: Pick from customer… in the Quick Fix list, in the completion list at an empty spot (Ctrl+Space after `customer_id = `), and in the context menu.
  - `off`: No pick: a key is typed.
- **Scope:** global or workspace
- **Since:** 0.29.0

### FROM-first queries {#editor-fromfirst}

`editor.fromFirst`

Lets a SELECT be written in the order it runs, FROM first: `from customer c where c.active = 1 select c.first_name`. Completion knows the relations before the select list is typed, and the editor writes the statement in SQL's order when you type its `;`, run it or explain it.

- **Default:** `on`
- **Values:**
  - `on`: A query that starts with FROM, at the top or nested, is read in SQL's order and rewritten so on `;`, on Run and on Explain.
  - `off`: A statement that starts with FROM is what PostgreSQL reads: a syntax error.
- **Scope:** global or workspace
- **Since:** 0.29.0

The clauses may come in any order after FROM (`where`, `group by`, `select`, `order by`, `limit`); `from customer` alone becomes `select * from customer`. Wherever a query stands: a subquery at any depth, a WITH list's bodies, each branch of a UNION, and the query of an INSERT, a CREATE VIEW or TABLE ... AS, an EXPLAIN, a DECLARE or a PREPARE. A query that names a clause twice stays as written. The rewrite is one edit, so one Undo puts your order back. The server only ever sees SQL.

## Snippets

### Snippets {#editor-snippets}

`editor.snippets`

Named pieces of SQL a script writes from the completion list (type the prefix), from Insert Snippet… and around a selection (Surround With Snippet…), in VS Code's snippet format, so a VS Code snippet file pastes in unchanged. The global settings hold your own, the workspace's the team's.

- **Default:** `{}`
- **Scope:** global or workspace
- **Since:** 0.34.0

The two scopes add up: a workspace snippet replaces a global one of the same name, and the rest of both stay. A body takes `$1`, `${1:default}`, `${1|a,b|}`, `$0` and VS Code's variables (`$TM_SELECTED_TEXT`, `$CLIPBOARD`, `$CURRENT_DATE` ...); an entry with a `scope` that names no SQL language is left out. Example: `{"All": {"prefix": "all", "body": "select * from $1"}}`; a longer body is an array of lines. The list below adds, edits and deletes them, and the editor's menu (Snippets) saves a selection as one. A snippet only writes text; nothing runs until you run it.

### Snippets in the completion list {#editor-snippetsuggestions}

`editor.snippetSuggestions`

Where snippets stand in the completion list: yours, and the statement templates the completion writes itself (a function, a view, `with recursive` ...), as VS Code's setting of the same name places every snippet.

- **Default:** `inline`
- **Values:**
  - `inline`: Among the other offers, by how well each matches what was typed.
  - `top`: Above the other offers.
  - `bottom`: Below the other offers.
  - `none`: Neither yours nor the templates in the list: Insert Snippet… and Surround With Snippet… still reach yours.
- **Scope:** global or workspace
- **Since:** 0.34.0

## Hovers

### Editor hovers (all kinds) {#editor-hover}

`editor.hover`

Shows a hover card when the pointer rests on SQL: details of a database object, the PostgreSQL reference for a keyword or operator, and help for an annotation. This switch covers all of them; `editor.hoverObject` and `editor.hoverReference` turn off one kind at a time.

- **Default:** `on`
- **Values:**
  - `on`: A hover appears whenever the pointer rests on a word.
  - `off`: No hover appears under the pointer. Show Hover (`⌘K ⌘I`, `Ctrl+K Ctrl+I` elsewhere) still shows one at the cursor.
  - `onKeyboardModifier`: A hover appears only while you hold `⌘` (`Ctrl` elsewhere) as the pointer rests, as in VS Code.
- **Scope:** global or workspace
- **Since:** 0.21.0

Also switched from the eye icon on a hover, the Properties tab's Editor page and the command palette.

### Editor hover delay {#editor-hoverdelay}

`editor.hoverDelay`

How long the pointer rests on a word before its hover appears. If hovers get in your way, a longer delay is often better than turning them off.

- **Default:** `300 ms`
- **Values:** `300 ms`, `700 ms`, `1200 ms`
- **Scope:** global or workspace
- **Since:** 0.21.0

### Object hover (from the dictionary) {#editor-hoverobject}

`editor.hoverObject`

Hovers on the database objects your SQL names, such as tables, columns and functions, system catalogs included. The card shows what the object is, its comment, statistics and an excerpt of its DDL (a column's type, a routine's signature), with links to browse its rows, open its DDL or find it in the object tree.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Built from the connection's DDL snapshot, so no query is sent to the database. Off keeps keyword hovers and annotation help; `editor.hover` turns off every hover. Also switched from the Properties tab's Editor page and the command palette.

### Keyword and operator hover (PostgreSQL docs) {#editor-hoverreference}

`editor.hoverReference`

Hovers on SQL keywords and operators, from the PostgreSQL documentation for your server's version. On a keyword it names the command the statement runs, with the reference page's purpose and synopsis and a link to the page. An operator links to its family's page: JSON, array or range functions and operators.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

On a keyword, Peek Definition shows the full grammar, and Go to Definition opens the reference page. Off also stops every request to the PostgreSQL documentation. Keyword Peek and Go to Definition stop working. Hovers and completion details lose the reference text for system catalogs, builtins and extension members. The object tree loses the catalog column descriptions. The Documentation entries in the object tree's row menu and in a DDL header still work.

### Keyword and operator hovers left out {#editor-hoverhiddencommands}

`editor.hoverHiddenCommands`

The keyword and operator hovers you turned off one at a time with Don't Show for … in a hover's eye menu. Every other keyword and operator keeps its hover.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.27.0

A semicolon list of the names the hovers lead with, such as `SELECT; CREATE TABLE; JSON functions and operators`; case does not matter. Applies in every workspace. The Console entry written when you hide one has a Show again button.

### Object hovers left out by kind {#editor-hoverhiddenobjectkinds}

`editor.hoverHiddenObjectKinds`

The kinds of object whose hovers you turned off with Don't Show for … in a hover's eye menu, such as all tables or all columns. Every object of such a kind loses its hover, on every connection; other kinds keep theirs.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.27.0

A semicolon list of kinds, such as `table; column; function`. Applies in every workspace. The Console entry written when you hide one has a Show again button.

### Link preview in the documentation {#window-linkpreview}

`window.linkPreview`

A card with the start of the page or section a link leads to, when the pointer rests on a link in PostgreSQL's documentation, with the link's ways to open it. Off, a link shows its address as a tooltip; the keys still show the card for a focused link.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.36.0

The card reads the page from disk when it is there, else from www.postgresql.org once, as opening it would. Its eye button turns this off; the keys are `keyboard.linkPreview` (VS Code's Show Hover, `⌘K ⌘I` on macOS, `Ctrl+K Ctrl+I` elsewhere).

## Inlay hints

### Inlay hints {#editor-inlayhints}

`editor.inlayHints`

Shows small labels inside your SQL, as in VS Code: parameter names in a function call, column types in a select list, and a function's return type. This is the main switch: each kind also has its own, and shows only when both are on.

- **Default:** `off`
- **Values:** `off`, `on`
- **Scope:** global or workspace
- **Since:** 0.21.0

The hints come from the connection's DDL snapshot, without running anything. They show only in SQL you can edit, never in a DDL viewer. Formula parameter hints have only their own switch (`editor.inlayFormulaParameters`). Switch this on or off with `Alt+I` (the `keyboard.toggleInlayHints` shortcut), the Properties tab's Editor page or the command palette.

### Inlay hints maximum length {#editor-inlaymaximumlength}

`editor.inlayMaximumLength`

Maximum number of characters of hints on one line; the rest of that line's hints are cut with an ellipsis. 0 means no limit. The default, 43, matches VS Code.

- **Default:** `43`
- **Scope:** global or workspace
- **Since:** 0.21.0

### Parameter name hints {#editor-inlayparameternames}

`editor.inlayParameterNames`

Shows the parameter name before a plain value passed to a function or procedure: `film_in_stock(p_film_id: 1, p_store_id: 2)`. Needs `editor.inlayHints` on.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Numbers, strings, parameter placeholders and NULL get a name. Columns, expressions and named arguments (`name => value`) do not. When the function's overloads use different names at that spot, none is shown.

### Column type hints {#editor-inlaycolumntypes}

`editor.inlayColumnTypes`

Shows the declared type after each plain column in a SELECT list: `f.title: character varying(255)`. Needs `editor.inlayHints` on.

- **Default:** `off`
- **Values:** `off`, `on`
- **Scope:** global or workspace
- **Since:** 0.21.0

Expressions, function calls and `*` get none. A column written without a table prefix gets a type only when exactly one table or view in the statement has it.

### Formula parameter hints {#editor-inlayformulaparameters}

`editor.inlayFormulaParameters`

Shows what a `-- @format` or `-- @computed` formula can read, right after its `=`: `value, row, prevRow, ctx, fmt ⇒`. Hover the hint to see what each name holds.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.26.2

Only a label: the formula's text does not change. It has its own switch alone and shows even while `editor.inlayHints` is off.

### Return type hints {#editor-inlayreturntypes}

`editor.inlayReturnTypes`

Show a routine's declared return type after each call to it (`now(): timestamp with time zone`).

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0
