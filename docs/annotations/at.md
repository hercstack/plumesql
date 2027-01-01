---
outline: [2, 3]
title: "@at"
description: "Where a button stands: a column of the grid, or above the result."
---

# @at

Choose where the button stands: in a column of the grid, or above the result.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | under the query, above the button's own statement |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | under the query, above the button's own statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @at start | end | before <column> | after <column> | top
```

| Place | Where |
|---|---|
| `start` | the left edge; it stays in view when the grid scrolls sideways. This is the default |
| `end` | the right edge; it stays in view too |
| `before <column>` | left of that column, and moves with it |
| `after <column>` | right of that column, and moves with it |
| `top` | above the result. It belongs to no row |

## Examples

```sql
select rental_id, rental_date, return_date, customer_id
from rental
order by rental_date desc
limit 100;

-- @button Mark returned
-- @at after return_date
update rental set return_date = now() where rental_id = $rental_id;

-- @button New rental
-- @at top
-- @var customer "Customer"
-- @var item "Item"
insert into rental (rental_date, customer_id, inventory_id, staff_id)
values (now(), {customer}, {item}, 1);
```

## Behavior

- Buttons with the same place share one column.
- `@at` and [`@on`](./on) exclude each other.
- A button at `top` is there when the result has no rows too. Its statement cannot use the row's `$column` values, and it cannot be an [`@open`](./open).
- A value that is none of these is reported, and the button stays at `start`.

## Related

- [`@on`](./on) - the button on an existing column
- [`@button`](./button), [`@open`](./open)
