# Size heatmap

Tints each table by its size on disk, so the tables that take the most space stand out. By default the size is the table's total size on disk, its indexes and TOAST included, and the tint is red. The `by` option can measure the estimated row count or the number of sequential scans instead, and the `color` option chooses another color, or a scale that goes from green through amber to red.

![The shop schema's diagram, each card tinted red by its size on disk: OrderItems the darkest, audit_log the faintest. OrderItems is chosen, and Properties says under Findings 3.0 MB, the largest](media/size-heatmap.webp)

The shop's diagram with this lens on, measuring size on disk: `OrderItems` takes the most space and `audit_log` the least. A tint has no tooltip on a card: choosing the card shows its number under **Findings** in Properties.

## What it measures

| `by` | The number | Where PostgreSQL keeps it |
|---|---|---|
| `bytes` (default) | The size on disk: the table, its indexes and its TOAST | `pg_total_relation_size` |
| `rows` | The estimated number of rows, as of the last ANALYZE or VACUUM (autovacuum's included) | `pg_class.reltuples` |
| `seqScans` | How many times the table was read from start to end, since the statistics were last reset | `pg_stat_all_tables.seq_scan` |

A partitioned table's size and rows are the sum of its partitions. A table that was never analyzed has no row estimate. A table whose number is zero, or missing, is not tinted.

## How dark

The scale runs from the smallest number to the largest among all the tables and materialized views of the database, not only the ones on the diagram. The largest gets the full colour and the smallest a tenth of it. The tables in between are placed on a logarithmic scale, so a table of 1 MB, halfway between 1 kB and 1 GB in powers of ten, gets a tint halfway between the smallest's and the largest's. On a linear scale only the largest tables would show.

With `color` set to `scale`, the color itself says where a table stands: green for the lower part of that scale (below four tenths of the way from the smallest to the largest), amber for the middle (below seven tenths) and red for the top. The tint then runs from 0.46 for the smallest to full for the largest, so a green mark is still seen as green.

The text gives the table's number and the largest, for example *2.1 MB, the largest is 6.3 MB.* Sizes are in kB below 1 MB and in MB or GB above, counted in 1024s.

## What it marks

Every object the statistics give a number above zero, which means tables, partitioned tables and materialized views. On a diagram its card is tinted in the lens's color; in the Objects tab and a dictionary's preview it gets a mark after its name: a dot, ●, in that color, and in the Objects tab from PlumeSQL 0.35.0 a small square that is filled as strongly as the tint. Its number is the mark's tooltip and its line under **Findings** in Properties (a card's tint has no tooltip). Views have no size and no row estimate, so they are never marked.

Until the statistics have been collected, the lens marks nothing. The statistics are what the Objects tab shows beside each table. PlumeSQL collects them when the Objects tab shows the connection and again when they are older than an hour (the setting **Recollect statistics when older than**); **Refresh All Statistics** in the Objects tab's menu collects them at once.

## Where the marks show

- **On a diagram's cards**, while the diagram's **Show ▸ Lens Marks** is checked: a badge in the card's header, a mark at the end of a column's line, a tint over the card.
- **In a Database Dictionary's preview**, when the dictionary is bound to a connection and its right click's **Lens Marks** is checked: a badge beside an object's comment and in a column's cell.
- **In the Objects tab**, after an object's name, while the tab's menu has **Lens Marks** checked.
- **In Properties**, on the object's page, under **Findings**: every mark on the object and its columns, each with its text and the name of the lens that made it.

Point at a badge or a mark to read its text. In the Objects tab and a dictionary's preview, a mark with no badge (a tint) shows as a dot, ●. The lens runs over every object of the connection; PostgreSQL's own schemas (`pg_catalog`, `information_schema` and the other `pg_` schemas) and the internal schemas of TimescaleDB, Citus and PostGIS are left out. The marks are drawn again when the DDL snapshot or the statistics are refreshed and when you edit a comment. They are drawn on screen only: nothing is written to a file or to the database. To turn the lens off, uncheck it in **Settings ▸ Extensions ▸ Lenses shown**.

## Options

| Option | Default | What it does |
|---|---|---|
| `by` | `bytes` | What the heat measures: `bytes`, `rows` or `seqScans`, as in the table above. |
| `color` | `red` | The color of the tint: `red`, `amber`, `green`, `violet` or `accent` (the theme's accent color) for one color in the heat's strength, or `scale` for green, amber and red by the table's place on the scale. |

Set the options on the extension's page, in its **Settings** section (click the extension in the Extensions side tab), or in **Settings ▸ Extensions**, under its lens in **Lenses shown**. Both set the same value, in the Global or the Workspace settings. In settings.json the options are kept under the extension's id and the option's name:

```json
"editor.refactorOptions": {
  "size-heatmap/by": "bytes",
  "size-heatmap/color": "scale"
}
```

## What it reads

The statistics: each table's size on disk, estimated row count and sequential scans. The extension runs in PlumeSQL's sandbox: it gets the model as PlumeSQL hands it to every model extension and cannot reach the database, the network or any file.

## Tests

The extension carries its own tests. They run when you edit its file, when you run **PlumeSQL: Run Extension Tests** from the palette, and before an update installs a newer version: a newer version with a failing test is not installed.
