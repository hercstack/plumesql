---
title: "Settings: Extensions"
description: "Every Extensions setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Extensions

23 settings, under **Settings > Extensions** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

## Marketplace

### Open VSX {#marketplace-openvsx}

`marketplace.openVsx`

The Open VSX section of the Extensions side tab, for browsing and searching the color and file icon themes and the languages of open-vsx.org, the open registry of VS Code extensions.

- **Default:** `ask`
- **Values:**
  - `ask`: The section shows one button that turns it on. Nothing is sent to open-vsx.org before you click it.
  - `on`: The section browses at once, and what you type in the Extensions search is also sent to open-vsx.org.
  - `off`: No section, no Browse Open VSX entries in the theme pickers, menus or command palette, and no language suggested for a file. open-vsx.org is never contacted.
- **Scope:** global only
- **Since:** 0.22.0

A theme you pick is converted into a local copy of your own, under My Extensions, after its license is shown. A language keeps a copy of its grammar, which colors the files it claims; the package's code never runs.

### Suggest extensions and languages {#marketplace-suggest}

`marketplace.suggest`

When PlumeSQL learns which PostgreSQL extensions a database has (its DDL snapshot loads or is built), it names the Marketplace extensions made for them in one Console entry, with Show and Install buttons. A database with PostGIS hears about the PostGIS pack. When a file opens as Plain Text, a Console entry says so once per file extension per start, with Search Open VSX and Don't Show Again.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.22.0

Each extension is suggested at most once, across all workspaces, and never once it is installed. Only extensions recommended for the database's own extensions are suggested, never ones that are merely featured. Nothing opens or installs by itself, and nothing extra is sent to the database or the network. Off stops only the Console entry: the Recommended section of the Extensions side tab stays as it is.

### Read ahead {#marketplace-readahead}

`marketplace.readAhead`

After reading the Marketplace catalog (at startup and once a day), PlumeSQL also downloads every extension's details, files and README, and the featured ones' pictures, so pages, code and installs open without waiting on GitHub. When off, each is downloaded when you open it.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.26.1

Nothing is installed or changed. Files are kept by their content, so a newer catalog fetches only what changed. When a new version of PlumeSQL is found, its release notes and their pictures are read ahead too, so they open at once after the update.

### Update extensions automatically {#marketplace-autoupdate}

`marketplace.autoUpdate`

Installs newer versions of your grid, refactor and theme extensions without asking, whenever the Marketplace catalog is read (at startup, once a day and when you refresh it).

- **Default:** `off`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.22.0

Query and command extensions never update by themselves, because they run SQL or a program: their Update button shows the changes first. A version you rolled back from is not installed again.

### Group the Extensions list by {#marketplace-groupby}

`marketplace.groupBy`

How the Extensions side tab splits its list into sections. The button in the Extensions header and Group By in its menu switch it.

- **Default:** `status`
- **Values:**
  - `status`: Sections by status: Pinned, New, Installed, My Extensions, Recommended and Available.
  - `category`: A section per category, ordered by who it is for (Database administration first), with Pinned and Updates still on top. Each row says its status: Installed, Yours, New, an update, or why it is recommended.
- **Scope:** global or workspace
- **Since:** 0.29.0

## Installing

### Ask before installing {#marketplace-review}

`marketplace.review`

Whether installing or updating an extension asks you first. The question says what the extension can do, read from its code, with the code one click away. Its Don't ask again choice fills this setting and the lists below.

- **Default:** `always`
- **Values:**
  - `always`: Every install and update asks, however it is started, unless one of the lists below passes it.
  - `never`: Installs and updates do not ask, except in the cases below.
- **Scope:** global only
- **Since:** 0.24.0

Even with `never`, three cases still ask. A command extension asks, because it runs a program with your connection's password. Only `command` in `marketplace.reviewSkipKinds` lets it through. An update asks when it can do more than the installed version, or when its code could not be read. Installing several extensions at once asks too, and lists them for you to pick from. An extension's own page never asks: it already shows the same facts, so its Install and Update act at once. With `marketplace.autoUpdate` on, grid, refactor and theme extensions update without asking. Global only: a workspace cannot turn the question off.

