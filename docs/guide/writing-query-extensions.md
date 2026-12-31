---
outline: [2, 3]
title: "Writing Query Extensions"
description: "Build a PlumeSQL query extension step by step: a saved query with buttons on its rows, questions before it runs, a form for values, a timer and a toolbar button."
---

# Writing Query Extensions

A query extension is one SQL query, saved in a file, with comment lines that say what to do with it. This page builds one that lists the rentals that are still out, then adds a button, a second level, a form and a toolbar button.

The examples use the Pagila sample database.

## Build one

### 1. Create the file

1. Open the **Extensions** side tab and choose **New Extension…**.
2. Choose **Query extension**, then **Blank**.
3. Type the id `late-rentals`.

PlumeSQL creates `late-rentals.plumesql.sql` in **My Extensions** and opens it. Replace its text with this:

```sql
-- @description Rentals that are still out, the oldest first
select
    r.rental_id,
    r.customer_id,
    c.last_name || ', ' || c.first_name as customer,
    f.title,
    r.rental_date
from public.rental r
join public.customer c on c.customer_id = r.customer_id
join public.inventory i on i.inventory_id = r.inventory_id
join public.film f on f.film_id = i.film_id
where r.return_date is null
order by r.rental_date;
```

Save it and choose **Run Extension**, the lightning bolt above the editor. The rows open in a tab.

Lines that start with `-- @` are annotations. They must be in the comment directly above the query. Type `@` on a comment line to get the list, and hover over a name to read about it.

### 2. Add a button

Every statement after the first one is a button on the rows. Add this at the end of the file:

```sql
-- @button Mark returned
-- @confirm "Mark as returned?", "$title, rented by $customer, is set to returned now."
update public.rental
set return_date = now()
where rental_id = $rental_id and return_date is null;
```

- `@button` gives the button its text.
- `$rental_id` is the value of that column in the clicked row. It is sent as a parameter, never pasted into the SQL.
- `@confirm` asks first. Always use it on a button that changes data. In its text, `$title` and `$customer` are filled in from the row.

### 3. Open a second level

`@open` runs a query for the clicked row and shows its rows in place of the first ones:

```sql
-- @open Rentals
-- @on customer
select r.rental_id, f.title, r.rental_date, r.return_date
from public.rental r
join public.inventory i on i.inventory_id = r.inventory_id
join public.film f on f.film_id = i.film_id
where r.customer_id = $customer_id
order by r.rental_date desc;
```

`@on customer` makes the `customer` column itself the button. Click a name to see that customer's rentals. **Back** returns to the first list. Going back runs that query again, so the rows are current.

### 4. Hide what only the button needs

The query needs `customer_id`, the reader does not. Add a line to the header of the first query:

```sql
-- @hide customer_id
```

The column is not shown, but `$customer_id` still works.

### 5. Ask for a value

Let the user choose how old a rental must be. Add two lines to the first header:

```sql
-- @var days "Out for at least this many days", "7"
-- @help days Rentals younger than this are left out. Use 0 to see all of them.
```

Then use the value in the query, in braces:

```sql
where r.return_date is null
  and r.rental_date <= now() - make_interval(days => {days})
```

Each run now shows a form with one field, and `7` in it. PlumeSQL asks the server which type the value has, and shows a fitting field. Like `$column`, the value is sent as a parameter.

### 6. The whole file

```sql
-- @description Rentals that are still out, the oldest first
-- @hide customer_id
-- @var days "Out for at least this many days", "7"
-- @help days Rentals younger than this are left out. Use 0 to see all of them.
-- @toolbar Late rentals
select
    r.rental_id,
    r.customer_id,
    c.last_name || ', ' || c.first_name as customer,
    f.title,
    r.rental_date
from public.rental r
join public.customer c on c.customer_id = r.customer_id
join public.inventory i on i.inventory_id = r.inventory_id
join public.film f on f.film_id = i.film_id
where r.return_date is null
  and r.rental_date <= now() - make_interval(days => {days})
order by r.rental_date;

-- @button Mark returned
-- @confirm "Mark as returned?", "$title, rented by $customer, is set to returned now."
update public.rental
set return_date = now()
where rental_id = $rental_id and return_date is null;

-- @open Rentals
-- @on customer
select r.rental_id, f.title, r.rental_date, r.return_date
from public.rental r
join public.inventory i on i.inventory_id = r.inventory_id
join public.film f on f.film_id = i.film_id
where r.customer_id = $customer_id
order by r.rental_date desc;
```

`@toolbar` adds a button to the extensions toolbar.

## Start from a script

If you already have the query in a script, right-click the script and choose **Save as Extension…**. The same `@button`, `@open`, `@on` and `@hide` lines work in plain scripts too, so you can write and test them there first. See [Row buttons](./row-buttons).

Two things differ in an extension:

- **It has a connection of its own.** It does not see the open transaction or the temporary tables of your script.
- **Mistakes are errors.** An unknown annotation in a script is an ordinary comment. In an extension it is an error, and PlumeSQL names the closest annotation it knows.

## Buttons

| You want | Write |
|---|---|
| A statement that does something | [`@button`](../annotations/button) |
| A query that shows more rows | [`@open`](../annotations/open) |
| The button on an existing column | [`@on`](../annotations/on) |
| The button at the other end of the row | [`@at end`](../annotations/at), or `before` or `after` a column |
| A question before it runs | [`@confirm`](../annotations/confirm) |
| A value typed for this button only | [`@var`](../annotations/var) above the button's statement |

