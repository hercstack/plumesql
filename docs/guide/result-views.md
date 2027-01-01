---
outline: [2, 3]
title: "Result Views"
description: "Show a query result as a chart, a map, a 3D scene or a pivot with free extensions, set it up from a comment above the query, and copy it as a picture."
---

# Result Views

An extension can draw a result: a bar chart, a map, a pivot table, a 3D scene. The view stands in a tab beside the grid, or in place of it, and reads the rows the query returned. All extensions are free.

## Your first chart

<TourVideo name="extensions" />

1. Open the **Extensions** tab, find [Bar chart](https://plumesql.com/extensions/bar-chart/) and install it.
2. Write a query with its name above it:

```sql
-- @extension bar-chart open
-- @inputs label=category, value=revenue
select c.name as category, sum(p.amount) as revenue
from payment p
join rental r using (rental_id)
join inventory i using (inventory_id)
join film_category fc using (film_id)
join category c using (category_id)
group by c.name
order by revenue desc;
```

3. Run it. The result opens on the chart, and the grid is one tab away.

To psql these two lines are ordinary comments, so the script still runs there.

## Some of what there is

<TourVideo name="flythrough-3d" />

| For | Extensions |
|---|---|
| Charts | [Bar chart](https://plumesql.com/extensions/bar-chart/), [Vega-Lite](https://plumesql.com/extensions/vega-lite/), [ECharts](https://plumesql.com/extensions/echarts/), [uPlot](https://plumesql.com/extensions/uplot/) |
| Maps | [PostGIS map](https://plumesql.com/extensions/postgis-map/), [World map](https://plumesql.com/extensions/world-map/) |
| 3D | [Flythrough 3D](https://plumesql.com/extensions/flythrough-3d/), [City 3D](https://plumesql.com/extensions/city-3d/), [Scatter 3D](https://plumesql.com/extensions/scatter-3d/) |
| Another table | [Pivot](https://plumesql.com/extensions/pivot/), [Transpose](https://plumesql.com/extensions/transpose/), [Unpivot](https://plumesql.com/extensions/unpivot/) |
| Graphs and flows | [Network graph](https://plumesql.com/extensions/network-graph/), [Sankey](https://plumesql.com/extensions/sankey/), [Tree](https://plumesql.com/extensions/tree/) |
| Plans | [Explain plan](https://plumesql.com/extensions/explain-plan/), see [Query Plans](./query-plans) |

The whole list is at [plumesql.com/extensions](https://plumesql.com/extensions/).

## Add a view without writing the comment

Right-click the grid and choose **Extensions**, then **Add Extension…**. Pick the extension and where it applies: this result once, this query, the whole file, or everywhere. For a query or a file, PlumeSQL writes the `-- @extension` line for you.

When a result has an extension, **⧉ Extensions** with their number shows at the right end of its tabs.

![A result with a Bars tab, and the Extensions menu open with Bar chart and Yes and No](/media/results-result-extensions.webp)

For each extension the menu says why it applies, how its view shows, and has an item to take it off, such as **Remove from This Query**.

## Choose how it opens

**Show** in the same menu, or a word at the end of the line:

| In the menu | In the script | What you see |
|---|---|---|
| **In Its Own Tab (default)** | no word | The grid first, the view in a tab |
| **First, Before the Grid** | `open` | The view first, the grid in a tab |
| **Beside the Grid** | `beside` | Both, side by side |
| **Instead of the Grid** | `only` | The view alone |

In a script with several queries each one draws its own view in its own result, one under another, so a script can be a whole page of charts: see the [dashboard of charts](./script-application-charts#dashboard-of-charts). The button with the bars in the result's header switches between the view, the rows and both.

`as` gives the tab a name of your own:

```sql
-- @extension vega-lite as "Revenue by day" open
```

The line above a query is for that query. At the top of the file, with an empty line under it, it is for every query of the file. More in [`@extension`](../annotations/extension).

## Give the view its inputs

Most views have inputs: which column is the value, how many bars, which colors. When one that it needs is missing, a form asks for it. **Configure View…** in the view's menu opens the form again.

In the form:

- **Save in the script** writes the answers as an `-- @inputs` line above the query.
- **Next time** decides whether the form comes back: when something is missing, always, or never.
- **Reset** shows the view's own defaults.

By hand, the line is a list of names and values:

```sql
-- @extension vega-lite open
-- @inputs mark=line, x=day, y=revenue
select payment_date::date as day, sum(amount) as revenue
from payment
group by 1
order by 1;
```

The names of the inputs are on each extension's page, and in the tooltip of each label in the form. Text with a comma or an equals sign goes in single quotes, as in SQL. More in [`@inputs`](../annotations/inputs), [`@ask`](../annotations/ask) and [`@noask`](../annotations/noask).

## Use one view's table in another

Some views make a table instead of a drawing: a pivot, a transpose, a group by. Another extension can read that table. Join them with `|`:

```sql
-- @extension pivot | echarts open
-- @inputs pivot: rows=month, cols=store, value=amount, agg=sum, order='as seen'
select to_char(p.payment_date, 'YYYY-MM') as month,
       'store ' || s.store_id as store,
       p.amount
from payment p
join staff s using (staff_id)
order by month;
```

The query gives the rows, the pivot makes a column for each store, and the chart draws those columns. A name and a colon at the start of `@inputs` say which extension the values are for. The chart has no line here, so its form asks: choose `month` for the X axis and the stores for the series.

- Up to four extensions in one line.
- Every one except the last has to make a table.
- The opening word and `as` belong to the last one.

From the menu of a table view, **Apply Extension…** does the same, for this result only or written into the script.

## Work with a view

The view's header and its right-click menu have:

| Item | What it does |
|---|---|
| **Configure View…** | Its inputs |
| **Reload View** | Draws it again |
| **Copy as Image** | A PNG on the clipboard. The camera in the header does the same |
| **Copy as SVG** | The drawing as SVG text, when the view draws with SVG |
| **Open in Tab** | The view in a tab of its own |
| **Add to Diagram…** | The view as a card on a [diagram](./diagrams). For a `select` only |
| **Open Source** | The code of the extension |
| **Keep Size on Resize** | Scrolls instead of drawing again when the pane changes size |

Many views have buttons of their own there too, for example to copy the numbers.

A view of a table (a pivot, for example) is a grid like any other: copy, save, columns.

### Keep it up to date

[`-- @refresh 5s`](../annotations/refresh) runs an extension's query again on a timer, and its chart follows. In a script, run the query again: the open view draws the new rows.

### In a report

A query that opens on a chart becomes a picture in a [report](./reports).

## Libraries and hosts

A view runs apart from the app and has no network access of its own. Many charts use a library, such as Vega or ECharts, which PlumeSQL downloads once and keeps, so it works offline later.

It downloads only from hosts you allow. The extension's page has a button for it, and so does the error in the Console. The list is [`extensions.remoteScriptHosts`](../reference/settings/extensions#extensions-remotescripthosts), and it is empty at first. **Bar chart** needs no library.

PlumeSQL asks these hosts only for the library files. Your rows are not sent to them.

The background of a map comes from a second list, [`extensions.mapTileHosts`](../reference/settings/extensions#extensions-maptilehosts), also empty at first. PlumeSQL fetches the map for the view, so that host learns which area you look at. Without a host, the map draws your rows on a plain background.

## Limits

- A view gets up to 2,000 rows ([`extensions.viewRowCap`](../reference/settings/extensions#extensions-viewrowcap)). Some read all rows of the result, page by page; their pages say so. For a clear chart, group in SQL first.
- A table that a view makes shows up to 100,000 rows.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`extensions.viewRowCap`](../reference/settings/extensions#extensions-viewrowcap) | `2000` | Rows a view receives |
| [`extensions.viewResize`](../reference/settings/extensions#extensions-viewresize) | `redraw` | Draw again, or keep the size |
| [`extensions.remoteScriptHosts`](../reference/settings/extensions#extensions-remotescripthosts) | empty | Hosts that libraries can come from |

## Related

- [Extensions](./extensions) - find, install and trust them
- [`@extension`](../annotations/extension) - the line in full
- [`@inputs`](../annotations/inputs) - the values in full
- [Writing Result Views](./writing-result-views) - make your own
- [Reports](./reports) - charts in a document
