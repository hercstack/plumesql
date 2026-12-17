# Naming convention marks

Called Naming conventions until version 1.1.0.


Puts an amber **name** mark on table and column names that break your naming convention, set once in **Settings ▸ Naming** (or in this extension's **Settings** section, which sets the same values). By default it checks that names are snake_case. A team whose ORM names tables and columns in camelCase or PascalCase chooses that case instead.

![The shop schema's diagram: OrderItems carries an amber name badge, and its productId and unitPrice columns a name mark. The pointer rests on productId's mark, whose tooltip reads Naming conventions: Not snake_case; then OrderItems is chosen and Properties lists the three under Findings](media/naming-conventions.webp)

The shop's diagram with this lens on, with the default convention: `OrderItems`, `productId` and `unitPrice` are not snake_case. Pointing at a mark shows its text; choosing the card shows every mark on it under **Findings** in Properties.

## What it checks

- **The case** of table and column names, one of:
  - **snake_case** (the default): lowercase letters, digits and underscores, starting with a letter or an underscore, such as `order_items`. Such names need no double quotes in SQL, unless they are a keyword. A name with a capital letter, such as `OrderItems`, must be written `"OrderItems"` in every query, which is why snake_case is PostgreSQL's usual convention.
  - **camelCase**: a lowercase letter, then letters and digits, no underscores, such as `orderItems`.
  - **PascalCase**: a capital letter, then letters and digits, no underscores, such as `OrderItems`.

  A name of one lowercase word, such as `id`, is both snake_case and camelCase.
- **Singular or plural table names** (off by default). A name ending in a lowercase `s` counts as plural, any other as singular. This is a rule of thumb: `status` counts as plural, and `people` as singular.
- **A prefix** (off by default): every table name starts with the prefix you set, such as `tbl_`.
- **Key, check and index names** (not marked by default; its option below): by default the names PostgreSQL gives them itself, such as `orders_pkey`, `orders_customer_id_fkey`, `orders_email_key`, `orders_total_check` and `orders_created_at_idx` (a number after a clash, `orders_email_key1`, counts too); or your template's, such as `pk_orders_id`; or not checked. A unique index may end in `_key` (a UNIQUE constraint's) or `_idx` (made by CREATE UNIQUE INDEX), and a name of more than 63 bytes is not checked, since PostgreSQL shortens such names its own way.
- **The longest name**: a table or column name longer than the limit you set, in bytes. PostgreSQL itself keeps at most 63.

Tables and partitioned tables are checked, with their columns, keys, checks and indexes; views and other objects are not. A table whose name breaks a rule gets the badge **name**, and its text says which rules: *The name is not snake_case, singular.* A column not in the chosen case gets the mark **name** at the end of its line, its text naming the case: *Not snake_case.*

A table whose keys, checks or indexes are not named by the convention gets a second badge that says which: **pk** (its primary key), **fk** (a foreign key), **idx** (an index, a unique constraint's too) and **check**, together when several are, such as **fk idx**. Its text names each one and the name the convention gives it: *The index ix_created: PostgreSQL's own name for it is orders_created_at_idx.*

The convention's **Letters** (whether a script writes names in lower case or in capitals) is no matter here: the database keeps a name, not the way a script wrote it. The [Naming convention checks](../naming-checks/) extension marks that, as you write.

## Where the marks show

- **On a diagram's cards**, while the diagram's **Show ▸ Lens Marks** is checked: a badge in the card's header, a mark at the end of a column's line, a tint over the card.
- **In a Database Dictionary's preview**, when the dictionary is bound to a connection and its right click's **Lens Marks** is checked: a badge beside an object's comment and in a column's cell.
- **In the Objects tab**, after an object's name, while the tab's menu has **Lens Marks** checked.
- **In Properties**, on the object's page, under **Findings**: every mark on the object and its columns, each with its text and the name of the lens that made it.

Point at a badge or a mark to read its text. In the Objects tab and a dictionary's preview, a mark with no badge (a tint) shows as a dot, ●. The lens runs over every object of the connection; PostgreSQL's own schemas (`pg_catalog`, `information_schema` and the other `pg_` schemas) and the internal schemas of TimescaleDB, Citus and PostGIS are left out. The marks are drawn again when the DDL snapshot or the statistics are refreshed and when you edit a comment. They are drawn on screen only: nothing is written to a file or to the database. To turn the lens off, uncheck it in **Settings ▸ Extensions ▸ Lenses shown**.

## Options

| Option | Default | What it does |
|---|---|---|
| Mark key and index names | `no` | `yes` marks a table whose primary key, foreign keys, checks or indexes are not named as the convention says, with the second badge above. `no` by default, because a database an ORM made names its keys and indexes its own way. |

Set it on the extension's page, in its **Settings** section, or in **Settings ▸ Extensions**, under its lens in **Lenses shown**.

## Your naming convention

The convention is PlumeSQL's own setting, not this extension's: **Settings ▸ Naming**, also shown and set on this extension's page, in its **Settings** section. The Naming convention checks extension, and any other that follows it, reads the same values. It holds in the Global or the Workspace settings, and a team that commits its workspace settings shares it.

Version 1.0.0 had options of its own for the convention (`case`, `tables` and `prefix`). A value set there before is read as the Naming setting until that setting is set in the same scope, so a convention set then keeps holding after the update.

Needs PlumeSQL 0.36.0 or later; an older PlumeSQL keeps version 1.0.0.

## What it reads

Table and column names. The extension runs in PlumeSQL's sandbox: it gets the model as PlumeSQL hands it to every model extension and cannot reach the database, the network or any file.

## Tests

The extension carries its own tests. They run when you edit its file, when you run **PlumeSQL: Run Extension Tests** from the palette, and before an update installs a newer version: a newer version with a failing test is not installed.
