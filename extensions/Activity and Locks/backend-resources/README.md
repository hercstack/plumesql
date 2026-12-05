# Backend resources

What each backend costs the server's machine right now: how much of a core it keeps busy, how much memory of its own it holds, and how fast it reads and writes the disk, with Cancel and Terminate one confirmation away. It answers "which query is eating the CPU?" without a terminal on the server.

![Backend resources: 8 processes. 138 sorts in memory and holds 1489.1 MB of its own at 100.0 percent of a core; 139, a cross join, keeps a core busy at 99.3 percent; 140 creates a table and writes 218.02 MB a second; below them PostgreSQL's own processes, the walwriter writing 13.26 MB a second](media/backend-resources-busy.webp)

Eight processes on a test server. At the top, three busy backends: 138 sorts twelve million values in memory (its `work_mem` set to 2 GB) and holds 1,489 MB of its own while it keeps a core busy (`100.0`), 139 runs a cross join that keeps another one busy, and 140 creates a table and writes 218 MB a second. Below them, PostgreSQL's own processes, quiet but for the walwriter, which writes the WAL the new table makes.

## When to use it

- **The server's CPU is high**: the backend at the top is the one, and the row says what it runs.
- **Memory runs low or the server swaps**: which backend holds the memory, usually a sort or a hash given a large `work_mem`.
- **The disk is busy**: who reads and who writes, a query, autovacuum or the checkpointer.

## How to read it

One row per PostgreSQL process on the server, of every database (this query's own connection is left out), the busiest first. Every run measures for one second; it refreshes every five seconds while its tab is showing.

| Column | Meaning |
|---|---|
| pid | The process id, the one `pg_stat_activity` lists. |
| cpu % | The share of ONE core the process used during the second measured, the way `top` shows it: 100 is a core kept busy the whole second. A backend runs on one core at most; the workers of a parallel query are rows of their own. |
| memory MB | The memory the process holds of its own (Linux's `RssAnon`): its sorts, hashes and caches. The shared buffers it has touched are left out, because every backend counts them again, which is why the RSS `top` shows is larger. |
| read MB/s, write MB/s | What it read from and wrote to the storage during the second measured (Linux's `read_bytes` and `write_bytes`). A read the page cache answers is not counted. |
| cpu time | The processor time it has used since it started. |
| process | `client backend` for a connection, otherwise the PostgreSQL worker: `autovacuum worker`, `checkpointer`, `walwriter`, `background writer`, `parallel worker` and so on. |
| state | `active` (working), `idle` (waiting for its application), `idle in transaction` (waiting for its application inside a transaction). |
| query | The statement it runs, or the last one it ran. |
| database, user | Where it is connected, and as whom. |

**cancel query** stops the running statement and leaves the session connected (`pg_cancel_backend`). **terminate** ends the session and rolls back its transaction (`pg_terminate_backend`). Both ask first.

## Requirements

PostgreSQL 13 or newer, on Linux: the numbers are read from the `/proc` files of the server's machine. When PostgreSQL runs in a container, those are the container's processes.

The role needs to read files on the server: a superuser, or a role given `pg_read_server_files` and the right to call `pg_read_file`:

```sql
grant pg_read_server_files to alice;
grant execute on function pg_catalog.pg_read_file(text, bigint, bigint, boolean) to alice;
```

`pg_read_server_files` lets the role read any file the server's operating system user can read, so it belongs to an administrator's role, never to an application's.

Without them the run stops with PostgreSQL's own error, in the Console: `permission denied for function pg_read_file` without the right to call it, `absolute path not allowed` without `pg_read_server_files`. Managed services (Amazon RDS and Aurora, Azure Database for PostgreSQL, Google Cloud SQL and others) give no role that access; their own consoles show the machine's numbers. On a server that does not run on Linux there is no `/proc`: the rows are listed with the machine's columns empty.

Seeing other users' statements needs `pg_read_all_stats` or superuser; without it the query column reads `<insufficient privilege>`. Cancelling or terminating another user's session needs `pg_signal_backend` or superuser.

## Good to know

It reads files and nothing else, through `pg_read_file`: it starts no program on the server (never `COPY ... FROM PROGRAM`) and creates nothing. Each run waits one second between its two readings, the second the numbers cover, and refreshes every five seconds (`@refresh`), only while its tab is the active one. The main query only reads; the two buttons write, and each asks before it acts.
