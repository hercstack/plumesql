---
title: "Settings: Diagrams"
description: "Every Diagrams setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Diagrams

30 settings, under **Settings > Diagrams** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

## Style

### Default style {#diagrams-style}

`diagrams.style`

The diagram style every diagram draws in when it names no style of its own, as a color theme is the window's: the id of an installed diagram style extension, such as `diagram-blueprint`, or empty for none (the built-in look). A diagram style's page and its row's menu set it (Install as or Set as Workspace Default and Global Default), and its Uninstall clears it; a diagram's Properties choose a style of its own under Style, Default following this one.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.34.0

An id with no installed, switched-on extension behind it draws in the built-in look. While it names one, a new diagram does not write the New diagrams settings of the look (notation, line style, line jumps, background), so the style shows. Set for a workspace, it is the look of that workspace on this computer; a team that wants the same look everywhere keeps the workspace settings in the repository (Settings, Workspace) or names the style in each diagram.

## Canvas

### Mouse wheel on a diagram {#diagrams-wheel}

`diagrams.wheel`

What the mouse wheel does on a diagram's canvas, and two fingers on a trackpad with it.

- **Default:** `zoom`
- **Values:**
  - `zoom`: The wheel zooms around the pointer, as in a map. The canvas moves with Space and a drag, the middle button, or the Hand tool.
  - `pan`: The wheel and two fingers move the canvas, as in a page. A pinch, or ⌘ (Ctrl) and the wheel, zooms.
- **Scope:** global or workspace
- **Since:** 0.31.0

Either way a pinch zooms the diagram, never the window: the window's own zoom stays ⌘ (Ctrl) and the wheel everywhere else.

### Kind colors {#diagrams-kindcolors}

`diagrams.kindColors`

Whether a diagram's cards wear their kind's color: a faint tint of the header and the icon (views green, types amber), and a routine's whole card in violet.

- **Default:** `on`
- **Values:**
  - `on`: Each card's header is tinted by its kind.
  - `off`: Every card is plain; the kind shows by its icon and its word.
- **Scope:** global or workspace
- **Since:** 0.31.0

A card's own Look, set in Properties, shows either way: this only changes what a card shows when it sets none.

### Guides {#diagrams-guides}

`diagrams.guides`

Whether what is dragged on a diagram (a card, several, a note) lines up with what stands around it, as in draw.io: within a few pixels its edge or middle goes onto another's, or its gaps to the neighbors on either side come out equal, a thin line showing along what it met.

- **Default:** `on`
- **Values:**
  - `on`: A drag lines up with what is around it; Alt (Option) held drags freely.
  - `off`: A drag goes where the pointer goes, on the grid while Snap is on.
- **Scope:** global or workspace
- **Since:** 0.31.0

Where both apply, the guides win over Snap to Grid: lining up with a neighbor is what a drag near it means.

### Snap grid {#diagrams-snapgrid}

`diagrams.snapGrid`

The grid a diagram's cards snap to when its Snap is on, in pixels (Auto Layout lands on it too, and Show Grid draws it), and the step Alt and the arrows move them by (five steps with Shift).

- **Default:** `20`
- **Scope:** global or workspace
- **Since:** 0.31.0

From 5 to 100.

### Minimap {#diagrams-minimap}

`diagrams.minimap`

Whether a diagram shows the small map of the whole canvas in its corner. A diagram whose own Show menu or Properties says otherwise keeps its word.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.31.0

## Toolbar

### Diagram toolbar buttons {#diagrams-toolbarbuttons}

`diagrams.toolbarButtons`

Which of a diagram's own tools stand as buttons on its toolbar, the editor's toolbar over the canvas. Easiest to change on the toolbar: right-click the bar for whole groups, or a group for its single buttons. Written as a semicolon-separated list of these ids:

