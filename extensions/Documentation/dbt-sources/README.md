# dbt sources

Writes a [dbt](https://www.getdbt.com) `sources.yml` from the database: the sources, their tables and their columns, each description taken from its comment. The comments stay written once, in the database, and dbt's documentation follows them.

![Export as dbt sources over the shop schema: a new tab with version 2, a source shop, its tables with their descriptions and meta, and their columns](media/export.webp)

Export as ▸ dbt sources over the shop schema, in a new tab named `sources.yml`.

## What it writes

- A source for each schema, with its tables, views, materialized views and foreign tables.
- Each table's and column's `description`: its comment's words as plain text (Markdown's marks and links read as text, the lines joined).
- A comment's tags as `meta` (`@owner: sales` becomes `owner: "sales"`).

Tests and freshness are dbt's to add.

## Example

From a schema with `customers` and `orders`, `orders.customer_id` referencing `customers.id`:

```yaml
version: 2

sources:
  - name: shop
    tables:
      - name: customers
        description: "People who buy in the shop."
        meta:
          owner: "sales"
        columns:
          - name: id
            description: "The customer."
          - name: email
            description: "Where the receipts go."
            meta:
              pii: "email"
      - name: orders
        description: "An order as the shop takes it."
        meta:
          owner: "payments"
        columns:
          - name: id
            description: "The order."
          - name: customer_id
          - name: state
          - name: total
            description: "The sum of its lines, VAT included."
```

## Where it is

**Export as** offers it in four places, each over its own scope:

- a diagram's **Copy and Save**: the chosen cards, else every card;
- a Database Dictionary's right click: what the dictionary holds (once it is bound to a connection);
- the object tree's connection and schema rows: the database or that schema;
- the palette's **PlumeSQL: Export Model as…**: it asks for the export, then the whole database or a schema.

The text opens as a new unsaved tab. Save it where you want it; the export writes no file itself.

## What it reads

Relations, columns, comments and their tags. It runs in PlumeSQL's sandbox and reads only the model PlumeSQL hands it: no database, no network, no file.

## Tests

Its own tests run when its file is checked in the editor, on **PlumeSQL: Run Extension Tests**, and before an update installs a newer version, which a failing test keeps out.
