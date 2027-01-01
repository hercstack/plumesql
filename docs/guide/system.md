---
outline: [2, 3]
title: "System"
description: "The System page of PlumeSQL: PostgreSQL servers and client tools on your computer, what PlumeSQL stores and where, the plumesql command, and the network."
---

# System

The **System** page shows what your computer has for PostgreSQL and what PlumeSQL keeps on it. Go there to get a server, install `pg_dump`, free disk space or add the `plumesql` command.

Open it with **Help > System**, from the app menu, or from the command palette (`F1`).

When the page offers to run something, it shows you the exact command and asks. The command then runs in a terminal, where you can read its output. Only the `plumesql` command is added without a terminal.

## Servers

**Local servers** lists the PostgreSQL servers found on this computer. For one of them you can choose **Add to Vault…** to save a connection, or **Create .env…** to write one into your project.

### Get a server

You can get a server from here. The first two need Docker.

| Choice | What you get |
|---|---|
| **A sample database** | One of ten databases with data in it. Press **Get** |
| **An empty server** | A server of the version, name and port you choose, with PL/Python if you want it. Press **Create server** |
| **Install natively** | The ways to install PostgreSQL on this system |

All samples share one container named `plumesql-samples`. It listens on `127.0.0.1`, on port 5440 or the next free one. Its connection is saved in the Vault.

| Sample | What it holds | Extensions |
|---|---|---|
| Pagila | A DVD rental store | none |
| Chinook | A digital music store | none |
| Airlines | Flights, bookings and tickets | btree_gist, cube, earthdistance |
| Streaming | A video service: catalog, plans, what was watched | **pgvector**, btree_gist, pg_trgm |
| Stays | Short-term rentals, with places on a map | **PostGIS**, btree_gist, pg_trgm |
| EV charging | Chargers for electric cars and their sessions | **PostGIS**, btree_gist |
| Ticketing | Tickets for events, every seat sold once | btree_gist |
| Micromobility | Shared bikes and e-scooters, with routes | **PostGIS**, btree_gist |
| Aerly | Trip planning and flight tracking, 44 tables | none |
| pgbench | PostgreSQL's own benchmark tables | none |

PostGIS and pgvector do not come with PostgreSQL, so PlumeSQL installs them in the samples container when you get a database that needs them. If that brings a newer release of PostgreSQL 18, the container is restarted, which closes the connections open to it. The other extensions are part of PostgreSQL.

To remove the samples, choose **Remove…** on their server under **Local servers**. After a question, PlumeSQL deletes the container and its data. The connections stay in the Vault, so delete them yourself.

## Client tools

`psql`, `pg_dump`, `pg_restore` and the others are PostgreSQL's own programs. PlumeSQL uses the ones on your computer to run psql, make a backup or restore one.

- **For your servers** says, for each version you connect to, whether you have tools for it. `pg_dump` must be at least as new as the server.
- **On this machine** lists every installation, with its version and folder.
- **Get client tools** offers what is missing: Homebrew on macOS, your package manager on Linux, PostgreSQL's installer on Windows.

If you have several versions, PlumeSQL takes the one closest to the server. Choose another one here, or for one connection under **Client tools** in its form. An image of PostgreSQL in Docker can be used too.

## Documentation

Which versions of PostgreSQL's manual are downloaded for reading offline. See [PostgreSQL Documentation](./postgresql-docs).

## Storage

Everything PlumeSQL keeps, with its size and folder. It is outside your project, in one folder of your user:

- **Your data**: the Vault, settings, Global Files, sessions of your workspaces, extensions. PlumeSQL never offers to delete these.
- **File history**: the earlier versions of your files. **Clean** deletes all of them for good, and leaves the files. See [File history](./file-history).
- **Results on disk**: big results, while a tab holds them. They are deleted when the tab runs again or closes.
- **Caches**: the objects read from your databases, downloaded documentation, libraries and map tiles. **Clean** deletes one. PlumeSQL reads or downloads it again when it needs it. Only the history of the Console does not come back.

The page also says where the key of your Vault is.

To take your setup to another computer, note that the Vault cannot be opened without its key, and the key stays in the key store of this computer.

## Integration

### Command line

**Add the plumesql command** puts `plumesql` on your `PATH`, in a folder of your own user. It needs no password. The page says whether the command it finds belongs to this PlumeSQL or to another copy. See [Command Line](./command-line).

### File manager

Open a folder with PlumeSQL from your file manager:

- **macOS**: drag the folder onto PlumeSQL in the Dock.
- **Linux**: it is there after the installation. The AppImage adds it when it first runs.
- **Windows**: add **Open with PlumeSQL** to the right-click menu here. It needs no administrator.

A folder opened this way gets a window of its own.

## Network

The hosts that PlumeSQL contacts for updates, extensions, libraries and maps, and what for. For the full list, see [Safety](./safety#what-plumesql-sends).

## Related

- [Install](./install) - first installation and updates
- [Command Line](./command-line) - the `plumesql` command
- [psql](./psql) - using psql inside PlumeSQL
- [Safety](./safety) - passwords and the network
