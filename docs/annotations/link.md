---
outline: [2, 3]
title: "@link"
description: "A button that opens another script with its fields filled in."
---

# @link

Open another script from a result, with the row's values in its fields.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | under the query, or directly above it |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | no |  |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @link <path> [<parameter>=<value> [, <parameter>=<value> ...]] [as <title>]
```

| Part | Is |
|---|---|
| `<path>` | the script to open, written as for [`@include`](./include#the-path) |
| `<parameter>` | a parameter of that script |
| `<value>` | `$column` for the clicked row's value, or a text |
| `<title>` | the button's words. Without it, the file's name |

## Examples

```sql
select customer_id, first_name, last_name
from customer
order by last_name;

-- @link rentals.sql $customer=$customer_id as Rentals
-- @link new-customer.sql as New customer
```

`rentals.sql`:

```sql
-- @face result
-- @var customer "Customer"
select rental_id, rental_date, return_date
from rental
where customer_id = $customer
order by rental_date desc;
```

**Rentals** stands on every row. **New customer** uses no column, so it stands above the result.

## Behavior

- It opens the script and runs nothing. A script with [`@face run`](./face) that you allowed runs, as when you click it.
- The script opens on the connection the row came from, unless it names its own with [`@connection`](./connection).
- A parameter the script does not have is reported in the Console.

## Related

- [A script as an application](/guide/script-applications)
- [`@open`](./open) - the row's details in the same result
