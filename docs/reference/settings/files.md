---
title: "Settings: Files"
description: "Every Files setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Files

35 settings, under **Settings > Files** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

## Click

### Click on a file {#files-click}

`files.click`

What a single click on a file in the Explorer does.

- **Default:** `open`
- **Values:**
  - `open`: Opens the file in the preview tab, which the next file you open replaces.
  - `nothing`: Only selects the row.
- **Scope:** global or workspace
- **Since:** 0.22.0

Enter does what a click does. With `tabs.preview` off, `open` opens a regular tab. Also in the row's right-click menu, under On Click.

### Double click on a file {#files-dblclick}

`files.dblclick`

What a double click on a file in the Explorer does.

- **Default:** `keep`
- **Values:**
  - `keep`: Opens the file in a regular tab that stays open, not in the preview tab.
  - `nothing`: Does nothing. A double click on the preview tab itself still keeps it.
- **Scope:** global or workspace
- **Since:** 0.22.0

Space does what a double click does. Also in the row's right-click menu, under On Double-Click.

## Roots

### Frequent root {#files-showfrequent}

`files.showFrequent`

Shows the Frequent root at the top of the Explorer: the files and scripts you open most in this workspace.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

It lists up to 12, most opened first. Also switched from the Explorer menu, the Explorer filter window and the root's own right-click menu, which save the choice for the workspace.

### Diagrams root {#files-showdiagrams}

`files.showDiagrams`

Shows the Diagrams root near the top of the Explorer, under Frequent: every database diagram (.plumesql-diagram.json) in the workspace and the script stores, each still in its own folder too.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.36.0

It appears only once the workspace has one, starts folded, and says how many there are. Also switched from the Explorer menu, the Explorer filter window and the root's own right-click menu, which save the choice for the workspace.

### Reports root {#files-showreports}

`files.showReports`

Shows the Reports root near the top of the Explorer, under Frequent: every script's report (.report.md) in the workspace and the script stores, each still in its own folder too.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.36.0

It appears only once the workspace has one, starts folded, and says how many there are. Also switched from the Explorer menu, the Explorer filter window and the root's own right-click menu, which save the choice for the workspace.

### Database Dictionaries root {#files-showdictionaries}

`files.showDictionaries`

Shows the Database Dictionaries root near the top of the Explorer, under Frequent: every Database Dictionary in the workspace, each still in its own folder too.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.36.0

It appears only once the workspace has one, starts folded, and says how many there are. Also switched from the Explorer menu, the Explorer filter window and the root's own right-click menu, which save the choice for the workspace.

### Data Files root {#files-showdatafiles}

`files.showDataFiles`

Shows the Data Files root near the top of the Explorer, under Frequent: every file that opens as a grid (.csv, .tsv, .xlsx, .xlsm) in the workspace, each still in its own folder too.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.36.0

It appears only once the workspace has one, starts folded, and says how many there are. Also switched from the Explorer menu, the Explorer filter window and the root's own right-click menu, which save the choice for the workspace.

### Highlights root {#files-showhighlights}

`files.showHighlights`

Shows the Highlights root near the top of the Explorer, under Frequent: what the highlighter pen marked in this workspace's files, in the documentation and in Global Files, a row for each paragraph or statement marked.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.36.0

It appears only once something is marked, starts folded, and says how many rows it holds. Also switched from the Explorer menu, the Explorer filter window and the root's own right-click menu, which save the choice for the workspace.

### Global Files: in all workspaces {#files-showglobalscripts}

`files.showGlobalScripts`

Shows, under Global Files in the Explorer, the files that are in every workspace: scripts, saved commands, diagrams, documents and tables. PlumeSQL keeps them in its own folder, outside any workspace.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Global Files is hidden when both this and the one for this workspace only are off; with one off, Global Files says that some are not shown. The Explorer menu and the Explorer filter window switch both together and save the choice for the workspace.

### Global Files: only in this workspace {#files-showscripts}

`files.showScripts`