- **Default:** `diagram-hand;diagram-select;diagram-add;diagram-insert;diagram-refresh-queries;diagram-ai;diagram-trace;diagram-trace-focus;diagram-trace-options;diagram-fit;diagram-zoom-out;diagram-zoom;diagram-zoom-in;diagram-layout;diagram-layout-method;diagram-arrange-menu;diagram-show-menu;diagram-display;diagram-copy;diagram-copy-format;diagram-save;diagram-save-format`
- **Values:**
  - `diagram-hand`: Hand: a drag moves the canvas.
  - `diagram-select`: Select: a drag on the empty canvas draws a box that selects.
  - `diagram-select-by`: Select by type, by schema, or both.
  - `diagram-add`: Add Objects: the objects of the connection the diagram does not hold yet.
  - `diagram-note`: Add Note: a note on the canvas, attached to what is chosen, else free.
  - `diagram-insert`: Insert: a menu of a note, a text, an entity, a shape, a query, a table, an area and Import from Mermaid.
  - `diagram-arrange-menu`: Arrange: a menu of Align, the order (Bring to Front, Send to Back) and Lock.
  - `diagram-show-menu`: Show: a menu of the diagram's own switches, its lines, line jumps, notes, minimap and grid.
  - `diagram-text`: Add Text: words on the canvas alone, a title or a label.
  - `diagram-area`: Add Area: a box of your own behind the cards, around the ones selected, with a title.
  - `diagram-refresh-queries`: Refresh Queries: run the diagram's query cards again, read only. Shown while the diagram has any.
  - `diagram-ai`: Your AI tool, by its icon: design the data model with it, or have the model reviewed. Shown while a tool is set up.
  - `diagram-remove`: Remove from Diagram: the selected objects; the database is untouched.
  - `diagram-fit`: Fit the Diagram.
  - `diagram-fit-selection`: Fit the Selection.
  - `diagram-zoom-out`: Zoom Out.
  - `diagram-zoom`: The zoom, 100% on a click.
  - `diagram-zoom-in`: Zoom In.
  - `diagram-layout`: Auto Layout: every object laid out again.
  - `diagram-layout-method`: Layout Method: how Auto Layout places the objects, which way it runs and how far apart.
  - `diagram-align`: Align and distribute the selected objects.
  - `diagram-front`: Bring to Front: the selected objects, notes or areas over the others of their kind.
  - `diagram-back`: Send to Back: the selected objects, notes or areas under the others of their kind.
  - `diagram-lock`: Lock: the selected objects, notes or areas stay where they stand; pressed while they are locked, a click unlocks them.
  - `diagram-snap`: Snap to Grid, the diagram's own.
  - `diagram-grid`: Show Grid, the diagram's own: lines on the snap grid.
  - `diagram-trace`: Highlight: what the selected objects are joined to stands out, the rest fades (T).
  - `diagram-trace-focus`: Focus: what the selected objects are joined to alone, the rest out of sight (Shift+T).
  - `diagram-trace-options`: Trace options: the arrow beside Focus, what a trace follows, which way and how far.
  - `diagram-fk-lines`: Relation Lines, the diagram's own: whether the foreign key lines are drawn.
  - `diagram-dep-lines`: Dependency Lines, the diagram's own: whether the dependency lines are drawn.
  - `diagram-jumps`: Line Jumps, the diagram's own: where two lines cross, the more level one hops the other.
  - `diagram-notes`: Notes, the diagram's own: whether the notes are drawn.
  - `diagram-minimap`: Minimap, the diagram's own.
  - `diagram-display`: Display Properties.
  - `diagram-duplicate`: Duplicate, in the Clipboard group beside Cut, Copy and Paste: the selected notes beside themselves.
  - `diagram-copy`: Copy Diagram: the whole diagram, in the copy format (diagrams.copyFormat).
  - `diagram-copy-format`: Copy format: the arrow beside Copy Diagram, the format it copies in.
  - `diagram-save`: Save Diagram: the whole diagram to a file, in the save format (diagrams.saveFormat); in the desktop app.
  - `diagram-save-format`: Save format: the arrow beside Save Diagram, the format it saves in.
- **Scope:** global or workspace
- **Since:** 0.31.0

Buttons keep the toolbar's order, whatever the order of the list. Undo, Redo, Save and Find are the editor's buttons (`editor.toolbarButtons`); where each group sits, and which float, is the editor toolbar's layout too. The toolbar saves this for the workspace when one is open, otherwise globally.

## Copy and Save

### Copy format {#diagrams-copyformat}

`diagrams.copyFormat`

The format a diagram is copied in: the toolbar's Copy Diagram, Copy Diagram and Copy Selection in the canvas's menu. Also switched under the Copy Diagram button's arrow, and in the menu's Copy Format.

- **Default:** `png`
- **Values:**
  - `png`: A picture, pasted as an image into a document, a chat or a slide.
  - `svg`: The SVG's text: a picture that scales, its cards HTML inside it (a browser draws it; a drawing program may not).
  - `mermaid`: Mermaid's erDiagram text: the objects with the columns their cards show, the foreign keys and dependencies between them, for a Markdown file that draws Mermaid.
- **Scope:** global or workspace
- **Since:** 0.31.0

### Save format {#diagrams-saveformat}

`diagrams.saveFormat`

The format a diagram is saved in: the toolbar's Save Diagram, Save Diagram and Save Selection in the canvas's menu (in the desktop app). Also switched under the Save Diagram button's arrow, and in the menu's Save Format.

