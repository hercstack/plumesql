---
outline: [2, 3]
title: "Live Checks"
description: "What PlumeSQL marks in a script before it runs: errors from your own server, and queries that run but give a wrong number or lock a table. Every check with its fix and its setting."
---

# Live Checks

PlumeSQL marks problems while you type, before anything runs. Some come from your server, which reads each statement without executing it. Others are PlumeSQL's own: SQL that runs without an error and does something else than you meant.

## Three kinds of checks

| Kind | What it finds | Where it runs |
|---|---|---|
| Dynamic parser | Syntax errors, names that do not exist, wrong types, in PostgreSQL's own words | On your server, which parses the statement and never runs it |
| Built-in checks | Joins that repeat rows, comparisons `NULL` defeats, locks, and the others below | In the app, from the script and what PlumeSQL has read about your objects |
| Extensions' checks | What an installed extension looks for, such as naming | In the app |

A mark is an underline or three small dots under the words. Hold the mouse over it to read why. A red or yellow underline is an error or a warning, dots are a hint.

### Fix a problem

1. Put the cursor on the marked words.
2. Press `Cmd+.` / `Ctrl+.`, or click the lightbulb.
3. Choose a fix. One Undo takes it back.

`F8` goes to the next problem and `Shift+F8` to the previous one.

## The server checks as you type

<TourVideo name="checks-plpgsql" />

After a short pause PlumeSQL sends the statements that changed to PostgreSQL and asks it to parse them. Nothing is executed. You see the message, hint and error code you would get from a run:

```sql
select c.custmer_id, c.first_name
from customer c;
```

`custmer_id` is underlined, and **Quick Fix** offers **Change to c.customer_id**.

- A connected tab is checked on its own connection, and only while that connection is idle: not behind a running query and not inside an open transaction.
- A tab that is not connected is checked over a short separate connection. The tab stays not connected.
- A statement that uses a table an earlier statement of the script creates gets a muted note, `created on line 3`, and not an error. Its **Quick Fix** can run that line.
- The **Production** group turns the dynamic parser off, so PlumeSQL sends nothing to those servers while you type.

### Fixes for the server's errors

| The error | Quick Fix offers |
|---|---|
| A name that does not exist | The names closest to it: **Change to c.customer_id**, **Replace with orders**, or a list under **Did You Mean** |
| A table name used where its alias is needed | **Use the alias c** |
| An object that exists already | **Use CREATE OR REPLACE VIEW**, **Add IF NOT EXISTS** |
| An object that does not exist, in a `drop` | **Add IF EXISTS** |
| A column missing from `group by` | **Add GROUP BY** with that column or with all of them |
| A value of another type than the column it goes into, in an `insert` or `update` | A cast, such as **Cast to integer** |
| A window function in `where` | **Filter outside, around a subquery** |

### Turn it on or off

The **Parser** item in the status bar says what is on: **Parser (all)**, **(static)**, **(dynamic)** or **(off)**. Click it to switch either part. When a connection, a group or the file decides, the menu says so and opens that place.

One file can decide for itself with [`@parse`](../annotations/parse) in its header:

```sql
-- @parse off

select * from a_table_made_later;
```

| Value | Findings show |
|---|---|
| `off` | Nowhere. The file is not checked by the server. |
| `markers` | In the editor |
| `outline` | On the statements in the Outline |
| `both` | In both |

## The Problems tab

`Cmd+Shift+M` / `Ctrl+Shift+M` opens **Problems**, a list of everything marked in the script, with its line, fix, severity, code and message. Right-click the header for more columns.

- Click the message to go to the place.
- Click a row's **Fix** to go there and open the list of fixes. `Enter` applies one, `Escape` changes nothing.
- Right-click a row to copy the message or the condition's name, open the table it is about, open its reference page, or allow it.

Hints are listed too, muted, and are not counted as problems.

![The Quick Fix list open on a table name, and the Problems tab below it with a fix in each row](/media/editor-problems-fix.webp)

## Allow what you meant

A mark can be wrong for your case. The fix list of every check ends with:

- **Allow join-repeats in This Query**, which writes a line above the statement;
- **Allow join-repeats in This File**, which writes it in the file's header;
- the check's settings, to turn it off everywhere.

```sql
-- @allow join-repeats, null-comparison
select c.first_name, r.rental_date
from customer c
join rental r on r.customer_id = c.customer_id;
```

