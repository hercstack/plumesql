---
title: "Settings: Application"
description: "Every Application setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Application

21 settings, under **Settings > Application** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

## Text and zoom

### Zoom {#window-zoom}

`window.zoom`

Zooms the whole app, in percent: 100 is normal size. Everything scales together: the editor, the grids, the trees and the pages.

- **Default:** `100`
- **Scope:** global only
- **Since:** 0.21.0

Zoom In, Zoom Out and Reset Zoom (the app menu, the command palette and their shortcuts) change it in steps of 10, and so does the mouse wheel with ⌘ held (Ctrl elsewhere). From 50 to 300. Desktop app only; in a browser, use the browser's own zoom.

### Favorite fonts {#fonts-favorites}

`fonts.favorites`

The fonts every font picker lists first, under Favorites. Add one here with Add font, which opens the same picker, and remove one with its ×.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.28.0

Any font picker's star adds or removes the font too, as does ⌘Enter (Ctrl+Enter elsewhere) on the highlighted font. Stored as font names separated by semicolons.

### Page text size {#window-pagetextsize}

`window.pageTextSize`

The text size, in pixels, of the pages PlumeSQL opens in a tab: Settings, System, a connection's or group's settings, an extension's page, About, Welcome, the release notes and the references. Titles and notes grow and shrink with it.

- **Default:** `13`
- **Scope:** global only
- **Since:** 0.24.0

Only the page's content changes: its header and its list of sections keep their size. From 11 to 20. Also in every page's header (its smaller and bigger text buttons) and its right-click menu, under View. Zoom scales the whole app instead; the editor has `editor.fontSize`.

### Page width {#window-pagewidth}

`window.pageWidth`

How wide the text of a page you read runs: PostgreSQL's documentation, a Markdown file, the release notes, the references, the AI page, an extension's page. Readable keeps each page's own line length, which is easier to read; Full lets the text take the tab's whole width.

- **Default:** `readable`
- **Values:**
  - `readable`: Each page's own line length, its text in a column.
  - `full`: The text runs across the tab's whole width.
- **Scope:** global only
- **Since:** 0.36.0

Also in such a page's header (its width button) and its right-click menu, under View. Forms (Settings, a connection's settings) keep their own width.

### Page font {#window-pagefontfamily}

`window.pageFontFamily`

The font of the pages PlumeSQL opens in a tab (the pages `window.pageTextSize` sizes). Pick a font installed on this computer, or type a CSS font-family list.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.28.0

Empty uses the interface's font. Code shown inside a page keeps the editor's font.

### Interface text size {#window-uitextsize}

`window.uiTextSize`

The text size, in pixels, of the interface around the editor and the pages: the trees, the tabs, the panels, the toolbars, the menus and the status bar.

- **Default:** `13`
- **Scope:** global only
- **Since:** 0.28.0

From 11 to 16. The editor (`editor.fontSize`), the pages (`window.pageTextSize`) and the results grids (`results.fontSize`) have sizes of their own; Zoom scales everything at once.

### Interface font {#window-uifontfamily}

`window.uiFontFamily`

The font of the interface: the trees, the tabs, the panels, the menus and the status bar. Pick a font installed on this computer, or type a CSS font-family list.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.28.0

Empty uses the color theme's interface font, which is the system's own unless the theme names one. The editor has `editor.fontFamily`, the pages `window.pageFontFamily` and the results grids `results.fontFamily`.

## Updates

### Check for updates on startup {#update-checkonstartup}

`update.checkOnStartup`

Looks for a newer PlumeSQL each time the app starts. An update is never installed on its own: the Console tells you about it with a Download Update button, and the app menu (the feather) shows a badge and offers Download Update. It downloads in the background, then Restart to Update installs it; left alone, it installs when PlumeSQL closes.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.24.0

Check for Updates, in the app menu and the native menu, looks any time, whatever this setting says. In a browser, the offer opens the download page instead of installing.

