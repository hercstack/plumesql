# PlantUML export

Writes the tables as a [PlantUML](https://plantuml.com) entity relationship diagram. Wikis that render PlantUML, Confluence among them, draw it from the text.

![The Objects tab: a right click on the shop schema's row, Export as, PlantUML; a new tab named shop.puml opens with the text](media/plantuml-export.webp)

In the Objects tab, right click the `shop` schema and choose **Export as ▸ PlantUML**: the text opens in a new unsaved tab, `shop.puml`.

## What it writes

- **An `entity` for each table and partitioned table**, named `schema.name`. Views, materialized views and foreign tables are not written.
- **Its primary key columns above the line**, marked `<<PK>>`, and the other columns below it. A `*` before a column means NOT NULL.
- **The columns of a foreign key** marked `<<FK>>`.
- **A relationship line for each foreign key** whose referenced table is in the export too, drawn with crow's feet: `}o--||` when the foreign key's columns are all NOT NULL (every row references exactly one), `}o--o|` when one may be NULL (a row references one or none).

Comments, indexes and defaults are not written.

## Example

Exported from a schema `shop` with two tables, `customers` and `orders`, where `orders.customer_id` references `customers.id`, and an enum `order_state`:

```plantuml
@startuml
hide circle
skinparam linetype ortho

entity "shop.customers" as shop_customers {
  * id : integer <<PK>>
  --
  * email : text
}

entity "shop.orders" as shop_orders {
  * id : bigint <<PK>>
  --
  * customer_id : integer <<FK>>
  * state : shop.order_state
  total : numeric(10,2)
}

shop_orders }o--|| shop_customers
@enduml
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

Tables, their columns, primary keys and foreign keys. The extension runs in PlumeSQL's sandbox: it gets the model as PlumeSQL hands it to every model extension and cannot reach the database, the network or any file.

## Tests

The extension carries its own tests. They run when you edit its file, when you run **PlumeSQL: Run Extension Tests** from the palette, and before an update installs a newer version: a newer version with a failing test is not installed.
