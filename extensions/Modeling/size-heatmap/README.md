# Size heatmap

Tints each table by where it stands between the smallest and the largest, so the tables that hold the data stand out on a diagram at a glance.

![The shop schema's diagram, each card tinted red: OrderItems, the largest, the most; orders and customers less; products lighter; audit_log, empty, faint](media/diagram.webp)

The shop's diagram with this lens on, by size on disk: `OrderItems` is the largest and the reddest, `audit_log` the smallest and the faintest.

## What it marks

- Each table the statistics have a number for: a red tint, full on the largest and faint on the smallest, on a logarithmic scale between them (a table a hundred times smaller than the largest still shows). Its tooltip, and its line under Findings, say its number and the largest's: *2.1 MB, the largest is 6.3 MB.*
- Nothing until the statistics are read. The object tree reads them when it shows the connection; its **Refresh All Statistics** collects them again.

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
| `by` | `bytes` | `bytes` (size on disk, indexes and TOAST included), `rows` (the estimated row count) or `seqScans` (sequential scans since the statistics were last reset). |

Set them in your settings.json, each keyed by the extension and the option:

```json
"editor.refactorOptions": {
  "size-heatmap/by": "bytes"
}
```

## What it reads

The statistics: each table's size, row estimate and sequential scans. It runs in PlumeSQL's sandbox and reads only the model PlumeSQL hands it: no database, no network, no file.

## Tests

Its own tests run when its file is checked in the editor, on **PlumeSQL: Run Extension Tests**, and before an update installs a newer version, which a failing test keeps out.
