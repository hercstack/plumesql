---
outline: [2, 3]
title: "@button"
description: "A statement as a button on every row of a result, run with that row's values."
---

# @button

Turn the statement below it into a button on every row of the result above.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | under the query, above the button's own statement |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | under the query, above the button's own statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @button <label>
```

The label is the rest of the line. `@row-action` and, in extensions only, `@action` are older names for the same thing.

## Examples

### A button on every row

```sql
select customer_id, first_name, last_name, active
from customer
order by customer_id
limit 50;

-- @button Deactivate
update customer set active = 0 where customer_id = $customer_id;
```

Run the script. The first statement gives the rows, and each row has a **Deactivate** button. The `update` does not run with the script; it runs when you press the button.

### With a question first

```sql
-- @button Deactivate
-- @confirm Deactivate $first_name $last_name?
update customer set active = 0 where customer_id = $customer_id;
```

### Two buttons on the same result

```sql
-- @button Activate
update customer set active = 1 where customer_id = $customer_id;

-- @button Deactivate
update customer set active = 0 where customer_id = $customer_id;
```

A button belongs to the nearest statement above it that is not a button itself, so both stand on the rows of the same query.

## Behavior

- `$column` is the clicked row's value of that column. It travels as a bound parameter and is never pasted into the SQL.
- The button runs in the session the script ran in, so it sees your temporary tables and your open transaction.
- After the button, the rows are read again, if the query only reads.
- What ran is written to the Console. An error is in **Messages**.
- The column a button reads has to be in the query. Without it there is no button. If you do not want to see it, add [`@hide`](./hide).
- A button without a label is reported. It does not run and no button is shown.
- Two buttons on the same result need different labels.
- One statement has one button: `@button` and `@open` cannot stand together.

::: warning
A click changes data at once. For anything you cannot take back, add [`@confirm`](./confirm).
:::

::: warning In other programs
To `psql` the line is a comment, so it would try to run the statement under it. Keep a script with buttons for PlumeSQL.
:::

## Related

- [`@open`](./open) - a button that shows a result instead of acting
- [`@on`](./on) and [`@at`](./at) - where the button stands
- [`@inline`](./inline) - for statements that take no parameters
- [Buttons on rows](../guide/row-buttons) - the guide
