---
outline: [2, 3]
title: "The MCP Server"
description: "Give Claude Code, Codex, Gemini CLI, Copilot CLI, Cursor and other AI tools the structure of your databases through PlumeSQL's MCP server, with permissions per connection."
---

# The MCP Server

PlumeSQL has an MCP server: a way for an AI tool to ask it questions. The tool learns the structure of your databases as PlumeSQL last read it, and with switches you turn on it can also see and use the window.

MCP (Model Context Protocol) is a standard that AI tools use to talk to other programs. The server is **off** until you turn it on, listens on your computer alone and answers only a client that sends its token. By itself it never contacts a database.

For an AI tool that runs inside PlumeSQL, start with [AI tools](./ai-tools): it is connected to this server for you.

## Turn it on

1. Open the **AI** page from **Help > AI**, or with **PlumeSQL: AI** in the command palette (`F1`).
2. Choose **MCP server** on the left and set **MCP server** to **On**.
3. Copy the command or the configuration for your tool, as shown below.

The server answers at `http://127.0.0.1:7434/mcp`. While it runs, a plug button stands in the title bar and shows each call; the Console says when the server starts and stops.

The switches of this page are global settings. A workspace's settings cannot turn the server on or give a tool more, so a repository you clone cannot either.

### The token

PlumeSQL makes a token the first time the server starts and keeps it in its own folder on your computer. **Show** and **Copy** give it to you. **New Token** replaces it: every client you set up with the old one must then get the new one.

::: warning Keep the token private
Do not write it into a file of a repository. Whoever has it, on your computer, can ask the server what it is allowed to answer.
:::

## Connect a tool

### Started inside PlumeSQL

Claude Code, Codex and Copilot CLI that you start from PlumeSQL are connected by PlumeSQL, for that run. Nothing is written into their own configuration.

Gemini CLI needs one command, once. The two variables are set by PlumeSQL when it starts the tool, so a Gemini CLI started elsewhere does not connect with it:

```bash
gemini mcp add --scope user --transport http \
  --header 'Authorization: Bearer ${PLUMESQL_MCP_TOKEN}' \
  plumesql '${PLUMESQL_MCP_URL}'
```

For another tool, put `{config}` or `{url}` into its command. `{config}` becomes the path of a small configuration file, `{url}` the server's address. The token itself is in the environment variable `PLUMESQL_MCP_TOKEN`.

```bash
my-agent --mcp-config {config}
```

### Claude Code in your own terminal

```bash
claude mcp add --scope user --transport http plumesql \
  http://127.0.0.1:7434/mcp \
  --header "Authorization: Bearer <token>"
```

**Copy Command** on the page copies it, **Run in Terminal** runs it in PlumeSQL's terminal. To take it away again:

```bash
claude mcp remove plumesql --scope user
```

### Codex and Copilot CLI in your own terminal

These are the options PlumeSQL itself starts them with. Set `PLUMESQL_MCP_TOKEN` to the token first:

```bash
codex -c mcp_servers.plumesql.url=http://127.0.0.1:7434/mcp \
  -c mcp_servers.plumesql.bearer_token_env_var=PLUMESQL_MCP_TOKEN
```

```bash
copilot --additional-mcp-config @plumesql-mcp.json
```

The file for Copilot CLI has the form that follows.

### Cursor and other clients

Cursor reads `~/.cursor/mcp.json`. **Copy Configuration** copies this, with your token in it:

```json
{
  "mcpServers": {
    "plumesql": {
      "url": "http://127.0.0.1:7434/mcp",
      "headers": { "Authorization": "Bearer <token>" }
    }
  }
}
```

Any client that speaks MCP over Streamable HTTP can connect with the same address and header. The server takes `POST` requests with JSON, and refuses requests from a web page.

## What it answers

### Always, while the server is on

These read what PlumeSQL has on disk. They need no connection to the database.