The name is the check's id, the headings below. A server error is allowed by its SQLSTATE, `-- @allow 42P01`. The line is part of the file, so everyone who opens it sees the same. It quiets marks before a run only; it never hides an error of a run. See [`@allow`](../annotations/allow).

## Joins and results

### join-repeats

Marks a join that can repeat the rows before it, when nothing in the query shows that you expect it: the joined table is matched on columns with no unique key. A sum over such rows is a warning, because the number is wrong. So are two joins that each repeat the rows of the other.

```sql
select c.customer_id, sum(p.amount)
from customer c
join payment p on p.customer_id = c.customer_id
join rental r on r.customer_id = c.customer_id
group by c.customer_id;
```

Each payment is counted once for every rental. `sum`, `avg`, `count(column)`, `string_agg` and `array_agg` are marked; `min` and `max` are not, since repeated rows do not change them. Join one side in a subquery that is already grouped, or use `exists`.

Only what the keys prove is marked. Joins to views and subqueries, and conditions other than `=`, are not read.

Setting: [`editor.joinFanOut`](../reference/settings/checks#editor-joinfanout), `all`, `hints`, `warnings` or `off`.

### left-join-undone

Marks a `where` condition on a left joined table that drops the rows without a match, so the `left join` returns what a `join` would.

```sql
select c.customer_id, r.rental_date
from customer c
left join rental r on r.customer_id = c.customer_id
where r.rental_date >= '2026-01-01';
```

Fixes: move the condition into the `on`, which keeps the customers without a rental, or change `left join` to `join`, which says what the query does now. For `<>`, a third one writes `is distinct from`.

Setting: [`editor.flagLeftJoinUndone`](../reference/settings/checks#editor-flagleftjoinundone).

### join-condition

Marks tables that nothing ties together, so every row of one is paired with every row of the other.

```sql
select c.first_name, s.store_id
from customer c, store s;
```

It reads comma lists, a `join` whose `on` never reads the joined table, `update ... from` and `delete ... using`. When a foreign key connects the tables, the message names the condition. In a comma list, **Write CROSS JOIN** says that you mean it.

Setting: [`editor.flagJoinConditions`](../reference/settings/checks#editor-flagjoinconditions).

### outer-column

Marks a column in a subquery's select list that the subquery's own tables do not have. PostgreSQL then reads it from the outer query, and the condition is true for every row.

```sql
create temp table old_films (old_film_id int);

delete from inventory
where film_id in (select film_id from old_films);
```

`old_films` has no `film_id`, so this deletes the whole inventory as soon as `old_films` has a row. Fixes: **Use old_films.old_film_id**, or **Write inventory.film_id** when the outer value is meant.

Setting: [`editor.flagOuterColumns`](../reference/settings/checks#editor-flagoutercolumns).

### insert-order

Marks an `insert ... select` where a selected column has the name of another target column than the one it lands in. Columns are matched by position, not by name.

```sql
create temp table new_customers (first_name text, last_name text, store_id int, address_id int);

insert into customer (first_name, last_name, store_id, address_id)
select last_name, first_name, store_id, address_id
from new_customers;
```

Fix: **Order the column list as the SELECT**.

Setting: [`editor.flagInsertOrder`](../reference/settings/checks#editor-flaginsertorder).

## NULL

### null-comparison

Marks comparisons that `NULL` makes neither true nor false.

| Written | Quick Fix |
|---|---|
| `return_date = null` | **Use IS NULL** |
| `store_id not in (1, null)` | **Remove NULL from the list** |
| `x not in (select y ...)` where `y` can be `NULL` | **Rewrite NOT IN as NOT EXISTS** |
| `a <> b` where both columns can be `NULL` | **Use IS DISTINCT FROM** |
| `a = b` where both columns can be `NULL`, outside a join's `on` (a hint) | **Use IS NOT DISTINCT FROM** |

```sql
select rental_id
from rental
where return_date = null;
```

Setting: [`editor.flagNullTraps`](../reference/settings/checks#editor-flagnulltraps), `all`, `hints`, `warnings` or `off`.

### null-concat

Hints at text joined with `||` where a column can be `NULL`: one `NULL` makes the whole text `NULL`.

```sql
select first_name || ' ' || email
from customer;
```

Fix: write the column in `coalesce(email, '')`.

Setting: [`editor.flagNullConcat`](../reference/settings/checks#editor-flagnullconcat).

## Windows

[Window functions](./window-functions) has more on both.

### window-frame

Marks a window with an `order by` and no frame, which ends at the current row. `last_value` and `nth_value` then miss the rows after it, a warning. A running total gives rows with an equal order value the same number, a hint.

```sql
select customer_id, payment_date,
    last_value(amount) over (partition by customer_id order by payment_date) as newest
from payment;
```

Fixes: **Read the whole partition**, or **Add one row at a time**, each written as a `rows between` frame.

Setting: [`editor.flagWindowFrames`](../reference/settings/checks#editor-flagwindowframes).

### window-order

Marks a window function that needs an order and has none, or has one in which rows can be equal.

```sql
select film_id, title,
    row_number() over (order by rental_rate) as rn
from film;
```

Films with the same rate can swap numbers between two runs. Fixes: add an `order by`, or add the key, **Add film_id to the window's order by**.

Setting: [`editor.flagWindowOrder`](../reference/settings/checks#editor-flagwindoworder).

## Typing mistakes

### missing-comma

Marks a column that PostgreSQL reads as the alias of the one before it: a name on a line of its own, or the name of another column of the table.

```sql
select first_name
    last_name
from customer;
```

This returns one column, `first_name`, called `last_name`. Fixes: **Insert ','**, or **Write as: the alias is meant**, which adds the `as`.

Setting: [`editor.flagUnintendedAliases`](../reference/settings/checks#editor-flagunintendedaliases).

### missing-semicolon

Marks the place where one statement ends and the next begins without a `;`. The fix inserts it.

```sql
select count(*) from film
select count(*) from customer;
```

Setting: [`editor.flagMissingSemicolons`](../reference/settings/checks#editor-flagmissingsemicolons).

### setting

Marks a configuration parameter your server does not have, or one that cannot be changed where the statement changes it.

```sql
set work_mm = '64MB';
set shared_buffers = '2GB';
```

Fixes: **Change to work_mem** for the first. For the second, which takes a restart, write it as `alter system set`. After an `alter system set` that a reload applies, **Add SELECT pg_reload_conf() after it**.

Setting: [`editor.flagSettings`](../reference/settings/checks#editor-flagsettings).

### Misspelled annotations

A comment such as `-- @fromat` gets a hint too, with **Change to @format**. An annotation that only extensions use, such as `-- @refresh`, gets **Remove the line**. These have no id for `@allow`.

Setting: [`editor.flagAnnotationTypos`](../reference/settings/checks#editor-flagannotationtypos).

## Names

### search-path

Hints at a table or view written without its schema when more than one schema on the search path has that name. PostgreSQL takes the first, without a word. A session or a function with another search path reads the other.

With the search path `sales, public` and an `orders` table in both, this reads `sales.orders`:

```sql
select * from orders;
```

The hover says which table is read and which has the same name. Fix: **Write sales.orders**.

Setting: [`editor.flagSearchPath`](../reference/settings/checks#editor-flagsearchpath).

![The hover over a table name says which of two tables the search path finds first](/media/editor-search-path-hint.webp)

## Changes to tables and data

### ddl-locks

Hints at a schema change that blocks readers or writers while it works, when there is a way that blocks less.

| Written | Quick Fix |
|---|---|
| `create index`, `drop index`, `reindex` | **Build it CONCURRENTLY**, **Drop it CONCURRENTLY**, **Rebuild it CONCURRENTLY** |
| `refresh materialized view` | **Refresh it CONCURRENTLY**, when the view has a unique index |
| A foreign key or `check` added | **Add it NOT VALID, validate after** |
| `repack` on PostgreSQL 19 | **Repack it CONCURRENTLY** |

```sql
create index rental_return_date_idx on rental (return_date);
```

Also marked: a primary key or unique constraint added without `using index`, a change of a column's type that rewrites the table, `set not null`, a column added with a volatile default, `vacuum full` and `cluster`. A table the same script creates is not marked.

::: warning
A `concurrently` statement cannot run inside a transaction. Run it on its own.
:::

Setting: [`editor.flagDdlLocks`](../reference/settings/checks#editor-flagddllocks).

### json-update

Marks an `update` that changes one part of a JSON document. PostgreSQL writes a new copy of the whole document each time.

```sql
create table settings (id int primary key, data jsonb);

update settings set data = jsonb_set(data, '{visits}', '2') where id = 1;
update settings set data = jsonb_set(data, '{theme}', '"dark"') where id = 1;
```

It is a warning when the new value is read from the document itself, as in a counter, or when an index covers the column. Two updates of the same rows are better written as one. There is no fix; the message says what would help.

Setting: [`editor.flagJsonUpdates`](../reference/settings/checks#editor-flagjsonupdates), `all`, `hints`, `warnings` or `off`.

## Functions

### volatility

Marks a function whose volatility does not match its body: it declares none and only reads, it says `immutable` and reads a table, or it says `immutable` or `stable` and changes data.

```sql
create function films_rated(p_rating mpaa_rating) returns bigint
language sql immutable
as $$ select count(*) from film where rating = p_rating $$;
```

Fix: **Declare STABLE**, or the word the body is.

Setting: [`editor.flagVolatility`](../reference/settings/checks#editor-flagvolatility), `all`, `hints`, `warnings` or `off`.

### security-definer

Marks a `security definer` function that does not fix its search path, so a caller could make it read other objects. It also hints when every role may execute it.

Fixes: **Add SET search_path = …** with `pg_temp` last, **Move pg_temp to the end**, **Revoke EXECUTE from PUBLIC**. A body written as `begin atomic` or `return` is not marked, since its names are fixed when it is created.

Setting: [`editor.flagSecurityDefiner`](../reference/settings/checks#editor-flagsecuritydefiner), `all`, `hints`, `warnings` or `off`.

### atomic-body

Hints at a `language sql` function whose body is a string and could be written as standard SQL. PostgreSQL then checks the body when the function is created, and knows which objects it uses. For PostgreSQL 14 and later.

Fix: **Rewrite the body as SQL-standard RETURN …** or **… BEGIN ATOMIC … END**.

Setting: [`editor.flagAtomicBody`](../reference/settings/checks#editor-flagatomicbody).

### Inside a function's body

The body of a function is checked as well: variables never used, code that is never reached, a function that can end without `return`, a field a record does not have. See [Functions and procedures](./routines#checks-in-the-body).

## Checks from extensions

<TourVideo name="advice" />

An extension can add its own checks. Their ids have the extension's name in front, as in `naming-checks/case`, and `@allow` takes them the same way.

- [Don't do this](https://plumesql.com/extensions/dont-do-this/) marks what the PostgreSQL Wiki advises against, such as `serial` and `timestamp` without time zone.
- [Naming checks](https://plumesql.com/extensions/naming-checks/) marks names that do not follow your convention.

Turn single ones off in **Settings > Checks**, under **Extensions' checks**.

## Limits

- A script over 512 KB pauses the checks. A strip above the editor says so, with **Enable anyway** for this tab and **Choose…** for what is paused.
- PostgreSQL does not check some things at parse time. A division by zero or a duplicate key shows only when the statement runs.
- The checks read what PlumeSQL knows about your objects. After a change made elsewhere, refresh the connection's objects.

## Settings

Each check's setting is in its section. These are for the server's part; all are in [Settings: Checks](../reference/settings/checks).

| Setting | Default | What it does |
|---|---|---|
| [`editor.liveParse`](../reference/settings/checks#editor-liveparse) | `on` | Checks statements on the server as you type |
| [`parser.showIn`](../reference/settings/checks#parser-showin) | `both` | Marks in the editor, the Outline or both |
| [`parser.debounce`](../reference/settings/checks#parser-debounce) | `800` | Milliseconds to wait after you stop typing |
| [`parser.checkUnconnected`](../reference/settings/checks#parser-checkunconnected) | `on` | Checks a tab that is not connected, over a short connection |
| [`parser.notes`](../reference/settings/checks#parser-notes) | `on` | Notes for objects the script itself creates |
| [`parser.warnings`](../reference/settings/checks#parser-warnings) | `on` | Shows the server's warnings too |
| [`parser.suggestions`](../reference/settings/checks#parser-suggestions) | `on` | Offers existing names for a misspelled one |
| [`parser.staticAnalysis`](../reference/settings/checks#parser-staticanalysis) | `on` | Reads each statement in the app |
| [`editor.checksOff`](../reference/settings/checks#editor-checksoff) | empty | Extensions' checks turned off |
| [`editor.largeScriptSize`](../reference/settings/editor#editor-largescriptsize) | `512` | Size in KB over which checks pause |

## Related

- [@allow](../annotations/allow) - quiet a check in a query or a file
- [@parse](../annotations/parse) - the dynamic parser for one file
- [Refactoring](./refactoring) - the same lightbulb, for rewrites
- [Window functions](./window-functions) - frames and order explained
- [Functions and procedures](./routines) - checks inside a body
