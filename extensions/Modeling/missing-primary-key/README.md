# Missing primary key

Marks every table without a primary key with an amber **no PK** badge. Logical replication publishes a table's UPDATE and DELETE only when it can say which row changed, an ORM addresses rows by their key, and an UPDATE or a DELETE of one row has to name the row by every column without one.

![The shop schema's diagram: OrderItems and audit_log carry an amber no PK badge in their headers; customers, orders and products have primary keys and carry none](media/diagram.webp)

The shop's diagram with this lens on: `OrderItems` and `audit_log` have no primary key.

## What it marks

- A table or a partitioned table that has no primary key: **no PK** on the table, and the tooltip *This table has no primary key.*
- Nothing else: a view, a materialized view or a foreign table has no primary key to miss.

## Where it shows

A lens's marks show wherever PlumeSQL draws the model, each surface with its own switch:

- on a diagram's cards: a badge in the header, a mark at the end of a column's line, a tint over the card (the diagram's **Show ▸ Lens Marks**);
- in a Database Dictionary's preview, beside an object's comment and in a column's cell, once the dictionary is bound to a connection (its right click's **Lens Marks**);
- in the object tree, after a row's name (its menu's **Lens Marks**);
- on an object's Properties page, under **Findings**, each mark with its lens's name.

Hover a mark for what it says. The marks are drawn, never written into a file or the database. **Settings ▸ Extensions ▸ Lenses shown** turns the lens off.

## What it reads

Each table's primary key. It runs in PlumeSQL's sandbox and reads only the model PlumeSQL hands it: no database, no network, no file.

## Tests

Its own tests run when its file is checked in the editor, on **PlumeSQL: Run Extension Tests**, and before an update installs a newer version, which a failing test keeps out.
