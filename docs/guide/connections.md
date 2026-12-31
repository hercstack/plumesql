---
outline: [2, 3]
title: "Connections"
description: "Everything about connections in PlumeSQL: the form, passwords and the Vault, connections found in project files, groups, SSH tunnels, SSL and session settings."
---

# Connections

A connection is a server, a database and a user, with the way to sign in and the rules you give it. You find them in the **Connections** tab (`Cmd+Shift+C` / `Ctrl+Shift+C`). If you have none yet, start with [First Connection](./first-connection).

![The Connections tab with a connection unfolded: its note, description, color, icon, workspaces and address](/media/app-connection-details.webp)

## Three ways a connection gets here

| Kind | Where its details are | Can you edit it here |
|---|---|---|
| Vault | Encrypted on your computer | Yes |
| Discovered | In a file of the folder you have open | The address and password no, the rest yes |
| Environment | In the command that started PlumeSQL, or in `PG*` variables | Not saved unless you save it |

All of them are in one list. The mark on a row says which kind it is.

## Add a connection

Press **+** in **Connections**, or choose **Database > New Connection…**. The form has these parts:

### Connection

| Field | What it is |
|---|---|
| **Name** | What you see in the list. Two connections can have the same name |
| **ID** | Made by PlumeSQL, and never changes. **Copy ID** puts it on the clipboard |
| **Description** | Markdown, shown under the row |
| **Group** | A group from the list, or a path such as `Production/EU` |

### Parameters

**Host**, **Port**, **Database**, **User** and **Password**. **Pick…** lists the databases of the server.

If the server needs no password, tick the box that says so. PlumeSQL then does not ask for one.

### Test and save

**Test** connects once and shows PostgreSQL's own answer. **Save connection** keeps the connection. For one that exists, the button is **Apply changes**. A change of the address counts from the next time a tab connects.

**Duplicate** makes a copy. **Open Database…**, in the row's menu, makes a connection to another database of the same server.

## Connect with a URL

The form has no field for a URL. There are two other places for one.

In the [Console](../reference/console) line:

```js
connect("postgres://app@127.0.0.1:5432/pagila")
```

PlumeSQL asks for the password in a masked box, connects once and asks where to keep the connection: in the Vault, in the workspace's `.env` file, or nowhere. When you keep it, a new script opens on it. The `.env` file holds the password as plain text, so keep it out of your repository. `connect()` with nothing inside asks for each part.

On the command line:

```bash
plumesql postgres://app@127.0.0.1:5432/pagila
```

If you use **VS Code**, choose **Import Connections from VS Code…** in the menu of the **Connections** tab.

## Connections found in your project

When you open a folder, PlumeSQL looks for PostgreSQL connections in files such as:

- `.env` and `.env.*`
- `docker-compose.yml`, `devcontainer.json`
- `appsettings.json` and .NET user secrets
- `schema.prisma`, `ormconfig.json`, `knexfile.js`
- `database.yml` (Rails), `settings.py` (Django), `application.properties` (Spring), `config.php` (Laravel)

It only reads the files. It never runs code from your project, and discovery never changes these files. When you edit the file, the connection follows. The full list, with the exact rules, is in [Connection files](../reference/connection-files).

An example `.env` that gives one connection:

```ini
DATABASE_URL=postgres://app:${DB_PASSWORD}@127.0.0.1:5432/pagila
```

The menu of such a row has **Open Source File**, **Reveal in Explorer** and **Copy to Vault**. A color, an icon, a group or a guard you give it is kept by PlumeSQL, not in the file.