| Tool | What it does |
|---|---|
| `list_objects` | Lists objects of a kind by conditions, over the whole database: tables with no primary key or no comment, foreign keys, unused or duplicate indexes, columns of a type, routines that contain a text, tables over a number of rows, a tag. It can show columns, keys, indexes, checks, comments, definitions, statistics and what uses each. With the kind `setting` it lists the server's parameters |
| `schema_overview` | The map of a database, or of one schema: what is in it and how the tables join |
| `describe_object` | One object whole: statistics, what uses it, its DDL, its triggers' functions, the notes attached to it on diagrams. Also several objects in short form, one column and what uses it, or the foreign key path between two tables |
| `search_ddl` | Finds a text in the DDL of every object, function bodies included |
| `reference` | PlumeSQL's own reference: settings, annotations, extension points, themes, the Console |
| `docs` | The documentation of PostgreSQL, of its extensions and of PlumeSQL, and the wiki: search it or read a page. A page that is not on your disk is fetched from its website once and kept |

### When you allow more

| Tool | Listed when | What it does |
|---|---|---|
| `list_connections` | several connections are served, or **Window** is on | The connections it may use: name, database, server, group, schemas, PostgreSQL extensions, when each was read |
| `query` | **Run read-only statements** is on for a connection | Runs one `select`, `explain` or `show` in a tab named **AI query** that you see, on a new read-only session each time. Up to 500 rows |
| `window` | **Window** is on | Reads what the window shows: the tabs, a script's text, problems, a result, the Console, a diagram, a check of a statement |
| `act` | **Window** is on | Uses the window: opens and writes scripts, changes settings, draws on a diagram, writes changes into your pending changes, opens a page of the documentation. It can take back its own last change. It installs an extension only after you agree. Running a script also needs **Run** |

An answer that would be too long is cut, and says how to narrow the question.

### Resources and prompts

Every table, view, materialized view, foreign table, function and procedure is also a **resource**, named `plumesql://<connection>/<schema>/<name>`. In Claude Code you attach one by typing `@`.

The server offers these **prompts**. In Claude Code they are commands such as `/mcp__plumesql__explain_schema`.

| Prompt | What it asks for |
|---|---|
| `explain_schema` | An explanation of a database or a schema |
| `write_query` | A query for a task you describe |
| `optimize_query` | A faster form of a statement |
| `document_schema` | Comments for objects that have none |
| `review_migration` | A review of a migration before you run it |

## Permissions

<TourVideo name="ai-permissions" />

| Switch | What the tool may do | Set for |
|---|---|---|
| **Window** | See and use the window, and turn on the other three for a connection it can use | the whole window |
| **Result rows** | Read the first 20 rows of a result the window shows. Needs **Window** | each connection or group |
| **Run** | Run the active script and PlumeSQL's commands, writes included. Needs **Window** | each connection or group |
| **Run read-only statements** | Read the database with one statement of its own that only reads | each connection or group |

All four are off by default. The switches on the **AI** page are the defaults. A group or a connection can set its own in the **AI** section of its editor: the connection's choice wins over its group's, and the group's over the page. The table **What each connection allows** shows what applies now.

![The table What each connection allows: a connection hidden by itself, one hidden by the group Production, and two with their own switches](/media/db-ai-each-connection.webp)

::: warning Turn on Window only for a tool you trust
With **Window** on, a tool can turn on **Result rows**, **Run** and **Run read-only statements** for one connection or group, and PlumeSQL does not ask you. The Console shows the change, with **Undo**. A hidden connection is safe from this. On a Production group that you show, a tool can turn on **Result rows**, but nothing runs there.
:::

