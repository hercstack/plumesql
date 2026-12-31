---
outline: [2, 3]
title: "Safety"
description: "Protect production databases in PlumeSQL: read only connections, the production guard, the question before a commit. How passwords are kept and what goes over the network."
---

# Safety

PlumeSQL can stop you before you change the wrong database. This page shows how, and says where your passwords are kept and what the program sends over the network.

## Which protection to use

| You want | Use |
|---|---|
| No changes at all | **Read only** |
| A question before each change | The production guard, on **Ask first** |
| No structure changes from the editor | The production guard, on **Block** |
| A last look before a commit | **Confirm commit** (on by default) |
| A record of what was changed | **Log structure and data changes** |

The easiest way to get most of this is to put the connection in the **Production** group.

## The Production group

A new install has a **Production** group. Connections in it:

- ask before a run that changes structure or data
- record every such run in the Console, with its SQL
- send nothing to the server while you type, so your SQL is checked without the server
- are hidden from AI tools, which also can never run SQL there while the group has this name

Nothing in it is blocked, and it is not read only. Change its rules with **Edit Group** in its menu. See [Connections](./connections#groups).

::: tip Checks on production
Because PlumeSQL does not contact the server while you type, a wrong table name there is found by comparing with the objects PlumeSQL has read, or when you run. To have one script checked by the server anyway, put a [`-- @parse`](../annotations/parse) line in it.
:::

## Read only

Tick **Read only** in the **Properties** of a connection or a group. The server then refuses every change, because each session starts with `default_transaction_read_only` on. This is the only protection here that the server itself enforces.

One script can be read only too:

```sql
-- @readonly
select * from payment;
```

A script can only add this protection. It cannot remove it from a connection that has it.

::: warning It is not a permission
Someone with the same user and password can still change data from another program, and a session can turn the parameter off. For a real limit, use a PostgreSQL role that has only `select`.
:::

## The production guard

<TourVideo name="safety" />

Before a run is sent, PlumeSQL reads each statement and decides what it does. The guard has two parts, and each has its own answer:

| Part | Statements |
|---|---|
| **Structure changes (DDL)** | `create`, `alter`, `drop`, `comment`, `grant`, `revoke`, `select ... into` and similar |
| **Data changes** | `insert`, `update`, `delete`, `merge`, `truncate`, `copy ... from`, and rewrites such as `vacuum full`, `cluster`, `reindex` and `refresh materialized view` |

| Answer | What happens |
|---|---|
| **Allow** | It runs |
| **Ask first** | One question for each run, which names the statements |
| **Block** | Nothing is sent to the server |

The question warns when an `update` or a `delete` has no `where`:

```sql
update film set rental_rate = 4.99;
```

`do`, `call` and `execute` always ask when one of the parts is not **Allow**, because PlumeSQL cannot see what they will do.

The whole run is sent or not sent. If one statement of five is blocked, none of the five runs.

A script can ask for the question on any connection with [`-- @confirm-writes`](../annotations/confirm-writes). It can make the guard stricter, never weaker.

The guard helps against mistakes. It is not a lock: it looks at the text of your SQL, so a `select` that calls a function which changes data is not seen as a change.

::: warning What these rules do not cover
The guard and **Read only** are for SQL that runs in a tab. They do not cover `psql` or another program in the terminal, or a command that an extension runs.
:::

Set the guard on the connection or its group. A guard that is only in your global settings gives way to the settings of the workspace you open.

## Before you commit

A commit of an open transaction asks first and says what the transaction has changed. This is on for all connections. It does not ask when `begin` and `commit` are in the same run. See [Transactions](./transactions#the-question-before-a-commit).

## Edits in a result

An edit in a result is sent with its values as parameters, and it changes only the row you edited. If the row was changed or deleted after you read it, PlumeSQL refuses the edit.

With the guard for data changes on **Block**, rows cannot be edited at all. On **Ask first**, an edit waits until you save it, and there is no other question.

## Passwords

- Saved connections are in the Vault, a file encrypted with XChaCha20-Poly1305.
- The key is not in the same place. macOS keeps it in the Keychain, Windows protects it with your account (DPAPI), Linux keeps it in the Secret Service (GNOME Keyring, KWallet).
- A Linux computer without a Secret Service gets a key file that only you can read, in another folder than the Vault.
- The interface never receives a saved password. When you edit a connection, the password field is empty, and leaving it empty keeps the password.
- A program that PlumeSQL starts, such as `psql`, gets the password in its environment. It is never on the command line, where other programs could read it.

**System > Storage** says where your key is.

You do not have to save passwords. Leave the field empty and use `~/.pgpass`, or a [password command](./connections#password-command).

## The local server

PlumeSQL is a small server on your own computer, with the window as its page.

- It listens on `127.0.0.1` unless you start it with another `-host`.
- Every request needs a token that is new each time PlumeSQL starts.
- Requests from other web sites are refused.

An extension that draws charts runs in a closed frame with no network. It can load a library only from a host that you allow.

## AI tools

The connection for AI tools (MCP) is off until you turn it on. After that, the structure of your databases can be read. Working in the window, reading result rows, running scripts and running read-only statements are four more switches, all off. A tool that may work in the window can turn on the other three for a connection by itself, so turn on **Window** only for a tool you trust. See [AI Tools](./ai-tools) and [MCP Server](./mcp-server).

::: warning Rows leave your computer
With **Result rows** on, the rows that an AI tool reads go to the company that runs its model.
:::

## What PlumeSQL sends

PlumeSQL has no account and no telemetry. By itself it sends your SQL and your data only to the servers you connect to. An AI tool sends what it reads to its own company. PlumeSQL goes online for:

| What | Where |
|---|---|
| Updates and release notes | plumesql.com and GitHub |
| The Marketplace and its files | GitHub and jsDelivr |
| Reactions, comments and download counts | GitHub and jsDelivr. To write one you sign in with GitHub, which is optional |
| Documentation, when you open or download it, or when a hover shows a part of it | postgresql.org and the sites of the extensions |
| Themes and languages of Open VSX | open-vsx.org, only after you turn it on |
| Chart libraries and maps of an extension | Only hosts you allow |
| Videos | YouTube, when you press play |
| Sample databases and servers you get | GitHub, Docker and the makers' sites, when you ask for one |

**System > Network** shows whether your computer reaches the hosts for updates and the Marketplace.

To stop the check for updates, turn off [`update.checkOnStartup`](../reference/settings/application#update-checkonstartup).

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`connection.guardSchema`](../reference/settings/connections#connection-guardschema) | `allow` | Structure changes: allow, ask or block |
| [`connection.guardData`](../reference/settings/connections#connection-guarddata) | `allow` | Data changes: allow, ask or block |
| [`connection.confirmCommit`](../reference/settings/connections#connection-confirmcommit) | `on` | Asks before a commit |
| [`connection.logChanges`](../reference/settings/connections#connection-logchanges) | `tx` | Records changes in the Console |
| [`editor.liveParse`](../reference/settings/checks#editor-liveparse) | `on` | Checks your SQL on the server while you type |
| [`parser.checkUnconnected`](../reference/settings/checks#parser-checkunconnected) | `on` | Checks a tab that has not connected yet, over a short connection |

## Related

- [Connections](./connections) - groups and their rules
- [Transactions](./transactions) - commit, rollback and the record of changes
- [Permissions](./permissions) - who may do what in the database
- [@confirm](../annotations/confirm) - a question before one button