### Don't ask for these kinds {#marketplace-reviewskipkinds}

`marketplace.reviewSkipKinds`

Kinds of extension that install and update without asking, comma-separated: `grid`, `refactor`, `theme`, `query`, `command`.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.24.0

### Don't ask for these categories {#marketplace-reviewskipcategories}

`marketplace.reviewSkipCategories`

Marketplace categories whose extensions install and update without asking, comma-separated, spelled as the Extensions side tab shows them (`Charts`, `Formatting`).

- **Default:** empty
- **Scope:** global only
- **Since:** 0.24.0

A command extension still asks, and so does an update that can do more than the installed version.

### Don't ask for these authors {#marketplace-reviewskipauthors}

`marketplace.reviewSkipAuthors`

Authors whose extensions install and update without asking, comma-separated, as an extension's page names them (`PlumeSQL`). A command extension still asks.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.24.0

## Running extensions

### Enable extensions {#extensions-enabled}

`extensions.enabled`

Turns grid and refactor extensions (`.plumesql.js`) on or off. When off, they stay installed and editable, but none of them applies: results show the plain grid, with no view tabs and no extension copy formats, and the editor offers no extension refactors.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Query, command and theme extensions are not affected, nor a script's own `-- @format` and `-- @computed` lines. Errors in an extension still go to the Console.

### Command extensions open in {#extensions-commandopensin}

`extensions.commandOpensIn`

Where a command extension's program opens when you run it: in a tab of its own in the editor area, or as a terminal tab in the Panel, the Left Sidebar or the Right Sidebar. The Terminal is one view: opening in a place it is not moves it there.

- **Default:** `editor`
- **Values:** `editor`, `panel`, `left`, `right`
- **Scope:** global or workspace
- **Since:** 0.34.0

Each extension can choose its own: Opens In in its tab's right-click menu or its row's in Extensions, or Settings on its page. Wherever it opens, its tab's arrow or Move to Panel, Move to Left Sidebar and Move to Right Sidebar take it to the Terminal, and Move to Editor Area on its terminal brings its tab back.

### Command extensions remember their position {#extensions-commandrememberposition}

`extensions.commandRememberPosition`

Open a command extension's program where it was the last time (the editor area, the Panel or a sidebar), once it has been moved or run anywhere, instead of where Command extensions open in says.

- **Default:** `off`
- **Values:** `off`, `on`
- **Scope:** global or workspace
- **Since:** 0.34.0

### Where each command extension opens {#extensions-commandplaces}

`extensions.commandPlaces`

Each command extension's own choices, over the two above: `opensIn` (`editor`, `panel`, `left` or `right`) and `remember` (true or false).

- **Default:** `{}`
- **Scope:** global or workspace
- **Since:** 0.34.0

Keyed by an installed extension's id, or by the store and path of one of your own files, for example `{ "psql": { "opensIn": "panel", "remember": true } }`. Written by Opens In and by Settings on the extension's page.

### View row window {#extensions-viewrowcap}

`extensions.viewRowCap`

The maximum number of rows a result view (a chart, a report) receives. Raise it to chart more points, lower it for speed. For larger results, aggregate in SQL.

- **Default:** `2000`
- **Scope:** global or workspace
- **Since:** 0.21.0

### View on resize {#extensions-viewresize}

`extensions.viewResize`

What a result view (a chart, a map) does when its pane changes size, for example when the Console panel opens, a splitter moves or the window resizes.

- **Default:** `redraw`
- **Values:**
  - `redraw`: Fits the drawing to the new size. A view with hundreds of thousands of points can take seconds to draw again.
  - `keep`: Keeps the drawing at its size, and you scroll to see the rest.
- **Scope:** global or workspace
- **Since:** 0.21.0

