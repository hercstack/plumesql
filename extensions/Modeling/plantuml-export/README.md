# PlantUML export

Writes the tables as a [PlantUML](https://plantuml.com) entity diagram, which wikis and Confluence render.

![Export as PlantUML over the shop schema: a new tab with @startuml, an entity per table with its key columns above the line and the rest below, and the relationships](media/export.webp)

Export as ▸ PlantUML over the shop schema, in a new tab.

## What it writes

- An `entity` for each table and partitioned table, named `schema.name`.
- Its primary key's columns above the line, marked `<<PK>>`; the other columns below, `*` before a NOT NULL one.
- The columns of a foreign key marked `<<FK>>`.
- A relationship for each foreign key whose table is in the export, with its crow's feet: `}o--||` when the foreign key's columns are NOT NULL, `}o--o|` when they may be NULL.

## Example

From a schema with `customers` and `orders`, `orders.customer_id` referencing `customers.id`:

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

## Where it is

**Export as** offers it in four places, each over its own scope:

- a diagram's **Copy and Save**: the chosen cards, else every card;
- a Database Dictionary's right click: what the dictionary holds (once it is bound to a connection);
- the object tree's connection and schema rows: the database or that schema;
- the palette's **PlumeSQL: Export Model as…**: it asks for the export, then the whole database or a schema.

The text opens as a new unsaved tab. Save it where you want it; the export writes no file itself.

## What it reads

Tables, columns, keys and foreign keys. It runs in PlumeSQL's sandbox and reads only the model PlumeSQL hands it: no database, no network, no file.

## Tests

Its own tests run when its file is checked in the editor, on **PlumeSQL: Run Extension Tests**, and before an update installs a newer version, which a failing test keeps out.
