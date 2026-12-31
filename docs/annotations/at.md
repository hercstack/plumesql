---
outline: [2, 3]
title: "@at"
description: "Where a row button's own column stands in the grid."
---

# @at

Choose where the column with the button stands.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | under the query, above the button's own statement |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | under the query, above the button's own statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @at start | end | before <column> | after <column>
```

| Place | Where |
|---|---|
| `start` | the left edge; it stays in view when the grid scrolls sideways. This is the default |
| `end` | the right edge; it stays in view too |
| `before <column>` | left of that column, and moves with it |
| `after <column>` | right of that column, and moves with it |

## Examples

```sql
select rental_id, rental_date, return_date, customer_id
from rental
order by rental_date desc
limit 100;

-- @button Mark returned
-- @at after return_date
update rental set return_date = now() where rental_id = $rental_id;
```

## Behavior

- Buttons with the same place share one column.
- `@at` and [`@on`](./on) exclude each other.
- A value that is none of the four is reported, and the button stays at `start`.

## Related

- [`@on`](./on) - the button on an existing column
- [`@button`](./button), [`@open`](./open)