- **Default:** `png`
- **Values:**
  - `png`: A `.png` picture.
  - `svg`: An `.svg` picture that scales, its cards HTML inside it (a browser opens it; a drawing program may not).
  - `mermaid`: A `.mmd` file of Mermaid's erDiagram text.
- **Scope:** global or workspace
- **Since:** 0.31.0

### Picture scale {#diagrams-imagescale}

`diagrams.imageScale`

How many pixels a PNG of a diagram has for each of its own: 2 is sharp on a high density screen and in print.

- **Default:** `2`
- **Scope:** global or workspace
- **Since:** 0.31.0

From 1 to 4. A diagram too large for the engine at that scale is drawn smaller, and the Console says at what.

### Picture background {#diagrams-imagebackground}

`diagrams.imageBackground`

What a diagram's picture (PNG, SVG) has behind it.

- **Default:** `canvas`
- **Values:**
  - `canvas`: The canvas's own color, the theme's or the diagram's.
  - `transparent`: Nothing: the page it lands on shows through. Its text is the theme's, so a light theme suits a light page.
- **Scope:** global or workspace
- **Since:** 0.31.0

## Trace

### Trace follows {#diagrams-tracefollows}

`diagrams.traceFollows`

What a diagram's Trace (T on the canvas, Shift+T for Focus) follows from the selected objects when it starts: their relations (foreign keys, either way), their dependencies, or both.

- **Default:** `both`
- **Values:**
  - `both`: Relations and dependencies together.
  - `relations`: Foreign keys alone: what a table references and what references it. An object without any (a view, a routine) is traced by its dependencies.
  - `dependencies`: What an object uses and what uses it, where no foreign key joins the two.
- **Scope:** global or workspace
- **Since:** 0.31.0

The trace's Options change it for the diagram while it is open; this is where each one starts.

### Trace depth {#diagrams-tracedepth}

`diagrams.traceDepth`

How far a diagram's Trace goes from the selected objects when it starts.

- **Default:** `1`
- **Values:**
  - `1`: Their neighbors: what is joined to them directly.
  - `2`: Their neighbors and the neighbors of those.
  - `all`: The whole chain, however far it goes; on a large schema that can be half the database.
- **Scope:** global or workspace
- **Since:** 0.31.0

The trace's Options change it for the diagram while it is open; this is where each one starts.

### Trace fade {#diagrams-tracefade}

`diagrams.traceFade`

How much of what a diagram's Trace leaves out still shows in Highlight, in percent: the cards, lines, frames and notes out of it.

- **Default:** `20`
- **Scope:** global or workspace
- **Since:** 0.31.0

From 5 to 80. Focus takes them out of sight altogether.

## Adding

### Most objects to add at once {#diagrams-addlimit}

`diagrams.addLimit`

How many objects Add to Diagram takes in one go, from a folder, a schema or a whole connection; more says so instead of taking them.

- **Default:** `500`
- **Scope:** global or workspace
- **Since:** 0.31.0

From 10 to 5000. A diagram of more than a few hundred cards is no longer read; draw several instead.

### A join table's name {#diagrams-jointablename}

`diagrams.joinTableName`

What Make Table calls the table it makes between two for a many-to-many line.

- **Default:** `singular`
- **Values:**
  - `singular`: Both tables in the singular: `order_product`.
  - `plural`: Both as written: `orders_products`.
- **Scope:** global or workspace
- **Since:** 0.33.0

### Logical types {#diagrams-logicaltypes}

`diagrams.logicalTypes`

The words of a model a note may write in place of a PostgreSQL type (`- total currency`), each the PostgreSQL type Make Table gives the column. A word not in the list is a PostgreSQL type, written as is.

- **Default:** `{"string":"text","email":"text","url":"text","phone":"text","currency":"numeric(12,2)","percent":"numeric(5,2)","datetime":"timestamptz","long":"bigint","short":"smallint","double":"double precision","guid":"uuid"}`
- **Scope:** global or workspace
- **Since:** 0.33.0

Edit them in settings.json, a word and its type each: `"money": "numeric(14,2)"`. Your list takes the place of this one.

## Queries

### Query timeout {#diagrams-querytimeout}

`diagrams.queryTimeout`

How long a query card's SELECT may run on a Refresh, in seconds, before the server stops it (its `statement_timeout`).

- **Default:** `30`
- **Scope:** global or workspace
- **Since:** 0.31.0

From 1 to 600. Each query of a Refresh Queries has the whole of it; the connection is opened for the refresh and closed after it.

## New diagrams

### Notation {#diagrams-notation}

`diagrams.notation`

How a new diagram draws a foreign key's ends. Written into the diagram's file when it is made, so whoever opens it sees it the same; its Properties change it later.