Also Keep Size on Resize in the view's menu.

### Extension run timeout (ms) {#extensions-runtimeoutms}

`extensions.runTimeoutMs`

How long, in milliseconds, extension code may run before PlumeSQL stops it, so code that loops forever cannot hang a grid or the editor. A stopped formula reports the timeout in its column.

- **Default:** `2000`
- **Scope:** global or workspace
- **Since:** 0.21.0

It covers loading an extension file, a grid extension's formatting and computed columns, a script's `-- @format` and `-- @computed` lines, value inspectors and refactor extensions. A copy or save format gets at least 10 seconds. Charts and other result views are not limited by it.

### Lenses shown {#lenses-disabled}

`lenses.disabled`

Choose which lenses of your model extensions mark the database's model: the badges and marks on a diagram's cards, in a Database Dictionary's preview, in the object tree and on a Properties page. Uncheck one to stop it.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.34.0

In settings.json this is the list of lenses turned off, `<extension id>/<lens id>` separated by semicolons (`model-checks/missing-primary-key`).

### Slow extension notice (ms) {#extensions-slowms}

`extensions.slowMs`

A refactor extension is asked every time the caret settles in a statement, so the editor waits for it. When one takes longer than this, in milliseconds, on three calls, the Console says so once per version of the extension, naming it and its typical time. 0 turns the notice off.

- **Default:** `50`
- **Scope:** global or workspace
- **Since:** 0.34.0

### Allowed remote script hosts {#extensions-remotescripthosts}

`extensions.remoteScriptHosts`

The hosts a grid extension may load code libraries from, such as a charting library from a CDN. Separate them with commas, as in `cdnjs.cloudflare.com, cdn.jsdelivr.net`. Empty allows none. A library from any other host is refused, and the Console offers to allow its host.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.21.0

Installing an extension that needs a host not on the list asks whether to add it. A library is downloaded once and kept in the global plumesql dir, so it works offline. The System page lists them under Downloaded libraries. A library runs in the view's sandbox, with no access to your database or the app. Global only: a workspace, such as a cloned repository's settings, cannot add a host.

## Query and command extensions

### Log what query extensions run {#actions-logquery}

`actions.logQuery`

Writes an info entry to the Console each time you run a query extension (`.plumesql.sql`): the file, the connection, and the statement with its bound values. Its row buttons are logged the same way.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Runs from its own refresh timer (`@refresh`) are never logged.

### Log what command extensions run {#actions-logcommand}

`actions.logCommand`

Writes an info entry to the Console each time a command extension (`.plumesql.run`) starts a program: the file, the connection and the full command line. A run that ends while you look at another tab gets an entry too, with its exit code and duration.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Passwords never appear there: `{password}` is passed through the environment, never the command line.

## Maps

### Allowed map tile hosts {#extensions-maptilehosts}

`extensions.mapTileHosts`

The hosts a result view's map may load its basemap from (the style, the tiles, and the fonts and icons of its labels), comma-separated, for example `tiles.openfreemap.org`. Empty allows none, and maps draw their rows on a plain background.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.24.0

The map view itself has no network. PlumeSQL fetches each file for it, only from these hosts, and keeps a copy in the global plumesql dir, so an area seen once draws again offline. The System page lists the copies under Map tiles. The host learns which area of the map you look at, never your data. A refused host gets a Console entry that offers to allow it. Global only: a workspace cannot add a host.

### Map basemap style {#extensions-mapstyle}

`extensions.mapStyle`

The basemap a result view's map draws its rows on, as the URL of a MapLibre style. Empty draws every map on a plain background.

- **Default:** `https://tiles.openfreemap.org/styles/positron`
- **Scope:** global only
- **Since:** 0.24.0

The default is OpenFreeMap's Positron (OpenStreetMap data, no key). Others: `https://tiles.openfreemap.org/styles/liberty`, `.../bright`, or a tile server of your own. The style's host must be in `extensions.mapTileHosts`.
