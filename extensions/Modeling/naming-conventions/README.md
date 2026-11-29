# Naming conventions

Marks the table and column names that break your convention: names that are not snake_case, table names in the wrong number, a missing prefix.

![The shop schema's diagram: OrderItems carries an amber name badge, and its productId and unitPrice columns an amber name mark; every other name is snake_case](media/diagram.webp)

The shop's diagram with this lens on, as it comes: `OrderItems`, `productId` and `unitPrice` are not snake_case.

## What it marks

- A table whose name breaks the convention: **name**, its tooltip saying how (*The name is not snake_case, singular.*).
- With `case` at `snake_case`, a column whose name is not: **name** at the end of its line.

snake_case is lowercase letters, digits and underscores, starting with a letter or an underscore: the names PostgreSQL needs no quotes for, its keywords aside. The number of a table name is read from its last letter, an `s` reading plural: a rule of thumb, so `status` reads plural and `people` singular.

## Where it shows

A lens's marks show wherever PlumeSQL draws the model, each surface with its own switch:

- on a diagram's cards: a badge in the header, a mark at the end of a column's line, a tint over the card (the diagram's **Show ▸ Lens Marks**);
- in a Database Dictionary's preview, beside an object's comment and in a column's cell, once the dictionary is bound to a connection (its right click's **Lens Marks**);
- in the object tree, after a row's name (its menu's **Lens Marks**);
- on an object's Properties page, under **Findings**, each mark with its lens's name.

Hover a mark for what it says. The marks are drawn, never written into a file or the database. **Settings ▸ Extensions ▸ Lenses shown** turns the lens off.

## Options

| Option | Default | What it does |
|---|---|---|
| `case` | `snake_case` | `snake_case`, or `any` to leave the case alone. |
| `tables` | `any` | `plural`, `singular`, or `any` to leave the number alone. |
| `prefix` | (empty) | A prefix every table name carries, `tbl_`; empty for none. |

Set them in your settings.json, each keyed by the extension and the option:

```json
"editor.refactorOptions": {
  "naming-conventions/case": "snake_case"
}
```

## What it reads

Table and column names. It runs in PlumeSQL's sandbox and reads only the model PlumeSQL hands it: no database, no network, no file.

## Tests

Its own tests run when its file is checked in the editor, on **PlumeSQL: Run Extension Tests**, and before an update installs a newer version, which a failing test keeps out.