Shows, under Global Files in the Explorer, the files that are only in this workspace, a folder mark after their names. PlumeSQL keeps them in its own folder, so they never land in your repository.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Global Files is hidden when both this and the one for all workspaces are off; with one off, Global Files says that some are not shown. The Explorer menu and the Explorer filter window switch both together and save the choice for the workspace.

### Workspace files root {#files-showworkspace}

`files.showWorkspace`

Shows the files of the workspace folder in the Explorer. When off, PlumeSQL does not read the folder at all, which helps when it is very large or you only work with scripts.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

If every root is turned off, the workspace files show anyway. Also switched from the Explorer menu and the Explorer filter window, which save the choice for the workspace.

### Frequent files history {#files-frequentlimit}

`files.frequentLimit`

How many opened files and scripts PlumeSQL remembers per workspace. This history feeds the Explorer's Frequent root and the recent files in the Go to Tab or File picker.

- **Default:** `50`
- **Scope:** global or workspace
- **Since:** 0.21.0

Between 5 and 500. When the history is full, the file opened longest ago is dropped. The Frequent root shows only the 12 most opened.

## Filter

### Hidden file kinds {#files-hidekinds}

`files.hideKinds`

Which kinds of file the Explorer hides, in every root. Empty shows every kind. Written as a comma-separated list of these kinds:

- **Default:** `other`
- **Values:**
  - `sql`: SQL scripts (`.sql`).
  - `command`: Saved commands (`.run`).
  - `diagrams`: Database diagrams (`.plumesql-diagram.json`).
  - `markdown`: Markdown documents (`.md`, `.markdown`), a Database Dictionary among them.
  - `sources`: Files connections are discovered from, such as `.env` or `docker-compose.yml`.
  - `backups`: pg\_dump archives (`.dump`, `.backup`).
  - `data`: Tables saved as files (`.csv`, `.tsv`) and Excel workbooks (`.xlsx`, `.xlsm`).
  - `other`: Every other file.
- **Scope:** global or workspace
- **Since:** 0.21.0

The Explorer filter window and File Kinds in the Explorer menu change it for the workspace. Search in Files follows it when its include box is empty.

### Include file patterns {#files-glob}

`files.glob`

Shows extra workspace files in the Explorer by name pattern, on top of the kinds it shows. Use it to list a few of the other files, such as Markdown notes, without showing every file.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.20.0

Separate patterns with `;`. They match the path within the workspace, ignoring case, and `**` matches across folders, as in `**/*.md`. A file of a named kind (SQL scripts, commands, sources, backups, data) still follows `files.hideKinds`. Also editable in the Explorer filter window, as Also include, which saves it for the workspace.

### Exclude file patterns {#files-exclude}

`files.exclude`

Hides files and folders in the Explorer by name pattern, in every root and whatever their kind. A hidden folder hides everything in it.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.21.0

Separate patterns with semicolons. They match the path within its root, ignoring case, and `**` matches across folders (for example `**/node_modules/**;**/*.test.sql`). Editable in the Explorer filter window, which saves it for the workspace.

### Empty folders {#files-emptydirs}

`files.emptyDirs`

Whether the Explorer shows folders that hold no file it lists: an empty folder, or one with only hidden kinds of file in it.

- **Default:** `hide`
- **Values:** `hide`, `show`
- **Scope:** global or workspace
- **Since:** 0.20.0

A folder you create in the Explorer stays visible until the next full reload, even with `hide`. Also in the Explorer filter window, which saves it for the workspace.

## Tree

### Compact folders {#files-compactfolders}

`files.compactFolders`

Shows a chain of folders that each hold only one folder as a single row (`src/main/java`), as VS Code does. When off, every folder has its own row.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

The row stands for the deepest folder: that is the one opened, renamed and created into. Also in the Explorer filter window, which saves it for the workspace.

### Order files by {#files-sortorder}

`files.sortOrder`

How the Explorer orders the items inside a folder. Folders always come before files.

- **Default:** `name`
- **Values:**
  - `name`: Alphabetically.
  - `size`: Largest first. A folder counts the total size of everything in it.
  - `modified`: Most recently changed first. A folder counts its newest file.
