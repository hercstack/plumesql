---
title: "Settings: Objects"
description: "Every Objects setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Objects

36 settings, under **Settings > Objects** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

## Click

### Click on a table or view {#schema-click}

`schema.click`

What a single click on a table, view, materialized view or foreign table in the Objects tab opens, in the preview tab that the next click replaces.

- **Default:** `data`
- **Values:**
  - `data`: Browses its rows. A view or foreign table opens its DDL instead while `schema.browseViews` is off.
  - `ddl`: Opens its DDL.
  - `nothing`: Only selects the row.
- **Scope:** global or workspace
- **Since:** 0.22.0

Enter does what a click does, and so do the arrow keys once the cursor rests on the row for a moment (`keyboard.treePreview`), except on a connection whose dynamic parser is off (`editor.liveParse`, off in the Production group): there the arrows show the DDL, so nothing runs without a click. When a click browses rows and a double click opens the DDL, the click waits a quarter second, so a double click opens only the DDL. Every other object follows `schema.clickOther`. Also in the row's right-click menu, under On Click.

### Click on another object {#schema-clickother}

`schema.clickOther`

What a single click on an object with no rows to browse (a function, an index, a type, a constraint and the like) opens in the Objects tab, in the preview tab that the next click replaces.

- **Default:** `ddl`
- **Values:**
  - `ddl`: Opens its DDL.
  - `nothing`: Only selects the row.
- **Scope:** global or workspace
- **Since:** 0.29.0

Enter does what a click does. The arrow keys show the DDL either way. Tables and views follow `schema.click`. Also in the row's right-click menu, under On Click.

### Double click on a table or view {#schema-dblclick}

`schema.dblclick`

What a double click on a table, view, materialized view or foreign table in the Objects tab does.

- **Default:** `keep`
- **Values:**
  - `keep`: Keeps the tab the click opened, so the next click does not replace it. When a click does nothing, it opens the DDL and keeps it.
  - `data`: Browses its rows in a tab that stays. A view or foreign table opens its DDL instead while `schema.browseViews` is off.
  - `ddl`: Opens its DDL in a tab that stays.
  - `nothing`: Does nothing.
- **Scope:** global or workspace
- **Since:** 0.22.0

Space does what a double click does. Every other object follows `schema.dblclickOther`. Also in the row's right-click menu, under On Double-Click.

### Double click on another object {#schema-dblclickother}

`schema.dblclickOther`

What a double click on an object with no rows to browse (a function, an index, a type, a constraint and the like) does in the Objects tab.

- **Default:** `ddl`
- **Values:**
  - `ddl`: Opens its DDL in a tab that stays, the tab the click opened when it opened one.
  - `nothing`: Does nothing.
- **Scope:** global or workspace
- **Since:** 0.29.0

Space does what a double click does. Tables and views follow `schema.dblclick`. Also in the row's right-click menu, under On Double-Click.

### Browse views on click {#schema-browseviews}

`schema.browseViews`

Whether a click or double click set to browse data also browses the rows of views and foreign tables. Turn it off where a view is an expensive query or a foreign table sits on a remote server: they then open their DDL instead.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.22.0

Browse Data stays in the row's menu either way. The object rows of the Outline follow it too.

## Tree

### New in this session group {#schema-newgroup}

`schema.newGroup`

Shows the New in this session group at the top of the Objects tab: objects that appeared on the connection since PlumeSQL started, newest first, so an object you just created is easy to find. The keys, indexes and triggers of a new table are under the table, not in the list.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

It is not saved, so it starts empty after a restart, and dropped or rolled back objects leave it. It appears only when it has something to show. Also in the Objects tab's menu; right-click the group to hide it.

### Follow the cursor {#schema-followcursor}

`schema.followCursor`

Highlights in the Objects tab the object under the editor's cursor (a table in a FROM, a called function, the table behind an alias or a column), opening folders and scrolling to it while the editor keeps focus. A result grid that takes the focus does the same for the table its rows come from. When off, the tree moves only when you switch tabs.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Objects in PostgreSQL's own schemas or an extension's (the dimmed ones in the tree) are not followed. Follow the Cursor in the Objects tab's menu switches it too.

