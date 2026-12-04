# Documentation coverage

Marks the tables, views and columns that have no comment, and tints each table and view grey by the share of its columns without one. A comment (`COMMENT ON`) is where the database says what a table holds and what a column means, to the next person and to every tool that reads it.

![The shop schema's diagram: OrderItems and audit_log carry a no comment badge, and every column without a comment a ? mark. The pointer rests on a mark; then customers is chosen and Properties says under Findings that 4 of its 6 columns have no comment, and names them](media/doc-coverage.webp)

The shop's diagram with this lens on: `OrderItems` and `audit_log` have no comment, and every column without one carries a **?**. Pointing at a mark shows its text; choosing the card shows every mark on it under **Findings** in Properties.

## What it marks

- **A table or a view without a comment.** Tables, partitioned tables, views and materialized views are checked; foreign tables are not. A comment that holds only tag lines (`@owner: sales`) counts as no comment. The badge is **no comment**, and its text says how many of the columns have no comment either.
- **The share of undocumented columns** as a grey tint over the card, from none when every column has a comment to full when none has; in the Objects tab and a dictionary's preview, a table or view that has a comment but some columns without one gets a grey dot, ●, saying how many. A table or a view that has a comment and every column commented gets no mark at all.
- **Each column without a comment**: **?**, unless `columns` is `no`.

## Where the marks show

- **On a diagram's cards**, while the diagram's **Show ▸ Lens Marks** is checked: a badge in the card's header, a mark at the end of a column's line, a tint over the card.
- **In a Database Dictionary's preview**, when the dictionary is bound to a connection and its right click's **Lens Marks** is checked: a badge beside an object's comment and in a column's cell.
- **In the Objects tab**, after an object's name, while the tab's menu has **Lens Marks** checked.
- **In Properties**, on the object's page, under **Findings**: every mark on the object and its columns, each with its text and the name of the lens that made it.

Point at a badge or a mark to read its text. In the Objects tab and a dictionary's preview, a mark with no badge (a tint) shows as a dot, ●. The lens runs over every object of the connection; PostgreSQL's own schemas (`pg_catalog`, `information_schema` and the other `pg_` schemas) and the internal schemas of TimescaleDB, Citus and PostGIS are left out. The marks are drawn again when the DDL snapshot or the statistics are refreshed and when you edit a comment. They are drawn on screen only: nothing is written to a file or to the database. To turn the lens off, uncheck it in **Settings ▸ Extensions ▸ Lenses shown**.

## Options

| Option | Default | What it does |
|---|---|---|
| `columns` | `yes` | `no` leaves the columns unmarked; tables and views are still marked and tinted. |
| `ignore` | empty | Tables and views to leave out, as patterns on `schema.name` separated by commas: `*` matches any run of characters and `?` one character, and the pattern must match the whole name, in the same case. Example: `audit.*, public.tmp_*`. |

Set the options on the extension's page, in its **Settings** section (click the extension in the Extensions side tab), or in **Settings ▸ Extensions**, under its lens in **Lenses shown**. Both set the same value, in the Global or the Workspace settings. In settings.json the options are kept under the extension's id and the option's name:

```json
"editor.refactorOptions": {
  "doc-coverage/columns": "yes"
}
```

## What it reads

The comments of tables, views and columns. The extension runs in PlumeSQL's sandbox: it gets the model as PlumeSQL hands it to every model extension and cannot reach the database, the network or any file.

## Tests

The extension carries its own tests. They run when you edit its file, when you run **PlumeSQL: Run Extension Tests** from the palette, and before an update installs a newer version: a newer version with a failing test is not installed.
