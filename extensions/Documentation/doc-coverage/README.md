# Documentation coverage

Marks what has no comment: a table or a view without one, and each column without one. A comment is what the next person, and every tool that reads the database, learns a table or a column by.

![The shop schema's diagram: OrderItems and audit_log carry a no comment badge; every column without a comment carries a ? mark, and the commented ones (customers.id, customers.email, orders.id, orders.total, products.name) carry none](media/diagram.webp)

The shop's diagram with this lens on: `OrderItems` and `audit_log` have no comment of their own, and every column without one is marked.

## What it marks

- A table, a partitioned table, a view or a materialized view without a comment: **no comment**, its tooltip saying how many of its columns have none. A comment that holds only tags (`@owner: sales`) counts as none.
- Every table and view tinted by the share of its columns without a comment; its line under Findings in Properties says how many.
- Unless `columns` is `no`, each column without a comment: **?**.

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
| `columns` | `yes` | `no`: mark the tables and views alone. |
| `ignore` | (empty) | Tables to leave out, globs on `schema.name` separated by commas: `audit.*, public.tmp_*`. |

Set them in your settings.json, each keyed by the extension and the option:

```json
"editor.refactorOptions": {
  "doc-coverage/columns": "yes"
}
```

## What it reads

Each table's, view's and column's comment. It runs in PlumeSQL's sandbox and reads only the model PlumeSQL hands it: no database, no network, no file.

## Tests

Its own tests run when its file is checked in the editor, on **PlumeSQL: Run Extension Tests**, and before an update installs a newer version, which a failing test keeps out.