### Object comments in the tree {#schema-objectcomments}

`schema.objectComments`

Shows each object's and column's COMMENT, dim and italic under its row in the Objects tab. When off, rows stay compact and the comment is still in the row's tooltip.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Cut to `tree.descriptionLength` characters. In a heavily commented database the tree gets much taller. Also in the Objects tab's menu, under Object Comments.

### Order objects by {#schema-sortobjects}

`schema.sortObjects`

How the Objects tab orders the objects inside a folder.

- **Default:** `name`
- **Values:**
  - `name`: Alphabetically.
  - `size`: Largest first, by the size statistic: mainly tables and materialized views. Objects without a size follow, alphabetically.
- **Scope:** global or workspace
- **Since:** 0.21.0

`size` needs `stats.show` on; without statistics the tree stays alphabetical. Schema and object type folders always keep their own order. Also Order Objects by Size in the Objects tab's menu and a folder's menu.

### Show a routine's language {#schema-routinelanguage}

`schema.routineLanguage`

Where a function's or a procedure's row in the Objects tab names its language (`plpgsql`, `sql`, `plv8`...). It is always shown.

- **Default:** `column`
- **Values:**
  - `column`: At the row's end, after its statistics, so the languages line up in a column the eye can run down. The name keeps all its room.
  - `type`: Before the kind, as the first word of the row: `PLPGSQL FUNCTION add(integer, integer)`. Reads the way the PostgreSQL documentation names them, at the cost of some room for the name.
- **Scope:** global or workspace
- **Since:** 0.33.0

Also Show Language in the Objects tab's menu and a routine folder's menu.

### Group functions and procedures by {#schema-grouproutines}

`schema.groupRoutines`

The folders a schema's functions and procedures are listed in, in the Objects tab.

- **Default:** `kind`
- **Values:**
  - `kind`: Their kind: a functions folder and a procedures folder.
  - `language`: Their language: one folder for each (`plpgsql routines`, `sql routines`), functions and procedures together, each row still saying FUNCTION or PROCEDURE.
- **Scope:** global or workspace
- **Since:** 0.33.0

Only the tree's folders change: what you open, pin, hide or filter is the same object either way. Also Group Routines by Language in the Objects tab's menu and a routine folder's menu.

### Languages left out of the object tree {#schema-hiddenlanguages}

`schema.hiddenLanguages`

The functions and procedures written in these languages are left out of the Objects tab, in every schema, comma-separated. By default `c` and `internal`: PostgreSQL's own built-in functions and compiled code from extensions, thousands of rows nobody reads in the tree.

- **Default:** `c, internal`
- **Scope:** global or workspace
- **Since:** 0.33.0

Only the tree changes: completion, hover and Go to Definition know these routines either way. Empty shows every language. Also the Object filter window's Languages, a checkbox for each, and Hide in a function's or a procedure's right-click menu.

### Show extension objects {#schema-showextensionobjects}

`schema.showExtensionObjects`

Lists the routines that belong to an extension (pgcrypto's `crypt`, PostGIS's many functions) under their schema in the Objects tab, marked `ext`. Turn it off when a large extension buries a schema's own functions.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Only the tree changes: completion, hover and Go to Definition know these routines either way. Opening one asks the server for its DDL, since the snapshot has no file for it. Also in the Objects tab's menu, a row's menu and the Object filter window, on connections that have such routines.

### Frequent group in the object tree {#schema-frequentgroup}

`schema.frequentGroup`

Shows the Frequent group at the top of the Objects tab: the objects you open most on that connection.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

It lists up to 12. Right-click the group to hide it; any row's right-click menu and the Objects tab's menu bring it back. The object pickers keep their Frequent sections either way.

### Frequent objects history {#schema-frequentlimit}

`schema.frequentLimit`

