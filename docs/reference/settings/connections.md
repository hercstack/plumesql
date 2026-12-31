---
title: "Settings: Connections"
description: "Every Connections setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Connections

26 settings, under **Settings > Connections** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

## Click

### Click on a connection {#connections-click}

`connections.click`

What a single click on a connection in the Connections tree does.

- **Default:** `objects`
- **Values:**
  - `objects`: Shows its objects in the Objects tab, which always shows the active tab's connection. With no tab on a connection it shows them at once, and a new script takes that connection. With a script on another connection it does what the setting below says: asks, or one of the question's answers.
  - `edit`: Opens the connection's editor.
  - `nothing`: Only selects the row.
- **Scope:** global or workspace
- **Since:** 0.22.0

Enter does what a click does, and Space what a double click does. When a click shows objects and a double click does something else, the click waits a moment to see whether a second click follows. F2 renames the connection in place; Edit, in the row's menu and on the row's pencil, opens its editor. Also in the row's right-click menu, under On Click. Whatever it does, a click (or a double click) while the active script has no connection gives the script that connection; it connects on its first run. The row's menu has Assign to, for a script on another connection.

### With a script on another connection {#connections-otherscript}

`connections.otherScript`

What showing a connection's objects does while the tab in front is a script on another connection. The Objects tab always shows the active tab's connection, so something has to give.

- **Default:** `ask`
- **Values:**
  - `ask`: Asks each time. The question can set this for next time.
  - `assign`: Assigns the connection to the script in front. Its session ends, and it asks first when the session has an open transaction or temporary tables.
  - `script`: Opens a new script on the connection.
  - `tab`: Opens the connection's own tab (its editor), which shows its objects and leaves the script as it is.
- **Scope:** global or workspace
- **Since:** 0.35.0

A script whose file names its connection (@connection) cannot be assigned another, so Assign asks there. The arrow keys never do any of this.

### Double click on a connection {#connections-dblclick}

`connections.dblclick`

What a double click on a connection in the Connections tree does.

- **Default:** `nothing`
- **Values:**
  - `nothing`: Nothing more than the single click does.
  - `objects`: Shows its objects in the Objects tab, the same way a click can.
  - `edit`: Opens the connection's editor and keeps its tab open.
- **Scope:** global or workspace
- **Since:** 0.22.0

Space on the selected row does the same. Also in the row's right-click menu, under On Double-Click.

## Discovery

### Discovery depth {#discover-depth}

`discover.depth`

How many folder levels below the workspace root PlumeSQL searches for connection details in project files, such as `.env` files, `appsettings.json` and compose files. What it finds appears under Discovered in the Connections tree.

- **Default:** `2`
- **Scope:** global or workspace
- **Since:** 0.21.0

`0` searches only the root folder; `2` covers layouts like `config/` and `apps/api/config/`. At most `8`. Hidden folders and dependency or build folders (`node_modules`, `vendor`, `target`, `dist` and similar) are skipped. Files are only read, never run.

## Safety

### Production guard: structure changes {#connection-guardschema}

`connection.guardSchema`

What happens when something you run from the editor would change the database structure: `CREATE`, `ALTER`, `DROP`, `COMMENT`, `GRANT`, `REVOKE` and similar. PlumeSQL checks the SQL before sending it.

- **Default:** `allow`
- **Values:**
  - `allow`: Runs without asking.
  - `ask`: Asks once per run, naming the statements that change structure.
  - `block`: Refuses the run. Nothing is sent to the server.
- **Scope:** global or workspace
- **Since:** 0.21.0

`DO`, `CALL` and `EXECUTE` always ask while either guard, for structure or for data changes, is not `allow`, since their effect cannot be seen in advance. A group or connection can set its own in its editor. The most specific one wins: a connection's over its group's, a group's over this setting. A script's `@confirm-writes` line can only make the guard stricter. The guard is a safety net: only a connection's Read only setting is enforced by the server.

### Production guard: data changes {#connection-guarddata}

`connection.guardData`

What happens when something you run from the editor would change data: `INSERT`, `UPDATE`, `DELETE`, `MERGE`, `TRUNCATE`, `COPY ... FROM`, and table rewrites such as `VACUUM FULL`, `CLUSTER`, `REPACK`, `REINDEX` and `REFRESH MATERIALIZED VIEW`. PlumeSQL checks the SQL before sending it.

- **Default:** `allow`
- **Values:**
  - `allow`: Runs without asking.
  - `ask`: Asks once per run, naming the statements that change data, and warns about an `UPDATE` or `DELETE` without `WHERE`.
  - `block`: Refuses the run, and rows in the results grid cannot be edited. Nothing is sent to the server.
- **Scope:** global or workspace
- **Since:** 0.21.0

`DO`, `CALL` and `EXECUTE` always ask while either guard, for structure or for data changes, is not `allow`, since their effect cannot be seen in advance. A group or connection can set its own in its editor. The most specific one wins: a connection's over its group's, a group's over this setting. A script's `@confirm-writes` line can only make the guard stricter. The guard is a safety net: only a connection's Read only setting is enforced by the server.

