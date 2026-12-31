---
outline: [2, 3]
title: "PostgreSQL Versions"
description: "PlumeSQL supports PostgreSQL 13 to 19. What supported means, what happens with other versions, and what changes with the version of your server."
---

# PostgreSQL Versions

PlumeSQL supports PostgreSQL 13 to 19, and TimescaleDB and Citus on top of it.

| Version | Supported |
|---|---|
| 12 and older | No |
| 13, 14, 15, 16, 17, 18, 19 | Yes |
| Newer than 19 | Not refused, not tested yet |

To see the version of a server, run `select version();`. The status bar shows it too, once a tab is connected.

## What supported means

A supported version is one that PlumeSQL is tested on. The tests run on every version from 13 to 19, and on servers with TimescaleDB and Citus:

- A database with every kind of object that PlumeSQL shows is built again from the SQL that PlumeSQL writes for it. It must come out the same.
- Every query extension of the Marketplace runs.

On PostgreSQL 13 to 19, the changes that the table editor can make are run too, and read back.

## A newer server

PlumeSQL connects to a server that is newer than it knows. What is new in that version may be missing: a new kind of object, a new word in the editor, a new parameter of a command. Update PlumeSQL when a version that knows your server is out.

## What depends on your server

PlumeSQL follows the version of the connection of each tab.

| Part | What changes |
|---|---|
| Editor | A word is a command only where the server has it. `repack` is one on PostgreSQL 19 |
| Completion and scripts | A statement is offered only where it works, such as `merge` from version 15 |
| Checks | Your own server reads the SQL, so its rules count |
| Documentation | A link opens the manual of your version |
| Client tools | `pg_dump` must be at least as new as the server |

## Client tools

The programs `psql`, `pg_dump` and `pg_restore` have versions of their own. PlumeSQL picks the installed ones that are closest to the server, and never an older `pg_dump` than the server.

**System > Client tools** shows what you have for each version of your servers, and installs what is missing. See [System](../guide/system#client-tools).

## Related

- [Install](../guide/install) - operating systems
- [PostgreSQL Extensions](../guide/postgresql-extensions) - TimescaleDB, Citus, PostGIS, pgvector
- [PostgreSQL Documentation](../guide/postgresql-docs) - the manual for your version
- [Objects](../guide/objects) - the SQL that PlumeSQL writes for each object
