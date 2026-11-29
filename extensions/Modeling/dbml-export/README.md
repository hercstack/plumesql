# DBML export

Writes the tables as DBML, the text [dbdiagram.io](https://dbdiagram.io) draws a diagram from, to paste there or keep beside the code.

![Export as DBML over the shop schema: a new tab with Table shop.OrderItems, shop.audit_log, shop.customers and shop.orders, their columns, notes and defaults](media/export.webp)

Export as ▸ DBML over the shop schema, in a new tab.

## What it writes

- A `Table` for each table and partitioned table, named `schema.name`.
- Each column with its type (in quotes unless it is one plain word: `"numeric(10,2)"`, `"shop.order_state"`), and in brackets `pk` for a one-column primary key, `not null`, its default, and its comment's words as a `note`.
- A primary key of several columns as an index with `[pk]`.
- The table's comment's words as its `Note`.
- A `Ref` for each foreign key.

A comment's tags (`@owner: sales`) stay out of the notes. Views are not written: DBML describes tables.

## Example

From a schema with `customers` and `orders`, `orders.customer_id` referencing `customers.id`:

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

## Where it is

**Export as** offers it in four places, each over its own scope:

- a diagram's **Copy and Save**: the chosen cards, else every card;
- a Database Dictionary's right click: what the dictionary holds (once it is bound to a connection);
- the object tree's connection and schema rows: the database or that schema;
- the palette's **PlumeSQL: Export Model as…**: it asks for the export, then the whole database or a schema.

The text opens as a new unsaved tab. Save it where you want it; the export writes no file itself.

## What it reads

Tables, columns, keys, foreign keys and comments. It runs in PlumeSQL's sandbox and reads only the model PlumeSQL hands it: no database, no network, no file.

## Tests

Its own tests run when its file is checked in the editor, on **PlumeSQL: Run Extension Tests**, and before an update installs a newer version, which a failing test keeps out.
