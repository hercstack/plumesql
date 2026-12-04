# Owners

Shows which team owns each object. End an object's comment with a line `@owner: payments`, and the object carries a badge **payments**, each team in its own colour.

![The shop schema's diagram: customers carries an amber sales badge, orders a green payments badge, products a blue catalog badge. The pointer rests on the sales badge, whose tooltip reads Owners: Owned by sales; then customers is chosen and Properties shows it under Findings](media/owners.webp)

The shop's diagram with this lens on: `customers` belongs to sales, `orders` to payments, `products` to catalog. (The small chip under each card's comment is how PlumeSQL shows any tag; the badge in the card's header is this lens.) Pointing at a mark shows its text; choosing the card shows every mark on it under **Findings** in Properties.

## What it marks

- **Every object whose comment carries the tag**: tables, views, functions, procedures and types alike. The badge is the tag's value, and its text is *Owned by* and the team.
- **The colours.** The teams are sorted by name, and the colours are given in that order: the theme's accent, green, amber, violet, red and muted, then again from accent for a seventh team. A team gets the same colour on every surface. A new team can move the colours of the teams sorted after it; the `colors` option fixes a team's colour.

Say who owns a table in its comment, as the last line:

```sql
comment on table shop.orders is 'An order as the shop takes it.

@owner: payments';
```

## Where the marks show

- **On a diagram's cards**, while the diagram's **Show ▸ Lens Marks** is checked: a badge in the card's header, a mark at the end of a column's line, a tint over the card.
- **In a Database Dictionary's preview**, when the dictionary is bound to a connection and its right click's **Lens Marks** is checked: a badge beside an object's comment and in a column's cell.
- **In the Objects tab**, after an object's name, while the tab's menu has **Lens Marks** checked.
- **In Properties**, on the object's page, under **Findings**: every mark on the object and its columns, each with its text and the name of the lens that made it.

Point at a badge or a mark to read its text. In the Objects tab and a dictionary's preview, a mark with no badge (a tint) shows as a dot, ●. The lens runs over every object of the connection; PostgreSQL's own schemas (`pg_catalog`, `information_schema` and the other `pg_` schemas) and the internal schemas of TimescaleDB, Citus and PostGIS are left out. The marks are drawn again when the DDL snapshot or the statistics are refreshed and when you edit a comment. They are drawn on screen only: nothing is written to a file or to the database. To turn the lens off, uncheck it in **Settings ▸ Extensions ▸ Lenses shown**.

## Options

| Option | Default | What it does |
|---|---|---|
| `tag` | `owner` | The tag that names the owner, without the `@`: `team` reads `@team: payments`. |
| `colors` | empty | Fixed colours, as `team=colour` pairs separated by commas: `payments=green, sales=amber`. A colour is `accent`, `green`, `amber`, `violet`, `red` or `muted`. Write a team exactly as in its tags, in the same case. |

Set the options on the extension's page, in its **Settings** section (click the extension in the Extensions side tab), or in **Settings ▸ Extensions**, under its lens in **Lenses shown**. Both set the same value, in the Global or the Workspace settings. In settings.json the options are kept under the extension's id and the option's name:

```json
"editor.refactorOptions": {
  "owners/tag": "owner"
}
```

## What it reads

The tags of each object's comment. The extension runs in PlumeSQL's sandbox: it gets the model as PlumeSQL hands it to every model extension and cannot reach the database, the network or any file.

## Tests

The extension carries its own tests. They run when you edit its file, when you run **PlumeSQL: Run Extension Tests** from the palette, and before an update installs a newer version: a newer version with a failing test is not installed.
