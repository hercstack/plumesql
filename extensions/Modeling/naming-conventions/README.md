# Naming conventions

Puts an amber **name** mark on table and column names that break the naming convention set in its options. By default it checks one thing: that names are snake_case. A team whose ORM names tables and columns in camelCase or PascalCase chooses that case instead.

![The shop schema's diagram: OrderItems carries an amber name badge, and its productId and unitPrice columns a name mark. The pointer rests on productId's mark, whose tooltip reads Naming conventions: Not snake_case; then OrderItems is chosen and Properties lists the three under Findings](media/naming-conventions.webp)

The shop's diagram with this lens on, with its default options: `OrderItems`, `productId` and `unitPrice` are not snake_case. Pointing at a mark shows its text; choosing the card shows every mark on it under **Findings** in Properties.

## What it checks

- **The case** of table and column names, one of:
  - **snake_case** (the default): lowercase letters, digits and underscores, starting with a letter or an underscore, such as `order_items`. Such names need no double quotes in SQL, unless they are a keyword. A name with a capital letter, such as `OrderItems`, must be written `"OrderItems"` in every query, which is why snake_case is PostgreSQL's usual convention.
  - **camelCase**: a lowercase letter, then letters and digits, no underscores, such as `orderItems`.
  - **PascalCase**: a capital letter, then letters and digits, no underscores, such as `OrderItems`.

  A name of one lowercase word, such as `id`, is both snake_case and camelCase.
- **Singular or plural table names** (off by default). A name ending in a lowercase `s` counts as plural, any other as singular. This is a rule of thumb: `status` counts as plural, and `people` as singular.
- **A prefix** (off by default): every table name starts with the prefix you set, such as `tbl_`, in the same case.

Tables and partitioned tables are checked, with their columns; views and other objects are not. A table that breaks a rule gets the badge **name**, and its text says which rules: *The name is not snake_case, singular.* A column not in the chosen case gets the mark **name** at the end of its line, its text naming the case: *Not snake_case.*

## Where the marks show

- **On a diagram's cards**, while the diagram's **Show ▸ Lens Marks** is checked: a badge in the card's header, a mark at the end of a column's line, a tint over the card.
- **In a Database Dictionary's preview**, when the dictionary is bound to a connection and its right click's **Lens Marks** is checked: a badge beside an object's comment and in a column's cell.
- **In the Objects tab**, after an object's name, while the tab's menu has **Lens Marks** checked.
- **In Properties**, on the object's page, under **Findings**: every mark on the object and its columns, each with its text and the name of the lens that made it.

Point at a badge or a mark to read its text. In the Objects tab and a dictionary's preview, a mark with no badge (a tint) shows as a dot, ●. The lens runs over every object of the connection; PostgreSQL's own schemas (`pg_catalog`, `information_schema` and the other `pg_` schemas) and the internal schemas of TimescaleDB, Citus and PostGIS are left out. The marks are drawn again when the DDL snapshot or the statistics are refreshed and when you edit a comment. They are drawn on screen only: nothing is written to a file or to the database. To turn the lens off, uncheck it in **Settings ▸ Extensions ▸ Lenses shown**.

## Options

| Option | Default | What it does |
|---|---|---|
| `case` | `snake_case` | The case table and column names are checked against: `snake_case`, `camelCase` or `PascalCase`; `any` checks neither. |
| `tables` | `any` | `plural` or `singular` checks the number of table names; `any` does not. |
| `prefix` | empty | The prefix every table name must start with; empty checks none. |

Set the options on the extension's page, in its **Settings** section (click the extension in the Extensions side tab), or in **Settings ▸ Extensions**, under its lens in **Lenses shown**. Both set the same value, in the Global or the Workspace settings. In settings.json the options are kept under the extension's id and the option's name:

```json
"editor.refactorOptions": {
  "naming-conventions/case": "snake_case"
}
```

## What it reads

Table and column names. The extension runs in PlumeSQL's sandbox: it gets the model as PlumeSQL hands it to every model extension and cannot reach the database, the network or any file.

## Tests

The extension carries its own tests. They run when you edit its file, when you run **PlumeSQL: Run Extension Tests** from the palette, and before an update installs a newer version: a newer version with a failing test is not installed.
