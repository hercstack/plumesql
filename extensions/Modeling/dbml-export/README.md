# DBML export

Writes the tables as DBML, the text format [dbdiagram.io](https://dbdiagram.io) draws diagrams from. Paste it there, or keep it beside your code.

![The Objects tab: a right click on the shop schema's row, Export as, DBML; a new tab named shop.dbml opens with the text](media/dbml-export.webp)

In the Objects tab, right click the `shop` schema and choose **Export as ▸ DBML**: the text opens in a new unsaved tab, `shop.dbml`.

## What it writes

- **A `Table` block for each table and partitioned table**, named `schema.name`. Views, materialized views and foreign tables are not written.
- **Each column** with its type, in double quotes unless the type is one plain word (`"numeric(10,2)"`, `"timestamp with time zone"`, `"shop.order_state"`). In brackets after it: `pk` for a one-column primary key, `not null`, `default:` with the default expression, and `note:` with the column's comment.
- **A primary key of several columns** as an `indexes` entry marked `[pk]`.
- **The table's comment** as its `Note`.
- **A `Ref` for each foreign key** whose referenced table is in the export too. A foreign key to a table outside the export is left out, because dbdiagram.io refuses a reference to a table it does not have.

Comments are written without their tag lines (`@owner: sales`). Other indexes, check constraints and enums are not written.

## Example

Exported from a schema `shop` with two tables, `customers` and `orders`, where `orders.customer_id` references `customers.id`, and an enum `order_state`:

```dbml
Table shop.customers {
  id integer [pk, note: 'The customer.']
  email text [not null, note: 'Where the receipts go.']

  Note: 'People who buy in the shop.'
}

Table shop.orders {
  id bigint [pk, note: 'The order.']
  customer_id integer [not null]
  state "shop.order_state" [not null, default: `'new'::shop.order_state`]
  total "numeric(10,2)" [note: 'The sum of its lines, VAT included.']

  Note: 'An order as the shop takes it.'
}

Ref: shop.orders.customer_id > shop.customers.id
```

## Where to export from

**Export as** lists every installed export. Each place exports its own set of objects:

| Where | What it exports |
|---|---|
| A diagram: right click a card or the canvas, **Copy and Save ▸ Export as** | the selected cards, or every card when none is selected |
| A Database Dictionary bound to a connection: right click, **Export as** | the objects the dictionary holds |
| The Objects tab: the connection's row | every object of the database, without PostgreSQL's own schemas and the internal schemas of TimescaleDB, Citus and PostGIS |
| The Objects tab: a schema's row, or a folder of one kind under it | the schema's objects, or the objects of that kind |
| The Objects tab: an object's row, **Dictionary ▸ Export as** | that object |
| The palette: **PlumeSQL: Export Model as…** | it asks for the export, then for the whole database or one schema |

The text opens in a new unsaved tab. Save it where you want it: the export writes no file and changes nothing in the database.

## What it reads

Tables, their columns, primary keys, foreign keys and comments. The extension runs in PlumeSQL's sandbox: it gets the model as PlumeSQL hands it to every model extension and cannot reach the database, the network or any file.

## Tests

The extension carries its own tests. They run when you edit its file, when you run **PlumeSQL: Run Extension Tests** from the palette, and before an update installs a newer version: a newer version with a failing test is not installed.
