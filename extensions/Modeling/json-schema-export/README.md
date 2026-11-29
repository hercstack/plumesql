# JSON Schema export

Writes a JSON Schema for each table and view: an object whose properties are its columns. Use it to check rows an API sends or receives, or to generate types for a client.

![The Objects tab: a right click on the shop schema's row, Export as, JSON Schema; a new tab named schema.json opens with the text](media/json-schema-export.webp)

In the Objects tab, right click the `shop` schema and choose **Export as ▸ JSON Schema**: the text opens in a new unsaved tab, `schema.json`.

## What it writes

- **An object schema for each table, partitioned table and view**, under `$defs` and named `schema.name`, with `additionalProperties: false`. Materialized views and foreign tables are not written.
- **Each column as a property**, typed as PostgreSQL writes it to JSON (`to_json`):

  | Column type | JSON Schema |
  |---|---|
  | `smallint`, `integer`, `bigint`, the `serial` types | `integer` |
  | `numeric`, `decimal`, `real`, `double precision` | `number` |
  | `boolean` | `boolean` |
  | `uuid` | `string`, format `uuid` |
  | `date` | `string`, format `date` |
  | `timestamp`, with or without time zone | `string`, format `date-time` |
  | `time`, with or without time zone | `string`, format `time` |
  | `json`, `jsonb` | any value |
  | an array, such as `integer[]` | `array` of its element's type |
  | an enum in the export | `enum` with its labels |
  | anything else (`text`, `varchar`, `money`, `interval`, `bytea`, ...) | `string` |

- **NOT NULL columns in `required`.** A column that may be NULL also allows `null`.
- **Each comment, without its tag lines, as the `description`.**

An enum's labels are written only when the enum is among the exported objects: a schema's export holds its enums, a diagram's export the enums on the diagram. It uses the keywords of JSON Schema 2020-12 (`$defs`) and writes no `$schema` line: add the one your tools expect.

## Example

Exported from a schema `shop` with two tables, `customers` and `orders`, where `orders.customer_id` references `customers.id`, and an enum `order_state`:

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

Tables, views, their columns, enums with their labels, and comments. The extension runs in PlumeSQL's sandbox: it gets the model as PlumeSQL hands it to every model extension and cannot reach the database, the network or any file.

## Tests

The extension carries its own tests. They run when you edit its file, when you run **PlumeSQL: Run Extension Tests** from the palette, and before an update installs a newer version: a newer version with a failing test is not installed.
