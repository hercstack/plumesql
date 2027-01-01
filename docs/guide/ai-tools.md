---
outline: [2, 3]
title: "AI Tools"
description: "Run Claude Code, Codex, Gemini CLI or Copilot CLI inside PlumeSQL, ask about a statement, an error or a table, and put the answer into your script."
---

# AI Tools

PlumeSQL works with the AI tool you already use: Claude Code, Codex, Gemini CLI, Copilot CLI, or another one that runs in a terminal. The tool gets a place beside your scripts, buttons that ask about what you are working on, and buttons that put its answer into your script.

PlumeSQL has no AI model of its own and sends nothing to one. You need the tool installed, and an account for it. Everything here can be turned off with one setting, `ai.enabled`.

::: warning What leaves your computer
What an AI tool reads, it sends to the company whose tool you use. That is your questions with the statement, its error or its plan, what you have in front if **Window** is on, the structure of your database, and rows of your data if you turn on **Result rows** or **Run read-only statements**. An error message or a plan can hold a value from your data. The tool runs in the workspace's folder with your own rights, so it can also read the files there.
:::

## Set up a tool

Open the **AI** page from **Help > AI**, or with **PlumeSQL: AI** in the command palette (`F1`), and choose **AI tool**. It lists the tools found on your computer.

| Tool | What to do |
|---|---|
| Claude Code, Codex, Copilot CLI | Press **Set Up and Start** |
| Gemini CLI | Press **Set Up…**. It shows one command that you run once, so that Gemini CLI can reach PlumeSQL |
| One that is not installed | **How to Install It** or **Install** with its name. Then **Look Again** |
| Another tool | Choose **Set up with options** and write its command |

The first time, PlumeSQL asks to connect the tool:

- **Turn On Both and Start** turns on the [MCP server](./mcp-server), so the tool knows your tables, and **Window**, so it can see and use PlumeSQL's window.
- **MCP Server Only** turns on the first.

The tool then runs in the right sidebar, under its own name. **Show in** moves it to the left sidebar, the panel or the editor. One tool runs at a time. PlumeSQL does not change the tool's own configuration.

### With options

**Set up with options** has a form: a name, the command with its options, how it connects to the MCP server, how it continues a conversation, and **Use it in**, which is **All workspaces** or **This workspace only**. The last one lets a project use another account or another tool. **Check and Save** starts the command once to see that it works.

A shell alias works on macOS and Linux. On Windows, give the program itself.

If your command lets the tool act without asking, a warning on the page says so.

### Conversations

When you left a conversation open, the tool's place shows **Continue Conversation** and **Start New Conversation**. With **When PlumeSQL starts** set to **Continue where I left off**, a tool that was running when you closed PlumeSQL starts again by itself. PlumeSQL keeps the conversation's ID, not its text.

A dot on the tool's icon says what it is doing: orange, it waits for you; the highlight color, it has answered; red, it stopped on an error.

## Ask about a statement

<TourVideo name="ai-tool" />

While the tool runs, a bar above it shows what you are on, with the questions that fit. Press one: the question is written into the box under the tool, and `Enter` sends it.

![A statement with an error; above the tool stand Fix This Error and Explain This Error, and below it the question with what will be sent with it](/media/db-ai-tool-bar.webp)

| Where you are | What is offered |
|---|---|
| A statement | Explain, Make It Faster |
| A statement with an error | Fix This Error, Explain This Error |
| A statement with a warning | Fix This Warning |
| A statement that changes data or tables | Check Before Running |
| A result | Chart the Result, Explain the Result |
| A query plan | Explain This Plan |
| An empty line | Write a Query |
| A table in Objects | Describe, Suggest Indexes, Write a Query, Improve Its Design |
| A view, a function or a procedure in Objects | Describe, Find Problems |
| A schema in Objects | Improve Its Data Model |

**Chart the Result** needs **Window**. **Explain the Result** also needs **Result rows**.

