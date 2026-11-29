# Owners

Shows who owns what. End a table's comment with the team that owns it, `@owner: payments`, and the table wears a badge of that name, one colour per team, the same on every surface.

![The shop schema's diagram: customers carries an amber sales badge, orders a green payments badge, products a blue catalog badge; OrderItems and audit_log have no owner tag and carry none](media/diagram.webp)

The shop's diagram with this lens on: `customers` belongs to sales, `orders` to payments, `products` to catalog. (The small chip under each comment is PlumeSQL's own way of showing a tag; the badge in the header is this lens.)

## What it marks

- Each object whose comment carries the tag: a badge with the team's name in the team's colour, its tooltip saying *Owned by* the team.
- The colours go to the teams in the order of their names, from accent, green, amber, violet, red and muted, unless `colors` sets them.

To say who owns a table:

```sql
comment on table shop.orders is 'An order as the shop takes it.

@owner: payments';
```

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
| `tag` | `owner` | The tag that names the owner, without its `@`. |
| `colors` | (empty) | Your own colours, `team=colour` pairs separated by commas: `payments=green, sales=amber`. A colour is accent, green, amber, violet, red or muted. |

Set them in your settings.json, each keyed by the extension and the option:

```json
"editor.refactorOptions": {
  "owners/tag": "owner"
}
```

## What it reads

Each object's comment's tags. It runs in PlumeSQL's sandbox and reads only the model PlumeSQL hands it: no database, no network, no file.

## Tests

Its own tests run when its file is checked in the editor, on **PlumeSQL: Run Extension Tests**, and before an update installs a newer version, which a failing test keeps out.
