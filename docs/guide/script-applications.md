---
outline: [2, 3]
title: "A script as an application"
description: "Turn one SQL script into a small application: search fields, a result, buttons that change rows and links to other scripts."
---

# A script as an application

One `.sql` file can be a small application: a few fields to search by, the rows, buttons that change them and links to other scripts. Whoever opens it sees no SQL. To `psql` and every other tool it stays an ordinary script.

```sql
-- @description Customers by name
-- @face result
-- @toolbar Customers
-- @var search "Name contains", ""
-- @var status "Status", "all"
-- @choices status all = everyone, active, inactive
-- @noedit
select customer_id, first_name, last_name, email, activebool
from customer
where last_name ilike '%' || $search || '%'
  and ($status = 'all' or activebool = ($status = 'active'))
order by last_name;

-- @link rentals.sql $customer=$customer_id as Rentals

-- @button Deactivate
-- @confirm Deactivate $first_name $last_name?
update customer set activebool = false where customer_id = $customer_id;

-- @button New customer
-- @at top
-- @var first "First name"
-- @var last "Last name"
insert into customer (store_id, first_name, last_name, address_id)
values (1, {first}, {last}, 1);
```

![The script open as an application: a field and a choice with Run, New customer above the rows, Rentals and Deactivate on each row](/media/script-application.webp)

For more to copy, from an entry form to a dashboard, see [Example applications](./script-application-examples) and [Examples with charts and formats](./script-application-charts).

## Open it

[`@face result`](../annotations/face) is what makes it one. A click on the file shows its description, a field for each [parameter](./parameters) and **Run**, with the result under them. Press **Run**, or Enter in a field.

**Result** and **SQL** at the start of the toolbar switch between the application and its text. What you typed stays.

A field whose [`@var`](../annotations/var) line has no default must be filled in before it runs.

A script opened again starts with its defaults. [`@remember`](../annotations/remember) makes it start with what you gave it the last time, and **Reset** takes it back.

## Run it as it opens

With `@face run` the script also runs when you open it. The first time PlumeSQL asks, and **Show SQL** lets you read the script before you answer. **Allow and Run** counts until the text changes.

It still waits for **Run** when it could change something, on the [Production group](./safety#the-production-group), when a needed field is empty and after a restart.

## Extensions it needs

A script can use [extensions](../annotations/extension) from the Marketplace, for a chart or a map. When one is not installed, **Run** first asks to install it, one question for each, and then runs the script. If you say no, the script runs without it and does not ask again. You can still install it from the **Problems** tab.

## A button in the toolbar

[`@toolbar`](../annotations/toolbar) puts a button for it in the extensions toolbar. A script in Global Files gets it when you save it. One in the workspace's folder asks first, in the Console.

## Change rows

- [`@button`](../annotations/button) is a statement that acts on the clicked row. Its result is then read again.
- [`@at top`](../annotations/at) puts a button above the result, for what belongs to no row, such as a new customer.
- [`@confirm`](../annotations/confirm) asks first.
- [`@open`](../annotations/open) shows the row's details in the same place, with **Back**.
- The rows of one table can also be changed [in the grid itself](./editing-data), with no button. [`@noedit`](../annotations/noedit) takes that away, so your buttons are the only way.

## Go to another script

[`@link`](../annotations/link) opens another script with the row's values in its fields. It runs nothing by itself. The example above opens `rentals.sql`.

`rentals.sql`, next to it in the same folder:

```sql
-- @description One customer's rentals
-- @face result
-- @var customer "Customer"
select rental_id, rental_date, return_date
from rental
where customer_id = $customer::int
order by rental_date desc;
```

## Ask an AI tool for one

An AI tool connected through the [MCP server](./mcp-server) knows this format. Ask it for a small application over your tables; it writes the script into a new tab, and you read it before you run it.

### Why this is little work for the tool

An AI tool reads and writes in tokens, and you pay for them or have a limit on them. A script takes few:

- The tool writes one SQL script. PlumeSQL draws the fields, the tables, the buttons and the questions before a change, so there is no page and no server to write.
- A chart is a line or two that name an extension and its columns. The code that draws it is in the extension.
- The tool gets a short description of the format and a list of the [example applications](./script-application-examples). It can read just the one closest to what you asked for.
- When it writes the script into a new tab, PlumeSQL answers with the mistakes it finds in the annotations, so the tool can mend them at once.
- A later change, such as one more field or button, is often a few lines.

For a query you run once, plain SQL is still the shortest. The rest is worth it when you will open the script again, or give it to somebody else.
