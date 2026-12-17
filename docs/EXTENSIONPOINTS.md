# Extension points

Every place an extension can change PlumeSQL, one entry per kind of extension and per part of a module. This file is generated from the registry the application ships, so it describes what a release reads; the specification each entry names is the authority.

## Grid extensions

### `rules`: rule (`grid.rules`)

Reformats the result columns a match selects, or adds a computed column, through a formula called once per row with the row's values.

- **Changes:** Results
- **File:** `<id>.plumesql.js`
- **Types:** `GridRule`, `GridFn`, `ColumnMatch`, `GridContext`, `GridResult` (plumesql-extension.d.ts)
- **Starter:** New Extension ▸ Grid extension, then a starting point (Blank, Booleans as Yes / No, Money ...)
- **Runs in:** the sandboxed worker: no page, no network, no database, the module's closure kept between calls
- **Limits:** each call is stopped after `extensions.runTimeoutMs` (2000 ms by default); a value arrives as the server's text (null for NULL); applies only where its scope or a script's `-- @extension` line attaches it
- **Since:** PlumeSQL 0.21.0
- **Specified in:** GRIDJSSPEC.md, section 2. What makes a rule

### `views`: view (`grid.views`)

A tab beside the result grid that draws the result (a chart, a map, a report) or computes a table of it that the grid shows.

- **Changes:** Results
- **File:** `<id>.plumesql.js`
- **Types:** `PlumeSQLView`, `RenderData`, `RenderContext`, `TableResult`, `FlowGraph` (plumesql-extension.d.ts)
- **Starter:** New Extension ▸ Grid extension, then a chart or a report starting point
- **Runs in:** a sandboxed iframe of its own (no access to the app), `render` drawing into it and `table` answering rows the app lists in its own grid
- **Limits:** receives at most `extensions.viewRowCap` rows (2000 by default); libraries load only from `extensions.remoteScriptHosts`, map tiles only from `extensions.mapTileHosts` (both empty by default)
- **Since:** PlumeSQL 0.21.0
- **Specified in:** plumesql-extension.d.ts, `PlumeSQLView`

### `inspectors`: inspector (`grid.inspectors`)

A reader of one value of the columns it matches: a reading line, a few facts, a small sketch or the value decoded, which the app shows on the grid's hover card and the peek strip.

- **Changes:** Results
- **File:** `<id>.plumesql.js`
- **Types:** `PlumeSQLInspector`, `InspectContext`, `Inspection` (plumesql-extension.d.ts)
- **Starter:** New Extension ▸ Grid extension, then Blank, with the shape from its specification
- **Runs in:** the sandboxed worker: no page, no network, no database, the module's closure kept between calls
- **Limits:** each call is stopped after `extensions.runTimeoutMs` (2000 ms by default); reads one value and answers facts; never changes the value
- **Since:** PlumeSQL 0.22.0
- **Specified in:** GRIDJSSPEC.md, section 11. Inspectors

### `formats`: format (`grid.formats`)

A shape for the result grid's Copy and Save, beside the app's own (tab and comma separated, JSON, a Markdown table).

- **Changes:** Results
- **File:** `<id>.plumesql.js`
- **Types:** `PlumeSQLFormat`, `FormatData`, `FormatContext` (plumesql-extension.d.ts)
- **Starter:** New Extension ▸ Grid extension, then Blank, with the shape from its specification
- **Runs in:** the sandboxed worker: no page, no network, no database, the module's closure kept between calls
- **Limits:** each call is stopped after `extensions.runTimeoutMs` (2000 ms by default); answers text; the app writes the file or the clipboard
- **Since:** PlumeSQL 0.22.0
- **Specified in:** GRIDJSSPEC.md, section 13. Formats

## Refactor extensions

### `refactors`: refactor (`refactor.refactors`)

A rewrite of the statement under the caret, or a new statement written from it, offered in the SQL editor's lightbulb; the user applies it.

