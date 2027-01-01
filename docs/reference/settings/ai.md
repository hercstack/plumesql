---
title: "Settings: AI"
description: "Every AI setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# AI

15 settings, under **Settings > AI** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

### AI features {#ai-enabled}

`ai.enabled`

Every AI feature of PlumeSQL, the MCP server included. `off` turns them all off and hides them: the AI page then shows this switch alone. PlumeSQL sends nothing to a model on its own, whatever this says.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.34.0

### AI tools {#ai-tools}

`ai.tools`

The AI tools you set up, each with its `kind` (claude, codex, gemini, copilot or other), the `name` its view wears and the `command` that starts it, with `onStart` (`continue` for one that starts again with PlumeSQL), `color` (a hex color) and `font` (a font's name, or `interface`) when they are chosen. The AI page writes them, after checking that the command starts.

- **Default:** `{}`
- **Scope:** global only
- **Since:** 0.37.0

The command is what you would type in a terminal, run in your own shell, so an alias and a variable set before it work (on Windows the program is started itself, and an alias is not known). PlumeSQL adds what connects the tool to its MCP server for that session; your own configuration of the tool is not changed. In a command, `{config}` is the path of a file that describes the server in the `mcpServers` form many tools read, and `{url}` its address; the token is in the variable `PLUMESQL_MCP_TOKEN` and is refused as an argument. A command runs when you press Start, and with `onStart` also as PlumeSQL starts, when the tool was running as PlumeSQL closed.

### AI tool in use {#ai-tool}

`ai.tool`

Which of your AI tools has the view, by its key in `ai.tools`: the global setting is the default, and a workspace can use another. A key that names none of yours counts as empty.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.37.0

### Send questions at once {#ai-sendatonce}

`ai.sendAtOnce`

Whether a question a button writes for your AI tool (Explain, Fix This Error, Write This SQL) is sent as you press the button. `off` leaves it in the prompt box until you press Enter.

- **Default:** `off`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.37.0

Also the checkbox under the prompt box. A question still waits for you when you have to finish it (Write a Query), when the box holds something you have not sent, when the tool asks you something, and when the press has just started the tool. With the prompt box hidden, every question waits in the tool's own prompt.

### Tell the tool what is on screen {#ai-screen}

`ai.screen`

Whether the AI tool running in PlumeSQL is told with each message you send it what you have in front: the active tab and its connection, the statement at the cursor and its error. Claude Code gets the text you selected too (2,000 characters at most).

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.38.0

Needs the MCP server and Window on. Rows of a result are never in it, and of a connection hidden from AI tools only that it is hidden. The eye under the prompt box turns this on and off, and beside it you read what the tool is told or leave it out of one message. Claude Code hears it unseen, from wherever you write; for any other tool, and Claude Code with a `--settings` of your own, it stands as a line at the end of a message you send from the prompt box.

### AI button at a comment {#ai-buttons-comments}

`ai.buttons.comments`

Whether your AI tool's icon stands in the gutter beside a comment that asks for SQL (`-- the ten biggest orders`): a press asks the tool to write it.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.37.0

Write This SQL stays in the right-click menu and in Quick Fix. Also in the Gutter Buttons menu. A right click on such a button hides it too, and the AI page shows it again.

### AI buttons in results {#ai-buttons-results}

`ai.buttons.results`

Whether a query plan has Explain This Plan in its header.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.37.0

The same questions stay in the right-click menus. A right click on such a button hides it too, and the AI page shows it again.

### AI buttons in Messages and Problems {#ai-buttons-messages}

`ai.buttons.messages`

Whether a row with an error or a warning has the button that asks your AI tool to fix it, or copies it for one.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.37.0

The same questions stay in the right-click menus. A right click on such a button hides it too, and the AI page shows it again.

### AI buttons in the Console {#ai-buttons-console}

`ai.buttons.console`

Whether an error under the pointer has Explain beside Copy.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.37.0

The same questions stay in the right-click menus. A right click on such a button hides it too, and the AI page shows it again.

### MCP server {#ai-mcp}

`ai.mcp`

Serves the structure of your databases, as PlumeSQL last read it (the DDL snapshot), and PlumeSQL's own reference (its settings, annotations and extensions) to an AI tool you run, such as Claude Code or Cursor, over the Model Context Protocol. The server itself never contacts a database (an AI tool runs SQL only through this window, while Run or Run read-only statements is on), and it answers only on this computer, to a client that has its token.

- **Default:** `off`
- **Values:** `off`, `on`
- **Scope:** global only
- **Since:** 0.34.0

The AI page (Help ▸ AI) shows its address, its token and how to add it to Claude Code or Cursor. Off while AI features are off.

### MCP server port {#ai-mcp-port}

`ai.mcp.port`

The port the MCP server listens on, on 127.0.0.1 only. From 1024 to 65535; another value keeps 7434.

- **Default:** `7434`
- **Scope:** global only
- **Since:** 0.34.0

A client configured with the old address must take the new one.

### Window {#ai-mcp-window}

`ai.mcp.window`

Lets an AI tool read what this window shows (the tabs, the active script and its selection, the columns of a result, the layout, the Console) and change the window: open a file or a page, show or close a tab, write into a script, show or move a view, write a setting. Window alone runs no SQL and no program: Run and Run read-only statements decide that.

- **Default:** `off`
- **Values:** `off`, `on`
- **Scope:** global only
- **Since:** 0.35.0

Every change an AI tool makes is a Console entry, and a setting it wrote has Undo there. It cannot write the AI settings or Run on connect, and a connection the MCP server leaves out is never named.

### Result rows {#ai-mcp-rows}

`ai.mcp.rows`

Whether an AI tool may read the first rows of a result this window shows. `off` answers a result's columns and row count alone.

- **Default:** `off`
- **Values:** `off`, `on`
- **Scope:** global only
- **Since:** 0.35.0

Rows are your data and go to the model of the AI tool that asks. Needs Window on; never answered for a connection the MCP server leaves out. A group or a connection sets its own in its editor's AI section, over this value.

### Run {#ai-mcp-run}

`ai.mcp.run`

Lets an AI tool run the active script and PlumeSQL's commands, exactly as your own Run and the command palette do: in the tab, drawn there, with every rule a run of yours has (a read-only script or connection stays read only, a guard asks you first, Confirm writes asks you).

- **Default:** `off`
- **Values:** `off`, `on`
- **Scope:** global only
- **Since:** 0.35.0

A question PlumeSQL asks on the way is yours to answer. Never on a connection of the Production group, whatever it or the connection says, nor on one hidden from AI tools: there an AI tool can only ask you to run. A group or a connection sets its own in its editor's AI section, over this value. Each run is a Console entry with its SQL. Needs Window on.

### Run read-only statements {#ai-mcp-query}

`ai.mcp.query`

Lets an AI tool run one statement that reads (a SELECT, an EXPLAIN, a SHOW) and read its rows (500 at most). It runs in a tab you see, named AI query, under a `-- @readonly` line, on a session that starts read only and is new for every statement. With it an AI tool asks the database what the DDL snapshot does not hold: column statistics, settings, an extension's functions.

- **Default:** `off`
- **Values:** `off`, `on`
- **Scope:** global only
- **Since:** 0.35.0

Never on a connection of the Production group, whatever it or the connection says, nor on one hidden from AI tools. A group or a connection sets its own in its editor's AI section, over this value. A statement that writes, or more than one statement, is refused: an AI tool writes those into a script and asks you to run it. Each run is a Console entry with its SQL; its rows go to the model of the AI tool. Needs a PlumeSQL window open, not Window on.