How many opened database objects PlumeSQL remembers per connection, for the Frequent group in the Objects tab and the Frequent sections of the object pickers.

- **Default:** `50`
- **Scope:** global or workspace
- **Since:** 0.21.0

Between 5 and 500. Opens are counted and older ones count less (half after two weeks), so when the history is full the least used object is dropped. The tree and the pickers show the top 12.

### Lens marks in the object tree {#schema-lensmarks}

`schema.lensMarks`

Whether the object tree shows the marks your model extensions' lenses lay on its objects (a badge after the name, the lens and its words in the tooltip). Also in the object tree's menu as Lens Marks.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.34.0

### Open a row's sections up to {#schema-sectionautoopen}

`schema.sectionAutoOpen`

When you expand a table, a view or a routine in the object tree, each section under it (columns, constraints, referenced by, used by …) starts open when it holds this many rows or fewer, and folded when it holds more, its count on the header. A section you opened or folded yourself stays as you left it.

- **Default:** `25`
- **Scope:** global or workspace
- **Since:** 0.35.0

Between 0 and 1000. With 0 every section starts folded. Rows on partitions (a partitioned table's, a TimescaleDB hypertable's chunks) are counted apart: they stand under "on partitions", folded until you open it.

## Database Dictionary

### Database Dictionary folder {#dictionary-folder}

`dictionary.folder`

Where Add to Dictionary… proposes a new dictionary, a folder of the workspace: `<folder>/<database>.md`.

- **Default:** `docs/database`
- **Scope:** global or workspace
- **Since:** 0.33.0

### A new Database Dictionary's statistics {#dictionary-statistics}

`dictionary.statistics`

The line under each table's name in a new dictionary: its rows, its size, how often it is read and when it was last read. Each dictionary keeps its own choice in its file, changed on its Properties page (Statistics), where more can be shown: writes, index use, calls, vacuum and analyze.

- **Default:** `ranges`
- **Values:**
  - `ranges`: In ranges: 10k to 100k rows · 1 to 10 MB · 1k to 10k sequential scans · last read 2026-11-20. A range changes only when a number crosses a power of ten.
  - `exact`: Exact numbers: 16,044 rows · 2.4 MB · 10 sequential scans · 3 index scans, as Collect Statistics last collected them.
  - `none`: Hidden: no statistics line under a table's name.
- **Scope:** global or workspace
- **Since:** 0.33.0

### A new Database Dictionary's relationship diagram {#dictionary-relationships}

`dictionary.relationships`

Whether a new dictionary shows its tables and their foreign keys as one diagram after its contents (a Mermaid block, which GitHub draws). Each dictionary keeps its own choice, changed on its Properties page (Shows, Relationship diagram).

- **Default:** `diagram`
- **Values:**
  - `diagram`: Shown: the tables and their foreign keys as an entity relationship diagram after the contents, crow's feet on the lines.
  - `none`: Hidden: no relationship diagram.
- **Scope:** global or workspace
- **Since:** 0.33.0

### Lens marks in a dictionary {#dictionary-lensmarks}

`dictionary.lensMarks`

Whether a Database Dictionary's preview shows the marks your model extensions' lenses lay on its objects and columns, as badges beside them. They are drawn in the preview only, never written into the file. Also in the dictionary's right click as Lens Marks.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.34.0

## Icons

### Color the object kinds {#objects-iconcolors}

`objects.iconColors`

Gives each kind of object its color (tables blue, views green, functions violet, indexes yellow, constraints red, sequences and types gray) in the Objects tab, the Object filter window, the Outline, a DDL viewer's header and tab and a diagram card. A kind's own color, from its right-click menu, wins either way.

- **Default:** `off`
- **Values:**
  - `off`: The kinds wear the tree's text color, unless a kind has its own.
  - `on`: Each kind wears its color.
- **Scope:** global only
- **Since:** 0.35.0

### Icons of rows and kinds {#objects-icons}

`objects.icons`

