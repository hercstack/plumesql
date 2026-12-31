---
outline: [2, 3]
title: "@description"
description: "One line about what a file does."
---

# @description

Say in one line what the file does.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | at the top of the file |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | **yes** | at the top of the file, after `//` |

## Syntax

```text
-- @description <text>
```

`@desc` is a shorter name for it.

## Examples

```sql
-- @description Rentals that were not returned, oldest first
select rental_id, customer_id, rental_date
from rental
where return_date is null
order by rental_date;
```

In a command extension, comments start with `#`:

```text
# @description Back up this database, custom format
```

## Behavior

- The text is shown in the tab's header and with the file's row in the tree.
- Without it, the file's name stands alone.
- In an extension, a line without a text is reported.

## Related

- [`@color`](./color)
- [Annotations](./)
