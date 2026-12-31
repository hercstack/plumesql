---
title: "Settings: Snapshot"
description: "Every Snapshot setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Snapshot

17 settings, under **Settings > Snapshot** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

### Snapshot auto refresh {#schema-autorefresh}

`schema.autoRefresh`

Checks the database shown in the Objects tab for structure changes at a fixed interval, so changes other people make appear without pressing Refresh. Each check is one small query; the DDL snapshot is rebuilt only when something changed.

- **Default:** `off`
- **Values:** `off`, `15s`, `30s`, `45s`, `1`, `2`, `5`
- **Scope:** global or workspace
- **Since:** 0.20.0

Values ending in `s` are seconds, the others minutes. Your own changes are picked up without this (`schema.refreshOnChange`), so it mostly helps on a shared development server.

### Refresh after structure changes {#schema-refreshonchange}

`schema.refreshOnChange`

Updates the Objects tab right after one of your runs changes the database structure, so new and changed objects appear without pressing Refresh. It also keeps the temporary and uncommitted tables of the tab in front in view as you switch tabs.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

It reacts to what PostgreSQL reports each statement did, `DO` and `CALL` included. A command extension run on the connection is checked when it ends. Inside an open transaction it waits for the transaction to end, unless `schema.refreshInTx` is on. Each check is one small query, and nothing is rebuilt when nothing changed. Only connections opened in the Objects tab are checked.

### Refresh through open transactions {#schema-refreshintx}

`schema.refreshInTx`

Lets the Objects tab catch up while your transaction is still open, instead of waiting for `COMMIT` or `ROLLBACK`. A table created after `BEGIN` then appears at once, marked amber as uncommitted, and disappears again on `ROLLBACK`.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

It reads on the tab's own session between your statements, inside a savepoint, so your transaction is untouched. It waits while a query runs. Off keeps PlumeSQL out of your open transactions. Refresh Through Open Transaction in the Objects tab's menu still reads on request.

### Recheck when older than {#schema-staleafter}

`schema.staleAfter`

When you return to the window or open the Objects tab, a DDL snapshot older than this is checked against the database and rebuilt only if something changed. This catches changes made outside PlumeSQL.

- **Default:** `12h`
- **Values:** `off`, `1h`, `6h`, `12h`, `24h`, `48h`
- **Scope:** global or workspace
- **Since:** 0.21.0

Age counts from the last check, so a check that found nothing resets it. `off` never checks at these moments; then only your own changes, `schema.autoRefresh` and the Refresh button update the snapshot.

### Exclude system schemas {#schema-systemschemas}

`schema.systemSchemas`

Schemas to leave out of the Objects tab, separated by `;`. Each entry matches the whole schema name, with `*` for any characters and `?` for one. An excluded schema is never read or saved, which keeps the DDL snapshot small on databases with large extension schemas.

- **Default:** `-`
- **Scope:** global or workspace
- **Since:** 0.21.0

PostgreSQL's own catalogs, `pg_catalog` and `information_schema`, are a case apart: excluding them only hides them from the Objects tab, and the editor's completion and hovers still know them. Example: `_timescaledb_internal; tiger_data`. `-` alone excludes nothing. An empty value on a connection or group inherits the list from the level above it: the group, or these settings. `pg_toast` and other sessions' temporary schemas never show. Your own temporary schema always does. The connection editor's Snapshot section offers ready-made groups. Changing this rebuilds the DDL snapshot.

### Include roles {#schema-includeroles}

`schema.includeRoles`

Shows the server's roles in the Objects tab, in a `roles` folder, each as a `CREATE ROLE` script with its attributes and memberships. Passwords are never included.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Built-in `pg_*` roles are left out, and no superuser is needed. Roles belong to the whole server, so on a managed server you also see the provider's own roles. `schema.includePrivileges` and `schema.includeOwner` need this on. Changing it rebuilds the DDL snapshot.

### Include privileges {#schema-includeprivileges}

`schema.includePrivileges`

Adds each object's `GRANT` statements to its script in the DDL snapshot, so you can see who has access.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Only grants that were actually made appear, `PUBLIC` included; the owner's own rights are not listed. Default privileges (`ALTER DEFAULT PRIVILEGES`) go with them: a schema's in the schema's script, a role's for every schema in the role's. `pg_dump` does the same (`--no-acl` turns it off there). Needs `schema.includeRoles`. Changing it rebuilds the DDL snapshot.

### Include owner {#schema-includeowner}

`schema.includeOwner`

Adds an `ALTER ... OWNER TO` statement to each object's script in the DDL snapshot, as `pg_dump` does. The owner decides who may alter or drop an object.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

`--no-owner` turns it off in `pg_dump`. Needs `schema.includeRoles`. Changing it rebuilds the DDL snapshot.

### Wrap long DDL lines {#schema-wraplonglines}

`schema.wrapLongLines`

Breaks long one-line definitions (indexes, triggers, constraints, sequences, policies, grants) at their clause keywords once they pass 80 columns, so they read top to bottom. When off, definitions appear exactly as PostgreSQL returns them.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

