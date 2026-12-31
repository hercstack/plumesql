---
title: "Settings: Editor"
description: "Every Editor setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Editor

28 settings, under **Settings > Editor** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

## Run

### Run keybinding {#run-keybinding}

`run.keybinding`

Keyboard shortcut that runs the query in the active tab, same as the Run button. Ctrl+Enter (Cmd+Enter on macOS) always works in the editor as well.

- **Default:** `F5`
- **Scope:** global or workspace
- **Since:** 0.17.0

### Run without a selection {#run-wholescript}

`run.wholeScript`

What Run does when nothing is selected. When off, the first press selects the statement at the cursor and the second press runs it, so you always see what will run. When on, Run executes the whole script at once.

- **Default:** `off`
- **Values:** `off`, `on`
- **Scope:** global or workspace
- **Since:** 0.20.0

A selection always runs exactly as selected. To run everything while this is off, press Select All first, or use Run All in the file lens.

### Run parameters {#run-parameters}

`run.parameters`

Lets a run fill in placeholders such as `$1`, `$name`, `{name}` or psql's `:name`. A form asks for the values, and they are sent as bound parameters, never pasted into the SQL.

- **Default:** `on`
- **Values:**
  - `on`: Every style: `$1`, `$name`, `{name}`, and psql's `:name`, `:'name'` and `:"name"`.
  - `without the colon style`: Only `$1`, `$name` and `{name}`. psql's colon forms stay plain text, since a colon appears in ordinary SQL more often.
  - `off`: No placeholders: the script runs exactly as written.
- **Scope:** global or workspace
- **Since:** 0.21.0

psql's `:"name"` stands for an identifier, so its value goes into the SQL quoted instead of being bound. The form remembers each tab's last values. The editor does not mark a placeholder as an error.

### Run messages in the editor {#run-markers}

`run.markers`

Which of a run's errors, warnings and notices also underline the script, beside their rows in the Messages tab.

- **Default:** `where they point`
- **Values:**
  - `where they point`: A message that points at the text (a syntax error, a column that does not exist, a line of a DO block), or one whose statement has a fix for it (IF NOT EXISTS). A duplicate key or a deadlock leaves the code unmarked: the data failed, not the text.
  - `every message`: Every message underlines its statement, pointing at the text or not.
  - `off`: None: the messages are in the Messages tab alone.
- **Scope:** global or workspace
- **Since:** 0.29.0

An underline goes when you edit its statement, or with the next run.

## JSON

### JSON format indent {#editor-jsonindent}

`editor.jsonIndent`

How far each level is indented when PlumeSQL formats JSON: in a `.json` file, in a value opened from the results grid, and in the field editor.

- **Default:** `2`
- **Values:**
  - `2`: Two spaces per level.
  - `4`: Four spaces per level.
  - `tab`: One tab per level.
- **Scope:** global or workspace
- **Since:** 0.21.0

Formatting changes only whitespace: numbers and escapes stay exactly as written.

## Text

### Editor font size {#editor-fontsize}

`editor.fontSize`

Font size of the SQL editor, in pixels.

- **Default:** `13`
- **Scope:** global or workspace
- **Since:** 0.19.0

### Editor font family {#editor-fontfamily}

`editor.fontFamily`

The font of the editor, also used for the terminal and for code shown elsewhere in the app. Pick one of the fonts installed on this computer, or type a CSS font list such as `JetBrains Mono, monospace`.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.21.0

Empty uses the color theme's code font, which is the system's monospace font unless the theme names one. In the picker, monospaced fonts come first and your favorites are starred at the top. The results grid has its own font, `results.fontFamily`.

### Editor font ligatures {#editor-fontligatures}

`editor.fontLigatures`

Let the font join `->`, `<=`, `!=` and similar pairs into ligatures, if it has them. When off, each character is drawn on its own.

