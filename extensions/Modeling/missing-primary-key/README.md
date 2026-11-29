# Missing primary key

Puts an amber **no PK** badge on every table that has no primary key.

![The shop schema's diagram: OrderItems and audit_log carry an amber no PK badge. The pointer rests on OrderItems' badge, whose tooltip reads Missing primary key: This table has no primary key; then OrderItems is chosen and Properties shows the same under Findings](media/missing-primary-key.webp)

The shop's diagram with this lens on: `OrderItems` and `audit_log` have no primary key. Pointing at a mark shows its text; choosing the card shows every mark on it under **Findings** in Properties.

## Why a table needs one

- **Logical replication.** When a publication publishes a table's UPDATE and DELETE, PostgreSQL needs the table's replica identity to say which row changed. The default replica identity is the primary key: without one, PostgreSQL refuses UPDATE and DELETE on that table, unless the table is set to `REPLICA IDENTITY FULL` or `USING INDEX`.
- **One row by its key.** ORMs and data editors find the row to update or delete by its primary key. Without one they need another unique key or compare every column.

## What it marks

- Every table and partitioned table without a primary key constraint: the badge **no PK**, with the text *This table has no primary key.*
- A table with a unique index or a UNIQUE constraint but no primary key is marked too: only a primary key counts.
- Views, materialized views and foreign tables are not checked: they have no primary key to miss.

## Where the marks show

- **On a diagram's cards**, while the diagram's **Show ▸ Lens Marks** is checked: a badge in the card's header, a mark at the end of a column's line, a tint over the card.
- **In a Database Dictionary's preview**, when the dictionary is bound to a connection and its right click's **Lens Marks** is checked: a badge beside an object's comment and in a column's cell.
- **In the Objects tab**, after an object's name, while the tab's menu has **Lens Marks** checked.
- **In Properties**, on the object's page, under **Findings**: every mark on the object and its columns, each with its text and the name of the lens that made it.

Point at a badge or a mark to read its text. In the Objects tab and a dictionary's preview, a mark with no badge (a tint) shows as a dot, ●. The lens runs over every object of the connection; PostgreSQL's own schemas (`pg_catalog`, `information_schema` and the other `pg_` schemas) and the internal schemas of TimescaleDB, Citus and PostGIS are left out. The marks are drawn again when the DDL snapshot or the statistics are refreshed and when you edit a comment. They are drawn on screen only: nothing is written to a file or to the database. To turn the lens off, uncheck it in **Settings ▸ Extensions ▸ Lenses shown**.

## What it reads

Each table's primary key. The extension runs in PlumeSQL's sandbox: it gets the model as PlumeSQL hands it to every model extension and cannot reach the database, the network or any file.

## Tests

The extension carries its own tests. They run when you edit its file, when you run **PlumeSQL: Run Extension Tests** from the palette, and before an update installs a newer version: a newer version with a failing test is not installed.
