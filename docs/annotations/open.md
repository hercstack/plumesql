---
outline: [2, 3]
title: "@open"
description: "A statement as a drill-down on every row; its result replaces the grid, with a way back."
---

# @open

Turn the statement below it into a step deeper: a click runs it with the row's values, and its result takes the place of the grid.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | under the query, above the button's own statement |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | under the query, above the button's own statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @open <label>
```

## Examples

### From customers to their rentals

```sql
select customer_id, first_name, last_name
from customer
order by last_name;

-- @open Rentals
-- @on last_name
select r.rental_date, f.title, r.return_date
from rental r
join inventory i on i.inventory_id = r.inventory_id
join film f on f.film_id = i.film_id
where r.customer_id = $customer_id
order by r.rental_date desc;
```

Click a last name, and that customer's rentals are shown. **Back** in the header returns to the customers.

## Behavior

- The label names what it opens: the button's text and the step's name in the header.
- An `@open` is drawn with a chevron, so it can be told apart from a [`@button`](./button), which acts.
- Everything else reads as for `@button`: `$column` values are bound, and `@on`, `@at` and `@confirm` mean the same.
- With [`@refresh`](./refresh), the timer refreshes the step on screen.

::: warning In other programs
To `psql` the line is a comment, so it would try to run the statement under it. Keep a script with buttons for PlumeSQL.
:::

## Related

- [`@button`](./button) - a button that acts
- [`@on`](./on) - put it on a column that is already there
- [Buttons on rows](../guide/row-buttons) - the guide
