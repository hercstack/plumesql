---
outline: [2, 3]
title: "Buttons on Rows"
description: "Write a statement under a query with -- @button above it, and every row of the result gets the button. No extension to install."
---

# Buttons on Rows

A statement under your query can become a button on every row of its result. You look at a list of orders and want to mark one as paid: write that `update` once, in the same script, and press it on the row.

## Your first button

<TourVideo name="row-buttons" />

This example makes its own table, so you can run it anywhere:

```sql
create temp table orders (
    id int primary key,
    customer text,
    status text,
    amount numeric
);
insert into orders values
    (1, 'Atlas Tools', 'new', 120),
    (2, 'North Pier Books', 'new', 75.5),
    (3, 'Atlas Tools', 'paid', 300);
```

Run it, then write the query and its buttons in the same tab:

```sql
select id, customer, status, amount from orders order by id;

-- @button Mark paid
update orders set status = 'paid' where id = $id;

-- @open Customer
select status, count(*) as orders, sum(amount) as total
from orders where customer = $customer group by status;
```

Press **Run**. The query runs, and the two statements under it wait for their buttons.

![A script with a query and two buttons, and its result with Mark paid and Customer on every row](/media/results-script-buttons.gif)

- **Mark paid** changes the row and reads the result again, so you see the change.
- **Customer** shows that customer's orders in place of the list. **Back** returns to it. The small arrow on the button says that it only opens something.

## The values of the row

`$id` and `$customer` stand for the values of the row you click in, by the name of the column. They are sent as parameters, not pasted into the SQL. The query has to return every column a button uses.

A NULL in the row is sent as NULL, so write the condition for it where it can happen:

```sql
where note is not distinct from $note
```

## The annotations

Each is one comment line above the statement it is about.

| Annotation | What it does |
|---|---|
| [`-- @button Mark paid`](../annotations/button) | A button that does something, then reads the result again |
| [`-- @open Customer`](../annotations/open) | A button that shows something, with **Back** |
| [`-- @confirm Delete order $id?`](../annotations/confirm) | Asks before the button runs |
| [`-- @var note "Note"`](../annotations/var) | Asks for a value, used as `{note}` |
| [`-- @on status`](../annotations/on) | Makes the values of that column the button |
| [`-- @at end`](../annotations/at) | Puts the button at the end of the row. Also `start`, `before` and `after` a column |
| [`-- @hide id`](../annotations/hide) | Keeps a column out of the grid. The buttons can still use it |
| [`-- @noedit`](../annotations/noedit) | Takes the grid's own editing away, so the buttons are the only way to change a row |

A `@button` or `@open` belongs to the nearest query above it. A script can have several queries, each with its own buttons.

### Ask first

```sql
-- @button Delete
-- @confirm Delete order $id of $customer?
delete from orders where id = $id;
```

### Ask for a value

```sql
-- @button Change amount
-- @var amount "New amount"
update orders set amount = {amount}::numeric where id = $id;
```

`{amount}` is sent as a parameter too. Give the form a value to start from with [`@var`](../annotations/var), a list with [`@choices`](../annotations/choices), or rows to choose from with [`@pick`](../annotations/pick).

### Make a column the button

```sql
select customer_id, first_name, last_name from customer order by customer_id;

-- @open Rentals
-- @on last_name
select r.rental_id, f.title, r.rental_date, r.return_date
from rental r
join inventory i using (inventory_id)
join film f using (film_id)
where r.customer_id = $customer_id
order by r.rental_date desc;
```

Now each last name is a link to that customer's rentals. A cell with NULL is not a button.

### An answer with its own buttons

If the answer of an `@open` has the columns that a button uses, its rows have that button too. Its foreign key values are links. **Back** and **Forward** walk the steps, and each step asks the database again, so you see the rows as they are now.

## How a button runs

A button runs as if you ran the statement yourself: on the same connection, in the same session, with the same [protection against changes](./safety). It sees your temporary tables. After a `begin;` you can still roll back what the buttons did.

When PostgreSQL refuses the statement, the error is in **Messages**, with the button's name and a link to its SQL. The rows stay on the screen.

If the query above changes data itself, it is not run again after a button.

The Console records what each `@button` ran, with its SQL, unless [`actions.logQuery`](../reference/settings/extensions#actions-logquery) is off.

## Buttons above the result

[`-- @at top`](../annotations/at) puts a button above the result, for what belongs to no row, such as a new customer. [`-- @link`](../annotations/link) opens another script with the row's values in its fields.

With [`-- @face result`](../annotations/face) at the top, the script opens as [a small application](./script-applications), without its SQL.

## Keep it as a tool

A script like this can become an extension of your own:

1. Right-click the script in the Explorer, or its tab, and choose **Save as Extension…**.
2. PlumeSQL copies it into **My Extensions** and opens the copy. Nothing runs, and your script stays as it was.
3. The lightning bolt above the query (**Run Extension**) opens the rows and their buttons in a tab of their own, without the SQL.

An extension is one query and its buttons, on its own connection. A script that opens a transaction, makes a temporary table, changes a session setting, has a second query or includes another file is not saved as one. The Console lists what stands in the way, with the line numbers.

## Limits

- An `EXPLAIN`, a result opened in a tab, and a query brought in by [`@include`](../annotations/include) have no buttons.
- A [report](./reports) shows the statement of a button but never runs it.

::: warning In other programs
To psql these lines are ordinary comments, so it would try to run the statements under them. Keep a script with buttons for PlumeSQL.
:::

## Related

- [Results](./results) - the grid the buttons stand in
- [Annotations](./annotations) - comments that do things
- [Writing Query Extensions](./writing-query-extensions) - more than a script can do
- [Safety](./safety) - what asks before a change
