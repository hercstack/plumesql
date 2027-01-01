---
outline: [2, 3]
title: "Run Parameters"
description: "Write $1, $name, {name} or :name in a query and PlumeSQL asks for the values in a form. Labels, defaults, lists to pick from, and answers saved in the script."
---

# Run Parameters

A run parameter is a placeholder in a query. When you run it, a form asks for the value. Values are sent as bound parameters, apart from the SQL, so a quote in a name breaks nothing. Two forms are written into the SQL instead, quoted by the server: `:"name"`, and a value with an [`@inline`](../annotations/inline) line.

```sql
select r.rental_id, r.rental_date
from rental r
where r.customer_id = $customer
  and r.rental_date >= $since;
```

## Ways to write one

| Form | Notes |
|---|---|
| `$1` | PostgreSQL's own. A query copied from an application's code runs as it is. |
| `$name` | With a name |
| `{name}` | With a name |
| `:name`, `:'name'` | As in psql |
| `:"name"` | As in psql, for an identifier: a table or a column. It is written into the SQL, quoted. |

The same name used twice is asked once. Placeholders are not read inside strings, comments, function bodies and the rows of a `copy`. A cast such as `now()::date` is not a parameter.

## The form

The form has a field for each parameter. PostgreSQL says which type each one has, and the field fits it: a date gets a calendar, a boolean two buttons, an enum its labels.

![The form for a statement with seven parameters, with fields that can be picked from the table a key points to](/media/editor-pick-form.webp)

- **NULL** sends `NULL`. An empty number or date is sent as `NULL` too.
- A field marked `*` needs a value.
- `Cmd+Enter` / `Ctrl+Enter` runs, `Escape` cancels.
- The answers of the last run are filled in the next time. PlumeSQL keeps them for each tab.

::: warning
Do not enter a password. The values are remembered, and can be saved in the script.
:::

### Save the answers in the script

Tick **Save in the script**, and the values are written above the query as an [`@inputs`](../annotations/inputs) line. Later runs use them and do not ask:

```sql
-- @inputs $customer=148, $since='2026-01-01'
select r.rental_id, r.rental_date
from rental r
where r.customer_id = $customer
  and r.rental_date >= $since;
```

Text is in single quotes, numbers are not, and `NULL` is written without quotes.

**Next time** says when the form opens again:

| Choice | Line in the script |
|---|---|
| **ask when something is missing** | None |
| **always ask** | [`-- @ask`](../annotations/ask) |
| **never ask** | [`-- @noask`](../annotations/noask) |

With `@noask`, a parameter without a value stops the run with a message. It is not sent as `NULL`.

## Describe a parameter

<TourVideo name="annotations-ask" />

Comment lines above the query give the fields labels, defaults and lists. The name is the parameter's, with its `$` or without it.

```sql
-- @var $customer "Customer"
-- @pick $customer public.customer (customer_id)
-- @var $since "Rented after", "2026-01-01"
-- @var $sort "Order", "newest"
-- @choices $sort newest = latest rental first, oldest = first rental first
-- @help $since The day itself is included.
select r.rental_id, r.rental_date
from rental r
where r.customer_id = $customer
  and r.rental_date >= $since
order by
    case when $sort = 'newest' then r.rental_date end desc,
    case when $sort = 'oldest' then r.rental_date end;
```

| Line | What it adds |
|---|---|
| [`@var`](../annotations/var) | A label, and after a comma a default |
| [`@pick`](../annotations/pick) | A list from a table or a query |
| [`@choices`](../annotations/choices) | A fixed list. No other value is accepted. |
| [`@help`](../annotations/help) | A help text beside the label |

A line above one statement is for that statement. Lines in the file's header, with an empty line after them, are for all.

`@file` and `@dir`, which ask for a path, are for [extensions](./writing-command-extensions) and are not read in a plain script.

## Several statements

A run of several statements asks once, for all their parameters together. A name used in two statements has one value.

A file brought in with [`@include`](../annotations/include) gets its values on the include line, and never from the form:

```sql
-- @include checks/customer.sql $customer=148
```

## When a query should not be asked

- psql's colon forms can meet other text. Set [`run.parameters`](../reference/settings/editor#run-parameters) to `without the colon style` to read only `$1`, `$name` and `{name}`.
- `off` turns parameters off. The script is sent as written.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`run.parameters`](../reference/settings/editor#run-parameters) | `on` | `on`, `without the colon style` or `off` |
| [`editor.refactorParamStyle`](../reference/settings/refactors#editor-refactorparamstyle) | `$name` | The form refactors write |

## Related

- [Running scripts](./running-scripts) - what a run does
- [Refactoring](./refactoring#extract-and-inline) - turn a value into a parameter
- [Row buttons](./row-buttons) - parameters filled from a row
- [Annotations](./annotations) - all the comment lines