A function's or a procedure's head is laid out by `schema.listLayout`, `schema.routineClauses` and `schema.shortForm` instead; a routine's body and an aggregate's script never change. Changing this rebuilds the DDL snapshot.

### DDL keyword case {#schema-keywordcase}

`schema.keywordCase`

How the DDL snapshot writes PostgreSQL keywords.

- **Default:** `upper`
- **Values:**
  - `upper`: Upper case, exactly as PostgreSQL returns them: `CREATE INDEX ... USING btree`.
  - `lower`: Lower case: `create index ... using btree`.
- **Scope:** global or workspace
- **Since:** 0.21.0

Only keywords change, a function's and a procedure's head included. Names, quoted names, strings and function and procedure bodies stay as they are. Changing this rebuilds the DDL snapshot.

### DDL lists {#schema-listlayout}

`schema.listLayout`

How the DDL snapshot writes a function's or a procedure's parameters and its `RETURNS TABLE` columns.

- **Default:** `lines`
- **Values:**
  - `lines`: One per line, indented, as a table writes its columns.
  - `inline`: On one line, as PostgreSQL writes them: `add(a integer, b integer)`.
- **Scope:** global or workspace
- **Since:** 0.33.0

A table's columns and a type's attributes are always one per line. Edit Function opens a routine the same way. Changing this rebuilds the DDL snapshot.

### Routine clauses {#schema-routineclauses}

`schema.routineClauses`

How the DDL snapshot writes what follows a function's or a procedure's parameters: `RETURNS`, its labels (`STABLE`, `SECURITY DEFINER`, `SET ...`) and `LANGUAGE`.

- **Default:** `lines`
- **Values:**
  - `lines`: Each on a line of its own, `RETURNS` first and `LANGUAGE` last.
  - `inline`: All on the line that closes the parameters.
- **Scope:** global or workspace
- **Since:** 0.33.0

The body is never changed. Edit Function opens a routine the same way. Changing this rebuilds the DDL snapshot.

### Short form {#schema-shortform}

`schema.shortForm`

Leaves out of the DDL snapshot what PostgreSQL writes but would assume anyway: a routine parameter's `IN` (and `= value` for its `DEFAULT value`), a default's cast to its own type (`'draft'::text`, `NULL::text`), `nextval`'s `::regclass`, an identity column's sequence options while they are the defaults, an index's `USING btree`, and a routine body's `$function$` where `$$` delimits it as safely (a body that holds `$$` or ends with a `$` keeps PostgreSQL's).

- **Default:** `on`
- **Values:**
  - `on`: `b integer = 0`, `status text DEFAULT 'new'`, `GENERATED ALWAYS AS IDENTITY`, `CREATE INDEX i ON t (a)`.
  - `off`: As PostgreSQL writes them: `b integer DEFAULT 0`, `status text DEFAULT 'new'::text`, `GENERATED ALWAYS AS IDENTITY (INCREMENT 1 START 1 ...)`, `USING btree`.
- **Scope:** global or workspace
- **Since:** 0.33.0

Both mean the same to PostgreSQL: each object reads back exactly as it was. A cast to another type than the column's own stays, and a polymorphic parameter keeps its cast, which is what gives its default a type. Changing this rebuilds the DDL snapshot.

### Align columns {#schema-aligncolumns}

`schema.alignColumns`

Lines a table's columns up in the DDL snapshot: the names in one column, the types in the next, what follows (`NOT NULL`, `DEFAULT ...`) in a third.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.33.0

Only spaces change. Changing this rebuilds the DDL snapshot.

### Foreign keys {#schema-foreignkeys}

`schema.foreignKeys`

Where the DDL snapshot writes a table's foreign keys.

- **Default:** `table`
- **Values:**
  - `table`: In the table, among its constraints.
  - `alter`: After the table, each as `ALTER TABLE ... ADD CONSTRAINT`, as `pg_dump` writes them: a script of several tables then runs whatever order they are in.
- **Scope:** global or workspace
- **Since:** 0.33.0

A partition's own foreign keys stay in it. Each foreign key also has a file of its own in the Objects tab, either way. Changing this rebuilds the DDL snapshot.

### CREATE OR REPLACE {#schema-createorreplace}

`schema.createOrReplace`

Writes views, functions, procedures and aggregates in the DDL snapshot as `CREATE OR REPLACE`, so a copy of their DDL runs as a change of the object that is there.

- **Default:** `off`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.33.0

A table, a materialized view and the rest have no OR REPLACE and stay `CREATE`. Changing this rebuilds the DDL snapshot.

### DDL indent {#schema-indent}

`schema.indent`

How deep the DDL snapshot indents what it lists one per line: a table's columns, a type's attributes, a routine's parameters and `RETURNS TABLE` columns.

- **Default:** `4`
- **Values:**
  - `4`: Four spaces.
  - `2`: Two spaces.
  - `tab`: A tab.
- **Scope:** global or workspace
- **Since:** 0.33.0

A view's query keeps PostgreSQL's own alignment, and a string's text is never changed. Changing this rebuilds the DDL snapshot.