A button can start its form with a value of the row:

```sql
-- @button Change rate
-- @var rate "New rental rate", "$rental_rate"
update public.film set rental_rate = {rate} where film_id = $film_id;
```

When the file has an `@open`, a button appears at every level where its columns exist.

### Names and utility statements

PostgreSQL takes no parameters in statements such as `vacuum`, `reindex` or `grant`. There, tell PlumeSQL to write the value into the text with [`@inline`](../annotations/inline). The server does the quoting.

```sql
-- @description Tables with the most dead rows
select schemaname, relname, n_dead_tup, last_autovacuum
from pg_catalog.pg_stat_user_tables
order by n_dead_tup desc
limit 50;

-- @button Vacuum
-- @confirm Run vacuum (analyze) on $schemaname.$relname?
-- @inline schemaname identifier
-- @inline relname identifier
vacuum (analyze) $schemaname.$relname;
```

## Ask for values

| You want | Write |
|---|---|
| A typed value | `-- @var name "Prompt", "default"` |
| A value that must be given | `-- @var name "Prompt"` |
| A value that may be empty | `-- @var name "Prompt", ""` |
| One of a few fixed values | [`@choices`](../annotations/choices) |
| A value from a table or a query | [`@pick`](../annotations/pick) |
| An explanation behind a **?** | [`@help`](../annotations/help) |

```sql
-- @description Payments of one customer
-- @var customer "Customer"
-- @pick customer select customer_id as customer, last_name, first_name from public.customer order by last_name
-- @var sort "Order", "newest"
-- @choices sort newest = the latest payment first, largest = the biggest amount first
select payment_id, amount, payment_date
from public.payment
where customer_id = {customer}
order by case when {sort} = 'largest' then amount end desc nulls last, payment_date desc;
```

With `@pick`, the value comes from the column named like the input, here `customer`. The other columns help the user choose. The user can still type a value. With `@choices` only the listed values are accepted.

## Refresh on a timer

[`@refresh`](../annotations/refresh) runs the query again and again while its tab is in front of you:

```sql
-- @description What every session is doing
-- @refresh 3s
select pid, usename, state, now() - query_start as running_for, query
from pg_catalog.pg_stat_activity
where state <> 'idle'
order by query_start;
```

The shortest interval is one second. The timer stops while the tab is hidden, and it does not ask questions or show the form again.

## Attach it to an object

[`@for`](../annotations/for) puts the extension in the menu of a kind of object. The object's name is in placeholders:

```sql
-- @description Size of the table this was opened on
-- @for table, materialized view
select
    pg_catalog.pg_size_pretty(pg_catalog.pg_total_relation_size({object}::regclass)) as total,
    pg_catalog.pg_size_pretty(pg_catalog.pg_relation_size({object}::regclass)) as rows_only,
    pg_catalog.pg_size_pretty(pg_catalog.pg_indexes_size({object}::regclass)) as indexes;
```

`{object}` is the full name with quotes where SQL needs them, `{schema}` and `{name}` are the two parts. An extension with `@for` runs only from the menu of the thing it is for. The [full list of words](../reference/actions#attach-to-an-object) includes columns, single values, statements, files and connections.

## Shape the result

The rows are an ordinary result, so the annotations for results work here:

```sql
-- @description Revenue per day, as a chart
-- @extension bar-chart open
-- @inputs value=revenue, label=day
-- @format revenue = fmt.currency(value, 'USD')
select payment_date::date as day, sum(amount) as revenue
from public.payment
group by 1
order by 1;
```

If you publish an extension with an `@extension` line, the named extension becomes a dependency and is installed with it.

## Test it

1. **Read the editor's marks.** A wrong annotation and an unknown `{name}` are marked in the file as you write. A button that names a column the query does not return is reported after the first run.
2. **Run it** with **Run Extension**. Press each button on test data, and press it on a row with a `null` value too.
3. **Cancel once.** Close the form, and decline the question. Nothing must run.
4. **Read the Console.** Each run is logged with the statement and its values, unless you turned off [Log what query extensions run](../reference/settings/extensions#actions-logquery).
5. **Try another user.** A user with fewer privileges sees what your readers will see.

## Common mistakes

| What you see | Why | What to do |
|---|---|---|
| A second statement is marked | Every statement after the first must be a button | Add `-- @button` or `-- @open` above it |
| `$1` is marked in a button | Buttons take values by column name | Write `$rental_id` |
| `{name}` is marked as unknown | Nothing declares it | Add `-- @var name` to the same header |
| A `{` in a string is not filled in | Text in quotes is left alone in SQL | Move it out: `'%' \|\| {word} \|\| '%'` |
| The value above the first query is not known in a button | Each header has its own values | Repeat the `@var` above the button |
| `syntax error at or near "$1"` | The statement takes no parameters | Use `@inline` |
| The table is not found on another computer | The `search_path` is different there | Write the schema: `public.film`, `pg_catalog.pg_class` |

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`actions.logQuery`](../reference/settings/extensions#actions-logquery) | `on` | Write each run and each button to the Console |

## Related

- [Query and command extensions](../reference/actions) - the complete reference
- [Annotations](../annotations/) - one page for each annotation
- [Row buttons](./row-buttons) - the same buttons in a plain script
- [Writing command extensions](./writing-command-extensions) - run a program instead of SQL
- [Publishing extensions](./publishing-extensions) - send it to the Marketplace
