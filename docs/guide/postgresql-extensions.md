---
outline: [2, 3]
title: "PostgreSQL Extensions"
description: "What PlumeSQL does for TimescaleDB, Citus, PostGIS, pgvector, pg_cron, pg_partman and other PostgreSQL extensions: the tree, DDL, documentation, hovers and Marketplace extensions."
---

# PostgreSQL Extensions

A PostgreSQL extension adds functions, types and sometimes a new kind of table to a database: PostGIS for maps, TimescaleDB for time series, Citus for tables over several servers, pgvector for AI embeddings. PlumeSQL knows which ones a database has, and in which version, and adapts to them.

::: info Two kinds of extensions
This page is about extensions of **PostgreSQL**, installed in a database with `create extension`. [Extensions of PlumeSQL](./extensions) are installed in PlumeSQL from its Marketplace. Many of the second kind help with the first.
:::

## For every extension

- **In the tree.** The folder **Extensions** lists what the database has. An extension's functions stand under their schema with the mark `ext`; **Extension Objects** in the ⋯ menu of [Objects](./objects) hides them.
- **In the editor.** Completion, hover and Go to Definition know the functions and types of every installed extension.
- **Install one.** **New > Extension…** lists what your server can install and this database does not have, and writes a script. It joins your pending changes:

```sql
create extension if not exists pg_trgm;
```

