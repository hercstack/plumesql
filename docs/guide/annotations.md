---
outline: [2, 3]
title: "Annotations"
description: "How annotations work in PlumeSQL: where a line goes, what it reaches, how values are written, parameters, placeholders, row values, and what happens with mistakes."
---

# Annotations

An annotation is a line in a comment that PlumeSQL reads. It can put a button on every row, ask for a value, format a column, open a chart, choose the connection, or keep a script from changing anything.

```sql
-- @format amount = fmt.currency(value, 'USD')
select payment_id, payment_date, amount
from payment
order by payment_date desc
limit 50;
```

The file stays SQL. To `psql`, your version control and every other tool the line is an ordinary comment, and the query runs the same. The exception is a script with [buttons](./row-buttons): another program would try to run the statements under them.

All of them are in the [annotations reference](../annotations/), with a page for each.

## Where the line goes

An annotation stands **above** the statement it is about, in the comments that touch it:

```sql
-- @format amount = fmt.currency(value, 'USD')
select payment_id, amount from payment;
```

At the top of a script, a comment block that is followed by a **blank line** is the file's header. It counts for every statement of the file:

```sql
-- @description Payments of the last week
-- @readonly
-- @format column(numeric) = fmt.number(value)

select payment_id, amount from payment where payment_date > now() - interval '7 days';

select sum(amount) from payment where payment_date > now() - interval '7 days';
```

Where the same thing is said in both places, the statement's own line wins.

[`@connection`](../annotations/connection) and [`@include`](../annotations/include) can also stand on their own between two statements, and take effect from there.

## How a line is written

- The `@name` is the first thing in its comment line. In `-- see @button`, it is ordinary text.
- `--` lines and `/* */` blocks both work. In a command extension, comments start with `#`.
- The value is the rest of the line. Nothing is quoted or escaped, and a value stays on one line.
- Names and keywords can be in upper or lower case.
- A column name is read as SQL reads it: bare in lower case, or in double quotes, exactly as written.
- [`@confirm`](../annotations/confirm), the [`@alert-on-*`](../annotations/alert-on-success) lines and the inputs also take two quoted values: `"<title>", "<text>"`.

Completion lists the annotations after `-- @`, and pointing at one shows what it does.

## Which files read them

| File | Comments | Reads |
|---|---|---|
| A script, `.sql` | `--` and `/* */` | buttons, inputs, formats, connections, safety, the editor's own, and [`@face`](../annotations/face) and [`@toolbar`](../annotations/toolbar) that make it [an application](./script-applications) |
| A query extension, `.plumesql.sql` | `--` and `/* */` | the same, except `@include` and `@link`, and also [`@for`](../annotations/for), [`@refresh`](../annotations/refresh), [`@file`](../annotations/file) and [`@dir`](../annotations/dir) |
| A command extension, `.plumesql.run` | `#` | [`@description`](../annotations/description), [`@color`](../annotations/color), [`@connection`](../annotations/connection), [`@confirm`](../annotations/confirm), [`@toolbar`](../annotations/toolbar), [`@for`](../annotations/for), [`@face`](../annotations/face), the inputs, the environment, and what happens after the command |
| A JavaScript extension, `.plumesql.js` | `//` | [`@description`](../annotations/description) and [`@color`](../annotations/color), and lines of [its own](./writing-grid-extensions) |

[Where each one works](../annotations/#where-each-one-works) lists them all, and each annotation's page says where the line goes.

## Values from the clicked row

In a statement under [`@button`](../annotations/button) or [`@open`](../annotations/open), `$column` is the clicked row's value of that column:

```sql
select customer_id, first_name, last_name, active from customer;

-- @button Deactivate
-- @confirm Deactivate $first_name $last_name?
update customer set active = 0 where customer_id = $customer_id;
```

In the SQL it is a bound parameter, never text pasted into the statement. In a question it is filled in as text.

## Values that are asked

[`@var`](../annotations/var) describes a value, and [`@pick`](../annotations/pick), [`@choices`](../annotations/choices) and [`@help`](../annotations/help) make it easier to answer:

```sql
-- @var $1 "Customer"
-- @pick $1 customer (customer_id)
-- @var $2 "Paid after", "2022-06-01"
select payment_date, amount
from payment
where customer_id = $1 and payment_date > $2;
```

All the values of a statement are asked in one form. [Parameters](./parameters) has the details.

## Placeholders in extensions

An extension can also use what PlumeSQL knows, in braces:

| Placeholder | Is |
|---|---|
| `{host}`, `{port}`, `{db}`, `{user}`, `{sslmode}` | the connection |
| `{conn}` | the connection's name |
| `{server}` | the server's major version |
| `{year}`, `{month}`, `{day}`, `{hour}`, `{minute}`, `{second}` | the clock, two digits each, the year four |
| `{date}`, `{time}`, `{timestamp}` | `2026-08-07`, `14-05-09`, `2026-08-07_14-05-09`, ready for a file name |
| `{schema}`, `{name}`, `{object}`, `{type}` | the object it was run on, with [`@for`](../annotations/for) |
| `{column}`, `{value}`, `{statement}` | the column, the cell or the statement it was run on |
| `{mine}` | the folder of your own extensions |
| `{password}` | the password, only in [`@env`](../annotations/env) |

In a query a placeholder is a bound parameter. In a command it is one argument, whatever it holds, so nothing has to be quoted. In a message it is text.

## Mistakes

A wrong value, or an annotation in the wrong place, is marked in the editor and listed in **Problems**. The rest of the file still works.

An unknown name depends on the file:

- In a script it is an ordinary comment, because other tools write such lines too. Two cases get a hint in the editor: a name one typing slip away from a known one, such as `@fromat`, and a name only extensions use, such as `@refresh`.
- In an extension every unknown name is marked.

In a script, a mistake in an annotation never stops the SQL from running, except where running would be wrong: a connection that does not exist, or an included file that cannot be read.

::: tip Tags are something else
`-- @owner: sales`, with a colon, is a tag. PlumeSQL shows it with the statement and never reads it as an annotation.
:::

## Related

- [Annotations reference](../annotations/) - all of them, one page each
- [Buttons on rows](./row-buttons), [Parameters](./parameters), [Running scripts](./running-scripts)
- [Writing query extensions](./writing-query-extensions) - a script as a tool you keep
- [The specification](../reference/annotations) - the formal text
