---
outline: [2, 3]
title: "@on"
description: "Put a row button on an existing column, so its values become the button."
---

# @on

Put the button on a column of the result instead of a column of its own. The column's cells become the button and keep their values.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | under the query, above the button's own statement |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | under the query, above the button's own statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @on <column>
```

## Examples

```sql
select film_id, title, rating, rental_rate
from film
order by title;

-- @open Copies
-- @on title
select inventory_id, store_id, last_update
from inventory
where film_id = $film_id;
```

The titles are now links. The label, "Copies", is their tooltip and the name of the step.

A column name with a space or a capital is written in double quotes: `-- @on "Film Title"`.

## Behavior

- Only the value is clickable. You can still select and copy the cell.
- A NULL cell is not a button, because there is nothing to act on.
- One column carries one button.
- `@on` and [`@at`](./at) exclude each other. With both, `@on` counts and the other is reported.
- If the result does not have the column, there is no button. The name has to be the name of a column in the result.
- `@on` a column that [`@hide`](./hide) hides is reported, and the button gets a column of its own.
- `@on` needs a [`@button`](./button) or an [`@open`](./open) on the same statement.

## Related

- [`@at`](./at) - where the button's own column stands
- [`@button`](./button), [`@open`](./open)
