---
outline: [2, 3]
title: "Query Plans"
description: "Run EXPLAIN from the editor and read the plan as a diagram tied to the query: where the time goes, wrong estimates, missing indexes and work_mem advice."
---

# Query Plans

PlumeSQL runs `explain` for the statement you are on. With the free [Explain plan](https://plumesql.com/extensions/explain-plan/) extension, you see the plan as a diagram that is tied to the query, with what stands out listed first.

## Explain a statement

Above each statement, beside **Run**, stands **Explain**. It opens a menu:

| Item | What runs |
|---|---|
| **Explain** | `EXPLAIN`: the plan alone. The statement does not run |
| **Explain Analyze** | `EXPLAIN (ANALYZE, BUFFERS)`: runs the statement, with real rows, times and buffers |
| **Explain Analyze, Verbose** | Adds `VERBOSE` and `SETTINGS`: the output columns, and settings changed from their defaults |
| **Explain Analyze as JSON** | Adds `FORMAT JSON` |

The same is in the editor's right-click menu, and as **PlumeSQL: Explain Statement** and **PlumeSQL: Explain Analyze Statement** in the command palette. If you selected a part of the script, the selection is explained.

You can also write it yourself, with any options:

```sql
explain (analyze, buffers)
select c.last_name, sum(p.amount) as spent
from customer c
join payment p using (customer_id)
group by c.customer_id
order by spent desc
limit 10;
```

### Explain Analyze of a change

`explain analyze` really runs the statement. When it is an `insert`, `update`, `delete`, `merge`, `create table as` or `create materialized view`, PlumeSQL runs it between `begin` and `rollback`, so what it changed is not kept. If you already have a transaction open, it uses a savepoint, and your transaction stays as it was.

A `select` runs as it is, with nothing around it, also when it calls a function that changes data. So does an `execute` of a prepared statement. To take back what they change, write `begin;` before and `rollback;` after.

The tooltip of **Explain** says which it will be, before you click. The Console records what ran:

```sql
BEGIN;
EXPLAIN (ANALYZE, BUFFERS)
update rental set return_date = now() where return_date is null;
ROLLBACK;
```

::: warning What a rollback does not take back
A sequence keeps the numbers it gave, and anything a function did outside the database stays done. The statement also holds its locks while it runs.
:::

## Install the plan view

Without an extension, the plan is the text PostgreSQL sends, in the grid. For the diagram, open the **Extensions** tab, find **Explain plan** and install it. From then on every `explain` result has a **Plan** tab, also one that you wrote by hand.

![A query with the scan of rental marked, and its plan: what stands out, an index to copy, the diagram and the chosen step](/media/results-explain-plan.webp)

## Read the plan

<TourVideo name="explain" />

### The first line

How long the statement ran, how long planning took, how many rows came back, how much was read, and how much of that was already in memory.

### What stands out

The steps worth a look, the most important first:

- a step that takes a fifth of the time or more
- an estimate that was wrong by ten times or more, said at the step where it starts
- a filter that threw away nearly everything it read
- a sort or a hash that did not fit in memory and went to disk
- a subquery that runs once for every row

### The diagram

Each step is a card under the step that uses its rows. The bar on a card is the share the step took itself. The line to the card above is as thick as the rows it passes.

Choose what is measured: **Time**, **Rows**, **Cost** or **Buffers**. A choice the plan has no numbers for says which option of `explain` brings them. **Boxes** shows the same plan another way, and **Steps** below is a table with a search.

Zoom, drag and **Fit** work as on a [database diagram](./diagrams), and the arrow keys walk from step to step.

## The plan and the query

While the query in the editor is the one that ran, the two are tied:

- Choose a step, and the editor marks the table it reads and each column read from it.
- Put the cursor on a table in the query, and the plan chooses the step that reads it.

After you change the query, run it again to get the tie back.

## Advice from the plan

Under some of the facts stands a statement you can copy. Nothing runs until you run it.

| What the plan shows | What is offered |
|---|---|
| A scan that reads a whole table, 10,000 rows or more, to keep a small part | `create index` on the columns of its filter, if no such index exists |
| A wrong estimate on two or more columns compared with `=`, counted as if they had nothing to do with each other | `create statistics` on the columns, and `analyze` |
| A condition on an expression, estimated without statistics | `create statistics` on the expression, from PostgreSQL 14 |
| A sort or a hash that went to disk | `set work_mem` to a value that should be enough, up to 1 GB |
| Compiling (JIT) that took a fifth of the time or more | `set jit = off` |

The `set` statements are for your session. Do not copy a large `work_mem` into the server's configuration without a second look: every sort and hash of every connection can use that much.

## Example

A subquery that runs once for each row:

```sql
select c.first_name, c.last_name,
       (select count(*) from rental r
        where r.customer_id = c.customer_id) as rentals
from customer c
where c.active = 1;
```

1. Choose **Explain Analyze** above it.
2. **What stands out** names the subquery and how many times it ran.
3. If the scan of `rental` has no index to use, the `create index` for it is below. Copy it.
4. Create the index and choose **Explain Analyze** again.

Or write it as one grouped join and compare the two plans.

## Ask your AI tool

If you have an [AI tool](./ai-tools) set up, **Explain This Plan** on the result writes the question for it, with the statement, the plan you have and its tables. **Make It Faster** is in the result's menu. Nothing is sent until you send it, unless you turned on **Send at once**.

## Related

- [Running Scripts](./running-scripts) - the buttons above a statement
- [Checks](./checks) - what PlumeSQL says before you run
- [Result Views](./result-views) - how an extension draws a result
- [Explain plan](https://plumesql.com/extensions/explain-plan/) - the extension's own page
