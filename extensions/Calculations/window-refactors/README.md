# Window function refactors

The calculations everyone looks up every time (a running total, a moving average, the change from the previous row, a share of the total, a rank, the same month last year) and the questions that take a clever query (which days are missing, which rows belong to one visit, which are duplicates), written into your SQL for you: put the caret on a number in a query, open the editor's lightbulb (Ctrl+. or ⌘.) and pick one.

![The lightbulb with the caret on amount: Running total of amount, per customer_id, Moving average of amount, Change, Percent of the total and more](media/offers.png)

The lightbulb on a query of orders, the caret on `amount`: every offer is a column PostgreSQL will compute for you, the calculation already written.

## What it is for

- **The same month last year** beside each month, and the percent it changed. It is found by its date, so a missing month moves nothing.
- **What is missing**: the days without a sale, the invoice numbers nobody used, and how long each run without a hole lasted.
- **Visits out of a list of events**: rows that follow each other closely are one session, and a pause of 30 minutes starts the next.
- **Duplicates**: one row for each email address, or all the other copies of it, to look at. Nothing is deleted.
- **A running total, a 7-day average, month over month** in a query you keep, not only on screen: the SQL is written for you, right the first time.
- **The top rows of each group**: the three biggest orders of every customer, each customer's latest order, as a query above yours.
- **Learning the syntax** of window functions by watching what each offer writes.

These are the SQL side of the Calculations grid extensions of the same names (Running total, Moving average, Change, Percent of total, Rank, Row numbers): those compute in the grid, over the rows a query returned; these let PostgreSQL compute over every row, in a query you keep, filter, share or serve.

## How to read it

An offer that adds a column writes it into your select list (`sum(amount) over (order by placed_at) as amount_running_total`) and, when the query has no `ORDER BY`, adds one, because a running total read down unordered rows means nothing. An offer that needs a query of its own (top rows per group, latest row per key, missing days, runs, sessions, duplicates) writes it above yours, which stays as it was. Run the query to see the new column.

**Running total of amount per customer_id**, run:

![The query with its new window column and its result: the amount adding up per customer](media/running-total.png)

## Try it

