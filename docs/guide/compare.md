---
outline: [2, 3]
title: "Compare"
description: "Compare two files, two database objects, a schema on two servers, or two query results side by side in PlumeSQL."
---

# Compare

PlumeSQL puts two things side by side and marks what is different: two files, the DDL of two objects or schemas, or the rows of two results.

## Compare two files or objects

1. Right-click the first one and choose **Select for Compare**. It can be a file in the Explorer, an object or a schema in the **Objects** tree, or a tab.
2. The status bar says what is waiting, and offers the tab you are on as the other side.
3. Right-click the second one and choose **Compare with Selected**.

With two files selected in the Explorer, **Compare Selected** does it in one step. `Esc` or **Cancel** ends the waiting. The commands are in the command palette too.

![Two versions of a script side by side, with the changed comment and two added lines marked](/media/results-compare-files.webp)

A file that is open in a tab is compared as it is in the tab, with what you have not saved, and the comparison follows while you type.

### What an object compares

A table, a view or a function is compared by its DDL. A schema, or a folder of the tree, is compared by the DDL of everything in it. The two sides can be on different connections, so you can hold the same schema on staging against production:

1. In the **Objects** tree, on the staging connection, right-click the schema and choose **Select for Compare**.
2. Go to the production connection, right-click the same schema and choose **Compare with Selected**.

::: info No migration script
The comparison shows the difference as text. It does not write the SQL that would make one database like the other.
:::

### Move through the changes

| Button or key | What it does |
|---|---|
| `Alt+F5` | Next change |
| `Shift+Alt+F5` | Previous change |
| **Swap Sides** | Left becomes right |
| **Inline** | One text instead of two columns |
| **Collapse Unchanged** | Folds the lines that are the same |
| **Ignore Whitespace** | Spaces and tabs at the start or the end of a line do not count as a change. On at first |
| **Refresh** | Reads both sides again |

The menu of the header opens either side in its own tab.

## Compare two results

1. Run both queries. They can be in two tabs, also on two connections. If both are in one script, open one result with **Open in Tab** first: the list shows only results from other tabs.
2. Open the menu of the first result (the dots above the grid) and point at **Compare With**.
3. Choose the other result from the list.

The two open side by side in a tab, and scroll together. Cells that are not the same are amber on both sides. Rows that only the longer result has are tinted.

The bar above them says where the first difference is, for example `First difference at row 4 · 43 and 40 rows`, or `Identical row by row`. `Alt+F5` and `Shift+Alt+F5` jump to the next and the previous difference, also far down in a long result.

### Example

Compare the store totals before and after a change:

```sql
select store_id, count(*) as customers, sum(active) as active
from customer
group by store_id
order by store_id;
```

Run it and open the result with **Open in Tab**. Change the data, run the query again, and use **Compare With** on the new result.

### Rows are matched by position

Row 1 is compared with row 1, row 2 with row 2. So:

- Give both queries the same `order by`, on a column that is unique.
- One extra row in the middle makes every row after it different. Filter it out, or compare with SQL.

Columns are matched by name. A column that only one side has is not compared, and the bar says so.

To see which rows are missing on one side, when both tables are in one database, `except` is the better tool:

```sql
select film_id, title, rental_rate from film
except
select film_id, title, rental_rate from film_copy;
```

### The menu of a comparison

| Item | What it does |
|---|---|
| **Refresh This Result** | Runs one query again |
| **Refresh All** | Runs both |
| **Scroll Together** | Turns the common scrolling on or off |
| **Highlight Differences** | Turns the marks on or off |
| **Remove from Comparison** | Takes a result out |

**Compare With** in the same menu adds a third result.

## Related

- [Results](./results) - open a result in a tab of its own
- [Objects](./objects) - the tree and the DDL
- [Files and Notes](./files-and-notes) - the files of your folder
