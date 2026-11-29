# Foreign keys without an index

Marks a foreign key that no index starts with. When a row of the referenced table is deleted, or its key changes, PostgreSQL looks for the rows that reference it; without an index whose first columns are the foreign key's, that look reads the whole referencing table, once for every row deleted.

![The shop schema's diagram: orders.customer_id, OrderItems.order_id and OrderItems.productId each carry an amber no index mark at the end of their line](media/diagram.webp)

The shop's diagram with this lens on: `orders.customer_id`, `OrderItems.order_id` and `OrderItems.productId` reference other tables, and no index starts with them. Deleting a customer reads all of `orders` to make sure no order is left pointing at it.

## What it marks

- The first column of each foreign key that no index of its table starts with, the columns in the same order: **no index** at the end of its line, and a tooltip naming the table a delete or a key change of would read this one whole.
- A foreign key covered by an index that starts with its columns (`customer_id`, or `customer_id, created_at`) is not marked.

The answer is usually `create index on orders (customer_id);`.

## Where it shows

A lens's marks show wherever PlumeSQL draws the model, each surface with its own switch:

- on a diagram's cards: a badge in the header, a mark at the end of a column's line, a tint over the card (the diagram's **Show ▸ Lens Marks**);
- in a Database Dictionary's preview, beside an object's comment and in a column's cell, once the dictionary is bound to a connection (its right click's **Lens Marks**);
- in the object tree, after a row's name (its menu's **Lens Marks**);
- on an object's Properties page, under **Findings**, each mark with its lens's name.

Hover a mark for what it says. The marks are drawn, never written into a file or the database. **Settings ▸ Extensions ▸ Lenses shown** turns the lens off.

## Options

| Option | Default | What it does |
|---|---|---|
| `minRows` | `0` | Leave out a table the statistics count fewer rows in, where reading it whole costs little; 0 marks every table. It needs the statistics, which the object tree reads. |

Set them in your settings.json, each keyed by the extension and the option:

```json
"editor.refactorOptions": {
  "unindexed-foreign-keys/minRows": 0
}
```

## What it reads

Each table's foreign keys and indexes, and its estimated row count when the statistics are read. It runs in PlumeSQL's sandbox and reads only the model PlumeSQL hands it: no database, no network, no file.

## Tests

Its own tests run when its file is checked in the editor, on **PlumeSQL: Run Extension Tests**, and before an update installs a newer version, which a failing test keeps out.