- **Scope:** global or workspace
- **Since:** 0.21.0

Also in the Explorer menu, as Sort by Name, Size or Modified.

### Connections in the Explorer {#files-treeconnections}

`files.treeConnections`

Shows, after a file's name in the Explorer, a mark for each connection it runs on: the ones its `@connection` lines name, or the connection picked for it. A file that defines connections (a `.env`, a Compose file...) shows the ones it defines, and with two or more unfolds into a row each, opening the file at the line that defines it. The tooltip names each one.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.24.0

Each mark is the connection's elephant in its color (neutral without one, as beside Run), with a dot at its corner for the state. Green: the file's tab is connected. Grey: not connected. Red: the server does not answer. Hollow: the named connection does not exist. A file PlumeSQL discovered connections in, such as a `.env` or a compose file, shows each one's elephant with no dot: it defines the connection, it does not run on it. Click that elephant to show the connection in Connections. Also in the Explorer menu, under Connections.

### File descriptions in the Explorer {#files-treedescriptions}

`files.treeDescriptions`

Shows a file's `@description`, from the comment at its top, dim and italic under its row in the Explorer. When off, rows stay compact and the description is still in the row's tooltip.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Cut to `tree.descriptionLength` characters. Also in the Explorer menu, under Descriptions.

### Statements in the Explorer {#files-treestatements}

`files.treeStatements`

Lets a SQL file of two or more statements unfold in the Explorer into one row per statement, named as in the Outline. Click a statement to open the file with it selected.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.32.0

Only the top level: what is inside a statement is the Outline's. An open file's rows follow its unsaved text. Also in the Explorer menu, under Statements.

### History in the Explorer {#files-treehistory}

`files.treeHistory`

Lets a file with two or more kept versions unfold in the Explorer into a History row, and that row into the versions. Click a version to see what it changed.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.38.0

Also in the Explorer menu, under Show on Rows. Off, a file's versions are still on the History page of Properties.

### Icons of rows {#files-icons}

`files.icons`

The icons and colors chosen for the Explorer's rows, in the gallery that Icon… opens from a row's right-click menu.

- **Default:** `{}`
- **Scope:** global or workspace
- **Since:** 0.35.0

In settings.json an entry reads `{"notes": {"icon": "l:book-open", "color": "yellow"}}`, a row by its path in the Explorer, a folder and everything in it by its path and `/**`. The workspace's entry for a row is nearer than the global one.

### Statistics in the Explorer {#files-treemetrics}

`files.treeMetrics`

Which numbers the Explorer shows on its rows. Empty shows none. Written as a semicolon-separated list of these:

- **Default:** `size;files`
- **Values:**
  - `size`: A file's size, or a folder's total.
  - `files`: The number of files in a folder.
  - `modified`: How long ago it changed. For a folder, its newest file.
- **Scope:** global or workspace
- **Since:** 0.21.0

They cost nothing extra to read. When a row is too narrow, numbers drop off from the end. File Statistics in the Explorer menu turns them on or off.

### Mark a file as big above {#files-bigsize}

`files.bigSize`

Files at least this large show their size in amber in the Explorer, so you notice them before opening. Nothing is blocked or hidden.

- **Default:** `1 MB`
- **Values:** `off`, `256 KB`, `512 KB`, `1 MB`, `2 MB`, `5 MB`, `10 MB`
- **Scope:** global or workspace
- **Since:** 0.21.0

`off` marks nothing. The mark is on the size number, so it shows only while `size` is in `files.treeMetrics`. Folders are never marked.

### Mark a file as slow to open above {#files-hugesize}

`files.hugeSize`

Files at least this large show their size in red in the Explorer: they open, but the editor is slow with them. Nothing is blocked.

- **Default:** `10 MB`
- **Values:** `off`, `2 MB`, `5 MB`, `10 MB`, `20 MB`, `50 MB`, `100 MB`
- **Scope:** global or workspace
- **Since:** 0.21.0