### Log structure and data changes {#connection-logchanges}

`connection.logChanges`

Writes an entry with the SQL to the Console for runs that changed the database structure or data. It goes by what PostgreSQL reports each statement did, so it records real changes, never plain reads.

- **Default:** `tx`
- **Values:**
  - `tx`: Only runs inside an open transaction.
  - `always`: Every run that changed something.
  - `off`: No entries.
- **Scope:** global or workspace
- **Since:** 0.21.0

`DO` and `CALL` count, since they may change anything. A group or connection can set its own in its editor; the most specific value wins.

### Confirm commit {#connection-confirmcommit}

`connection.confirmCommit`

Asks before a `COMMIT` makes an open transaction's changes permanent, and shows what the transaction did since `BEGIN`: structure changes, data changes and row counts. A transaction that changed nothing commits without asking.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

`END` counts as a `COMMIT`; `COMMIT PREPARED` does not. A group or connection can set its own in its editor; the most specific value wins.

## Availability

### Check connections automatically {#connection-checkautomatically}

`connection.checkAutomatically`

Checks every connection in the background at startup and when you return to the window, so the dots in the Connections tree show which servers are up right now. Each check opens a short connection that briefly takes a slot on the server, which is why this is off by default.

- **Default:** `off`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.21.0

When off, three checks still happen. At startup, the workspace's own connections are checked: those found in its files and those its open tabs use. A connection is also checked right after you edit it. And a connection that is not answering is checked every 10 seconds while you have it in view, in the Objects tab or in the active tab, so it turns available by itself once its server runs again. Every connection you open updates its dot too. The other dots keep their last known state until you choose Check Every Connection in the Connections pane's menu. A connection or group whose automatic check is set to Off in its editor is never checked in the background.

### Connection check timeout (ms) {#connection-checktimeout}

`connection.checkTimeout`

How long an availability check waits for a server before marking it not available, in milliseconds. A connection through an SSH tunnel gets up to 10 seconds more, for the tunnel to come up first. Keep it short: a server that does not answer holds up the check for this long.

- **Default:** `3000`
- **Scope:** global or workspace
- **Since:** 0.21.0

At most `30000`.

### Connection check interval (s) {#connection-checkinterval}

`connection.checkInterval`

Checks the connections again every this many seconds while the window is visible, on top of the checks at startup and when you return to the window. `0` turns the repeat off.

- **Default:** `0`
- **Scope:** global or workspace
- **Since:** 0.21.0

Works only while `connection.checkAutomatically` is on. No checks run while the window is hidden.

## Tree

### Descriptions in the connections tree {#connection-treedescriptions}

`connection.treeDescriptions`

Shows each connection's description under its row in the Connections tree, cut to `tree.descriptionLength` characters. When off, rows stay compact; the description is still in the row's tooltip and the connection editor.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Also in the Connections pane's menu (Show Descriptions, Hide Descriptions), which saves the choice for the workspace.

### Connection display {#connection-display}

`connection.display`

Whether a connection reads name first or url first, wherever it is shown: the Connections tree, the connection pickers, a tab's connection and the Objects tab's header.

- **Default:** `name`
- **Values:**
  - `name`: The display name, then the url.
  - `url`: The url, then the display name.
- **Scope:** global or workspace
- **Since:** 0.19.0

A connection without a name always shows its url first.

### Show not available connections {#connection-showunavailable}

`connection.showUnavailable`

Lists connections whose last availability check failed. When off, they are hidden until a check reaches them again.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Group and kind nodes still count the hidden ones. Also in the Connections pane's menu, which saves the choice for the workspace.

### Show connections of other workspaces {#connection-showotherworkspaces}

`connection.showOtherWorkspaces`

Whether this window offers the Vault connections that belong only to other workspaces. A Vault connection, or its group, belongs to every workspace until the Workspaces entry of its menu in the Connections tree names some.

- **Default:** `off`
- **Values:**
  - `off`: They are left out of the Connections tree (its counts say how many), the connection pickers, what an AI tool is served through the MCP server and a check of every connection.
  - `on`: Every Vault connection is offered everywhere, those of other workspaces dimmed in the tree.
- **Scope:** global or workspace
- **Since:** 0.36.0

A tab here that uses one keeps it, and the tree shows it, dimmed. A script's `@connection` line finds it whatever this says. Discovered connections are their workspace's already. Also in the Connections pane's menu, which saves the choice for the workspace.

## Session

### Session application\_name {#connection-applicationname}

`connection.applicationName`

The `application_name` every PlumeSQL session reports, so you can tell its sessions apart in `pg_stat_activity`. It is a template: the default `plumesql {owner}@{workspace}` gives, for example, `plumesql tab@myproject`.

- **Default:** `plumesql {owner}@{workspace}`
- **Scope:** global or workspace
- **Since:** 0.20.0

