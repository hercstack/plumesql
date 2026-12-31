---
outline: [2, 3]
title: "Quick Start"
description: "Ten minutes with PlumeSQL: get a database, write a query, edit a result, add a button to its rows, draw a chart and install an extension."
---

# Quick Start

This page takes you through PlumeSQL in about ten minutes. You start with an empty window and end with a query, an edited row, a button, a chart and an extension.

You need PlumeSQL [installed](./install). For the sample database you also need Docker. If you do not have it, use a test database of your own and change the names in the examples.

## 1. Get a database

1. Choose **Help > System**. In a browser, use the app menu: the button at the bottom of the sidebar.
2. Go to **Servers** and find **Get a server**.
3. Beside **Pagila**, press **Get**. PlumeSQL shows the script it will run. Press **Run it**.

The script runs in a terminal: it starts PostgreSQL in Docker and loads the sample. PlumeSQL then saves the connection for you as **Pagila (sample)**. Pagila is a small film rental business: `film`, `customer`, `rental`, `payment`.

The new connection is in **Connections** (`Cmd+Shift+C` / `Ctrl+Shift+C`).

If you want to use a server you already have, see [First Connection](./first-connection).

## 2. Write a query

1. Press `Cmd+N` / `Ctrl+N` for a new script.
2. Click the Pagila connection. The script now uses it.
3. Type this, slowly, and watch the list that opens as you type:

```sql
select customer_id, first_name, last_name, activebool
from customer
order by customer_id
limit 50;
```

Completion knows the tables and columns of this database. `Ctrl+Space` opens the list when it is closed. Misspell a column on purpose: the server marks it, with PostgreSQL's own message, before you run anything.

4. Press `Cmd+Enter` / `Ctrl+Enter` twice. The first press selects the statement under the cursor, the second runs it.

The result opens under the script.

## 3. Edit the result

1. Select a cell in the result and press `Enter`. The row opens in a form.
2. Change `first_name`.
3. Press **SQL** to see the `update` that PlumeSQL is about to run, then press **Update**.

A result can be edited when PlumeSQL can tell which row of which table each line comes from. Here the primary key `customer_id` says so. See [Editing Data](./editing-data).

## 4. Put a button on every row

Add a second statement under the query, with two comments above it:

```sql
select customer_id, first_name, last_name, activebool
from customer
order by customer_id
limit 50;

-- @button Deactivate
-- @confirm Deactivate customer $customer_id?
update customer set activebool = false where customer_id = $customer_id;
```

Put the cursor in the `select` and run it again. Every row has a **Deactivate** button. Press one: PlumeSQL asks, runs the `update` with the `customer_id` of that row, and reads the result again.

The value is sent as a parameter. It is never pasted into the SQL. See [Row Buttons](./row-buttons).

## 5. Install an extension and draw a chart

1. Open **Extensions** (`Cmd+Shift+X` / `Ctrl+Shift+X`).
2. Search for `echarts` and press **Install**. PlumeSQL says what the extension can do. Press **Install** again.
3. The extension loads its chart library from `cdn.jsdelivr.net`, so PlumeSQL asks about that host. Choose **Allow and install**.
4. Run this query:

```sql
-- @extension echarts open
-- @inputs kind=bar, x=rating, series=films
select rating, count(*) as films
from film
group by rating
order by rating;
```

The result opens as a bar chart. The two comments choose the chart and its columns, so the script draws the same chart next time, and for anyone you send it to. See [Result Views](./result-views).

## 6. Install a tool

Some extensions are complete tools. Install [Current activity](https://plumesql.com/extensions/current-activity/) in the same way and run it from its page. It shows what every session of the database is doing, and refreshes by itself. A click on a `pid` shows its locks.

It is a SQL file with comments, like the button you wrote. You can open it and read it.

## What to do next

- Open your project's folder with **File > Open Folder…** Your scripts are then in the **Explorer**. See [Workspace](./workspace).
- Press `F1` for the command palette. It has every command and its shortcut.
- Put your production connections in the **Production** group. PlumeSQL then asks before every change there. See [Safety](./safety).

## Related

- [The Editor](./editor) - completion, checks and refactorings
- [Results](./results) - filters, copy and save
- [Annotations](../annotations/) - every comment you can use
- [Connections](./connections) - SSH, SSL, groups and passwords
