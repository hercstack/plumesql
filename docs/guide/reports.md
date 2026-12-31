---
outline: [2, 3]
title: "Reports"
description: "Make a Markdown document from a SQL script: your comments as the text, each query's result as a table or a chart, refreshed when you ask."
---

# Reports

A report is a Markdown document made from a script. Your comments are its text, and under each query stands its result. You can commit it beside the script, and others read it on GitHub without PlumeSQL.

## Make one

<TourVideo name="reports" />

Save this script as `morning.sql`:

```sql
-- # Morning check
-- Rentals that are late, and how the stores did.

-- ## Late returns
select c.first_name, c.last_name, f.title, r.rental_date
from rental r
join customer c using (customer_id)
join inventory i using (inventory_id)
join film f using (film_id)
where r.return_date is null
order by r.rental_date
limit 20;

-- ## Revenue by store
-- @format revenue = fmt.currency(value, 'USD')
select s.store_id, sum(p.amount) as revenue
from payment p
join staff s using (staff_id)
group by s.store_id
order by s.store_id;
```

Right-click it in the Explorer and choose **Create Report**, or use **PlumeSQL: Create Report from This Script** in the command palette. PlumeSQL writes `morning.report.md` beside the script, runs the queries and puts the results in.

![A report: a heading and text from the comments, then a table of the newest orders, with the connection and the time it was read](/media/results-report.webp)

## What goes into it

| In the script | In the report |
|---|---|
| A comment that begins with `#` | A heading |
| Other comments | Text, as Markdown |
| A query that reads | Its SQL, folded, and its rows as a table |
| A query that opens on a chart | A picture |
| Any other statement | Its SQL, marked as not run |
| An error | PostgreSQL's words, where the result would be |
| An annotation about the script | A sentence, such as "Connection is set to `sales`" |

Under each result stand the number of rows, the connection, and when it was read.

[`@format`](../annotations/format), [`@computed`](../annotations/computed) and [`@hide`](../annotations/hide) shape the table as they shape the grid.

### Charts

Give the query a [view that opens first](./result-views#choose-how-it-opens):

```sql
-- ## Revenue by day
-- @extension vega-lite open
-- @inputs mark=line, x=day, y=revenue
select payment_date::date as day, sum(amount) as revenue
from payment
group by 1
order by 1;
```

The picture is kept in a folder beside the report, `morning.report/`. Commit that folder too. If a view cannot give a picture, the report shows the rows and says why.

### Several databases

With [`-- @connection`](../annotations/connection) one report can read several databases. When a connection has a color, the tables read from it take a tint of that color.

## Only reading runs

A report runs only `select`, `with`, `values` and `table` statements that read, on a connection that PlumeSQL opens read only. An `update`, a `set`, a `call` or a `create table` is shown but not run. So a query that needs a temporary table made earlier in the script does not work in a report.

The statement of a [button](./row-buttons) is not run either.

## Refresh the results

| Where | What it does |
|---|---|
| **Refresh Results** at the top | Runs all queries again |
| The refresh button beside a query | Runs only that one |
| **Stop**, while it refreshes | Cancels what is still running. What came stays, the others keep their last result |

The button beside **Refresh Results** says when the report refreshes by itself:

- **When First Shown**: the first time you see it after PlumeSQL starts. The default.
- **Every Time Shown**
- **Only on Request**

When you save the script, the text of the report follows it. A query you changed says "Not run yet" until the next refresh. Do not edit the report by hand: the next update writes it anew.

## In the Explorer

The report is a row right after its script, with when it was last read, or the number of errors in red. Rename or move the script in the Explorer, and the report goes with it. When you delete the script, PlumeSQL asks first, and **Delete its report too** is ticked. Untick it to keep the report as an ordinary file.

In the report, the arrow beside a query goes to that statement in the script. The right-click menu has **Copy Report as Markdown**, **Copy SQL** and **Unfold Every SQL Block**. The outline of the report lists its headings and queries.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`reports.maxRows`](../reference/settings/reports#reports-maxrows) | `50` | Rows of a table, up to 1,000 |
| [`reports.maxCellChars`](../reference/settings/reports#reports-maxcellchars) | `200` | Characters of one value |
| [`reports.refreshOnShow`](../reference/settings/reports#reports-refreshonshow) | `first` | When it refreshes by itself |
| [`reports.updateOnSave`](../reference/settings/reports#reports-updateonsave) | `on` | The text follows the saved script |
| [`reports.sqlBlocks`](../reference/settings/reports#reports-sqlblocks) | `hidden` | SQL folded or open at first |
| [`reports.scriptAnnotations`](../reference/settings/reports#reports-scriptannotations) | `line` | Annotations as sentences, as SQL, or left out |

::: tip Before you commit a report
It holds rows from your database. Check that they may be read by everyone who can read the repository.
:::

## Related

- [Result Views](./result-views) - the charts
- [Annotations](./annotations) - comments that do things
- [Files and Notes](./files-and-notes) - Markdown files in PlumeSQL
- [Reports Settings](../reference/settings/reports) - every setting
