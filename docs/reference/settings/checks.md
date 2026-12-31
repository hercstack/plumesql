---
title: "Settings: Checks"
description: "Every Checks setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Checks

28 settings, under **Settings > Checks** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

## Dynamic parser (server)

### Dynamic parser {#editor-liveparse}

`editor.liveParse`

Checks each statement with PostgreSQL's own parser on the server as you edit, so syntax errors and unknown names show before you run anything. The server only parses the statements, it never runs them. Off sends nothing to the server while you type, function and procedure bodies included.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

A connected tab is checked on its own connection, and only while that connection is idle: never behind a running query, never inside an open transaction. A tab that is not connected stays not connected. It is checked over a short separate connection instead, unless `parser.checkUnconnected` is off. This can be set per connection or group, and the seeded Production group turns it off. A file's own `@parse` line overrides it for that file. The Parser item in the status bar switches it too.

### Dynamic parser findings show in {#parser-showin}

`parser.showIn`

Where the dynamic parser's findings appear.

- **Default:** `both`
- **Values:**
  - `both`: Squiggles in the editor (with their hover and F8) and marks on the statement rows of the Outline.
  - `markers`: Only the squiggles in the editor.
  - `outline`: Only the marks in the Outline.
- **Scope:** global or workspace
- **Since:** 0.21.0

The Problems tab lists them in every case. A file's own `@parse` line can choose for that file.

### Check after a pause of (ms) {#parser-debounce}

`parser.debounce`

How long the dynamic parser waits after you stop typing before it checks, in milliseconds. Shorter shows problems sooner but checks more often.

- **Default:** `800`
- **Scope:** global or workspace
- **Since:** 0.21.0

Only statements that changed are sent. On a tab that is not connected, every check opens a short separate connection (see `parser.checkUnconnected`). From 100 to 10000; a value below 100 uses 800.

### Check tabs that have not connected {#parser-checkunconnected}

`parser.checkUnconnected`

Lets the dynamic parser check a tab that is not connected yet, over a separate connection opened for the check and closed right after. The tab itself stays not connected. When off, such a tab is checked only once you connect it, function and procedure bodies included.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Turn it off for servers where every connection is logged, counted or slow, or where PlumeSQL must never connect on its own. A server already known to be down is not tried. The seeded Production group turns it off.

### Notes for objects this script creates {#parser-notes}

`parser.notes`

A statement that uses something an earlier statement of the same script creates fails the check, because it does not exist yet, though the script will run fine. When on, such a finding shows as a muted note (`created on line 3`) instead of an error. When off, it is an error like any other.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Covers a table, view, type, function, procedure or schema that an earlier `CREATE` or `SELECT ... INTO` makes, and a column an earlier `ALTER TABLE` adds.

### Show parser warnings {#parser-warnings}

`parser.warnings`

Also show warnings the server raised while parsing (a nonstandard escape in a string, a deprecated construct), not only errors.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

### Suggest existing names (Did You Mean) {#parser-suggestions}

`parser.suggestions`

For a missing column, table, type or function, a misspelt PL/pgSQL variable or a value an enum does not have, offer the existing names that read like it as one-click replacements, in the problem's menu and the editor's lightbulb: a column's closest three, anything else only when one name is close. A name that exists only in another letter case (`invoices` while only `"Invoices"`, made with quotes, exists) is the one answer, written quoted.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

## Static checks (in the page)

### Static analysis {#parser-staticanalysis}

`parser.staticAnalysis`

Reads the structure of each statement right in the app, with PostgreSQL's own parser. Completion, the Outline's object and CTE rows and the run guard's colors rely on it. Turn it off only if a statement is read wrongly: those features then fall back to simpler guesses.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

A second grammar reads what the parser cannot, such as a half-typed statement. Never contacts a server, whatever the value. The formatter is not affected. The Parser item in the status bar switches it too.

### Flag missing semicolons {#editor-flagmissingsemicolons}

`editor.flagMissingSemicolons`