- **Changes:** SQL editor
- **File:** `<id>.plumesql.js`
- **Types:** `PlumeSQLRefactor`, `RefactorStatement`, `RefactorContext`, `RefactorOffer`, `RefactorOption` (plumesql-extension.d.ts)
- **Starter:** New Extension ▸ Refactor extension (a soft delete rewrite to read and change)
- **Runs in:** the sandboxed worker: no page, no network, no database, the module's closure kept between calls
- **Limits:** each call is stopped after `extensions.runTimeoutMs` (2000 ms by default); asked on every caret move, so it answers from what it is given and cannot ask the server; a module that declares refactors declares checks and options beside them, nothing else
- **Since:** PlumeSQL 0.23.0
- **Specified in:** GRIDJSSPEC.md, section 14. Refactors

### `checks`: check (`refactor.checks`)

Marks on every statement of a script it finds something in, a dotted hint or a squiggle with its message and its Quick Fixes, listed in Problems and quieted with -- @allow.

- **Changes:** SQL editor
- **File:** `<id>.plumesql.js`
- **Types:** `PlumeSQLCheck`, `RefactorStatement`, `CheckContext`, `CheckMark`, `RefactorDefinition`, `RefactorName`, `RefactorSelect` (plumesql-extension.d.ts)
- **Starter:** New Extension ▸ Refactor extension, with a checks list beside its refactors
- **Runs in:** the sandboxed worker: no page, no network, no database, the module's closure kept between calls
- **Limits:** each call is stopped after `extensions.runTimeoutMs` (2000 ms by default); asked about every statement after a pause in typing, so it answers from what it is given and cannot ask the server; at most 50 marks a statement; a module that declares checks declares refactors and options beside them, nothing else
- **Since:** PlumeSQL 0.36.0
- **Specified in:** GRIDJSSPEC.md, section Checks

## Model extensions

### `lenses`: lens (`model.lenses`)

Marks laid over the database's model (a badge, a column's mark, a tint, a group for a legend), drawn on a diagram's cards, in a Database Dictionary's preview, in the object tree and in Properties.

- **Changes:** Diagram, Objects, Dictionary, Properties
- **File:** `<id>.plumesql.js`
- **Types:** `PlumeSQLLens`, `ModelObject`, `ModelColumn`, `ModelContext`, `LensMark` (plumesql-extension.d.ts)
- **Starter:** New Extension ▸ Model extension (a lens for tables without a primary key, with its tests)
- **Runs in:** the sandboxed worker: no page, no network, no database, the module's closure kept between calls
- **Limits:** each run is stopped after five times `extensions.runTimeoutMs`; runs when the dictionary, a pending comment, the statistics or the lenses change, never on a keystroke; its marks are drawn, never written into a document; a module with lenses or exports declares nothing else
- **Since:** PlumeSQL 0.34.0
- **Specified in:** GRIDJSSPEC.md, section 16. Lenses and exports

### `exports`: export (`model.exports`)

