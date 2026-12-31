---
outline: [2, 3]
title: "Completion"
description: "What the completion list knows about PostgreSQL and your database: joins from foreign keys, settings, JSON keys, enum labels, index methods, COPY options, and values picked from a table or a calendar."
---

# Completion

The completion list offers what fits at the cursor: your tables and columns, PostgreSQL's words for the version you are connected to, and the values a place takes. It reads your objects from what PlumeSQL has stored about them, so typing does not query your tables.

## Open and use the list

The list opens as you type. To open it by hand:

| | Keys |
|---|---|
| macOS | `Ctrl+Space`, `Alt+Escape` or `Cmd+I` |
| Windows and Linux | `Ctrl+Space` or `Ctrl+I` |

`Enter` or `Tab` takes the marked row. In a longer piece, `Tab` goes from one place to fill in to the next.

A table you created in this session is offered at once, also a temporary one and one you have not committed yet.

## The next words

<TourVideo name="next-words" />

After a phrase the likely next words come first: `from` after a select list, `where` and joins after a table, `on` after a join. In commands with a fixed grammar the list follows PostgreSQL's own syntax for your server's version, step by step:

```sql
drop schema staging cascade;
```

After `drop schema` come `if exists` and your schemas, and after the name `cascade` and `restrict`.

![After drop schema the list has if exists and the schemas, after the name cascade and restrict](/media/editor-completion-drop-schema.webp)

A page of its own covers [window functions](./window-functions): type `running` or `share` and the whole column is written.

## Joins from your keys

<TourVideo name="key-joins" />

After `join`, the list offers the tables your foreign keys connect, with the condition written:

```sql
select *
from rental r
join customer c on c.customer_id = r.customer_id;
```

The alias is the table's initials. Change that with [`editor.refactorJoinAlias`](../reference/settings/refactors#editor-refactorjoinalias).

### A dot after a foreign key

Type a dot after a foreign key column, and the columns of the table it points to are listed:

```sql
select r.rental_id, r.customer_id.
from rental r;
```

Pick `first_name`. The dot becomes `c.first_name` and the join to `customer` is added to the query. When the query already joins that table, its alias is used.

![The columns of customer listed after r.customer_id and a dot, with the join that will be added](/media/editor-fk-dot.webp)

## Start with FROM

<TourVideo name="from-first" />

Name the table first, and its columns are known when you reach `select`:

```sql
from customer c where c.active = 1 select c.first_name, c.email;
```

When you type the `;`, run it or explain it, the editor puts the query in SQL's order:

```sql
select c.first_name, c.email from customer c where c.active = 1;
```

- `from customer` alone becomes `select * from customer`.
- It works in subqueries, `with`, each branch of a `union`, `insert`, `create view`, `create table ... as`, `explain` and `copy`.
- The rewrite is one edit, so one Undo puts your order back. The server sees only SQL.

## Server parameters

<TourVideo name="postgres-words" />

After `set`, `alter system set` and `alter role ... set` the list has the server's configuration parameters, each with its type, unit, default and what it does. They come from your own server, those of extensions included. After `to` come the values the parameter takes.

```sql
set work_mem to '64MB';
alter system set log_min_duration_statement to '500ms';
```

