---
outline: [2, 2]
title: "Example applications"
description: "Ready scripts to copy and change: search and edit, entry forms, reports, dashboards, drill-downs, work queues, data checks, lookup tables, a start page and server administration."
---

# Example applications

Each script here is a whole [small application](./script-applications). Copy one into a new `.sql` file, change the tables and columns, and open it with a click.

> [!IMPORTANT]
> The first twelve need the sample database [Pagila](https://github.com/devrimgunduz/pagila), a chain of film rental shops. Without its tables they stop with an error. PlumeSQL can get it for you in Docker: open **System**, then **Servers**, **Get a server**, **A sample database**. The last two run on any database.

To have all 28 as files, from this page and the one with charts, run **Add Example Applications…** from the Command Palette. It puts them in Global Files, in the folder `script-applications`, and runs nothing. Files that are already there stay as they are. Their buttons change the rows of Pagila for real, each when you press it.

| To make | Start from |
|---|---|
| A list to search and change | [Search and edit](#search-and-edit) |
| A page about one record | [One record](#one-record) |
| A form that adds records | [Entry form](#entry-form) |
| Totals for a period | [Report for a period](#report-for-a-period) |
| Several numbers on one page | [Dashboard](#dashboard) |
| A total you can open into its parts | [Drill-down](#drill-down) |
| One search over several tables | [Find anywhere](#find-anywhere) |
| A list of things to do, done one by one | [Work queue](#work-queue) |
| A trial calculation, applied where you agree | [What if](#what-if) |
| A search for mistakes in the data | [Data checks](#data-checks) |
| A small table of codes or names | [Lookup table](#lookup-table) |
| A menu that opens the others | [Start page](#start-page) |
| Who is connected, and a way to stop them | [Connected sessions](#connected-sessions) |
| Which tables need care | [Table care](#table-care) |

For charts, maps, forecasts and cells with bars and colors, see [Examples with charts and formats](./script-application-charts).

An AI tool connected to PlumeSQL can read both pages too. Ask it for an application, and it starts from the closest example and changes the tables. You can also name the example yourself. If the documentation is not downloaded yet, PlumeSQL offers the download in the Console.

## Search and edit

Fields narrow the list. Buttons change the clicked row, and **Rentals** opens [the next script](#one-record) for that customer. [`@noedit`](../annotations/noedit) leaves the changes to these buttons. Save it as `search-and-edit.sql`.

```sql
-- @description Customers by name
-- @face result
-- @var search "Name contains", ""
-- @var status "Status", "active"
-- @choices status active, inactive, all
-- @hide customer_id
-- @format first_name, last_name = fmt.mark(value, ctx.params.search)
-- @noedit
select customer_id, first_name, last_name, email, store_id, activebool as active
from customer
where first_name || ' ' || last_name ilike '%' || $search || '%'
  and ($status = 'all' or activebool = ($status = 'active'))
order by last_name, first_name;

-- @link one-record.sql $customer=$customer_id as Rentals

-- @button Edit
-- @var first "First name", "$first_name"
-- @var last "Last name", "$last_name"
-- @var mail "E-mail", "$email"
update customer set first_name = {first}, last_name = {last}, email = {mail}
where customer_id = $customer_id;

-- @button Deactivate
-- @confirm Deactivate $first_name $last_name?
update customer set activebool = false where customer_id = $customer_id;
```

![Fields for a name and a status, and the customers with Rentals, Edit and Deactivate on each row; the letters searched for are marked](/media/example-search-and-edit.webp)

## One record

A script that others open with [`@link`](../annotations/link). Its field has no default, so it is needed, and it can also be picked from a list. Several queries stand one under another and share the field. Save it as `one-record.sql`.

```sql
-- @description One customer: details and rentals
-- @face result
-- @var customer "Customer"
-- @pick customer customer (customer_id)

select first_name, last_name, email, create_date as customer_since
from customer
where customer_id = $customer::int;

-- @hide rental_id
-- @format return_date = value ?? { value: 'not returned', class: 'fmt-bad' }
select r.rental_id, f.title, r.rental_date, r.return_date
from rental r
join inventory i on i.inventory_id = r.inventory_id
join film f on f.film_id = i.film_id
where r.customer_id = $customer::int
order by r.rental_date desc
limit 200;

-- @button Mark returned
-- @confirm Is "$title" back?
update rental set return_date = now()
where rental_id = $rental_id and return_date is null;
```

![One customer's details, and below them the rentals with Mark returned on each row](/media/example-one-record.webp)

## Entry form

A button above the result asks for the values and adds the record. The list under it shows what was added last. A field can offer the rows of another table, a query or fixed values.

```sql
-- @description New films
-- @face result
-- @hide film_id
-- @noedit
select film_id, title, rating, rental_rate, last_update as added
from film
order by film_id desc
limit 20;

-- @button New film
-- @at top
-- @var title "Title"
-- @var language "Language", "1"
-- @pick language select language_id as language, name from language order by name
-- @var rating "Rating", "PG"
-- @choices rating G, PG, PG-13, R, NC-17
-- @var rate "Rental rate", "4.99"
-- @help rate What a customer pays for one rental.
insert into film (title, language_id, rating, rental_rate)
values ({title}, {language}::int, {rating}::mpaa_rating, {rate}::numeric);

-- @button Delete
-- @at end
-- @confirm "Delete the film?", "$title is deleted for good."
delete from film where film_id = $film_id;
```

![The form of New film over the list: title, language, rating and rental rate](/media/example-entry-form.webp)

## Report for a period

Two dates and a choice of the step. The formulas show money and add a running total; PostgreSQL's own values stay as they are.

```sql
-- @description Takings by period
-- @face result
-- @var since "From", "2022-01-01"
-- @var until "To, not included", "2023-01-01"
-- @var step "By", "month"
-- @choices step day, week, month
-- @format total, average = fmt.currency(value, 'USD')
-- @computed running after total = (ctx.prev ?? 0) + Number(row.total)
-- @format running = fmt.currency(value, 'USD')
select date_trunc($step, payment_date)::date as period,
       count(*) as payments,
       sum(amount) as total,
       round(avg(amount), 2) as average
from payment
where payment_date >= $since::date and payment_date < $until::date
group by 1
order by 1;
```

![Takings by month between two dates, with a running total and an average](/media/example-report-for-a-period.webp)

With the [Bar Chart](./script-application-charts) extension installed, add `-- @extension bar-chart beside` and `-- @inputs label=period, value=total` above the query, and the chart stands beside the rows.

## Dashboard

Several queries, one field for all of them. With [`@face run`](../annotations/face) it fills in as you open it, once you allow it, and [`@toolbar`](../annotations/toolbar) keeps it one click away. [`@allow`](../annotations/allow) says that the last join repeats rows on purpose: a film counts in each of its categories.

```sql
-- @description The shops at a glance
-- @face run
-- @toolbar Shops
-- @readonly
-- @var store "Shop", "all"
-- @choices store all, 1, 2

select count(*) as rentals,
       count(*) filter (where r.return_date is null) as not_returned,
       count(distinct r.customer_id) as customers
from rental r
join inventory i on i.inventory_id = r.inventory_id
where $store = 'all' or i.store_id::text = $store;

select f.title, count(*) as rentals
from rental r
join inventory i on i.inventory_id = r.inventory_id
join film f on f.film_id = i.film_id
where $store = 'all' or i.store_id::text = $store
group by f.film_id, f.title
order by rentals desc
limit 10;

-- @allow join-repeats
select c.name as category, count(*) as films
from inventory i
join film_category fc on fc.film_id = i.film_id
join category c on c.category_id = fc.category_id
where $store = 'all' or i.store_id::text = $store
group by c.name
order by films desc;
```

![Three results one under another: totals, the most rented films and the films by category](/media/example-dashboard.webp)

## Drill-down

[`@open`](../annotations/open) answers in the same place, with **Back**. A step under another step reads the row clicked in it.

```sql
-- @description From categories to films to copies
-- @face result
-- @hide category_id
-- @allow join-repeats
select c.category_id, c.name as category, count(*) as films
from category c
join film_category fc on fc.category_id = c.category_id
group by c.category_id, c.name
order by c.name;

-- @open Films
-- @on category
-- @allow join-repeats
select f.film_id, f.title, f.rating, f.rental_rate, f.length
from film f
join film_category fc on fc.film_id = f.film_id
where fc.category_id = $category_id
order by f.title;

-- @open Copies
-- @on title
select i.inventory_id, i.store_id,
       exists (select from rental r where r.inventory_id = i.inventory_id and r.return_date is null) as rented_out
from inventory i
where i.film_id = $film_id
order by i.store_id, i.inventory_id;
```

![Categories as links, with the number of films in each](/media/example-drill-down.webp)

## Find anywhere

One field, several tables. Every part of the `union all` gives the same columns. [`@format`](../annotations/format) marks what was found: `ctx.params.words` is what the field **Find** was given. With [`@remember`](../annotations/remember) the field opens with the last search.

```sql
-- @description Customers, films and actors by any part of a name
-- @face result
-- @remember
-- @var words "Find"
-- @format name, more = fmt.mark(value, ctx.params.words)
select 'customer' as what, customer_id as id, first_name || ' ' || last_name as name, email as more
from customer
where first_name || ' ' || last_name ilike '%' || $words || '%' or email ilike '%' || $words || '%'
union all
select 'film', film_id, title, release_year::text
from film
where title ilike '%' || $words || '%'
union all
select 'actor', actor_id, first_name || ' ' || last_name, null
from actor
where first_name || ' ' || last_name ilike '%' || $words || '%'
order by what, name
limit 200;
```

![Actors, customers and films whose name has the word, with the word marked](/media/example-find-anywhere.webp)

## Work queue

A list of what waits. One button finishes the clicked row and the row leaves the list; the one above the result finishes them all.

```sql
-- @description Rentals not returned, the oldest first
-- @face result
-- @var days "Late by at least, in days", "7"
-- @hide rental_id
-- @format late_days = { value, class: value > 30 ? 'fmt-bad' : '' }
select r.rental_id,
       c.first_name || ' ' || c.last_name as customer,
       c.email,
       f.title,
       r.rental_date::date as rented,
       current_date - r.rental_date::date - f.rental_duration as late_days
from rental r
join customer c on c.customer_id = r.customer_id
join inventory i on i.inventory_id = r.inventory_id
join film f on f.film_id = i.film_id
where r.return_date is null
  and current_date - r.rental_date::date - f.rental_duration >= $days::int
order by r.rental_date;

-- @button Returned
update rental set return_date = now() where rental_id = $rental_id;

-- @button Close the old ones
-- @at top
-- @var older "Rented more than this many days ago", "365"
-- @confirm Mark them all as returned today?
update rental set return_date = now()
where return_date is null and rental_date < now() - make_interval(days => {older}::int);
```

![Rentals not returned, each with Returned, and Close the old ones above them](/media/example-work-queue.webp)

## What if

The query calculates and changes nothing. A button writes the calculated value of the row you agree with.

```sql
-- @description New rental rates, before you decide
-- @face result
-- @var percent "Change, in %", "10"
-- @var rating "Rating", "PG"
-- @choices rating G, PG, PG-13, R, NC-17
-- @hide film_id
-- @format rental_rate, new_rate = fmt.currency(value, 'USD')
-- @noedit
select film_id, title, rental_rate,
       round(rental_rate * (1 + $percent::numeric / 100), 2) as new_rate
from film
where rating = $rating::mpaa_rating
order by title;

-- @button Apply
-- @confirm $title: from $rental_rate to $new_rate?
update film set rental_rate = $new_rate where film_id = $film_id;
```

![Films with the rate they have and the rate after the change, and Apply on each row](/media/example-what-if.webp)

## Data checks

A row for each rule, with how many records break it. Add a rule by adding a part to the `union all`.

```sql
-- @description Mistakes in the data
-- @face result
-- @readonly
-- @format found = value > 0 ? { value, class: 'fmt-bad' } : { value: 'none', class: 'fmt-ok' }
select 'Customers without an e-mail' as rule, count(*) as found
from customer where email is null or email = ''
union all
select 'Films without a length', count(*)
from film where length is null
union all
select 'Films with no copy in any shop', count(*)
from film f where not exists (select from inventory i where i.film_id = f.film_id)
union all
select 'Rentals returned before they began', count(*)
from rental where return_date < rental_date
union all
select 'Customers with the same name', count(*)
from (select from customer group by first_name, last_name having count(*) > 1) d
order by found desc, rule;
```

![A list of rules with how many rows break each: none in green, a number in red](/media/example-data-checks.webp)

## Lookup table

Add, rename and delete in a small table. The query counts where each row is used, and the delete leaves a used one alone.

```sql
-- @description Film categories
-- @face result
-- @allow join-repeats
select c.category_id, c.name, count(fc.film_id) as films
from category c
left join film_category fc on fc.category_id = c.category_id
group by c.category_id, c.name
order by c.name;

-- @button New category
-- @at top
-- @var new_name "Name"
insert into category (name) values ({new_name});

-- @button Rename
-- @var new_name "Name", "$name"
update category set name = {new_name} where category_id = $category_id;

-- @button Delete
-- @confirm Delete $name? A category that films use stays.
delete from category c
where c.category_id = $category_id
  and not exists (select from film_category fc where fc.category_id = c.category_id);
```

![Film categories with Rename and Delete on each row, and New category above them](/media/example-lookup-table.webp)

## Start page

A menu of other scripts, with a few numbers beside it. A [`@link`](../annotations/link) without a `$column` stands above the result. The names are those of the files, in the same folder.

```sql
-- @description The film shops
-- @face run
-- @toolbar Film shops
-- @link search-and-edit.sql as Customers
-- @link one-record.sql as One customer
select (select count(*) from customer where activebool) as active_customers,
       (select count(*) from film) as films,
       (select count(*) from rental where return_date is null) as rented_out;
```

![Buttons that open the other scripts, above three totals](/media/example-start-page.webp)

## Connected sessions

For any database. It shows who is connected and what they run, and can stop them. Your role needs the right to see and stop other roles' sessions.

```sql
-- @description Who is connected and what runs
-- @face result
-- @var state "State", "all"
-- @choices state all, active, idle, idle in transaction
-- @var word "Query contains", ""
select pid, usename as role, datname as database, application_name as application, state,
       date_trunc('second', now() - query_start) as since_query,
       wait_event_type as waits_for,
       left(query, 200) as query
from pg_stat_activity
where backend_type = 'client backend' and pid <> pg_backend_pid()
  and ($state = 'all' or state = $state)
  and coalesce(query, '') ilike '%' || $word || '%'
order by query_start nulls last;

-- @button Cancel query
-- @confirm Cancel what $role runs (pid $pid)?
select pg_cancel_backend($pid);

-- @button Disconnect
-- @confirm "Disconnect the session?", "pid $pid of $role loses its connection and its open transaction."
select pg_terminate_backend($pid);
```

![Three sessions with what each runs and waits for, and Cancel query and Disconnect on each row](/media/example-connected-sessions.webp)

## Table care

For any database. It lists the tables with the most dead rows. `VACUUM` takes a table's name and no parameter, so [`@inline`](../annotations/inline) writes the names into it, quoted by the server.

```sql
-- @description Tables with the most dead rows
-- @face result
-- @var min_rows "At least this many dead rows", "0"
-- @format size = fmt.number(value / 1048576, { style: 'unit', unit: 'megabyte', maximumFractionDigits: 1 })
select schemaname as schema, relname as name, n_live_tup as live_rows, n_dead_tup as dead_rows,
       pg_total_relation_size(relid) as size,
       greatest(last_vacuum, last_autovacuum) as last_vacuum,
       greatest(last_analyze, last_autoanalyze) as last_analyze
from pg_stat_user_tables
where n_dead_tup >= $min_rows::bigint
order by n_dead_tup desc, relname;

-- @button Vacuum
-- @inline schema identifier
-- @inline name identifier
vacuum analyze $schema.$name;
```

![Tables with their dead rows, size and last vacuum, and Vacuum on each row](/media/example-table-care.webp)

## Change one for your tables

- Keep the header lines and the buttons, and change the query first. Select the key column, such as `customer_id`: the buttons need it, and [`@hide`](../annotations/hide) keeps it out of sight.
- In the query `$name` is a field. In a button `$column` is a value of the clicked row, and `{name}` is a field the button asks for itself.
- A field with a default can stay as it is. One without must be filled in.
- Cast a field when the column is not text: `$customer::int`, `$since::date`, `{rate}::numeric`.
- A result of one table can also be edited in the grid, with no button at all. When your buttons should be the only way, add [`@noedit`](../annotations/noedit) above the query.
- To keep a script from changing anything, add [`@readonly`](../annotations/readonly) at the top.

## Related

- [A script as an application](./script-applications) - how it opens, runs and gets a button
- [Buttons on rows](./row-buttons), [Parameters](./parameters)
- [All annotations](../annotations/)
