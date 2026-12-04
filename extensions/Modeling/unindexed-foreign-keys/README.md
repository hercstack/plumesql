# Foreign keys without an index

Puts an amber **no index** mark on a foreign key column when no index of its table starts with the foreign key's columns.

![The shop schema's diagram: orders.customer_id, OrderItems.order_id and OrderItems.productId carry an amber no index mark. The pointer rests on orders.customer_id's mark, whose tooltip names shop.customers; then orders is chosen and Properties shows the mark under Findings](media/unindexed-foreign-keys.webp)

The shop's diagram with this lens on: `orders.customer_id`, `OrderItems.order_id` and `OrderItems.productId` are foreign keys, and no index starts with them. Pointing at a mark shows its text; choosing the card shows every mark on it under **Findings** in Properties.

## Why it matters

When a row is deleted from the referenced table, or its key changes, PostgreSQL looks for the rows that still reference it (and, with `ON DELETE CASCADE`, deletes them). PostgreSQL does not create an index on the referencing columns by itself. Without one, each such look reads the referencing table from start to end, once for every row deleted or changed. Deleting 1,000 customers then reads all of `orders` 1,000 times.

The usual answer is an index on the foreign key's columns:

```sql
create index on shop.orders (customer_id);
```

## What it marks

- Each foreign key that no index starts with: an index covers it when its first columns are the foreign key's columns, in the same order. `(customer_id)` and `(customer_id, placed_at)` cover a foreign key on `customer_id`; `(placed_at, customer_id)` does not.
- The mark goes on the foreign key's first column, with a text that names the table: *No index starts with customer_id: deleting from shop.customers or changing its key reads all of orders.*

## Where the marks show

- **On a diagram's cards**, while the diagram's **Show ▸ Lens Marks** is checked: a badge in the card's header, a mark at the end of a column's line, a tint over the card.
- **In a Database Dictionary's preview**, when the dictionary is bound to a connection and its right click's **Lens Marks** is checked: a badge beside an object's comment and in a column's cell.
- **In the Objects tab**, after an object's name, while the tab's menu has **Lens Marks** checked.
- **In Properties**, on the object's page, under **Findings**: every mark on the object and its columns, each with its text and the name of the lens that made it.

Point at a badge or a mark to read its text. In the Objects tab and a dictionary's preview, a mark with no badge (a tint) shows as a dot, ●. The lens runs over every object of the connection; PostgreSQL's own schemas (`pg_catalog`, `information_schema` and the other `pg_` schemas) and the internal schemas of TimescaleDB, Citus and PostGIS are left out. The marks are drawn again when the DDL snapshot or the statistics are refreshed and when you edit a comment. They are drawn on screen only: nothing is written to a file or to the database. To turn the lens off, uncheck it in **Settings ▸ Extensions ▸ Lenses shown**.

## Options

| Option | Default | What it does |
|---|---|---|
| `minRows` | `0` | Leave out tables with fewer rows than this, where reading the whole table costs little. It compares PostgreSQL's estimated row count from the statistics; a table without an estimate is still marked. `0` marks every table. |

Set the options on the extension's page, in its **Settings** section (click the extension in the Extensions side tab), or in **Settings ▸ Extensions**, under its lens in **Lenses shown**. Both set the same value, in the Global or the Workspace settings. In settings.json the options are kept under the extension's id and the option's name:

```json
"editor.refactorOptions": {
  "unindexed-foreign-keys/minRows": 0
}
```

The statistics are what the Objects tab shows beside each table. PlumeSQL collects them when the Objects tab shows the connection and again when they are older than an hour (the setting **Recollect statistics when older than**); **Refresh All Statistics** in the Objects tab's menu collects them at once.

## What it reads

Each table's foreign keys and indexes, and its estimated row count when the statistics have been collected. The extension runs in PlumeSQL's sandbox: it gets the model as PlumeSQL hands it to every model extension and cannot reach the database, the network or any file.

## Tests

The extension carries its own tests. They run when you edit its file, when you run **PlumeSQL: Run Extension Tests** from the palette, and before an update installs a newer version: a newer version with a failing test is not installed.
