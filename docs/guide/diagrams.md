---
outline: [2, 3]
title: "Diagrams"
description: "Draw your tables, views and functions with their relations, add notes and live query cards, trace what depends on what, change tables on the cards, and export to PNG, SVG or Mermaid."
---

# Diagrams

A diagram draws the objects of a database as cards, with a line for each foreign key and each dependency. It is a file in your workspace, so it goes into git with your scripts and your team opens the same one.

A diagram reads the structure PlumeSQL has already read. Opening one does not connect to the database.

![A diagram of a schema: tables in gray, a view in green and functions in violet, with solid lines for foreign keys and dashed lines for dependencies](/media/db-diagram-routines.webp)

## Make a diagram

<TourVideo name="diagrams" />

- In [Objects](./objects), right-click a table, a folder, a schema or the connection and choose **Add to Diagram…**. Pick a diagram you have, or type a name for a new one.
- In the Explorer, right-click a folder and choose **New Diagram**.
- To start with an empty canvas and design tables, choose **Database > New Data Model**. See [Data model](./data-model).

The file ends in `.plumesql-diagram.json`. It holds the names, places and looks of the cards, not your data, and it remembers which connection it is of.

### Add more

Drag objects from the tree onto the canvas, or use **Add to Diagram…** again. On a card, **Add Related Objects** brings the tables joined to it by a foreign key, and **Add Dependency Objects** the views and functions around it. **Reveal in Diagram** in an object's menu finds its card.

One add takes up to 500 objects ([`diagrams.addLimit`](../reference/settings/diagrams)). A partitioned table is one card; its partitions are left out.

## Move around

| Do | How |
|---|---|
| Drag the canvas | The Hand tool (`H`), or hold `Space` |
| Select cards | The Select tool (`V`), drag a box or `Shift`+click |
| Zoom | The wheel, or the zoom buttons |
| See everything | **Fit the Diagram** |
| Find a card | `Cmd+F` / `Ctrl+F` |
| Undo a change | `Cmd+Z` / `Ctrl+Z` |

The **Minimap** in the corner shows where you are.

## Layout

**Layout Method** in the canvas menu arranges all cards, or the selected ones:

| Method | Good for |
|---|---|
| **Tree** | a new diagram; the default |
| **Layered** | tables with long chains of foreign keys |
| **Organic** | many tables with no clear order |
| **Radial** | one table in the middle of the others |
| **Grid** | a list of tables |

Set the direction (**Left to right**, **Top to bottom** and their reverse) and the spacing beside it. **Arrange** aligns and distributes the selection and brings cards to the front. **Lock** (`Cmd+L` / `Ctrl+L`) keeps a card in its place. **Snap to Grid** lines cards up as you drag.

## Lines

A solid line is a foreign key. Its ends say how many rows there can be on each side, in crow's foot marks; the notation can also be arrows, UML or none. A dashed line is a dependency: a view that reads a table, a function that calls another.

Right-click a line for its curve, its end marks and its label. Drag a line to give it corners, and **Clear Waypoints** to straighten it. **Draw Line To…** on a card draws a line of your own, which stays a drawing and changes nothing in the database.

**Show** in the canvas menu switches **Relation Lines** and **Dependency Lines** on and off.

## Notes and shapes

Press `N` or choose **Insert > Note**. A note is Markdown, with task lists you can check. **Attach To…** ties it to a card, so it moves with it. A note can be a speech balloon or another shape, with its own color and font.

**Insert** has the rest: **Text**, **Shape** (a data store, a service, a queue, an actor and more), **Area** to frame a group, and **Entity** for a table that does not exist yet.

### Comments

Cards can show the comments of tables and columns from the database. **Edit Comment…** on a card changes one; it waits in your pending changes as `comment on`. **Show Comment as Note** puts it in a note beside the card, and **Save as Comment** on a note does the reverse.

## Queries on a diagram

A result, a chart or a query can stand on a diagram as a card, beside the tables it is about. Choose **Add to Diagram…** on a result, a chart, a script, a statement or an extension.

- A `select` runs again only when you press **Refresh** (`Cmd+Enter` / `Ctrl+Enter` on the card). It runs read-only, for at most 30 seconds.
- A statement that changes something has **Run…**, which asks each time.
- A card shows up to 100 rows.
- The query is written in a script. **Insert > Query…** opens one, and **Edit Query** on a card goes to its script.

