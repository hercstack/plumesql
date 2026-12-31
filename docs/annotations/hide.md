---
outline: [2, 3]
title: "@hide"
description: "Keep a column out of the grid while row buttons still read it."
---

# @hide

Keep a column out of the grid. Its value is still there for `$column` and for formulas.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | above a statement, or in the file's header for all of them |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @hide <column> [, <column> ...]
```

## Examples

```sql
-- @hide customer_id
select customer_id, first_name, last_name, email
from customer
order by last_name;

-- @button Deactivate
update customer set active = 0 where customer_id = $customer_id;
```

The button needs `customer_id`, so the query selects it. Nobody needs to look at it, so it is hidden.

## Behavior

- Several `@hide` lines add up.
- Names are read as SQL reads them: bare in lower case, or in double quotes, exactly as written.
- In a script, the line belongs to the statement below it. In the file's header it counts for every statement.
- In an extension, a hidden column that no button reads is reported. Leave it out of the query instead.

## Related

- [`@button`](./button), [`@open`](./open)
- [`@computed`](./computed) - add a column
