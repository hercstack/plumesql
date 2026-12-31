---
outline: [2, 3]
title: "Data Models"
description: "Design a database on a canvas: sketch the things it is about, connect them, turn them into tables, bring a model in from Mermaid, or design one with your AI tool."
---

# Data Models

You can design a database before a single table exists: write down the things it is about, connect them, and let PlumeSQL make the tables. Nothing reaches the database until you read the script and run it.

## Start a model

Choose **Database > New Data Model**, or **New Data Model (an Empty Diagram)** in the command palette (`F1`). You get an empty [diagram](./diagrams). It needs no connection until you make tables.

The usual way has three steps, and you can stop after any of them:

1. Name the things: customers, orders, products.
2. Write what is known about each, and connect them.
3. Make the tables.

## Name the things

**Insert > Entity** adds a box for one thing. **Insert > Entities…** adds several at once:

```text
Customer, Order, Product
```

**Add Fields** on a box starts its list of fields. A plain note works the same way: a note whose first line is a name can become a table.

## Write the fields

The first line is the table's name, and each item of the list is a column or a rule of the table. The words are those of `create table`:

```text
Customers
- id bigint generated always as identity primary key
- email string not null unique -- where receipts go
- name
- created datetime not null default now()
- index (name)
People who have ordered at least once.
```

| Part | What it becomes |
|---|---|
| `Customers` | The table `customers`. `Customer orders` becomes `customer_orders`, and `sales.customers` names a schema too |
| `email string not null` | A column. A field with no type becomes `text` |
| `-- where receipts go` | The column's comment |
| `customer_id references customers on delete cascade` | A column with a foreign key |
| `primary key (…)`, `unique (…)`, `check (…)`, `foreign key (…) references …` | A constraint |
| `index (placed desc) where …`, `unique index (…)`, `index using gin (tags)` | An index |
| `partition by range (placed)` | A partitioned table. You make its partitions yourself; it takes no rows until there is one |
| Text outside the list | The table's comment |

A line PlumeSQL cannot read is kept in the comment, and the Console says why.

### Types in plain words

While you sketch, you can use words that are not PostgreSQL types. Each becomes one when the table is made:

| You write | You get |
|---|---|
| `string`, `email`, `url`, `phone` | `text` |
| `currency` | `numeric(12,2)` |
| `percent` | `numeric(5,2)` |
| `datetime` | `timestamptz` |
| `long`, `short` | `bigint`, `smallint` |
| `double` | `double precision` |
| `guid` | `uuid` |

Your own words go into [`diagrams.logicalTypes`](../reference/settings/diagrams).

## Connect them

Draw a line from one box to another and set the marks at its ends. The marks decide the keys:

| Line | What **Make Table** writes |
|---|---|
| One to many | A foreign key column on the "many" side |
| Exactly one on the "one" side | The same, and the column is `not null` |
| One to one | A foreign key with a `unique` constraint |
| Many to many | A table between the two, such as `order_product`, whose primary key is both keys |

The key is made only if the "many" side is one of the boxes you turn into tables. If that side is a table the database already has, draw the key from its card. The Console says which lines gave no key.

## Make the tables

Select the boxes and choose **Make Table**, or **Make 3 Tables** for three. This is where the diagram needs a connection, because the script is written for its version of PostgreSQL.

![Four new tables made from a sketch: customers, products, orders and the table order_product between orders and products](/media/db-logical-tables.webp)

The cards are marked **New**: they are in your pending changes, not in the database. Go on editing them on the card or in the [table form](./table-design). **Make Note** turns one back into a note.

When you are ready, **Review Changes** shows the whole script, with the tables in the order they need, and **Run Changes** runs it in one transaction. After that the cards are ordinary tables of the diagram.

How new tables look by default (the key's name and type, `on delete`) is set in [Table design](./table-design#settings).

## Mermaid

### Import

Choose **Insert > Import from Mermaid…**, or paste Mermaid text onto the diagram. Text copied from a README with its fence works too.

```text
erDiagram
  customer ||--o{ rental : makes
  film ||--o{ rental : "is rented in"
  rental {
    int rental_id PK
    int customer_id FK
    datetime rental_date
  }
```

Each entity becomes a box with its fields, and each relationship a line with its marks and its label. An entity with the name of a table on the diagram joins that table. A line that cannot be read is skipped, with the reason.

![The Import from Mermaid window with an erDiagram; below it, how many entities and relationships were read](/media/db-mermaid-import.webp)

### Export

**Copy As > Mermaid** copies the diagram as an `erDiagram`. GitHub draws it in a Markdown file. **Save Diagram…** in the desktop app writes a `.mmd` file.

## Design with an AI tool

<TourVideo name="data-model" />

If you have [set up an AI tool](./ai-tools), it can design with you. Choose **Design Data Model with Claude Code** (or your tool's name) in the command palette and say what the database is for.

![An AI tool asks questions beside a diagram of a clinic's data model](/media/db-data-model-concepts.webp)

The tool asks questions with answers to pick, and works in steps you approve:

1. **The things.** Boxes with a sentence each, and lines between them.
2. **The fields.** **Add the Fields** writes them into the boxes.
3. **The tables.** **Make the Tables** puts them into your pending changes.

While the diagram is in front, the bar above the tool has more: **Add to the Model**, **Suggest Relationships**, **Suggest What Is Missing**, **Review the Model**. With boxes or tables selected it has **Suggest Fields**, **Check the Design** and **Offer Alternatives**.

The tool draws only with the **Window** switch on. PlumeSQL asks before it turns it on. The tool cannot run the changes: you read them and press **Run Changes**.

### Improve a database you have

<TourVideo name="ai-existing-model" />

- **Improve This Model** above the tool, on a diagram of existing tables.
- **Improve Its Data Model** in the menu of a schema in Objects.
- **Improve Its Design** in the menu of a table.

The tool reads the structure, says what it would change and why, and writes what you agree to into the pending changes.

### Without an AI tool

These extensions mark common problems on the diagram and in the tree: [Missing primary key](https://plumesql.com/extensions/missing-primary-key/), [Foreign keys without an index](https://plumesql.com/extensions/unindexed-foreign-keys/), [Naming convention marks](https://plumesql.com/extensions/naming-conventions/) and [Personal data columns](https://plumesql.com/extensions/pii-columns/).

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`diagrams.logicalTypes`](../reference/settings/diagrams) | the table above | Your words for types |
| [`diagrams.joinTableName`](../reference/settings/diagrams) | `singular` | How a table between two is named |
| [`tableEdit.keyName`](../reference/settings/objects#tableedit-keyname) | `entity` | A new table's key: `customer_id` for customers |
| [`tableEdit.keyType`](../reference/settings/objects#tableedit-keytype) | `bigint` | Its type |
| [`tableEdit.onDelete`](../reference/settings/objects#tableedit-ondelete) | `no action` | What a new foreign key does on delete |
| [`tableEdit.untypedColumn`](../reference/settings/objects#tableedit-untypedcolumn) | `text` | The type of a field that names none |

## Related

- [Diagrams](./diagrams) - cards, lines, layout, notes and export
- [Table design](./table-design) - the form, and the script the changes make
- [AI tools](./ai-tools) - set up the tool that designs with you
- [Database Dictionary](./dictionary) - describe the model once it exists