- **Default:** `off`
- **Values:** `off`, `on`
- **Scope:** global or workspace
- **Since:** 0.21.0

### Editor line height {#editor-lineheight}

`editor.lineHeight`

Height of a line in pixels; 0 lets the font size decide.

- **Default:** `0`
- **Scope:** global or workspace
- **Since:** 0.21.0

### Editor tab size {#editor-tabsize}

`editor.tabSize`

Number of columns one indentation level occupies.

- **Default:** `2`
- **Scope:** global or workspace
- **Since:** 0.19.0

### Editor indentation {#editor-indentusing}

`editor.indentUsing`

Whether pressing Tab inserts spaces or a tab character.

- **Default:** `spaces`
- **Values:** `spaces`, `tabs`
- **Scope:** global or workspace
- **Since:** 0.19.0

### Editor whitespace rendering {#editor-renderwhitespace}

`editor.renderWhitespace`

Shows spaces and tabs as faint marks, so you can see indentation and stray whitespace.

- **Default:** `all`
- **Values:**
  - `all`: Every space and tab.
  - `boundary`: All whitespace except a single space between two words.
  - `selection`: Only inside the selected text.
  - `trailing`: Only at the end of a line.
  - `none`: No whitespace is shown.
- **Scope:** global or workspace
- **Since:** 0.19.0

The toolbar's right-click menu offers every value; the command palette's toggle (Toggle Editor Setting…) switches between `all` and `none`.

### Editor word wrap {#editor-wordwrap}

`editor.wordWrap`

Wrap long lines at the edge of the editor instead of scrolling horizontally. Also on the Properties tab's Editor page and in the command palette.

- **Default:** `off`
- **Values:** `off`, `on`
- **Scope:** global or workspace
- **Since:** 0.19.0

## Display

### Editor line numbers {#editor-linenumbers}

`editor.lineNumbers`

Which numbers the gutter shows beside each line.

- **Default:** `both`
- **Values:**
  - `on`: The script's line numbers.
  - `relative`: Each line's distance from the cursor's line.
  - `statement`: Each statement counts its own lines from 1, from its first line of code, matching `LINE n` in PostgreSQL's error messages. Lines between statements and the comment above a statement get no number.
  - `both`: Script and statement numbers side by side (`7·3`). A script with a single statement shows only script numbers.
  - `off`: No line numbers.
- **Scope:** global or workspace
- **Since:** 0.19.0

A file that is not SQL shows script numbers instead of statement numbers. So does a large script while statement numbers are paused for it (`editor.largeScriptPauses`). The toolbar's right-click menu offers every value. The command palette's Toggle Editor Setting… switches only between `on` and `off`.

### Editor minimap {#editor-minimap}

`editor.minimap`

The code overview strip on the right edge of the editor. Also on the Properties tab's Editor page and in the command palette.

- **Default:** `off`
- **Values:** `off`, `on`
- **Scope:** global or workspace
- **Since:** 0.19.0

### Editor smooth scrolling {#editor-smoothscrolling}

`editor.smoothScrolling`

Animate the editor scroll instead of jumping.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.19.0

### Editor sticky scroll {#editor-stickyscroll}

`editor.stickyScroll`

Keeps the first line of the statement you are scrolling through pinned at the top of the editor, so in a long INSERT or CREATE you still see where you are. The opening lines of its CTEs, subqueries and blocks pin below it, up to five lines.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

A folder opened as one document from the Objects tab always pins the header of the object you are in, whatever this says.

### Editor current line highlight {#editor-renderlinehighlight}

`editor.renderLineHighlight`

How the line the cursor is on stands out.

- **Default:** `all`
- **Values:**
  - `all`: The line is highlighted, and its number in the gutter too.
  - `line`: Only the line is highlighted.
  - `gutter`: Only the line's number in the gutter is highlighted.
  - `none`: No highlight.
- **Scope:** global or workspace
- **Since:** 0.21.0

