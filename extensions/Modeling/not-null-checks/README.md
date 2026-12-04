# NOT NULL as a CHECK

Finds the columns that a `CHECK (column IS NOT NULL)` keeps from NULL while the column itself has no `NOT NULL`, and says how to switch them to `NOT NULL`. Each such column gets an amber **CHECK, not NOT NULL** mark.

## The problem in one example

```sql
create table shop.orders (
    id bigint generated always as identity primary key,
    customer_id integer,
    constraint orders_customer_present check (customer_id is not null)
);
```

`customer_id` never holds NULL: the CHECK refuses it. PostgreSQL still treats the column as nullable, because only `NOT NULL` counts:

- **The planner** does not use the CHECK. From PostgreSQL 19 it turns `customer_id NOT IN (select id ...)` into an anti join when both columns are `NOT NULL`, and a `LEFT JOIN` filtered on `IS NULL` of a joined table's column when that column is `NOT NULL` (before 19, only a test on the join's own key did). With the CHECK the query keeps the older, slower plan.
- **Tools that read the schema** see a nullable column. `information_schema.columns.is_nullable` says `YES`, so an ORM or a type generator gives `customer_id` a type that allows null, such as `number | null`.

## What it costs

Measured on PostgreSQL 19 with the same data, once with `NOT NULL` and once with the CHECK:

| `select ... where customer_id not in (select id from blocked)` | With `NOT NULL` | With the CHECK |
|---|---|---|
| 200,000 orders, 1,000 blocked | Hash Anti Join, 10 ms | hashed subplan, 11 ms |
| 5,000 orders, 100,000 blocked, `work_mem` of 64kB | Hash Right Anti Join, 7 ms | subplan read again for every row, 7.5 s |

While the subquery's result fits in `work_mem`, the two plans are close. When it does not, the plan with the CHECK reads the subquery's result again for every row.

Before PostgreSQL 19, `NOT IN` stays a subplan even with `NOT NULL` (measured on 18). There the mark is about the schema tools, and the faster plan comes with the upgrade to 19.

## How such a CHECK gets there

Usually it is the first half of a common recipe for adding `NOT NULL` to a large table without blocking it:

1. `alter table ... add constraint ... check (col is not null) not valid`: instant, and only new and changed rows are checked.
2. `alter table ... validate constraint ...`: reads the table without blocking writes.
3. `alter table ... alter column col set not null`: uses the CHECK, so it does not read the table again.
4. `alter table ... drop constraint ...`: the CHECK is no longer needed.

This extension finds the tables where steps 3 and 4 were never run.

## How to fix it

When the CHECK is valid (its definition does not end in `NOT VALID`), run steps 3 and 4:

```sql
alter table shop.orders alter column customer_id set not null;
alter table shop.orders drop constraint orders_customer_present;
```

Neither statement reads the table. Each takes an `ACCESS EXCLUSIVE` lock on it for a moment.

When the CHECK is `NOT VALID`, older rows may still hold NULL, and the mark says so. Validate the CHECK first, then run the same two statements:

```sql
alter table shop.orders validate constraint orders_customer_present;
```

If the validation fails, some rows hold NULL in that column. Fix those rows, then validate again.

## What it marks

- A column without `NOT NULL` that a CHECK keeps from NULL with `column IS NOT NULL`, alone or joined to other tests with `AND`: `customer_id` in `CHECK (customer_id IS NOT NULL)`, and both `a` and `b` in `CHECK (a IS NOT NULL AND b IS NOT NULL AND b > 0)`.
- A `NOT VALID` CHECK as well. Its mark says that older rows may still hold NULL.

Not marked:

- a column that already has `NOT NULL`;
- a CHECK with `OR`: `a IS NOT NULL OR b IS NOT NULL` keeps neither column from NULL;
- a test inside another expression, such as `NOT (d IS NOT NULL AND d < 0)`;
- a CHECK that is `NOT ENFORCED` (PostgreSQL 18 and later).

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
