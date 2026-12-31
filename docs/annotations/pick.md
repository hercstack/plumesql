---
outline: [2, 3]
title: "@pick"
description: "Offer the values of an input from a query or a table."
---

# @pick

Let the person choose the value of an asked input from rows: those of a query, or those of a table.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | above a statement or a button's statement, or in the file's header |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, or above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @pick <name> <query>
-- @pick <name> <table> [(<column>)]
```

The name is an input asked in the same comment block, usually by [`@var`](./var). Without a `@var` for it, `@pick` declares the input itself.

## Examples

### From a table

```sql
-- @var $1 "Customer"
-- @pick $1 customer (customer_id)
select payment_date, amount
from payment
where customer_id = $1
order by payment_date desc;
```

The button beside the field opens the rows of `customer`. The one you select puts its `customer_id` in the field. Without a column, the table's primary key is used when it is one column.

### From a query

```sql
-- @var {role} "Role"
-- @pick {role} select rolname as role, rolcanlogin as can_log_in from pg_roles order by 1
select n.nspname, c.relname, a.privilege_type
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
cross join lateral aclexplode(c.relacl) a
where a.grantee = {role}::regrole;
```

The value is the column named like the input, here `role`; without one, the first column. The other columns help you choose.

### Narrowed to the clicked row

```sql
-- @button Move to a copy
-- @var copy "Copy of the same film"
-- @pick copy select inventory_id as copy, store_id from inventory where film_id = $film_id
update rental set inventory_id = {copy}::int where rental_id = $rental_id;
```

## Behavior

- The list helps, it does not restrict: you can also type a value.
- The query is one statement on one line. A semicolon at the end is ignored.
- It runs when you open the list, never before, on the connection the statement runs on.
- It can read placeholders and the clicked row's `$column` values. It cannot read the form's other inputs.
- Leaving the list without a choice brings you back to the form as it was.
- One input has one list: a second `@pick`, or a [`@choices`](./choices) for the same name, is reported.

## Related

- [`@var`](./var) - the input itself
- [`@choices`](./choices) - values written in the file, and only those
- [Parameters](../guide/parameters)