The icons and colors chosen for the Objects tab's rows and for every row of a kind, in the gallery that Icon… opens from a row's right-click menu or from a folder's Properties tab.

- **Default:** `{}`
- **Scope:** global or workspace
- **Since:** 0.35.0

In settings.json an entry reads `{"kind:tables": {"icon": "l:cat", "color": "blue"}, "public/tables/actor.sql": {"icon": "e:🦊"}}`: a kind as `kind:` and its name, a row by its path in the tree, a folder and everything in it by its path and `/**`. An icon is a name of the gallery (`rocket`, `l:cat`) or `e:` and an emoji; a color is one of yellow, green, blue, red, violet and gray, each a color of the theme, or `none` for a kind. A connection keeps its own the same way, nearer than the workspace's, which is nearer than the global one.

## Tags

### Tag colors {#tags-keys}

`tags.keys`

The color of each tag key (the `@key: value` lines at a comment's end), picked in the list below for the tags of the connection the Objects tab shows: a chip's key wears it wherever a tag shows. Set here, never in the database: the workspace's are the team's.

- **Default:** `{}`
- **Scope:** global or workspace
- **Since:** 0.34.0

The two scopes add up: a workspace key replaces a global one whole, and the rest of both stay. A color is one of yellow, green, blue, red, violet and gray, each a color of the theme. In settings.json an entry reads `{"pii": {"color": "red"}}`. A key with no color stays neutral.

## Statistics

### Object statistics {#stats-show}

`stats.show`

Shows the statistics PostgreSQL already keeps for each object, such as estimated rows, size on disk, scan counts and dead rows. They appear on rows in the Objects tab, in the Properties tab while an object's DDL shows (`stats.ddlMetrics`) and in the editor's completion details.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Collected with one quick query per connection, apart from the snapshot; no table data is read. They are saved, so a reopened workspace shows them without connecting, always with their age.

### Statistics in the tree {#stats-treemetrics}

`stats.treeMetrics`

Which statistics appear on a row in the Objects tab. Empty shows none. Written as a semicolon-separated list of these:

- **Default:** `rows;size;calls`
- **Values:**
  - `rows`: The row estimate ANALYZE keeps.
  - `size`: The size, with indexes, TOAST and partitions.
  - `parts`: How many partitions a partitioned table has.
  - `scans`: Sequential and index scans since the counters were reset.
  - `read`: When a table was last read or an index last used (PostgreSQL 16 and later).
  - `writes`: Rows inserted, updated and deleted since the counters were reset.
  - `dead`: Dead rows vacuum has yet to reclaim.
  - `vacuum`: When vacuum or autovacuum last ran.
  - `analyze`: When ANALYZE last refreshed the row estimate.
  - `calls`: How often a routine was called, when the server tracks it.
- **Scope:** global or workspace
- **Since:** 0.21.0

They always show in this order, whatever order you write. A folder shows the total size and rows of what is in it. When a row is too narrow, numbers drop off from the end, and its tooltip has them all.

### Statistics in an object's Properties {#stats-ddlmetrics}

`stats.ddlMetrics`

Which statistics the Properties tab shows while an object's DDL shows, using the names of `stats.treeMetrics`. Empty shows none.

- **Default:** `rows;size;parts;scans;read;writes;dead;vacuum;analyze;calls`
- **Scope:** global or workspace
- **Since:** 0.21.0

### Recollect statistics when older than {#stats-staleafter}

`stats.staleAfter`

How old the saved statistics may get before they are collected again when the Objects tab shows the connection. Newer ones are shown as they are; older ones are refreshed with one query.

- **Default:** `1h`
- **Values:** `off`, `5m`, `15m`, `1h`, `6h`, `24h`
- **Scope:** global or workspace
- **Since:** 0.21.0

`off` never collects on its own: use Refresh All Statistics in the Objects tab's menu. Until then the saved numbers show with their age.

## Editing tables

### Lock timeout for table changes {#tableedit-locktimeout}

`tableEdit.lockTimeout`

How long Run Changes waits for a table's lock before it gives up, the whole run with it. Every ALTER TABLE takes the strongest lock: a long transaction holding the table would otherwise make the changes wait, and everything else that wants the table wait behind them.

- **Default:** `5s`
- **Values:**
  - `1s`
  - `5s`
  - `30s`
  - `2min`
  - empty: No lock timeout: the changes wait as long as the lock takes.
- **Scope:** global or workspace
- **Since:** 0.32.0

Written into the script as `SET LOCAL lock_timeout`, so you read it with the rest. A run that gives up changes nothing: the changes run in one transaction.

### A new table's first column {#tableedit-newtablecolumn}

`tableEdit.newTableColumn`

The column New Table starts a table with, its primary key.

- **Default:** `identity`
- **Values:**
  - `identity`: `id bigint GENERATED ALWAYS AS IDENTITY`, the primary key.
  - `uuid`: `id uuid DEFAULT gen_random_uuid()`, the primary key (PostgreSQL 13 and later).
  - `none`: No column: the table starts empty.
- **Scope:** global or workspace
- **Since:** 0.32.0

Its name is `tableEdit.keyName`; an identity's type and kind are `tableEdit.keyType` and `tableEdit.identity`.

### A new table's key name {#tableedit-keyname}

`tableEdit.keyName`

What the key a new table starts with is called: New Table, Make Table and a table made between two (a many-to-many line) name it so.

- **Default:** `entity`
- **Values:**
  - `entity`: The table's name in the singular and `_id`: `customer_id` for customers, `category_id` for categories.
  - `id`: `id`, for every table.
  - `table`: The table's name as written and `_id`: `customers_id`.
- **Scope:** global or workspace
- **Since:** 0.33.0

### An identity key's type {#tableedit-keytype}

`tableEdit.keyType`

The type of the number a new table's identity key holds.

- **Default:** `bigint`
- **Values:**
  - `bigint`: `bigint`: room for any number of rows.
  - `integer`: `integer`: up to about two billion rows.
- **Scope:** global or workspace
- **Since:** 0.33.0

### Identity {#tableedit-identity}

`tableEdit.identity`

How a new identity key takes its numbers: a new table's, and the one the Add an identity primary key refactor writes.

- **Default:** `always`
- **Values:**
  - `always`: `GENERATED ALWAYS AS IDENTITY`: the database always gives the number; an INSERT that writes one is refused unless it says OVERRIDING SYSTEM VALUE.
  - `byDefault`: `GENERATED BY DEFAULT AS IDENTITY`: the database gives one unless the INSERT writes its own.
- **Scope:** global or workspace
- **Since:** 0.33.0

### A reference column's name {#tableedit-referencename}

`tableEdit.referenceName`

What a column made to reference another table is called: a foreign key drawn on the diagram, a card's + Reference, Make Table's lines.

- **Default:** `key`
- **Values:**
  - `key`: The key's own name when it names its table (`customer_id`), else the table in the singular and the key's name (`customer_id` for an `id`).
  - `table`: The table's name as written and its key's: `customers_id` for an `id`.
- **Scope:** global or workspace
- **Since:** 0.33.0

### A new foreign key's ON DELETE {#tableedit-ondelete}

`tableEdit.onDelete`

What a foreign key made on the diagram or by Make Table does when the row it references is deleted, unless it says.

- **Default:** `no action`
- **Values:**
  - `no action`: Refused while a row references it (checked at the end of the statement): PostgreSQL's own default.
  - `restrict`: Refused while a row references it, at once.
  - `cascade`: The rows that reference it are deleted with it.
  - `set null`: The rows that reference it keep standing, the reference made NULL.
- **Scope:** global or workspace
- **Since:** 0.33.0

### A column of no type {#tableedit-untypedcolumn}

`tableEdit.untypedColumn`

The type a column takes when a note made a table names none (`- email`).

- **Default:** `text`
- **Scope:** global or workspace
- **Since:** 0.33.0

Any PostgreSQL type, `varchar(200)` for one.
