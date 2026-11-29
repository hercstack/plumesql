# Documentation coverage

A table or a view with no comment of its own (its tags alone are none) gets a **no comment** badge; every table is tinted by the share of its columns without a comment; a column without one gets **?**.

## Where it shows

PlumeSQL draws its marks where it draws the model: on a diagram's cards (Show ▸ Lens Marks), in a bound Database Dictionary's preview (its right click's Lens Marks), in the object tree after a row's name (its menu's Lens Marks) and on an object's Properties page under Findings. They are drawn, never written into a file. Settings ▸ Extensions ▸ Lenses shown turns the lens off.

## What it reads

Each table's and column's comment. It runs in PlumeSQL's sandbox: it reads the model PlumeSQL hands it, and reaches no database, network or file.

## Options

| Option | Default | What it does |
|---|---|---|
| `columns` | `yes` | `no`: the tables alone. |
| `ignore` | (empty) | Tables to leave out, globs on `schema.name` separated by commas: `audit.*, public.tmp_*`. |

Set them in your settings.json, keyed by the extension and the option:

```json
"editor.refactorOptions": {
  "doc-coverage/columns": "yes"
}
```

## Tests

Its own tests run on the extension's check in the editor, on PlumeSQL: Run Extension Tests and before an update installs a new version.
