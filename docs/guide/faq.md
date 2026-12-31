---
outline: [2, 3]
title: "FAQ"
description: "Short answers about PlumeSQL: install warnings, supported servers, where data is stored, privacy, updates, limits and common errors."
---

# FAQ

Short answers, with a link to the page that says more. If yours is not here, ask on [Discord](https://plumesql.com/discord) or in the [discussions](https://github.com/hercstack/plumesql/discussions).

## Installing

### Windows says it protected my PC. Is this normal?

Yes. The Windows installer is not signed yet, so SmartScreen warns about it. Choose **More info**, then **Run anyway**. Download it only from plumesql.com or from the releases on GitHub. See [Install](./install#windows).

### Is there a build for Intel Macs or for ARM on Windows and Linux?

No. The macOS app is for Apple Silicon. The Windows and Linux apps are for 64-bit Intel and AMD.

### The window does not open on Linux

The app needs WebKitGTK 4.1. Install the package that your distribution has for it.

### Do I need PostgreSQL on my computer?

No. PlumeSQL connects to any server you can reach. For psql, backup and restore you need PostgreSQL's client tools. The [System](./system#client-tools) page helps you install them. If you want a server to try things on, PlumeSQL can [start one in Docker](./system#get-a-server).

### Is it free at work?

Yes. PlumeSQL Free is free for all use, and it needs no account. What is free now stays free, forever. If other editions come one day, they will not take a feature out of it. See [Editions](./editions).

## Servers

### Which versions of PostgreSQL work?

13 to 19. A newer server is not refused, but it is not tested yet. See [PostgreSQL versions](../reference/postgresql-versions).

### Does it work with MySQL, SQL Server or SQLite?

No. PlumeSQL is for PostgreSQL only.

### Does it know TimescaleDB, Citus, PostGIS and pgvector?

Yes. Their objects and types have support of their own. See [PostgreSQL Extensions](./postgresql-extensions).

### Can I use it with a server in the cloud?

Yes, if you can reach it. Use [SSL](./connections#ssl), an [SSH tunnel](./connections#ssh-tunnels), and a [password command](./connections#password-command) when the cloud gives you tokens that expire.

## Data and privacy

### Where are my passwords?

In the Vault, an encrypted file on your computer. Its key is in the key store of your system. You can also save no password and use `~/.pgpass`. See [Safety](./safety#passwords).

### Does PlumeSQL send my data or my SQL anywhere?

No. There is no telemetry. It goes online for updates, extensions, documentation and videos. An AI tool you use sends what it reads to its own company, with rows of your data if you allow them. See [What PlumeSQL sends](./safety#what-plumesql-sends).

### Does it put files into my project?

Only what you save there: scripts, diagrams, notes. Sessions, history and settings are kept in a folder of your user. Settings go into the project only when you [ask for it](./workspace#workspace-settings).

### Where is that folder?

**System > Storage** shows it, with the size of each part and a **Clean** button for what can be deleted. See [System](./system#storage).

### Can I work without the internet?

Yes. You need it only to download extensions, updates and documentation. After PostgreSQL's manual is downloaded, you can read it offline.

## Updates

### How often is there a new version?

About every week, while PlumeSQL is in beta. The app tells you, and you decide when to install. See [Updates](./install#updates).

### How do I stop the check?

Turn off [`update.checkOnStartup`](../reference/settings/application#update-checkonstartup).

### Why does my deb or rpm package not update by itself?

Such a package belongs to your package manager. PlumeSQL opens the download page, and you install the new file.

## Running SQL

### Is there an autocommit switch?

No. A statement outside `begin` is committed when it succeeds, as in psql. Write `begin;` to open a transaction, and the toolbar shows **Commit** and **Rollback**. See [Transactions](./transactions).

### Every statement fails with "current transaction is aborted"

An earlier statement in your transaction failed. PostgreSQL refuses the rest until you press **Rollback**. See [A failed transaction](./transactions#a-failed-transaction).

### PlumeSQL asks before every change. Why?

The connection, or its group, has the production guard on **Ask first**. New installs have this for the **Production** group. Change it with **Edit Group** or in the connection's **Properties**. See [Safety](./safety#the-production-guard).

### My temporary table is gone

It lived in the tab's session, and that session has ended: the tab got another connection, was disconnected, or the server closed it. Run the script again. See [Transactions](./transactions#one-session-per-tab).

### A wrong name is not marked while I type

One of these is the reason:

- The connection is in the **Production** group, where nothing is sent to the server while you type.
- The script has no connection.
- A query is running in the tab, or a transaction is open in it. The check waits until it ends.

See [Checks](./checks).

## Limits

### How big can a result be?

As big as your disk allows. The first 32 MB of a result stay in memory, and the rest goes to a file in your temporary folder until you run again or close the tab. PlumeSQL always leaves 2 GB of the disk free. See [`results.spoolMemory`](../reference/settings/results#results-spoolmemory) and [`results.spoolDir`](../reference/settings/results#results-spooldir).

### Why does Copy take only 10,000 rows?

To protect the clipboard. Raise [`results.copyMaxRows`](../reference/settings/results#results-copymaxrows), or save the result to a file, which takes all rows.

### Why are some features off in my large script?

Above 512 KB, PlumeSQL pauses some parts of the editor so that typing stays smooth. A strip above the editor says which, and **Enable anyway** turns them on for this tab. See [`editor.largeScriptSize`](../reference/settings/editor#editor-largescriptsize).

### What does it not have?

A debugger for PL/pgSQL, a schema compare that writes migration scripts, and Git inside the app. For those, use another tool beside it.

## Common errors

### connection refused

Nothing listens at that address and port. Check that the server runs, and the port. In Docker, check that the port is published.

### no pg_hba.conf entry for host

The server does not accept this user, database and address together. Its administrator adds a line to `pg_hba.conf`. If the message says `no encryption`, the server wants SSL: set the mode to `require`.

### sorry, too many clients already

The server has no free connections. Every open tab that has run something holds one. Close tabs you do not need, or choose **Disconnect** in them.

### server version mismatch from pg_dump

Your `pg_dump` is older than the server. Install a newer one from the [System](./system#client-tools) page.

### password authentication failed, but the password is right

Look for an old entry in `~/.pgpass`, or a `PGPASSWORD` variable. They are used when the connection has no password of its own.

## Getting help

### How do I report a problem?

Run **Report a Bug** from the command palette (`F1`), or [open an issue](https://github.com/hercstack/plumesql/issues). Say your system, the version of PlumeSQL and what you did. The **Console** has the exact message, with a button to copy it. Remove host names and data that others should not see.

## Related

- [Install](./install) - every system, step by step
- [Safety](./safety) - passwords, guards and the network
- [Connections](./connections) - when a server does not answer
- [Release notes](https://plumesql.com/releases/) - what was fixed