### Show release notes after an update {#update-showreleasenotes}

`update.showReleaseNotes`

After PlumeSQL updates to a new version, opens that version's release notes in a tab on the next start.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.22.0

Only when the version has notes. Never on the very first start, which opens the Welcome tab instead. Show Release Notes, in the Help menu and the command palette, opens them any time.

## PostgreSQL documentation

### Download PostgreSQL's documentation {#docs-download}

`docs.download`

Whether PlumeSQL downloads the documentation of the PostgreSQL versions your connections run, so its pages open from your disk, offline too, and the search and the AI tools read each version whole.

- **Default:** `ask`
- **Values:**
  - `ask`: When your connections run a version whose documentation is not downloaded, the Console asks once a start: Download, Later or Don't Ask Again.
  - `automatic`: Recommended. A version your connections run downloads by itself, in the background, the first time PlumeSQL sees it.
  - `online`: Nothing downloads by itself: a page comes from www.postgresql.org the first time you open it.
- **Scope:** global only
- **Since:** 0.36.0

The version is the one PlumeSQL recorded at a connection's last successful connect: nothing contacts your servers for it. A version downloads in one package from the PostgreSQL project and takes about 15 MB on disk. A beta or a development version never downloads by itself. System ▸ Documentation lists every version, with Download, Update and Delete; Download on a page of the documentation downloads its version whatever this says.

### Documentation read online {#docs-onlineversions}

`docs.onlineVersions`

PostgreSQL versions whose documentation never downloads by itself, whatever `docs.download` says. Deleting a version's documentation on the System page adds it here; downloading it takes it out.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.36.0

Stored as majors separated by semicolons (`15; 14`).

### The PostgreSQL Wiki {#docs-wiki}

`docs.wiki`

Whether the Documentation reads the PostgreSQL Wiki too: the community's articles on administration, performance, monitoring and SQL, beside the documentation in the Documentation tab and in its search, marked as the community's.

- **Default:** `ask`
- **Values:**
  - `ask`: The Console asks once, the first time you read the documentation in a run: Add, Later or Don't Ask Again.
  - `on`: The wiki is downloaded and looked at weekly for pages edited since; only those are read again.
  - `off`: The wiki stays out of the Documentation; its addresses open in the browser.
- **Scope:** global only
- **Since:** 0.36.0

Only the categories useful to someone working with PostgreSQL are read (administration, performance, monitoring, SQL and its snippets, replication, backup, indexes, extensions and a few more), about 300 pages and 5 MB on disk, one page at a time from wiki.postgresql.org (about a minute). The PostgreSQL project does not review the wiki: each page says when it was last edited. System ▸ Documentation lists it with Update and Delete.

### Download your extensions' documentation {#docs-extensions}

`docs.extensions`

Whether PlumeSQL downloads the documentation of the extensions your databases have installed, matched to the version installed: PostGIS, TimescaleDB, Citus, pgvector, pg\_cron, pg\_partman, pgAudit, pg\_repack, HypoPG, plpgsql\_check, pgTAP, pg\_hint\_plan, H3, pg\_stat\_monitor, pgvectorscale and Orafce.

- **Default:** `ask`
- **Values:**
  - `ask`: When a database's objects show an extension whose documentation is not downloaded, the Console asks once a start: Download, Later or Don't Ask Again.
  - `automatic`: The documentation of an extension your databases have installed downloads by itself, the first time PlumeSQL sees it.
  - `off`: Nothing is offered nor downloaded; the editor's hovers link the extension's pages on the web.
- **Scope:** global only
- **Since:** 0.36.0

The version is the one the database's DDL snapshot recorded: nothing contacts your servers for it. PostGIS's manual comes from its project's package for the version's minor (about 3 MB on disk), TimescaleDB's SQL reference with its Toolkit's from www.tigerdata.com (one book for every version, about 1 MB, its pages saying since which release each function exists), Citus's from docs.citusdata.com for the version's minor (about 1 MB), the others' README and documents from GitHub at the version's tag. A downloaded manual opens in a tab and is in the Documentation tab's search; System ▸ Documentation lists each with Update and Delete.

