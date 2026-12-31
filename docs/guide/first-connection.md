---
outline: [2, 3]
title: "First Connection"
description: "Connect PlumeSQL to a PostgreSQL database: from a connection it found, from the form, or from the command line."
---

# First Connection

A connection tells PlumeSQL which database to use. You need one before you can run SQL. This page gets you the first one. Everything else is in [Connections](./connections).

## Look for one that is already there

Open the folder of a project with **File > Open Folder…**, then open **Connections** (`Cmd+Shift+C` / `Ctrl+Shift+C`).

PlumeSQL reads connections from files such as `.env`, `docker-compose.yml` and `appsettings.json`. If your project has one, it is in the list, and you can use it at once. Finding them does not change the files.

## Add one

1. In **Connections**, press **+**.
2. Fill in **Host**, **Port**, **Database**, **User** and **Password**. **Pick…** beside **Database** lists the databases of the server.
3. Press **Test**. If something is wrong, you see PostgreSQL's own message.
4. Press **Save connection**.

The connection is saved in the [Vault](./connections#the-vault), encrypted on your computer.

Leave **Password** empty to use your `~/.pgpass` file, or to be asked.

## Or start with it

From a terminal, with the options `psql` has:

```bash
plumesql -h 127.0.0.1 -U postgres -d pagila
plumesql postgres://postgres@127.0.0.1:5432/pagila
```

See [Command Line](./command-line#start-with-a-connection).

## Run something

1. Press `Cmd+N` / `Ctrl+N` for a new script.
2. Click the connection in the **Connections** list. The script takes it.
3. Type a query and press `Cmd+Enter` / `Ctrl+Enter`. The first press selects the statement, the second runs it.

```sql
select version();
```

The script connects when you run it for the first time. Until then the dot on its connection is grey, which means "not connected yet" and is not an error.

## No database yet

PlumeSQL can set up a sample database in Docker. Choose **Help > System** (in a browser, the app menu at the bottom of the sidebar), go to **Servers**, find **Get a server** and press **Get** beside Pagila. PlumeSQL shows the script first, and **Run it** starts it. The [Quick Start](./quick-start) begins with it.

## When it does not connect

| Message | What to check |
|---|---|
| `connection refused` | The server is not running, or the port is wrong |
| `password authentication failed` | The user or the password. An old password in `~/.pgpass` gives the same message |
| `database "x" does not exist` | The name. **Pick…** lists the real ones |
| `no pg_hba.conf entry` | The server does not accept this user from your address. This is a setting of the server |

## Related

- [Connections](./connections) - groups, SSH tunnels, SSL, passwords
- [Quick Start](./quick-start) - what to do after you connect
- [Transactions](./transactions) - what a tab's session keeps