`off` marks nothing. Keep it above `files.bigSize`, or the amber mark never shows. Like the amber mark, it needs `size` in `files.treeMetrics`.

## History

### Keep versions of files {#history-enabled}

`history.enabled`

Keeps the earlier texts of your files: each time PlumeSQL saves one, and when it finds that another program has changed one since. They stay on this computer, in PlumeSQL's own folder, never in the workspace.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.38.0

Off, no new version is kept; the ones already kept stay until you delete them (System, Storage, or Delete History in the menu of a file's History).

### Versions of a file {#history-maxversions}

`history.maxVersions`

The most versions kept of one file. The oldest goes first.

- **Default:** `50`
- **Scope:** global or workspace
- **Since:** 0.38.0

A version you gave a name is not counted and is never removed on its own.

### Days a version is kept {#history-maxdays}

`history.maxDays`

A version older than this many days is removed when its file is next saved or PlumeSQL next starts. 0 keeps them whatever their age.

- **Default:** `90`
- **Scope:** global or workspace
- **Since:** 0.38.0

A version you gave a name stays, and so does the newest version of each file.

### Largest file with a history (KB) {#history-maxfilesize}

`history.maxFileSize`

A file larger than this, in kilobytes, keeps no versions. Files that are not text, such as Excel workbooks and pictures, never do.

- **Default:** `256`
- **Scope:** global or workspace
- **Since:** 0.38.0

### Files without a history {#history-exclude}

`history.exclude`

Files whose versions are not kept, by name pattern. The default leaves out the files that usually hold passwords and keys.

- **Default:** `**/.env*;**/*.env;**/.pgpass;**/pgpass.conf;**/pg_service.conf;**/.pg_service.conf;**/*.pem;**/*.key;**/id_rsa*;**/id_ed25519*`
- **Scope:** global or workspace
- **Since:** 0.38.0

Separate patterns with `;`; `**/` matches any folder. A password written in any other file, such as a compose file or `appsettings.json`, is in its versions too: add such a file here.

## Open files

### Markdown files open as {#markdown-openas}

`markdown.openAs`

How a Markdown file (`.md`) opens.

- **Default:** `preview`
- **Values:**
  - `preview`: The rendered document, as it reads. A double click on a part of it opens the source at that line.
  - `split`: The text on the left to edit and the rendered document on the right, which follows the text as you type and scroll.
  - `source`: Its text in the editor, with buttons for headings, emphasis, code, links, lists and quotes.
- **Scope:** global or workspace
- **Since:** 0.28.0

The Preview, Split and Source switch above a file overrides this for that file: from then on it opens the way you last left it.

### Auto save {#files-autosave}

`files.autoSave`

Saves file and script tabs to disk a second after you stop typing, and before a tab closes. When off, changes stay in the tab until you save: a tab with unsaved changes shows a dot, and closing it asks whether to save.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.20.0

`Ctrl+S` (`Cmd+S` on macOS) saves at any time either way, and unsaved changes survive a restart. Auto save never recreates a file deleted outside PlumeSQL, nor overwrites one that changed on disk while you were editing it, nor writes a settings.json edit that does not read yet (a line half typed); those wait for your own save.

### Auto refresh open files (seconds) {#files-autorefresh}

`files.autoRefresh`

How often, in seconds, PlumeSQL checks open file tabs and the Explorer for changes made outside the app while its window is visible. A tab without unsaved changes reloads, and new files appear.

- **Default:** `off`
- **Values:** `off`, `2`, `5`, `10`, `30`
- **Scope:** global or workspace
- **Since:** 0.21.0

With `off` it still checks each time the window regains focus, which is usually enough; a few seconds helps when PlumeSQL sits next to another editor. Nothing is checked while the window is hidden.

## Search

### Search results cap {#search-maxresults}

`search.maxResults`

The maximum number of matches Search shows. When reached, the search stops and the panel says so, so a broad pattern in a large workspace cannot slow the app down.

- **Default:** `2000`
- **Scope:** global or workspace
- **Since:** 0.21.0
