---
outline: [2, 3]
title: "Window Functions"
description: "Running totals, rankings and moving averages written from the completion list, checks for windows that give a wrong number, and the rows each number was calculated from."
---

# Window Functions

A window function calculates over a group of rows and keeps every row: a running total, a ranking, the difference from the row before. PlumeSQL writes the syntax for you, warns when the result would be wrong, and shows which rows a number came from.

## Type what you want to calculate

<TourVideo name="window-functions" />

In the select list, type the first three letters of what you are after. The whole expression is written with the columns of your table.

| Type | You get |
|---|---|
| `running` | A running total |
| `moving` | An average of this row and the 6 before it |
| `previous`, `next` | The value from the row before or after |
| `change` | The difference from the row before |
| `share` | The percent of the total |
| `top` | The place, 1 for the highest |
| `latest` | A number for each row, 1 for the newest |

Other words work too, such as `cumulative`, `rolling`, `delta`, `percent` and `ranking`.

Typing `running` in a query on `payment` writes a column like this:

```sql
select customer_id, payment_date, amount,
    sum(amount) over (
        partition by customer_id
        order by payment_date
        rows between unbounded preceding and current row
    ) as running_amount
from payment;
```

Press `Tab` to go from one place to fill in to the next: the value, the group, the order.

These are offered when the table has a date or a key to order by, and not in a query with `group by`. All except `latest` also need a number column that is not a key.

### Examples of what is written

The previous value and the change from it:

```sql
select customer_id, payment_date, amount,
    lag(amount) over (partition by customer_id order by payment_date) as previous_amount,
    amount - lag(amount) over (partition by customer_id order by payment_date) as amount_change
from payment;
```

The percent of the total. `nullif` is there so a total of zero does not fail:

```sql
select payment_id, customer_id, amount,
    round(100.0 * amount::numeric / nullif(sum(amount) over (partition by customer_id), 0), 2) as amount_share
from payment;
```

## Start from the function

Pick `row_number`, `rank` or `lag` in the list, and its `over (...)` is written with it. After an aggregate such as `sum(amount)` and a space, the list offers `over` in its common forms, and `filter (where ...)`.

A window you named with `window w as (...)` is offered as `over w`. On PostgreSQL 19, `ignore nulls` and `respect nulls` are offered where the function takes them.

### Choose the frame

The frame says which rows of the group are counted. Inside `over (...)`, after the order, the list names each frame by what it does:

| Frame | What it counts |
|---|---|
| `rows between unbounded preceding and current row` | A running total, row by row |
| `rows between 6 preceding and current row` | This row and the 6 before it |
| `rows between 3 preceding and 3 following` | A moving window with this row in the middle |
| `rows between unbounded preceding and unbounded following` | The whole group |
| `range between interval '7 days' preceding and current row` | Each day and the 7 days before it, by date |
| `groups between 1 preceding and current row` | By groups of equal order values |

![The frames offered after the order by, each with what it does](/media/editor-completion-frames.webp)

## Read a window

Hold the mouse over the word `over`. The hover says in plain words which rows belong together, in what order they are taken, and which of them each row counts in.

![The hover over the word over explains the groups, the order and the frame](/media/editor-window-hover.webp)

## When the number would be wrong

These run without an error and give something else than you meant:

- `last_value` that returns the current row's own value, because a window with `order by` and no frame ends at the current row;
- `lag` or `rank` with no order;
- a running total that gives two payments of the same moment the same number;
- `row_number` over an order in which rows are equal, so the numbers can change between two runs.

They are marked in the editor. Put the cursor there and press `Cmd+.` / `Ctrl+.`: **Quick Fix** writes the frame, or the order when the query or the table's key says which. The checks are [`window-frame`](./checks#window-frame) and [`window-order`](./checks#window-order).

![A warning on last_value: it reads only up to the current row](/media/editor-window-warning.webp)

## Filter by a window function

PostgreSQL does not allow a window function in `where`. The error has a fix, **Filter outside, around a subquery**, which moves the calculation into a subquery and the condition around it:

```sql
select *
from (
    select film_id, title, rating,
        rank() over (partition by rating order by rental_rate desc) as place
    from film
) q
where place <= 2;
```

The same fix rewrites `qualify`, which some other databases have and PostgreSQL does not.

## See the rows a number came from

<TourVideo name="window-rows" />

1. Run the query.
2. Click a value in a column a window function made.

The rows it was calculated from are colored, and the rest of its group more faintly. The status bar counts them, and **Properties** says the rest. Stripes mean PostgreSQL may take either of two equal rows.

The colors come from the rows already in the result, so the server is asked nothing. When those are not enough, no rows are colored and PlumeSQL says why: for example with a `limit`, or when the result does not have the columns the window is grouped and ordered by.

## Harder questions

<TourVideo name="window-refactors" />

The free extension [Window function refactors](https://plumesql.com/extensions/window-refactors/) writes whole calculations from the lightbulb: the same month last year, missing days, sessions, duplicates, the top rows of each group.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`editor.flagWindowFrames`](../reference/settings/checks#editor-flagwindowframes) | `on` | Marks windows that stop at the current row |
| [`editor.flagWindowOrder`](../reference/settings/checks#editor-flagwindoworder) | `on` | Marks windows without a settled order |
| [`results.windowRows`](../reference/settings/results#results-windowrows) | `on` | Colors the rows a value was calculated from |

## Related

- [Completion](./completion) - everything else the list writes
- [Live checks](./checks) - the other checks
- [Refactoring](./refactoring) - the lightbulb
- [Results](./results) - the grid
