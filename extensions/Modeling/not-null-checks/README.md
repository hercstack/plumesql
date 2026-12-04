# NOT NULL as a CHECK

Puts an amber **CHECK, not NOT NULL** mark on a column that a `CHECK (column IS NOT NULL)` keeps from holding NULL while the column has no `NOT NULL` of its own.

## Why it matters

Both keep NULL out of the column, but PostgreSQL's planner knows a column cannot be NULL from its `NOT NULL` alone; a CHECK does not count. The plans that need a non-null column then do not happen. On PostgreSQL 19, with both columns declared `NOT NULL`:

```sql
select * from orders where customer_id not in (select id from blocked_customers);
```

runs as a **Hash Anti Join**. With the same columns kept from NULL by CHECKs instead, it stays a sequential scan that probes a hashed subplan for every row. PostgreSQL 19 also turns `LEFT JOIN ... WHERE right.column IS NULL` into an anti join when that column is `NOT NULL`, where before only a test on the join's own key did.

The usual answer is to make the CHECK a real `NOT NULL`:

```sql
alter table shop.orders alter column customer_id set not null;
alter table shop.orders drop constraint orders_customer_present;
```

`SET NOT NULL` finds the validated CHECK and skips reading the table to prove there is no NULL; it still takes a short `ACCESS EXCLUSIVE` lock. When the CHECK is `NOT VALID`, validate it first, which reads the table without blocking writes:

```sql
alter table shop.orders validate constraint orders_customer_present;
```

## What it marks

- Each column named in a `column IS NOT NULL` that stands as one of the CHECK's top-level `AND` terms: `CHECK (customer_id IS NOT NULL)`, and each of `a` and `b` in `CHECK (a IS NOT NULL AND b IS NOT NULL AND b > 0)`.
- Only a column without `NOT NULL`. A column that has both is not marked.
- A `NOT VALID` CHECK is marked too, and its text says that older rows may still hold NULL.
- Not marked: a CHECK with `OR` (`a IS NOT NULL OR b IS NOT NULL` keeps neither from NULL), a test inside another expression, and a CHECK that is `NOT ENFORCED` (PostgreSQL 18 and later).

## Where the marks show

- **On a diagram's cards**, while the diagram's **Show ▸ Lens Marks** is checked: a mark at the end of the column's line.
- **In a Database Dictionary's preview**, when the dictionary is bound to a connection and its right click's **Lens Marks** is checked: a badge in the column's cell.
- **In the Objects tab**, after the table's name, while the tab's menu has **Lens Marks** checked.
- **In Properties**, on the table's page, under **Findings**: every mark on the table and its columns, each with its text and the name of the lens that made it.

Point at a mark to read its text. The lens runs over every object of the connection; PostgreSQL's own schemas (`pg_catalog`, `information_schema` and the other `pg_` schemas) and the internal schemas of TimescaleDB, Citus and PostGIS are left out. The marks are drawn again when the DDL snapshot is refreshed. They are drawn on screen only: nothing is written to a file or to the database. To turn the lens off, uncheck it in **Settings ▸ Extensions ▸ Lenses shown**.

## What it reads

Each table's columns, whether each is `NOT NULL`, and the text of its CHECK constraints, from the DDL snapshot. The extension runs in PlumeSQL's sandbox: it gets the model as PlumeSQL hands it to every model extension and cannot reach the database, the network or any file.

## Tests

The extension carries its own tests. They run when you edit its file, when you run **PlumeSQL: Run Extension Tests** from the palette, and before an update installs a newer version: a newer version with a failing test is not installed.