`{owner}` is what the session is for: `tab` for a query tab, `schema` for the Objects tab, `snapshot`, `check`, `test` and a few more. `{file}` is the tab's title, `{workspace}` the workspace folder's name (`{dir}` also works). The result is cut to 63 bytes, PostgreSQL's limit.

### Connect timeout (s) {#connection-connecttimeout}

`connection.connectTimeout`

How long to wait for the server when opening a connection before giving up, in seconds. It applies to every connection PlumeSQL opens: query tabs, the Objects tab, DDL snapshot builds and connection tests.

- **Default:** `15`
- **Scope:** global or workspace
- **Since:** 0.21.0

Availability checks have their own limit, `connection.checkTimeout`. Unlike libpq's `connect_timeout`, `0` does not wait forever: it falls back to 15 seconds.

### Session search\_path {#connection-searchpath}

`connection.searchPath`

The `search_path` every session starts with, for example `app, public`. PostgreSQL uses it to find tables and functions you name without a schema, and creates objects without a schema in the first one that exists. Empty keeps the server's default.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.21.0

The editor's completion and checks find unqualified names in the same order.

### Session time zone {#connection-timezone}

`connection.timeZone`

The `TimeZone` every session starts with, for example `UTC` or `Europe/Zagreb`. It decides how `timestamptz` values appear in results and how times written without a zone are read. Empty keeps the server's default.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.21.0

An invalid zone makes the connection fail with PostgreSQL's own error.

### Session statement\_timeout {#connection-statementtimeout}

`connection.statementTimeout`

The `statement_timeout` every session starts with: PostgreSQL cancels any statement that runs longer than this. Write it in PostgreSQL's form, for example `30s` or `5min`; a plain number is milliseconds. Empty keeps the server's default, which is usually no limit.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.21.0

It applies to every session PlumeSQL opens for the connection, so a very short limit can also stop a DDL snapshot build. An invalid value makes the connection fail with PostgreSQL's own error.

### Session idle\_in\_transaction\_session\_timeout {#connection-idletransactiontimeout}

`connection.idleTransactionTimeout`

The `idle_in_transaction_session_timeout` every session starts with: PostgreSQL ends a session that sits idle inside an open transaction for longer than this, and rolls the transaction back. A forgotten open transaction holds locks and keeps old rows from being cleaned up.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.21.0

Write it in PostgreSQL's form, for example `10min`; a plain number is milliseconds. Empty keeps the server's default, which is usually no limit. An invalid value makes the connection fail with PostgreSQL's own error.

### Additional session parameters {#connection-sessionparameters}

`connection.sessionParameters`

Other run-time parameters every session starts with, as `name=value` pairs separated by `;`, for example `lock_timeout=2s; DateStyle=ISO`. Any parameter PostgreSQL lets a session set when it connects works.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.21.0

At most 16 entries. An entry without `=`, with an empty value or with an invalid name is skipped. An invalid value makes the connection fail with PostgreSQL's own error.

### Run on connect {#connection-onconnect}

`connection.onConnect`

SQL a tab's session runs right after it connects, one statement or several, for example `select name from app.instance`. Its answer goes to the Console, so you see which server a tab is on. It runs as you wrote it on the tab's own session: what it `SET`s stays with the tab.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.35.0

Here it applies to every connection that has none of its own; a group or a connection sets its own in its editor, where the field takes several lines. Saving a command that is new or changed asks first (the system's own confirmation in the desktop app), and one that got into the settings any other way does not run until you review it from the Console. Never read from a workspace: a cloned repository does not choose SQL that runs on your servers. Only a tab runs it, never a background check or a snapshot. A statement the server refuses is an error in the Console and the tab stays connected; a command that runs longer than 30 seconds is canceled.

### Run on connect: where the answer goes {#connection-onconnectanswer}

`connection.onConnectAnswer`

Where the answer of Run on connect is shown: `info` in the Console like any other news, `quiet` in the Console with no corner notification, `result` in the tab's own results as a grid, `off` nowhere.

- **Default:** `info`
- **Values:** `info`, `quiet`, `result`, `off`
- **Scope:** global or workspace
- **Since:** 0.35.0

With `result` the command runs as a run of the tab, so its rows are a results grid like any other and its messages are in Messages. When the tab connects on its own (you pick its connection, Reconnect) that is a run of its own; when your own Run is what connects the tab, the results show two grids, the command first and then yours. The command runs whatever this says. An error of the command is always shown.

### Run on connect: the server's messages {#connection-onconnectmessages}

`connection.onConnectMessages`

Whether the entry also carries what the server said while the command ran (`NOTICE`, `WARNING`, a `RAISE` of your own).

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.35.0

### Run on connect: rows shown {#connection-onconnectrows}

`connection.onConnectRows`

The most rows of each result the entry shows; the entry says how many there were when it leaves some out.

- **Default:** `50`
- **Scope:** global or workspace
- **Since:** 0.35.0

Between 0 and 1000.