Warns where two SQL statements follow each other with no `;` between them, in the editor and in Problems, with a quick fix that inserts it (the lightbulb, or `⌘.` / `Ctrl+.`).

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Checked by PostgreSQL's own parser inside the app, so it works offline and sends nothing to the server. A statement over several lines, a column alias, a set operation or a `;` inside a string or a dollar-quoted body is never flagged. Paused on a large script (`editor.largeScriptSize`).

### Flag configuration parameters {#editor-flagsettings}

`editor.flagSettings`

Warns, in the editor and in Problems, where SET, RESET, SHOW, ALTER SYSTEM, ALTER DATABASE or ROLE ... SET, set\_config or current\_setting names a configuration parameter the server does not have (`SET wrok_mem`; the quick fix writes the nearest one), or one that cannot be changed there (`SET shared_buffers`, which takes a server restart).

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.29.0

Read against the connection's own parameters, kept beside its DDL snapshot, so nothing is sent to the server. A name with a dot (`myapp.tenant`) is a custom parameter of your own and is never flagged.

### Flag aliases that read like a missing comma {#editor-flagunintendedaliases}

`editor.flagUnintendedAliases`

Warns, in the editor and in Problems, where a select list item has an alias written without AS that is most likely a forgotten comma. `select field1 field2, field3` is valid SQL, but it returns field1 under the name "field2". The quick fix inserts the `,`, or writes AS to keep the alias.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.29.0

It warns in two cases: the alias stands on the next line, or it is the name of another column of the table the item reads. The second case needs the connection's DDL snapshot. Checked by PostgreSQL's own parser inside the app, so nothing is sent to the server. Paused on a large script (`editor.largeScriptSize`).

### Comparisons NULL defeats {#editor-flagnulltraps}

`editor.flagNullTraps`

Marks comparisons that silently go wrong when NULL is involved: `x = NULL` is never true, and `NOT IN` returns no rows once its list or subquery holds a NULL. Each mark comes with a quick fix.

- **Default:** `all`
- **Values:**
  - `all`: Warnings (also in Problems) on `x = NULL` and `x <> NULL`, on `NOT IN` over a list holding NULL or over a subquery whose column can be NULL, and on `a <> b` where both columns can be NULL. Plus a dotted hint (a HINT row in Problems) on `a = b` outside a join's ON where both columns can be NULL.
  - `hints`: Only the dotted hints, no warnings.
  - `warnings`: Only the warnings, no hints.
  - `off`: No warnings and no hints.
- **Scope:** global or workspace
- **Since:** 0.29.0

The quick fixes write `IS NULL` or `IS NOT NULL`, take the NULL out of the list, rewrite `NOT IN` as `NOT EXISTS`, or write `IS DISTINCT FROM` or `IS NOT DISTINCT FROM`. A column can be NULL when it has no `NOT NULL` and is not in the primary key. That is read from your tables, without running anything. A view's column, or a column it cannot find, is not checked. Paused on a large script (`editor.largeScriptSize`).

### JSON documents updated a key at a time {#editor-flagjsonupdates}

`editor.flagJsonUpdates`

Marks an UPDATE that changes one key of a `json` or `jsonb` column (`jsonb_set`, `||`, `-`, `#-`, `doc['key'] = ...`). PostgreSQL has no partial update: every such UPDATE writes a new version of the row with a new copy of the whole document. A key that changes often, such as a counter or a status, is better kept in a column of its own.

- **Default:** `all`
- **Values:**
  - `all`: A dotted hint (a HINT row in Problems) on every such change, and on the second of two UPDATEs one after the other that change the same rows' document. A warning (also in Problems) where the cost is certain: the new value is read from the document itself, a counter or a state kept in it, or the column is a key of one of the table's indexes, so the UPDATE is never HOT.
  - `hints`: Only the dotted hints, no warnings.
  - `warnings`: Only the warnings, no hints.
  - `off`: No hints and no warnings.
- **Scope:** global or workspace
- **Since:** 0.29.0

Whether the column is `json` or `jsonb` and which indexes it is in are read from your tables, without running anything. How often a key changes is something only you know, so where nothing makes the cost certain the mark stays a hint. Paused on a large script (`editor.largeScriptSize`).

