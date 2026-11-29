# Naming conventions

A table whose name breaks the convention gets an amber **name** badge, its tooltip saying how; a column, a mark at its line.

## Where it shows

PlumeSQL draws its marks where it draws the model: on a diagram's cards (Show ▸ Lens Marks), in a bound Database Dictionary's preview (its right click's Lens Marks), in the object tree after a row's name (its menu's Lens Marks) and on an object's Properties page under Findings. They are drawn, never written into a file. Settings ▸ Extensions ▸ Lenses shown turns the lens off.

## What it reads

Table and column names. It runs in PlumeSQL's sandbox: it reads the model PlumeSQL hands it, and reaches no database, network or file.

## Options

| Option | Default | What it does |
|---|---|---|
| `case` | `snake_case` | `snake_case` (lowercase letters, digits and underscores, which need no quotes) or `any`. |
| `tables` | `any` | `plural`, `singular` or `any`: read by the last letter, an `s`, a rule of thumb (`status` reads plural). |
| `prefix` | (empty) | A prefix every table name carries, `tbl_`; empty for none. |

Set them in your settings.json, keyed by the extension and the option:

```json
"editor.refactorOptions": {
  "naming-conventions/case": "snake_case"
}
```

## Tests

Its own tests run on the extension's check in the editor, on PlumeSQL: Run Extension Tests and before an update installs a new version.
