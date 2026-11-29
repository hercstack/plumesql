# JSON Schema export

Writes a JSON Schema of each table, for an API that passes the database's rows or a client that checks them.

![Export as JSON Schema over the shop schema: a new tab with $defs and shop.OrderItems as an object, its properties typed, nullable ones allowing null, quantity required](media/export.webp)

Export as ▸ JSON Schema over the shop schema, in a new tab named `schema.json`.

## What it writes

- Each table, partitioned table and view under `$defs`, named `schema.name`, as an object with `additionalProperties: false`.
- Its columns as properties: `integer`, `number`, `boolean`, a `string` with its `format` for a uuid, a date, a time or a timestamp, an `array` of its items, any value for JSON, and an enum's type as its labels when the enum is in what is exported (a schema's export holds its enums; a diagram's, the enums on it).
- A NOT NULL column in `required`; one that may be NULL also allows `null`.
- Each comment's words as the `description`.

It uses the 2020-12 keywords (`$defs`) and writes no `$schema` line: add the one your tools expect.

## Example

From a schema with `customers` and `orders`, `orders.customer_id` referencing `customers.id`:

```json
{
  "$defs": {
    "shop.customers": {
      "type": "object",
      "description": "People who buy in the shop.",
      "properties": {
        "id": {
          "type": "integer",
          "description": "The customer."
        },
        "email": {
          "type": "string",
          "description": "Where the receipts go."
        }
      },
      "required": [
        "id",
        "email"
      ],
      "additionalProperties": false
    },
    "shop.orders": {
      "type": "object",
      "description": "An order as the shop takes it.",
      "properties": {
        "id": {
          "type": "integer",
          "description": "The order."
        },
        "customer_id": {
          "type": "integer"
        },
        "state": {
          "enum": [
            "new",
            "paid",
            "shipped"
          ]
        },
        "total": {
          "type": [
            "number",
            "null"
          ],
          "description": "The sum of its lines, VAT included."
        }
      },
      "required": [
        "id",
        "customer_id",
        "state"
      ],
      "additionalProperties": false
    }
  }
}
```

## Where it is

**Export as** offers it in four places, each over its own scope:

- a diagram's **Copy and Save**: the chosen cards, else every card;
- a Database Dictionary's right click: what the dictionary holds (once it is bound to a connection);
- the object tree's connection and schema rows: the database or that schema;
- the palette's **PlumeSQL: Export Model as…**: it asks for the export, then the whole database or a schema.

The text opens as a new unsaved tab. Save it where you want it; the export writes no file itself.

## What it reads

Tables, views, columns, enums with their labels, and comments. It runs in PlumeSQL's sandbox and reads only the model PlumeSQL hands it: no database, no network, no file.

## Tests

Its own tests run when its file is checked in the editor, on **PlumeSQL: Run Extension Tests**, and before an update installs a newer version, which a failing test keeps out.