```sql
-- @description Rentals per store this month
select i.store_id, count(*) as rentals
from rental r
join inventory i on i.inventory_id = r.inventory_id
where r.rental_date >= date_trunc('month', now())
group by i.store_id;
```

## Trace

Trace answers "what is connected to this?". Select a card and press `T`: the cards it is connected to stay bright and the others fade. `Shift+T` hides the others. `Escape` ends it.

![Tracing the film table: its related tables and their lines stay bright, the rest of the diagram is faded](/media/db-diagram-trace.webp)

**Options** on the bar at the top choose what to follow (relations, dependencies or both), the direction and how far: one step, two, or the whole chain. The bar also says how many connected objects are not on the diagram, and adds them.

## Change tables on the diagram

Double-click a card, or press `Enter`, to edit its columns in place. **+ Add column** adds one, **+ Reference** adds a column with its foreign key. To draw a foreign key, drag the arrow of a column to another table. That table needs a primary key of one column, or a unique column.

![A card in editing: a new column total is being written, with Add column and Reference below](/media/db-card-edit.webp)

Nothing runs. Each change waits in the pending changes, the card says **Pending**, and **Review Changes** shows the script. **Edit Table** opens the whole form. See [Table design](./table-design).

## When the database changes

**Refresh** in the toolbar reads the database again. Cards that changed are marked. **Accept Changes** takes the new state, and **Remove Missing from Diagram** drops the cards of objects that are gone. A table renamed through PlumeSQL's own changes is renamed on your diagrams too.

## Lenses, tags and styles

A **lens** is an extension that marks cards by a rule. For example [Missing primary key](https://plumesql.com/extensions/missing-primary-key/) marks tables with no primary key, [Foreign keys without an index](https://plumesql.com/extensions/unindexed-foreign-keys/) marks columns, and [Size heatmap](https://plumesql.com/extensions/size-heatmap/) tints tables by their size. **Show > Lens Marks** switches them all.

**Tags** written at the end of a comment, such as `@owner: payments`, show as chips on the card. **Select By** selects cards, and the find box finds them by tag. See [tags](./dictionary#tags).

**Styles** change how a diagram looks as a whole. [Blueprint](https://plumesql.com/extensions/diagram-blueprint/), [Whiteboard](https://plumesql.com/extensions/diagram-whiteboard/), [Print](https://plumesql.com/extensions/diagram-print/) and [Overview](https://plumesql.com/extensions/diagram-overview/) are extensions. The look of one card, a kind or the whole diagram is in the **Properties** tab, with a hand-drawn **Sketch** style.

## Copy and export

| Do | How |
|---|---|
| Copy the picture | **Copy Diagram** or **Copy Selection** |
| Copy in another form | **Copy As**: PNG, SVG or Mermaid |
| Save a file | **Save Diagram…** in the desktop app: PNG, SVG or Mermaid (`.mmd`) |
| Export as DBML or PlantUML | **Export as**, with the extensions [DBML export](https://plumesql.com/extensions/dbml-export/) and [PlantUML export](https://plumesql.com/extensions/plantuml-export/) |

Mermaid text in a Markdown file is drawn by GitHub.

## From the Console

A diagram in front is `diagram` in the [Console](../reference/console), and `diagram.new` makes one:

```js
diagram.new("shop", db.shop)
diagram.layout()
diagram.mermaid
```

## Settings

| Setting | Default | What it does |
|---|---|---|
| `diagrams.layout` | `tree` | How a new diagram is arranged |
| `diagrams.notation` | `crowsfoot` | The marks at a line's ends: `crowsfoot`, `arrow`, `uml` or `none` |
| `diagrams.lines` | `routed` | How lines run: `routed`, `step`, `smooth` or `straight` |
| `diagrams.traceDepth` | `1` | How far a trace goes |
| `diagrams.addLimit` | `500` | The most objects one add takes |
| `diagrams.queryTimeout` | `30` | Seconds a query card may run |
| `diagrams.copyFormat` | `png` | What **Copy Diagram** copies |
| `diagrams.style` | none | The style file of your diagrams |

All of them are in [Diagrams settings](../reference/settings/diagrams).

## Related

- [Data model](./data-model) - design tables on a diagram, Mermaid import
- [Table design](./table-design) - the form, and the script the changes make
- [Database Dictionary](./dictionary) - the same knowledge as a document
- [Objects](./objects) - the tree that diagrams are made from
- [Diagrams settings](../reference/settings/diagrams) - every setting