The same questions are under **Ask Claude Code** (or your tool's name) above the statement, in right-click menus, in the lightbulb, on a row of Messages and Problems, and on an error in the Console. **Write My Own Question** sends the statement with your words.

### It knows what you are looking at

With **Window** on, each message you send also tells the tool what you have in front: the active tab and its connection, the statement at the cursor, and its error. So you can write "why is this slow?" without saying which script you mean.

Under the box you see what it is told, such as `orders.sql, Statement, lines 2 to 7`:

- Press the name to read the exact text.
- Press × to leave it out of this message.
- Press the eye to turn it off or on.

| Tool | How it is told |
|---|---|
| Claude Code | Unseen, with every message, also one you type into its own prompt. The text you selected goes along, up to 2,000 characters |
| The others | As a line at the end of a message you send from the box. It names the lines you selected, not their text |

It is sent again only when it changed. The whole script and the rows of a result are never in it: the tool asks for them when it needs them. Of a connection hidden from AI tools, it is told only that the tab is on one.

### What goes with the question

The statement goes with its error and the tables it uses, with their columns and keys. A label above the box says what will be sent. Press it to read the whole text, or its × to leave it out.

### The box

| Key | What it does |
|---|---|
| `Enter` | Sends |
| `Shift+Enter` | A new line |
| `Up` | Your last questions |
| `/`, `@`, `!` | The tool's own commands and files |

Check **Send at once** to send a button's question without `Enter`. **Hide Prompt Box** in the terminal's right-click menu leaves the tool's own prompt.

## Use the answer

When an answer has SQL in it, buttons stand beside each piece:

![The answer in the tool, with Open in New Script, Copy and Replace in Line 1 above its SQL](/media/db-ai-replace.webp)

- **Replace in Line 1** writes it over the statement you asked about.
- **Write Under Line 1** puts it under the comment or the line you asked from.
- **Open in New Script** opens it on the connection you are working on.
- **Copy** copies it.

Nothing runs until you run it, and one Undo brings your text back.

## Write a comment, get the SQL

<TourVideo name="ai-comment" />

Write what you need as a comment, with an empty line after it or at the end of the script:

```sql
-- the ten customers who paid the most in 2022, with the number of their rentals
```

With the cursor on it, press the tool's icon beside the line number and send the question. **Write This SQL** is in the right-click menu and in Quick Fix (`Cmd+.` / `Ctrl+.`) too.

![A comment in the script and the tool's answer, with Write Under Line 3](/media/db-ai-comment.webp)

## Work on tables and models

**Design Data Model with Claude Code** in the command palette (`F1`) starts a new model from a conversation. **Improve Its Design** on a table and **Improve Its Data Model** on a schema work on a database you have. The result waits in your pending changes; nothing is made until you press **Run Changes**. See [Data model](./data-model#design-with-an-ai-tool).

## What it may read and do

The tool learns about your database from PlumeSQL's MCP server: tables, columns, keys, comments and DDL as PlumeSQL last read them. More is a switch, off by default:

- **Window** lets it see and use the window. It can then read your open scripts and the workspace's files, and turn on the next three for a connection without asking you.
- **Result rows** lets it read the first rows of a result.
- **Run** lets it run the active script and PlumeSQL's commands, writes included.
- **Run read-only statements** lets it read the database with a statement of its own.

The last three can be set for each connection and each group. Your tool's own questions, such as whether it may use a tool, stay the tool's.

**Hide from AI tools** in the **AI** section of a connection's editor leaves a connection out: the questions are off on it, and the MCP server does not name it or describe it. With **Window** on, the tool can still read the text of a script you have open on it. The Production group is hidden from the start, and an AI tool runs nothing on it even if you show it. [The MCP server](./mcp-server#permissions) has the whole list.

## Give it your own instructions

A tool in PlumeSQL is the same tool as in your terminal, so it reads its own instruction files and settings in the workspace's folder, such as `CLAUDE.md` or `AGENTS.md`. Write your rules for SQL there:

```text
Write SQL in lower case.
Use timestamptz, never timestamp.
Name a key after its table: customer_id.
```

Comments on your tables and columns help too, because the tool reads them. A [Database Dictionary](./dictionary) is a quick way to write them.

## Without a tool inside PlumeSQL

**Copy for AI**, in the right-click menu of a statement and on an error, copies text to paste into any chat: the statement, its error or plan, PostgreSQL's version, the database's name and the tables it uses. PlumeSQL adds no server address, user name or password.

An AI tool outside PlumeSQL, such as Cursor, connects to the [MCP server](./mcp-server#connect-a-tool).

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`ai.enabled`](../reference/settings/ai#ai-enabled) | `on` | Everything about AI. Off hides it |
| [`ai.tools`](../reference/settings/ai#ai-tools) | none | The tools you set up |
| [`ai.tool`](../reference/settings/ai#ai-tool) | none | The one that is used |
| [`ai.sendAtOnce`](../reference/settings/ai#ai-sendatonce) | `off` | A button's question is sent without `Enter` |
| [`ai.screen`](../reference/settings/ai#ai-screen) | `on` | The tool is told what is on screen with each message |
| [`ai.mcp`](../reference/settings/ai#ai-mcp) | `off` | The MCP server and its switches |

**Show AI buttons in** on the AI page chooses the places with buttons: the editor, comments, results, messages and problems, the Console and diagrams.

## Related

- [The MCP server](./mcp-server) - connect other tools, permissions, what is given out
- [Data model](./data-model) - from a conversation to tables
- [Database Dictionary](./dictionary) - comments that people and tools can read
- [Safety](./safety) - Production and read-only connections
- [AI settings](../reference/settings/ai) - every setting
