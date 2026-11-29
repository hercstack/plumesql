# Foreign key without an index

A foreign key's first column gets an amber **no index** mark when no index of its table starts with the foreign key's columns. When a row of the referenced table is deleted, or its key changes, PostgreSQL looks for the rows that reference it; without such an index that look reads the whole table, once for every row deleted.

## Where it shows

PlumeSQL draws its marks where it draws the model: on a diagram's cards (Show ▸ Lens Marks), in a bound Database Dictionary's preview (its right click's Lens Marks), in the object tree after a row's name (its menu's Lens Marks) and on an object's Properties page under Findings. They are drawn, never written into a file. Settings ▸ Extensions ▸ Lenses shown turns the lens off.

## What it reads

Each table's foreign keys and indexes, and its row estimate when the statistics are read. It runs in PlumeSQL's sandbox: it reads the model PlumeSQL hands it, and reaches no database, network or file.

## Options

| Option | Default | What it does |
|---|---|---|
| `minRows` | `0` | Leave out a table the statistics count fewer rows in (read once the statistics are collected); 0 marks every table. |

Set them in your settings.json, keyed by the extension and the option:

```json
"editor.refactorOptions": {
  "unindexed-foreign-keys/minRows": 0
}
```

## Tests

Its own tests run on the extension's check in the editor, on PlumeSQL: Run Extension Tests and before an update installs a new version.