### Editor occurrences highlight {#editor-occurrenceshighlight}

`editor.occurrencesHighlight`

Highlight the other occurrences of the word under the cursor, as VS Code does.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

### Editor bracket pair colors {#editor-bracketpaircolorization}

`editor.bracketPairColorization`

Color matching parentheses in pairs, to make nesting easier to follow.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

### Editor indent guides {#editor-indentguides}

`editor.indentGuides`

Draw the thin vertical guides that follow indentation.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

### Editor cursor style {#editor-cursorstyle}

`editor.cursorStyle`

The shape of the text cursor in the editor.

- **Default:** `line`
- **Values:**
  - `line`: A vertical bar between characters.
  - `block`: A filled box over the character.
  - `underline`: A line under the character.
  - `line-thin`: A thinner vertical bar.
  - `block-outline`: An empty box around the character.
  - `underline-thin`: A thinner line under the character.
- **Scope:** global or workspace
- **Since:** 0.21.0

### Editor cursor blinking {#editor-cursorblinking}

`editor.cursorBlinking`

How the text cursor blinks.

- **Default:** `blink`
- **Values:**
  - `blink`: Turns on and off.
  - `smooth`: Fades in and out.
  - `phase`: Fades in and out more slowly.
  - `expand`: Shrinks to nothing and grows back.
  - `solid`: Never blinks.
- **Scope:** global or workspace
- **Since:** 0.21.0

## Large scripts

### Large script threshold {#editor-largescriptsize}

`editor.largeScriptSize`

Above this size, in kilobytes, a script pauses the editor features listed in `editor.largeScriptPauses`, so a dump with thousands of statements stays smooth to edit. A strip above the editor says what is paused, and its Enable anyway turns everything back on for that tab until it is reopened. `0` never pauses anything.

- **Default:** `512`
- **Scope:** global or workspace
- **Since:** 0.21.0

Above the same size, the missing semicolon, alias and NULL comparison checks pause too, whatever the list says (Enable anyway brings them back). A run's messages are then listed in Messages but not marked in the script, and a JSON file or a JSON literal in SQL is not checked for errors.

### Paused services {#editor-largescriptpauses}

`editor.largeScriptPauses`

Which editor features a large script pauses (see `editor.largeScriptSize`). Easiest to change from Choose… on the strip above a large script.

- **Default:** `lens;marks;folding;dual-numbers;parse`
- **Scope:** global or workspace
- **Since:** 0.21.0

A semicolon list of: `lens`, the statement lens above each statement; `marks`, the statement marks beside the gutter; `folding`, all code folding; `dual-numbers`, the statement line numbers (the script's own numbers stay); `parse`, the dynamic parser and the checks of routine bodies.

## Compare

### Comparison layout {#compare-layout}

`compare.layout`

How a comparison of two files, objects or tabs shows them: side by side, or as one text with the removed and the added lines one under the other.

- **Default:** `side-by-side`
- **Values:** `side-by-side`, `inline`
- **Scope:** global or workspace
- **Since:** 0.29.0

A comparison too narrow for two sides shows them inline anyway. The Inline button in the comparison switches this setting.

### Collapse unchanged lines {#compare-collapseunchanged}

`compare.collapseUnchanged`

Folds away the long runs of lines that are the same on both sides of a comparison, keeping a few lines around every change. A click on a fold shows what it hides.

- **Default:** `off`
- **Values:** `off`, `on`
- **Scope:** global or workspace
- **Since:** 0.29.0

Useful for comparing a whole schema, where a few changes sit among thousands of equal lines. The Collapse Unchanged button in the comparison switches this setting.

### Ignore whitespace at line ends {#compare-ignorewhitespace}

`compare.ignoreWhitespace`

Leaves out of a comparison the changes that are only spaces or tabs at the start or the end of a line.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.29.0

Whitespace inside a line is always compared. The Ignore Whitespace button in the comparison switches this setting.
