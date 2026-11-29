# AI context

Writes the database's structure as compact Markdown to give an AI tool: one line per column, with its type, keys, references and the first line of its comment. Paste it where the tool reads its context, such as a project's instructions file.

![Export as AI context over the shop schema: a new tab with # Database model, the counts, and a section per table with its comment, tags, columns, keys, references and the tables that reference it](media/export.webp)

**Export as ▸ AI context** on the `shop` schema's row, opened in a new tab named `model.md`.

## What it writes

- **A line of counts**: tables (partitioned and foreign tables included), views (materialized views included), enums and routines.
- **A section for each table and view**, headed by its name, its kind when it is not a plain table, the first line of its comment and its tags. Under it:
  - each column with its type, `PK`, `NOT NULL`, `DEFAULT` and the expression, `->` and the column it references, its tags, and the first line of its comment;
  - `Indexes:` its indexes other than the primary key's, with `UNIQUE` on a unique one;
  - `Referenced by:` the tables whose foreign keys reference it, with their columns.
- **The enums** with their labels.
- **The routines**: each function with its signature, its return type, its language and its volatility (`security definer` when it runs as its owner), and each procedure with its signature, language and volatility.

It holds no rows, and nothing about the connection: no host, no user, no password, no settings, not the connection's description. Check constraints, triggers and privileges are not in it, because PlumeSQL does not hand them to model extensions.

## Example

Exported from a schema `shop` with two tables, `customers` and `orders`, where `orders.customer_id` references `customers.id`, and an enum `order_state`:

```markdown
# Database model

2 tables, 0 views, 1 enum, 0 routines.

## shop.customers: People who buy in the shop. (owner: sales)
- id integer PK: The customer.
- email text NOT NULL (pii: email): Where the receipts go.
Referenced by: shop.orders (customer_id)

## shop.orders: An order as the shop takes it. (owner: payments)
- id bigint PK: The order.
- customer_id integer NOT NULL -> shop.customers.id
- state shop.order_state NOT NULL DEFAULT 'new'::shop.order_state
- total numeric(10,2): The sum of its lines, VAT included.

## Enums
- shop.order_state: new, paid, shipped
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

Tables, views, their columns, keys, foreign keys, indexes, references, enums, routines, comments and tags. The extension runs in PlumeSQL's sandbox: it gets the model as PlumeSQL hands it to every model extension and cannot reach the database, the network or any file.

## Tests

The extension carries its own tests. They run when you edit its file, when you run **PlumeSQL: Run Extension Tests** from the palette, and before an update installs a newer version: a newer version with a failing test is not installed.