In the [dvdrental](https://neon.com/postgresql/postgresql-getting-started/postgresql-sample-database) sample database, put this in a script, the caret on `amount`, and open the lightbulb:

```sql
select customer_id, payment_date, amount
from payment
where customer_id <= 3;
```

Pick **Running total of amount per customer_id**: each customer's payments add up on their own. Pick **Moving average of amount** for a smoothed amount, **Change** for the difference from the payment before, **Percent of the total** for each payment's share.

On a grouped query the calculation reads the group's total. Put the caret on `sum(amount)` here:

```sql
select date_trunc('day', payment_date) as day, sum(amount) as total
from payment
group by 1;
```

**Running total of total** writes `sum(sum(amount)) over (order by date_trunc('day', payment_date))`, and **total as a percent of the total** each day's share, `100.0 * sum(amount) / sum(sum(amount)) over ()`, the one people most often get wrong by hand.

**Missing days of sold_on**, run:

![The query Missing days wrote above a query over sales, and its result: from when to when nothing was sold, and how many days that is](media/missing-days.png)

For the time and the duplicates, put the caret on the column you ask about. On `payment_date`: **Missing days**, **Runs of days in a row** and **Sessions**. In `select customer_id, first_name, last_name from customer`, select `first_name, last_name`, and **The other copies of each first_name, last_name** lists the people entered twice.

## What it offers

| Offer | Writes |
|---|---|
| Running total | `sum(amount) over (order by placed_at)`, overall or per group |
| Moving average | `avg(amount) over (order by placed_at rows between 6 preceding and current row)`; over daily data `range between interval '6 days' preceding and current row`, right even when days are missing |
| Change | `amount - lag(amount) over (order by placed_at)` and the percent it is (a zero before reads NULL, never a division error) |
| Percent of total | `round(100.0 * amount / sum(amount) over (), 2)`, of the whole or of the row's group |
| A year before | the same month (day, week, quarter) of the year before and the percent it changed: `sum(total) over (order by month range between interval '1 year' preceding and interval '1 year' preceding)`; a week is compared with the one 52 weeks before |
| Rank | `rank() over (order by amount desc)`, overall or within each group |
| Quartile | `ntile(4) over (order by amount)` |
| Row numbers | `row_number() over (order by placed_at)` |
| Top N per group | the 3 rows with the highest amount per customer, as a query above |
| Latest row per key | each customer's newest row with PostgreSQL's `distinct on`, as a query above |
| Missing days or numbers | from, to and how many are missing: days, weeks, months, quarters or years of a date column, or whole numbers of a numbered one (`invoice_no`), as a query above |
| Runs in a row | the stretches without a hole: from, to, how long and how many rows, as a query above |
| Sessions | rows closer to each other than 30 minutes put together, with the start, the end and the length of each session, as a query above |
| One row per value, and the other copies | for the column under the caret, or the selected ones: one row of each value (the newest, when there is a date), or every copy but that one, as a query above |
| Write a repeated window once | the same `over (...)` written twice or more goes into `window w as (...)` |
| Write a named window where it is used | the other way around |

## Settings

On the extension's page and in the Refactors settings:

| Setting | Default | What it does |
|---|---|---|
| Moving average window | 7 | How many rows, or days, each average reads |
| Moving average frame | by date | `by date` counts the days before each row when the query is ordered by a date; `by rows` counts rows |
| Change as | difference and percent | `difference and percent`, `difference` or `percent` |
| Ties | rank | `rank` leaves gaps after ties (1, 1, 3), `dense_rank` does not (1, 1, 2), `row_number` numbers ties apart |
| Groups | 4 | How many groups the quartile offer makes: 4 for quartiles, 10 for deciles |
| Rows per group | 3 | How many rows the top-per-group offer keeps |
| Minutes between sessions | 30 | A pause longer than this starts a new session |
| Sessions as | one row per session | `one row per session` with its start, end and length, or `every row` with the number of its session |

## Good to know

How it chooses:

- **The number column**: the one under the caret (its item in the select list, or its name anywhere in the query); else the query's first number column that is no id.
- **The order**: the query's own `ORDER BY`, else a date or time column, else a hypertable's time column, else the primary key.
- **The group** ("per customer_id"): a foreign key column; or, once the query has run, a column whose values repeat in its first rows.
- **Days or rows** for a moving average: days when the order is a date, or a timestamp whose rows lie hours apart in the last run; rows otherwise (readings every few minutes would make seven days the whole result).

- **Missing days, or months**: months when the column is written `date_trunc('month', ...)`, or when every date of the last run is the first of a month; weeks, quarters and years by their `date_trunc`; days otherwise. A timestamp counts by its day, in the time zone of your session.
- **Missing numbers**: for a whole number column under the caret that is not a foreign key and is named as a number of something (`id`, `invoice_no`, `position`).
- **A year before** needs a query grouped by one date, or, for a query that is not grouped, a run that returned each date once. A row without a date can show its own value as the year before until the query has run once.
- **Duplicates**: rows with no value in the column (NULL) count as copies of each other. With no date and no primary key in the query, which copy is kept is not settled, and the offer says "any of them".

Missing days, runs, sessions and duplicates are offered for the column under the caret alone; for the dates, on the `*` of a `select *` as well.

Window columns go into a query only where they can: a `SELECT` with its own list, not `DISTINCT`. A query above works over anything that returns rows, unions included once they have run. A one-line select list that would grow past 80 characters gets the new column on a line of its own.

What it reads: the statement's shape (its select list and clauses) and its tables' columns from PlumeSQL's dictionary of the connection; for the group, the moving average's days, the missing months and the year before, also the first rows of the query's last run in this tab, which PlumeSQL already has. Nothing is asked of the server until you run the query. It applies in the SQL editor wherever the extension is attached (everywhere from the install on; change it on its page).

## Requirements

PostgreSQL 13 or newer, and PlumeSQL 0.24.0 or newer.