- **See what is there.** The Marketplace extension [PostgreSQL extensions](https://plumesql.com/extensions/installed-extensions/) shows which have an update waiting, and what else the server offers.
- **Recommendations.** The Extensions tab recommends PlumeSQL extensions that fit your databases, and says why, such as **postgis on gisdemo**.

### The documentation of your version

PlumeSQL can keep the documentation of these on your computer, for the version your database has: PostGIS, TimescaleDB and its Toolkit, Citus, pgvector, pgvectorscale, pg_cron, pg_partman, pgAudit, pg_repack, HypoPG, plpgsql_check, pgTAP, pg_hint_plan, H3, pg_stat_monitor and Orafce.

When a database has one of them, the Console offers the download. All of them are listed under **Documentation** on the **System** page (**Help > System**). Once downloaded, the Documentation tab searches them together with PostgreSQL's own manual.

![The list of extension documentation on the System page, with the connections and versions that use each, and Download, Update and Delete](/media/db-docs-extensions.webp)

For PostGIS, TimescaleDB and Citus, a hover on a function then says what it does and what each argument is for. It also works without the download, through the extension's website.

![The hover on create_hypertable: since which TimescaleDB release it exists, what it does, and its arguments with their types](/media/db-docs-timescaledb-hover.webp)

A TimescaleDB function newer than your database's release is marked in completion and in the hover. More in [PostgreSQL documentation](./postgresql-docs).

## TimescaleDB

<TourVideo name="timescaledb" />

A hypertable stands in the tree as **HYPERTABLE** and a continuous aggregate as **CAGG**, so you see at once which tables are which.

- The hover says the time column, the chunk interval, and whether compression is on. For a continuous aggregate it names the table it summarizes, and whether it also reads the newest rows.
- The DDL has the calls that make the table a hypertable, its compression settings and its policies, so the script makes the same table again:

```sql
create table reading (
  store_id    integer not null,
  taken_at    timestamptz not null,
  temperature double precision
);
select create_hypertable('reading', by_range('taken_at'));
```

- Chunks are gathered under their table, in the tree, on diagrams and in a dictionary, so they do not fill the lists.

| Marketplace extension | What it does |
|---|---|
| [Hypertables](https://plumesql.com/extensions/hypertables/) | Every hypertable with its chunks, compression and size |
| [Hypertable chunks](https://plumesql.com/extensions/hypertable-chunks/) | The chunks of one table: time range, size, compressed or not |
| [Continuous aggregates](https://plumesql.com/extensions/continuous-aggregates/) | Each aggregate, its source and its query |
| [Background jobs](https://plumesql.com/extensions/background-jobs/) | TimescaleDB's jobs, and the error of each failed run |
| [Add compression policy](https://plumesql.com/extensions/add-compression-policy/), [Add retention policy](https://plumesql.com/extensions/add-retention-policy/) | A form for the policy, which asks before it runs |
| [TimescaleDB refactors](https://plumesql.com/extensions/timescaledb-refactors/) | The lightbulb writes a query per time bucket |

## Citus

A distributed table stands in the tree as **DISTRIBUTED** and a table copied to every node as **REFERENCE**.

- The hover says the distribution column, the number of shards, and which table it is co-located with.
- The DDL has the call that distributes the table, or the whole schema, before the foreign keys that need it:

```sql
select create_distributed_table('orders', 'customer_id');
select create_reference_table('country');
```

| Marketplace extension | What it does |
|---|---|
| [Distributed tables](https://plumesql.com/extensions/distributed-tables/) | What Citus manages: distribution column, shards and size |
| [Table shards](https://plumesql.com/extensions/table-shards/) | The shards of one table, and the server each is on |
| [Cluster nodes](https://plumesql.com/extensions/cluster-nodes/) | The servers of the cluster |
| [Rebalance plan](https://plumesql.com/extensions/rebalance-plan/) | What a rebalance would move. Nothing moves |

## PostGIS

<TourVideo name="postgis" />

PostGIS sends a geometry as a long hexadecimal text. With the extension [PostGIS](https://plumesql.com/extensions/postgis/), the grid shows it as text you can read, and a hover draws it:

```sql
select 'SRID=4326;POLYGON((0 0,6 0,6 4,0 4,0 0))'::geometry as park;
```

**Sketch Geometry Column** in a column's menu draws a whole column together. In the row editor, the drawing follows what you type.

| Marketplace extension | What it does |
|---|---|
| [Map](https://plumesql.com/extensions/postgis-map/) | A result on a real map. The map pictures come from a host that you allow |
| [Invalid geometries](https://plumesql.com/extensions/invalid-geometries/) | Every broken shape of a table, and why it is broken |
| [Validate geometry](https://plumesql.com/extensions/validate-geometry/) | The same for one cell |
| [PostGIS refactors](https://plumesql.com/extensions/postgis-refactors/) | The lightbulb writes `st_astext`, a transform to WGS 84, or rows within a distance |

## pgvector

An embedding is a list of hundreds of numbers. With the extension [pgvector](https://plumesql.com/extensions/pgvector/), a hover shows how many there are, the smallest and the largest, the length and a small line of them all. A vector of zeros, which usually means that a step failed, is easy to see.

A nearest neighbor query, which [pgvector refactors](https://plumesql.com/extensions/pgvector-refactors/) can write for you:

```sql
select film_id, title
from film_embedding
order by embedding <=> $1
limit 10;
```

The same extension writes an HNSW index, and says when a `limit` asks for more rows than the index looks at. [Vector Space 3D](https://plumesql.com/extensions/vector-space-3d/) places the rows of a result in space, similar ones close together.

## pg_cron and pg_partman

| Marketplace extension | What it does |
|---|---|
| [Cron jobs](https://plumesql.com/extensions/cron-jobs/), [Cron job runs](https://plumesql.com/extensions/cron-job-runs/) | The jobs of pg_cron, and how their runs went |
| [Cron schedule job](https://plumesql.com/extensions/cron-schedule-job/), [Cron unschedule job](https://plumesql.com/extensions/cron-unschedule-job/) | Forms to add and stop a job |
| [Partition sets](https://plumesql.com/extensions/partition-sets/) | The tables pg_partman looks after, with their partitions |
| [Run maintenance](https://plumesql.com/extensions/run-maintenance/), [Set retention](https://plumesql.com/extensions/set-retention/) | pg_partman's own work, on request |

## Procedural languages

PL/pgSQL, PL/V8 and PL/Python are extensions as well. Where a database has them, **New > Function…** offers the language, and the editor highlights the body in it. See [Procedural languages](./procedural-languages).

## Your own extensions for these tables

A PlumeSQL extension can be offered on these tables alone. `@for table` also reaches a hypertable; `@for hypertable` reaches nothing else:

```sql
-- @description Chunks of this hypertable
-- @for hypertable
select show_chunks({object}::regclass) as chunk;
```

The words are `hypertable`, `continuous aggregate`, `distributed table` and `reference table`. See [@for](../annotations/for).

## Limits

- The [table form](./table-design) edits a hypertable or a distributed table as an ordinary table. Policies, compression and distribution are changed with their own functions, in a script.
- What an extension keeps in its own schemas can be large. Leave those schemas out of the snapshot with [`schema.systemSchemas`](../reference/settings/snapshot#schema-systemschemas), for example `_timescaledb_internal; tiger_data`.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`schema.showExtensionObjects`](../reference/settings/objects#schema-showextensionobjects) | `on` | Extensions' functions in the tree |
| [`schema.systemSchemas`](../reference/settings/snapshot#schema-systemschemas) | none | Schemas that are not read |
| [`docs.extensions`](../reference/settings/application#docs-extensions) | `ask` | Whether documentation is downloaded, asked about or left alone |
| [`docs.extensionIcons`](../reference/settings/application#docs-extensionicons) | `shared` | One picture for all, or `each` for one of its own per extension |

## Related

- [Objects](./objects) - the tree and the DDL
- [PostgreSQL documentation](./postgresql-docs) - manuals in PlumeSQL
- [Extensions](./extensions) - install PlumeSQL extensions from the Marketplace
- [Writing query extensions](./writing-query-extensions) - make your own