A parameter your server does not have, or one that cannot be set there, is [marked](./checks#setting).

## Insert or update

After `on conflict` in an `insert`, the list offers the table's unique keys with what to do: the primary key, and every unique constraint or index PostgreSQL accepts there. The ones your `insert` writes come first.

```sql
insert into store (store_id, manager_staff_id, address_id)
values (3, 1, 1)
on conflict (store_id) do update
set manager_staff_id = excluded.manager_staff_id;
```

The choices are `do nothing` and `do update set` with every written column. After `excluded.`, the row that was not inserted, the table's columns are listed. On PostgreSQL 19 there is also `do select returning`, which gives back the row that is already there.

## JSON, arrays and ranges

<TourVideo name="types-json" />

Pick a column of one of these types, or type an operator's first character, and the list has the type's operators. Each says what it does, what it returns, and has an example.

| Type | Operators |
|---|---|
| `json` | `->`, `->>`, `#>`, `#>>` |
| `jsonb` | Those, and `@>`, `<@`, `?`, `?\|`, `?&`, `\|\|`, `-`, `#-`, `@?`, `@@` |
| Arrays | An element, a slice, `@>`, `<@`, `&&`, `\|\|` |
| Ranges | `@>`, `<@`, `&&`, `<<`, `>>`, `&<`, `&>`, `-\|-`, `+`, `*`, `-` |

The details say which operators a GIN or a GiST index can serve.

### The keys of your JSON

After you run a query, the list offers the keys its last result holds, inside `->'...'` and in paths:

```sql
create table events (id int, data jsonb);
insert into events values (1, '{"user": {"name": "Ana", "plan": "free"}}');

select data->'user'->>'plan'
from events;
```

Run `select data from events` first, then type `data->'`: `user` is offered. The keys come from the rows you have, so a key that no row of the result has is not there.

A string that holds JSON is drawn as JSON, with its brackets matched.

## Pick a value

<TourVideo name="pick-values" />

### Enum labels

Inside a string compared with, set to or inserted into an enum column, the list has the enum's labels in their order:

```sql
select title from film where rating = 'PG-13';
```

### A key from its table

You know the customer's name, not the number. After `customer_id =`, press `Ctrl+Space` and choose **Pick from customer…**. The table opens, you filter and choose a row, and **Select** writes its key into the script.

It works for foreign key columns and for a table's own primary key. It is also in the right-click menu, **Pick from the Referenced Table…**.

![Pick from customer at the top of the list after customer_id =](/media/editor-key-pick.webp)

### A date from a calendar

Put the cursor in a string that holds a date, a timestamp or a time. A calendar button shows behind it. Click it, or right-click and choose **Pick a Date or Time…**.

```sql
select count(*) from rental where rental_date >= '2026-01-01';
```

In the calendar, arrows move by day, `PageUp` and `PageDown` by month, with `Shift` by year. `Enter` takes the date and `Escape` closes it.

## Create an index

After `using` come the index methods, and inside the parentheses the operator classes a method has:

```sql
create table events (id int, data jsonb);
create index events_data_idx on events using gin (data jsonb_path_ops);
```

The methods and classes of installed extensions are offered too: `gin_trgm_ops` with pg_trgm, `hnsw` and `vector_cosine_ops` with pgvector. In `with (...)` come the storage parameters of the method.

## COPY

<TourVideo name="snippets-copy" />

The list follows `copy` at each step: the table or a query, `from` or `to`, `stdin`, `stdout`, a file or `program`, then the options.

```sql
copy payment to stdout with (format csv, header);
```

Only options your server takes for that statement are offered, and none you already wrote. `default` needs PostgreSQL 16, `on_error` 17, `reject_limit` 18, `force_array` 19. Without a connection all are listed, with the version each came in.

psql's backslash commands are completed as well. See [psql](./psql).

## Whole statements

At the start of a statement the list has ready forms: `create function`, `create table`, `insert ... on conflict`, `merge`, `with recursive`, `do`, `copy`, `grant` and more. In a PL/pgSQL body, `if`, `for` or `raise` offers the whole block. See [Functions and procedures](./routines#write-the-body).

Your own pieces of SQL are in the same list. See [Snippets](./snippets).

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`editor.typeOperators`](../reference/settings/assistance#editor-typeoperators) | `on` | Operators and keys after a JSON, array or range column |
| [`editor.jsonStrings`](../reference/settings/assistance#editor-jsonstrings) | `on` | Colors JSON inside a string |
| [`editor.datePicker`](../reference/settings/assistance#editor-datepicker) | `on` | The calendar button in a date |
| [`editor.enumValues`](../reference/settings/assistance#editor-enumvalues) | `on` | Enum labels inside a string |
| [`editor.keyPicker`](../reference/settings/assistance#editor-keypicker) | `on` | Picks a key from the table it comes from |
| [`editor.fromFirst`](../reference/settings/assistance#editor-fromfirst) | `on` | Queries that start with `from` |
| [`editor.snippetSuggestions`](../reference/settings/assistance#editor-snippetsuggestions) | `inline` | Where snippets and ready forms stand in the list |

## Related

- [Window functions](./window-functions) - calculations picked by name
- [Snippets](./snippets) - your own pieces of SQL
- [Live checks](./checks) - what is marked as you type
- [Navigation](./navigation) - hover, definitions and references
