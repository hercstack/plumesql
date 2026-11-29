# AI context

Writes the model as a compact text for an AI tool: the facts a Database Dictionary holds, in fewer words, one line per column. Paste it where the tool reads its context.

![Export as AI context over the shop schema: a new tab with # Database model, the counts, and a section per table with its comment, tags, columns, keys, references and the tables that reference it](media/export.webp)

Export as ▸ AI context over the shop schema, in a new tab named `model.md`.

## What it writes

- A line of counts: tables, views, enums, routines.
- A section for each table and view: its comment's first line and its tags; each column with its type, `PK`, `NOT NULL`, its default, `->` the column it references, its tags and its comment's first line; its indexes other than the primary key's (`UNIQUE` marked); and the tables that reference it.
- The enums with their labels, and the routines with their signatures, return types, language and volatility.

It holds no rows, and nothing of the connection (its settings, its description). Check constraints are not in it: the model an extension is handed does not have them.

## Example

From a schema with `customers` and `orders`, `orders.customer_id` referencing `customers.id`:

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

## Where it is

**Export as** offers it in four places, each over its own scope:

- a diagram's **Copy and Save**: the chosen cards, else every card;
- a Database Dictionary's right click: what the dictionary holds (once it is bound to a connection);
- the object tree's connection and schema rows: the database or that schema;
- the palette's **PlumeSQL: Export Model as…**: it asks for the export, then the whole database or a schema.

The text opens as a new unsaved tab. Save it where you want it; the export writes no file itself.

## What it reads

Tables, views, columns, keys, foreign keys, indexes, references, enums, routines, comments and tags. It runs in PlumeSQL's sandbox and reads only the model PlumeSQL hands it: no database, no network, no file.

## Tests

Its own tests run when its file is checked in the editor, on **PlumeSQL: Run Extension Tests**, and before an update installs a newer version, which a failing test keeps out.