### SECURITY DEFINER routines {#editor-flagsecuritydefiner}

`editor.flagSecurityDefiner`

Marks a `SECURITY DEFINER` function or procedure that does not pin its `search_path`. It runs with its owner's rights but resolves the names in its body through the caller's `search_path`, so a caller can put a table, a function or an operator of their own first. The quick fix writes `SET search_path = ..., pg_temp`.

- **Default:** `all`
- **Values:**
  - `all`: Warnings (also in Problems) on a SECURITY DEFINER routine with no `SET search_path`, and on a `SET search_path` whose last schema is not `pg_temp`. Plus a dotted hint (a HINT row in Problems) on a new one whose EXECUTE the script never revokes from PUBLIC, with the REVOKE as its quick fix.
  - `hints`: Only the dotted hints, no warnings.
  - `warnings`: Only the warnings, no hints.
  - `off`: No warnings and no hints.
- **Scope:** global or workspace
- **Since:** 0.29.0

The quick fix lists the schemas the body names objects of without a schema, read from your database, then `pg_temp`; for a body that names every object with its schema, `pg_catalog, pg_temp`. A body written as `BEGIN ATOMIC` or `RETURN` binds its names when it is created and is not marked. Paused on a large script (`editor.largeScriptSize`).

### Function volatility {#editor-flagvolatility}

`editor.flagVolatility`

Marks a `CREATE FUNCTION` whose declared volatility does not fit its body. A function that names none is `VOLATILE`: PostgreSQL calls it once per row and never uses an index for its result, so one that only reads gets a hint to declare `STABLE` (or `IMMUTABLE`, when it reads nothing but its arguments). One declared `IMMUTABLE` that reads a table, or `STABLE` that changes data, gets a warning.

- **Default:** `all`
- **Values:**
  - `all`: Warnings (also in Problems) on a function declared `IMMUTABLE` that reads a table, reads the session (`CURRENT_DATE`, a string read as a date) or calls a function that is never immutable, and on one declared `STABLE` or `IMMUTABLE` that changes data or calls a volatile function. Plus a dotted hint (a HINT row in Problems) on a function that declares nothing although it only reads, with `Declare STABLE` (or `Declare IMMUTABLE`) as its quick fix.
  - `hints`: Only the dotted hints, no warnings.
  - `warnings`: Only the warnings, no hints.
  - `off`: No warnings and no hints.
- **Scope:** global or workspace
- **Since:** 0.29.1

What each called function is comes from your database's dictionary, so a function the dictionary does not know, a body that runs SQL built at run time (`EXECUTE`), a trigger function and a word written `VOLATILE` are left alone. `IMMUTABLE` is suggested only for a body that names no table and no date or time type, whose casts and operators read the `TimeZone` and `DateStyle` settings. Paused on a large script (`editor.largeScriptSize`).

### Flag subquery columns that read the outer query {#editor-flagoutercolumns}

`editor.flagOuterColumns`

Warns where a subquery's select list names a column its own tables do not have: `delete from orders where id in (select id from tmp_ids)` with no `id` in tmp\_ids reads `orders.id`, so the IN is true for every row. The quick fix writes the column it most likely meant, or qualifies the outer one when it is meant.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.29.0

The subquery's columns are read from your tables, without running anything. A subquery over a CTE, a derived table or anything else the DDL snapshot does not list is not checked. Paused on a large script (`editor.largeScriptSize`).

### Flag LEFT JOINs the WHERE undoes {#editor-flagleftjoinundone}

`editor.flagLeftJoinUndone`

Warns where the WHERE drops the rows a LEFT JOIN kept: `from customer c left join payment p on p.customer_id = c.customer_id where p.amount > 5` loses every customer without such a payment, because their `p` columns are NULL and a NULL never passes `> 5`. The query returns what a JOIN would. The quick fixes move the condition into the LEFT JOIN's ON (the rows without a match stay), change LEFT JOIN to JOIN (the same rows it returns now) or, for a `<>`, write `IS DISTINCT FROM` (the rows without a match stay).

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.30.0

