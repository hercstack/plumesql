# Size heatmap

Each table is tinted by its share of the largest (on a logarithmic scale, so a table a hundred times smaller still shows), by its size on disk, its rows or its sequential scans; the tooltip says its number and the largest's.

## Where it shows

PlumeSQL draws its marks where it draws the model: on a diagram's cards (Show ▸ Lens Marks), in a bound Database Dictionary's preview (its right click's Lens Marks), in the object tree after a row's name (its menu's Lens Marks) and on an object's Properties page under Findings. They are drawn, never written into a file. Settings ▸ Extensions ▸ Lenses shown turns the lens off.

## What it reads

The statistics, once they are read (Collect Statistics); before that it marks nothing. It runs in PlumeSQL's sandbox: it reads the model PlumeSQL hands it, and reaches no database, network or file.

## Options

| Option | Default | What it does |
|---|---|---|
| `by` | `bytes` | `bytes`, `rows` or `seqScans`. |

Set them in your settings.json, keyed by the extension and the option:

```json
"editor.refactorOptions": {
  "size-heatmap/by": "bytes"
}
```

## Tests

Its own tests run on the extension's check in the editor, on PlumeSQL: Run Extension Tests and before an update installs a new version.
