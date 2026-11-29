# dbt sources

Writes a [dbt](https://www.getdbt.com) `sources.yml` from the database: its schemas as sources, with their tables and columns, each description taken from the object's comment. The descriptions are written once, as comments in the database, and dbt's documentation is generated from them.

![The Objects tab: a right click on the shop schema's row, Export as, dbt sources; a new tab named sources.yml opens with the text](media/dbt-sources.webp)

In the Objects tab, right click the `shop` schema and choose **Export as ▸ dbt sources**: the text opens in a new unsaved tab, `sources.yml`.

## What it writes

- **A source for each schema**, named after it, listing its tables, partitioned tables, views, materialized views and foreign tables.
- **A `description` for each table and column that has a comment**: the comment on one line, as plain text. Markdown's marks are taken out: a heading's `#`, a quote's `>`, backticks, asterisks for bold and italic, and a link's address (its text stays). Underscores stay, so names such as `customer_id` read as written.
- **The comment's tags as `meta`**: `@owner: sales` becomes `owner: "sales"`.

dbt's `tests`, `freshness` and `loaded_at_field` are not written: add them by hand.

## Example

Exported from a schema `shop` with two tables, `customers` and `orders`, where `orders.customer_id` references `customers.id`, and an enum `order_state`:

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

Tables, views, their columns, comments and the comments' tags. The extension runs in PlumeSQL's sandbox: it gets the model as PlumeSQL hands it to every model extension and cannot reach the database, the network or any file.

## Tests

The extension carries its own tests. They run when you edit its file, when you run **PlumeSQL: Run Extension Tests** from the palette, and before an update installs a newer version: a newer version with a failing test is not installed.