What lets a NULL through is left alone: `IS NULL` (rows without a match, on purpose), `IS DISTINCT FROM`, `coalesce`, `CASE`, a condition inside `OR`. A query with a RIGHT or FULL JOIN is not checked. A column written without its table is placed through your tables' columns. Checked by PostgreSQL's own parser inside the app, so nothing is sent to the server. Paused on a large script (`editor.largeScriptSize`).

### Flag tables nothing joins {#editor-flagjoinconditions}

`editor.flagJoinConditions`

Warns where a query pairs every row of one table with every row of another without meaning to: tables listed with commas that nothing in the WHERE ties together, a JOIN whose ON never reads the joined table, an UPDATE ... FROM or a DELETE ... USING whose WHERE never ties the extra table to the rows it changes.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.29.0

Where a foreign key links the tables, the warning names the condition that joins them. For tables listed with commas, the quick fix writes CROSS JOIN, which says every pair is meant. A column written without its table is placed through your tables' columns; a derived table, a function in FROM or a table the DDL snapshot does not know leaves the query unchecked. Paused on a large script (`editor.largeScriptSize`).

### Flag INSERT columns matched by position {#editor-flaginsertorder}

`editor.flagInsertOrder`

Warns where an INSERT ... SELECT puts a value in another column than its name says: `insert into t (first_name, last_name) select last_name, first_name from s` swaps them without an error, because INSERT takes the SELECT's columns by position. The quick fix orders the column list as the SELECT, or writes one.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.29.0

A SELECT item's name is its alias, or the column it reads. Without a column list, the table's columns come from the DDL snapshot. Paused on a large script (`editor.largeScriptSize`).

### Hint at structure changes that lock a table {#editor-flagddllocks}

`editor.flagDdlLocks`

A dotted hint on DDL that blocks a table's readers or writers while it works: CREATE INDEX, DROP INDEX, REINDEX and REFRESH MATERIALIZED VIEW without CONCURRENTLY, a foreign key or a CHECK added without NOT VALID, PRIMARY KEY or UNIQUE added without USING INDEX, a column type change, SET NOT NULL, a column added with a volatile default, VACUUM FULL, CLUSTER, and REPACK without CONCURRENTLY (PostgreSQL 19).

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.29.0

The quick fixes write CONCURRENTLY, or NOT VALID with the VALIDATE CONSTRAINT that follows it. A table the same script creates earlier is new and empty, and is not marked. Paused on a large script (`editor.largeScriptSize`).

### Hint at concatenations a NULL empties {#editor-flagnullconcat}

`editor.flagNullConcat`

A dotted hint on a text column joined with `||` that can hold NULL: `first_name || ' ' || last_name` is NULL for every row where either is. The quick fix writes `coalesce(column, '')`; `concat()` skips NULLs too.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.29.0

Whether a column can hold NULL is read from your tables, as for the NULL comparisons: no NOT NULL and not in the primary key. A view's column is not checked. Paused on a large script (`editor.largeScriptSize`).

### Hint at names the search path chooses between {#editor-flagsearchpath}

`editor.flagSearchPath`

A dotted hint on a table name written without its schema when more than one schema on the search path has a table, view or foreign table of that name: `orders` with the path `sales, public` reads `sales.orders`, and a session or a function with another path reads `public.orders`. The hover says which one is read; the quick fixes write the schema.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.36.0

The search path is the connection's own, read when it connects and again after a run that may change it; a temporary table, which hides a permanent one of the same name while it exists, counts too. Paused on a large script (`editor.largeScriptSize`).

### Flag windows that stop at the current row {#editor-flagwindowframes}

`editor.flagWindowFrames`

A window with an ORDER BY and no frame reads only up to the current row, and to every row equal to it. Warns on `last_value` and `nth_value` written so, which then miss the rows after the current one, and puts a dotted hint on a running `sum`, `count` or `avg` where rows can be equal in the ORDER BY: those rows all get the same value. The quick fixes write the frame.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.37.0