### Frequent in the Documentation tab {#docs-showfrequent}

`docs.showFrequent`

Shows Frequent in the Documentation sidebar tab: the pages of the documentation you have read on the most days.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.36.0

It lists up to 12, a page read on one day only not yet. Also switched from the Documentation tab's menu.

### Show the Documentation tab when a page opens {#docs-revealside}

`docs.revealSide`

Brings the Documentation sidebar tab into view whenever a page of the documentation opens in a tab (from a hover, F12, a link, the command palette), its contents marking the page. Off, the sidebars stay as they are; Show in Documentation, in a page's More actions menu, shows it when you ask.

- **Default:** `off`
- **Values:** `off`, `on`
- **Scope:** global only
- **Since:** 0.36.0

Also switched from the Documentation tab's menu (Show When a Page Opens). It opens the sidebar the tab is in when that sidebar is hidden, and never takes the focus from where you are typing.

### Icons of the extensions' documentation {#docs-extensionicons}

`docs.extensionIcons`

How the documentation of PostgreSQL extensions (PostGIS, pgvector, TimescaleDB ...) is pictured in the Documentation tab, the System page and a documentation page's header, beside the elephant of PostgreSQL's own documentation and the W of the PostgreSQL Wiki.

- **Default:** `shared`
- **Values:**
  - `shared`: One picture, a puzzle piece, for every extension: it says the page comes from an extension.
  - `each`: Each extension its own picture of what it does: a globe for PostGIS, a chart for TimescaleDB, nodes for Citus, a book for one without a picture.
- **Scope:** global only
- **Since:** 0.36.0

An icon theme may draw any of them (`docs.extension`, `docs.postgis` ...).

### SQL examples in the Outline {#docs-outlinecode}

`docs.outlineCode`

Lists a documentation page's SQL examples in its Outline (the Properties tab), each by its first words, under the section it stands in.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.36.0

Also switched from the Properties tab's menu while a page of the documentation shows its Outline.

### Terms in the Outline {#docs-outlineterms}

`docs.outlineTerms`

Lists the terms a documentation page defines in its Outline (the Properties tab): a command's parameters, the settings, the glossary's words, psql's commands.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.36.0

Also switched from the Properties tab's menu while a page of the documentation shows its Outline.

### Tables and examples in the Outline {#docs-outlinetables}

`docs.outlineTables`

Lists a documentation page's numbered tables, examples and figures in its Outline (the Properties tab), each by its caption.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.36.0

Also switched from the Properties tab's menu while a page of the documentation shows its Outline.

### Notes in the Outline {#docs-outlinenotes}

`docs.outlineNotes`

Lists a documentation page's notes, tips, warnings, cautions and important remarks in its Outline (the Properties tab), each by its first words.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.36.0

Also switched from the Properties tab's menu while a page of the documentation shows its Outline.

## Storage

### Workspace settings storage {#settings-workspacestorage}

`settings.workspaceStorage`

Where a new workspace keeps its settings, the first time it saves any.

- **Default:** `global`
- **Values:**
  - `global`: In the global plumesql dir, next to the workspace's session, so PlumeSQL adds nothing to your repository.
  - `workspace`: In `.plumesql/settings.json` inside the workspace, where you can commit it and share it with your team.
- **Scope:** global only
- **Since:** 0.21.0

A workspace that already has a settings file keeps it where it is. A `.plumesql/settings.json` in the workspace always wins, so a team's committed settings apply on checkout. To move one workspace's file, use the strip at the top of the Settings page's Workspace tab, the Explorer's workspace root menu, or the command palette (Store Workspace Settings in the Repository, or Outside the Repository). The Welcome tab's Working with a team card can move it into the repository, and it switches this setting too.