The database's model written as another tool's text (DBML, PlantUML, dbt's sources), opened as a new unsaved tab from Export as on a diagram, a Database Dictionary, the object tree and the palette.

- **Changes:** Objects, Diagram, Dictionary
- **File:** `<id>.plumesql.js`
- **Types:** `PlumeSQLExport`, `ModelObject`, `ModelColumn`, `ModelContext` (plumesql-extension.d.ts)
- **Starter:** New Extension ▸ Model extension, then an export beside its lens
- **Runs in:** the sandboxed worker: no page, no network, no database, the module's closure kept between calls
- **Limits:** each run is stopped after five times `extensions.runTimeoutMs`; its text is at most 8,000,000 characters; it writes no file: the user saves the tab
- **Since:** PlumeSQL 0.34.0
- **Specified in:** GRIDJSSPEC.md, section 16. Lenses and exports

## Query extensions

### query extension (`query`)

A saved query with its annotations: a dashboard, row buttons, a form, a button pinned to the toolbar; it runs SQL on the connection of the tab it runs in.

- **Changes:** Extensions tab, and where its `@toolbar` line puts its button (the extensions toolbar, the SQL editor's toolbar or a result's header) and its `@for` line its menu entries (Objects with a pin in the extensions toolbar, Results, SQL editor, Connections, Explorer)
- **File:** `<id>.plumesql.sql`
- **Starter:** New Extension ▸ Query extension, then an example or the template
- **Runs in:** the server, on the user's connection, as the annotations say
- **Limits:** installs and updates only on the user's consent, which names what its statements can change; its SQL is what the file says; the Marketplace's review asks `@confirm` of a destructive statement
- **Since:** PlumeSQL 0.21.0
- **Specified in:** ACTIONSPEC.md, section 5.1 Query actions

## Command extensions

### command extension (`command`)

A saved command that runs a program in a terminal tab, with the connection's parameters (and its password, when the file asks) in the program's environment.

- **Changes:** Extensions tab, Terminal, and where its `@toolbar` and `@for` lines put it, as a query extension's
- **File:** `<id>.plumesql.run`
- **Starter:** New Extension ▸ Command extension (the template)
- **Runs in:** a terminal tab on the user's machine
- **Limits:** installs and updates only on the user's consent, which names the program it starts; the password goes only into the environment (`@env`), never an argument; never installed as a dependency of another extension
- **Since:** PlumeSQL 0.21.0
- **Specified in:** ACTIONSPEC.md, section 5.2 Command actions

## Theme extensions

### theme extension (`theme`)

The window's look, either part or both, no code. Colors for the app's design tokens, perhaps the names of two faces and a shape: the whole window recolored. Pictures, every part of them optional: the kinds of database objects (worn in the Objects tab and wherever the app names a kind), the files and folders of the Explorer, the tabs and Search, and the window's own icons (side tabs, buttons, toolbars, pickers).

- **Changes:** Objects, Appearance
- **File:** `<id>.plumesql-theme.json (colors), <id>.plumesql-icons.json (pictures)`
- **Starter:** Save Current Appearance as Theme… or New Extension ▸ Theme extension (both start from the colors on screen and the icons in use)
- **Runs in:** nothing: data the app reads
- **Limits:** hex colors, face names and shape words only: no URL, no file to load; pictures of plain shapes only (path, rect, circle, ellipse, line, polyline, polygon, g) with their geometry, in the row's color or one of the named colors (yellow, green, blue, red, violet, gray): no text, no image, no URL; the window's icons by the names the app draws (about 260, written out whole by Save Current Appearance as Theme…); pictures draw over the user's own icons wherever the theme has one; a color of theirs still applies where the picture names none; pictures are read from 0.35.0: a theme that carries them says "plumesql": ">=0.35.0"
- **Since:** PlumeSQL 0.22.0
- **Specified in:** THEMES.md, section 1. The file

## Diagram style extensions

### diagram style extension (`diagram-style`)

A look database diagrams draw in: the notation, the lines, the canvas, the frames and how every object, kind and schema is shown, no code.

- **Changes:** Diagram
- **File:** `<id>.plumesql-diagram-style.json`
- **Starter:** New Extension ▸ Diagram style extension (starts from the diagram in front)
- **Runs in:** nothing: data the app reads
- **Limits:** hex colors and the listed words only: no URL, no file to load; under a diagram's own settings: what a diagram sets for itself wins
- **Since:** PlumeSQL 0.34.0
- **Specified in:** CATALOG.md, section 4.8 Diagram styles

## Packs

### pack (`pack`)

A set of other extensions installed together: its page's Install all installs the members still missing.

- **Changes:** its members' areas, together
- **File:** `manifest.json alone (its members by id)`
- **Starter:** none: a pack is published in the Marketplace, not written in the app
- **Runs in:** nothing: never installed itself
- **Limits:** each member installs the way its own kind installs, a query or command member with its consent
- **Since:** PlumeSQL 0.22.0
- **Specified in:** CATALOG.md, section 4.6 Packs

