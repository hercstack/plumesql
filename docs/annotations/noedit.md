---
outline: [2, 3]
title: "@noedit"
description: "Leave the changes to your buttons: the grid itself edits no row."
---

# @noedit

Leave the changes to your own buttons. The result loses the grid's editing: **Form**, **New row**, **Paste**, **Edit** and **Delete**, and typing in the cells.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | above a query, or in the file's header for all of them |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @noedit
```

## Examples

```sql
-- @noedit
select customer_id, first_name, last_name, email
from customer
order by last_name;

-- @button Deactivate
-- @confirm Deactivate $first_name $last_name?
update customer set activebool = false where customer_id = $customer_id;
```

A customer can be deactivated here, and nothing else. Without the line, the grid could also change any column and delete the customer.

## Behavior

- Your [`@button`](./button) statements run as before. So do [`@open`](./open), [`@link`](./link), copying, saving to a file and charts.
- In the file's header, set apart from the first query by an empty line, it counts for every result of the script.
- It counts when the SQL is shown too, not only in the [application](../guide/script-applications).
- Changes already waiting in the cells stay until you save or discard them.

::: warning
It is not protection. Whoever has the script can delete the line, or write an `UPDATE`. What a person may change is decided by their rights in PostgreSQL. To refuse every change, the buttons' too, use [`@readonly`](./readonly).
:::

## Related

- [`@readonly`](./readonly) - the file changes nothing at all
- [`@button`](./button), [`@confirm`](./confirm)
- [Editing data](../guide/editing-data)