- **Default:** `crowsfoot`
- **Values:**
  - `crowsfoot`: The many side and the one side at the ends of the line (crow's foot).
  - `arrow`: An arrowhead at the referenced table.
  - `uml`: How many at each end: \*, 1, 0..1.
  - `none`: A plain line.
- **Scope:** global or workspace
- **Since:** 0.31.0

### Line style {#diagrams-lines}

`diagrams.lines`

How a new diagram draws its lines. Written into the diagram's file when it is made.

- **Default:** `routed`
- **Values:**
  - `routed`: Around the cards, at right angles, as the layout routes them.
  - `step`: At right angles, the shortest way.
  - `smooth`: Curves.
  - `straight`: Straight from end to end.
- **Scope:** global or workspace
- **Since:** 0.31.0

### Line jumps {#diagrams-linejumps}

`diagrams.lineJumps`

How a new diagram draws two lines crossing: the more level one hops the other with a small arc, a gap, or not at all. Written into the diagram's file when it is made, when it is not the arc.

- **Default:** `arc`
- **Values:**
  - `arc`: A small arc over the line it crosses.
  - `gap`: A break where it crosses.
  - `off`: Lines cross plainly.
- **Scope:** global or workspace
- **Since:** 0.31.0

### Layout method {#diagrams-layout}

`diagrams.layout`

How a new diagram's Auto Layout places its objects. Written into the diagram's file when it is made.

- **Default:** `tree`
- **Values:**
  - `layered`: In layers, a referencing table before the table it refers to, the lines routed around the cards.
  - `tree`: A tree from each referencing table down to what it refers to.
  - `organic`: Joined objects drawn together, as if the lines were springs.
  - `radial`: In rings around the most joined object.
  - `grid`: In rows by name, the lines left out of it.
- **Scope:** global or workspace
- **Since:** 0.31.0

### Layout direction {#diagrams-direction}

`diagrams.direction`

Which way a new diagram's layout runs, from the referencing tables to the referenced, when its method runs one way (Layered, Tree). Written into the diagram's file when it is made.

- **Default:** `right`
- **Values:**
  - `right`: Left to right.
  - `down`: Top to bottom.
  - `left`: Right to left.
  - `up`: Bottom to top.
- **Scope:** global or workspace
- **Since:** 0.31.0

### Layout spacing {#diagrams-layoutspacing}

`diagrams.layoutSpacing`

How far apart a new diagram's Auto Layout sets its objects. Written into the diagram's file when it is made.

- **Default:** `normal`
- **Values:**
  - `compact`: 40 pixels between cards, 90 between layers.
  - `normal`: Half as far again as Compact.
  - `wide`: Twice as far as Compact.
  - `wider`: Three times as far as Compact.
- **Scope:** global or workspace
- **Since:** 0.31.0

### Schemas as frames {#diagrams-groupschemas}

`diagrams.groupSchemas`

Whether a new diagram draws each schema as a frame around its objects. Written into the diagram's file when it is made.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.31.0

### Background {#diagrams-background}

`diagrams.background`

A new diagram's canvas background. Written into the diagram's file when it is made.

- **Default:** `dots`
- **Values:** `dots`, `lines`, `cross`, `none`
- **Scope:** global or workspace
- **Since:** 0.31.0

### Dependency lines {#diagrams-dependencies}

`diagrams.dependencies`

Whether a new diagram draws its dependency lines: a view to the tables it reads, a function to what its body uses, a table to its sequences and types. Off draws the foreign keys alone, an entity relationship diagram. Written into the diagram's file when it is made; its toolbar's Dependency Lines switches it there.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.31.0

### Table columns {#diagrams-tablecolumns}

`diagrams.tableColumns`

Which columns a new diagram's tables and views list. Written into the diagram's file when it is made.

- **Default:** `all`
- **Values:**
  - `none`: The name alone.
  - `keys`: The primary and foreign key columns.
  - `all`: Every column.
- **Scope:** global or workspace
- **Since:** 0.31.0

### Routine signature {#diagrams-routinesignature}

`diagrams.routineSignature`

How much of a function or procedure a new diagram's cards say. Written into the diagram's file when it is made.

- **Default:** `signature`
- **Values:**
  - `name`: The name alone.
  - `signature`: Its parameters and what it returns.
  - `details`: And how it runs: language, volatility, security, parallel safety.
- **Scope:** global or workspace
- **Since:** 0.31.0

### Type values {#diagrams-typevalues}

`diagrams.typeValues`

Whether a new diagram's types list their values: an enum's labels, a composite's fields, a domain's base type. Written into the diagram's file when it is made.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.31.0