Whether rows can be equal is read from your tables' unique keys; over a view, a WITH query, a subquery or a function nothing is claimed. Paused on a large script (`editor.largeScriptSize`).

### Flag windows without a settled order {#editor-flagwindoworder}

`editor.flagWindowOrder`

Warns on `lag`, `lead`, `first_value`, `last_value`, `nth_value` and the rank functions without an ORDER BY in their window: which row comes before or first is then up to PostgreSQL. A dotted hint stands on `row_number` and `ntile` written so, and on a `row_number` ordered by columns in which rows can be equal. The quick fixes write the ORDER BY, or add the primary key to it.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.37.0

The ORDER BY offered is the query's own, else the table's primary key. Whether rows can be equal is read from your tables' unique keys; over a view, a WITH query, a subquery or a function nothing is claimed. Paused on a large script (`editor.largeScriptSize`).

### Hint at string bodies that could be BEGIN ATOMIC {#editor-flagatomicbody}

`editor.flagAtomicBody`

A dotted hint on a `LANGUAGE sql` function or procedure whose body is a string (`AS $$ ... $$`). PostgreSQL checks such a body when the function is created, but stores only the text and parses it again on every call, so a table it uses can be dropped or renamed without any error until the next call. A SQL-standard body (`BEGIN ATOMIC ... END`, or `RETURN` an expression; PostgreSQL 14 and later) is stored parsed, with what it uses recorded as dependencies. The quick fix rewrites the body in that form.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.29.2

Offered only where that form takes the body as it is: a server of PostgreSQL 14 or later, no polymorphic type (`anyelement` ...), no SQL built at run time, only `SELECT`, `INSERT`, `UPDATE`, `DELETE` and `MERGE`, and every table and function it names already in your database's dictionary. Its names are then resolved once, when it is created, so a function meant to read whatever the caller's `search_path` finds keeps its string body. Paused on a large script (`editor.largeScriptSize`).

### Flag misspelled annotations {#editor-flagannotationtypos}

`editor.flagAnnotationTypos`

Marks an `-- @name` in a comment above a query that is one slip from an annotation PlumeSQL reads, such as `@fromat` for `@format`, with a quick fix that corrects it. In a script it also marks an annotation only an extension reads, such as `@dir` or `@refresh`, with a quick fix that removes the line.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.29.0

One slip is a letter missing, one too many or one wrong, two neighbouring letters swapped, or `_` written for `-`. In a plain SQL file an unknown name is an ordinary comment, because such files also carry other tools' annotations, so the mark is a dotted hint and never a problem. Names further from ours are left alone, and so are NpgsqlRest's annotations and doc comment tags such as `@param` and `@todo`. In a query extension every unknown name is already a warning, and this adds the quick fix. Paused on a large script (`editor.largeScriptSize`).

### Joins that may repeat rows {#editor-joinfanout}

`editor.joinFanOut`

Marks joins that can return the same row more than once, because the join does not match a unique key of the joined table (its primary key or a unique index). Often that is what you want: a customer joined to their orders appears once per order. But a sum or count over those rows comes out too high.

- **Default:** `all`
- **Values:**
  - `all`: A dotted hint under every such join (a HINT row in Problems), and a warning (also in Problems) where the result is most likely wrong: a sum, average or count over the repeated rows, or two one-to-many joins multiplying each other.
  - `hints`: Only the dotted hints, no warnings.
  - `warnings`: Only the warnings, no hints.
  - `off`: No hints and no warnings.
- **Scope:** global or workspace
- **Since:** 0.29.0

Checked against your database's keys, without running anything. Views, subqueries and conditions other than `=` are not checked.

## Extensions' checks

### Extensions' checks {#editor-checksoff}

`editor.checksOff`

Choose which checks of your refactor extensions mark your scripts: a dotted hint or a squiggle where one finds something, with its fixes in the lightbulb and a row in Problems. Uncheck one to stop it.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.36.0

In settings.json this is the list of checks turned off, `<extension id>/<check id>` separated by semicolons (`naming-checks/case`). An `-- @allow` line names the same id to quiet a check in one query or one file.