PlumeSQL looks two folders deep. Change that with [`discover.depth`](../reference/settings/connections#discover-depth).

## Passwords

PlumeSQL uses the first of these that gives a password:

1. The one you typed when it asked, for as long as PlumeSQL runs
2. The **Password command** of the connection
3. The saved password, or the one in the project's file
4. The `PGPASSWORD` variable. It is not used for a server on another computer that a project file names
5. Your `~/.pgpass` file

If none does and the server wants one, PlumeSQL asks. In that dialog, **Save it in the Vault** keeps it. Otherwise it is forgotten when you close PlumeSQL.

### The Vault

Saved connections and their passwords are in the Vault, a file encrypted on your computer. The key is kept by your system: Keychain on macOS, your Windows account, or the Secret Service on Linux. More in [Safety](./safety#passwords).

**Copy Password…**, in the menu of a row, copies a saved password after a confirmation. On a Mac with Touch ID it can be your finger.

### Password command

A **Password command** is a command that prints the password. Use it with a cloud sign-in or a password manager:

```bash
aws rds generate-db-auth-token --hostname db.example.com --port 5432 --username app
az account get-access-token --resource-type oss-rdbms --query accessToken -o tsv
op read "op://Work/pagila/password"
pass show databases/pagila
```

- The first line it prints is the password. For PostgreSQL 18 with OAuth it can be the token.
- `PGHOST`, `PGPORT`, `PGUSER` and `PGDATABASE` are set for the command.
- It must finish in 60 seconds.
- The password is kept in memory only. PlumeSQL runs the command again when the token is about to expire, or when the server refuses it.
- It wins over a saved password.

## Groups

Groups keep connections in order and give them common rules. A new install has four:

| Group | Color | Rules |
|---|---|---|
| **Production** | red | Asks before changes of structure or data. Records every change in the Console. Sends nothing to the server while you type. Hidden from AI tools |
| **Staging** | amber | None |
| **Development** | green | None |
| **Local** | blue | Reads the database's objects again every minute |

They are a start. Rename them, change their rules or remove them. One rule goes by the name **Production**: AI tools can never run SQL in it. A group with another name does not have this rule.

![Groups inside groups: Production holds EU and US, and EU holds Frankfurt](/media/app-connection-groups.webp)

- Drag a connection onto a group, or use **Move to Group…** in its menu. The list ends with **New group…**.
- **New Group Inside…**, in a group's menu, makes a group in it.
- **Edit Group** opens its rules: color, **Read only**, the production guard, transactions, session settings and more.

### Which rule wins

A connection can have its own rules too. The closest one counts:

```text
connection  >  its group  >  the group around it  >  workspace settings  >  global settings
```

**Read only** is different. If any group around the connection is read only, the connection is too.

What each guard does is in [Safety](./safety).

## SSH tunnels

Use a tunnel when the database can only be reached through another server.

1. In the form, open **Advanced** and tick **Connect through an SSH tunnel**.
2. Fill in **SSH host**, **Port** and **SSH user**.
3. Give a **Private key path** (with **Key passphrase** if it has one) or an **SSH password**, or leave both empty to use your SSH agent.
4. In **Parameters**, write the **Host** and **Port** of the database as the SSH server sees them. This is often `localhost` and `5432`.

PlumeSQL opens the tunnel by itself. You do not start `ssh`. Connections to the same SSH server with the same user and key share one SSH connection.

::: info The key of the SSH server
PlumeSQL checks it against your `~/.ssh/known_hosts`. A server it does not know is trusted the first time and remembered. If the key is different later, PlumeSQL refuses to connect and says why. Make the first connection on a network you trust.
:::

A `.env` file can describe a tunnel too. See [Connection files](../reference/connection-files#_4-an-ssh-tunnel-in-a-env-file).

## SSL

In **Advanced**, choose the **SSL** mode. The modes are PostgreSQL's own:

| Mode | Encrypted | Checks the server |
|---|---|---|
| `disable` | No | No |
| `prefer` (default) | If the server can | No |
| `require` | Yes | No |
| `verify-ca` | Yes | The certificate, against your CA |
| `verify-full` | Yes | The certificate and the host name |

For the two `verify` modes give the **CA certificate path**. For a server that asks for a client certificate, give the **Client certificate path** and the **Client key path**.

## Session settings

The **Session** part of the form holds what every session starts with: `application_name`, timeouts, `search_path`, the time zone, and any other parameter. For example, for a connection to production:

| Field | Value |
|---|---|
| `statement_timeout` | `30s` |
| `idle_in_transaction_session_timeout` | `10min` |
| `search_path` | `app, public` |

An empty field keeps the server's own value. A group can have these too.

### Run on connect

**Run on connect** is SQL that runs each time a tab connects. Its answer goes to the Console, so you see where you are:

```sql
select current_database(), current_user, pg_is_in_recovery() as replica;
```

PlumeSQL asks you to confirm the SQL when it is new or changed. It must finish in 30 seconds. It never comes from a workspace's settings, so a folder you open cannot run SQL on your servers.

## Colors, icons and notes

The menu of a row has:

- **Color** and **Icon**: a color, one of the icons, or an emoji. They follow the connection to tabs, the status bar and the Explorer.
- **Pin to Top**.
- **Workspaces**: show a Vault connection in **Every Workspace** or **Only This Workspace**.

Unfold a row to see all of it. There, **Add Note** writes a note in Markdown that stands on the row, for example "Migration until noon". Give it an end with **Ends** in the note's menu, and it goes away by itself. **Objects** in there opens the tree of the database's objects.

## Is the server there?

The dot on a row shows what PlumeSQL last knew. By default it does not check all connections in the background, because each check opens a connection on the server. It checks the ones of the open workspace at start, and one that is down while you look at it.

**Test** in a row's menu checks one. **Database > Check Connections** checks them all.

To check them in the background, turn on [`connection.checkAutomatically`](../reference/settings/connections#connection-checkautomatically). A group or a connection can have its own answer.

To leave a connection alone, choose **Disable** in its menu. PlumeSQL then does not contact it, and AI tools do not see it. A tab that is already connected stays connected.

## Use a connection from a script

A script can name its connection. It then always runs there:

```sql
-- @connection pagila
select count(*) from rental;
```

If two connections have the same name, the first one is used. Write the ID instead of the name to be exact. See [@connection](../annotations/connection).

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`connections.click`](../reference/settings/connections#connections-click) | `objects` | What a click on a connection does |
| [`connections.otherScript`](../reference/settings/connections#connections-otherscript) | `ask` | What happens when the script in front is on another connection |
| [`discover.depth`](../reference/settings/connections#discover-depth) | `2` | How many folders deep PlumeSQL looks for connections |
| [`connection.connectTimeout`](../reference/settings/connections#connection-connecttimeout) | `15` | Seconds to wait for a server |
| [`connection.checkAutomatically`](../reference/settings/connections#connection-checkautomatically) | `off` | Checks every connection in the background |
| [`connection.applicationName`](../reference/settings/connections#connection-applicationname) | `plumesql {owner}@{workspace}` | The name in `pg_stat_activity` |
| [`connection.onConnect`](../reference/settings/connections#connection-onconnect) | empty | SQL that runs when a tab connects |

All of them are in [Settings: Connections](../reference/settings/connections).

## Related

- [Transactions](./transactions) - one session per tab
- [Safety](./safety) - read only, guards, where passwords are kept
- [Connection files](../reference/connection-files) - every file and rule of discovery
- [Command Line](./command-line) - connect with flags and variables