A script that a tool runs follows the rules of your own run. The questions of the [production guard](./safety#the-production-guard) and of a commit come to you. Where the guard is on **Allow**, which is the default, a change runs without a question.

### Hide a connection

**Hide from AI tools**, in the same section, leaves a connection out: it is neither listed nor described. Hiding a group hides everything in it, and a connection inside cannot show itself again.

![The AI section of a connection's editor with Hide from AI tools and the three switches, each saying where its value comes from](/media/db-ai-connection-section.webp)

### Production

The Production group is hidden from the start. If you show it, an AI tool still runs nothing on its connections: **Run** and **Run read-only statements** have no effect there, whatever is set.

The rule goes by the group's name. If you rename **Production**, the group stays hidden, but if you then show it, a tool can run there.

### What stays yours

An AI tool can never change the defaults on the AI page, show a hidden connection, or change the questions PlumeSQL asks before it runs something, what runs on connect, the terminal's shell or how extensions are reviewed. It cannot close a tab with unsaved changes or an open transaction. Changes of structure that it proposes wait in your pending changes, and **Run Changes** always asks you before they run. Each change it makes to the window is an entry in the Console, and settings have **Undo** there. [Undo in the title bar](./undo#an-ai-tool-s-changes) takes back what it did too.

## What is never given out

- A password saved in PlumeSQL, and server settings that can hold a secret.
- A connection's description and notes, and a group's notes.
- Rows of your data, unless **Result rows** or **Run read-only statements** is on. Without them a tool with **Window** can still read a result's columns, its number of rows, and for each column the number of empty and different values.
- The structure and the results of a hidden connection.

::: warning Window shows files as they are
With **Window** on, a tool can read the text of every open script, also of one on a hidden connection, and open any file of the workspace. If a password is written in a script or in a `.env` file, the tool can read it.
:::

::: warning What leaves your computer
What an AI tool reads, it sends to the company whose tool you use. That is the structure and comments of your database, with **Window** also your scripts and the Console, and rows of data when you allow them.
:::

## See what it is asked

**Recent calls** on the AI page lists the last 50 calls, with what each asked and how long the answer was. They are kept in memory only. **Try it** runs any tool and shows the exact answer a client would get, with the server on or off.

## Troubleshooting

| What you see | What to do |
|---|---|
| The client cannot connect | PlumeSQL must be running, with the server on. Check the address on the **MCP server** page |
| `the PlumeSQL MCP token is missing or wrong` | Copy the token again from the AI page. **New Token** makes older copies invalid |
| A port is held by another program | Choose another **Port**, and set the client up again with the new address |
| A connection is missing | Look at **What each connection allows** and **What it answers**. It can be hidden, disabled or of another workspace |
| A connection has no objects | Its structure is read the first time you open it. Open it once in PlumeSQL |
| The answer is out of date | Refresh the snapshot of [Objects](./objects#refresh) |
| `PlumeSQL's window did not answer in time` | A question is open in the window, or it is busy. Answer it and ask again |
| The tool sees the wrong window | Each window has its own server. A tool stays with the first one and can be handed over: ask it to use the other window |

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`ai.enabled`](../reference/settings/ai#ai-enabled) | `on` | Everything about AI in PlumeSQL. Off also stops the server |
| [`ai.mcp`](../reference/settings/ai#ai-mcp) | `off` | The server |
| [`ai.mcp.port`](../reference/settings/ai#ai-mcp-port) | `7434` | The port it listens on |
| [`ai.mcp.window`](../reference/settings/ai#ai-mcp-window) | `off` | **Window** |
| [`ai.mcp.rows`](../reference/settings/ai#ai-mcp-rows) | `off` | **Result rows** |
| [`ai.mcp.run`](../reference/settings/ai#ai-mcp-run) | `off` | **Run** |
| [`ai.mcp.query`](../reference/settings/ai#ai-mcp-query) | `off` | **Run read-only statements** |

## Related

- [AI tools](./ai-tools) - an AI tool inside PlumeSQL, and the questions you can ask it
- [Data model](./data-model) - design tables with an AI tool
- [Safety](./safety) - the Production group and the questions before a run
- [Connections](./connections) - groups and the connection editor
- [AI settings](../reference/settings/ai) - every setting of this page
