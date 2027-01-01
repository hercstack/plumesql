---
outline: [2, 3]
title: "@var"
description: "Name a value for the file, or ask for it in a form before the run."
---

# @var

Describe a value the file needs: ask for it in a form, or write it once and use it in several places.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | above a statement or a button's statement, or in the file's header |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, or above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @var <name> ["<prompt>", "<default>"]      asks for the value
-- @var <name>=<value>                        sets the value
```

The character after the name decides: `=` sets the value, a space or the end of the line asks for it.

## Examples

### Describe a script's parameters

```sql
-- @var $1 "Store", "1"
-- @var $2 "Rented after", "2022-06-01"
select r.rental_id, r.rental_date, r.customer_id
from rental r
join inventory i on i.inventory_id = r.inventory_id
where i.store_id = $1
  and r.rental_date > $2;
```

The form that asks for the parameters now says "Store" and "Rented after", with the defaults filled in. In a script the name is the parameter's: `$1`, or `since` with or without the query's mark (`$since`, `:since`, `{since}`).

### Ask in an extension

```sql
-- @description Tables larger than a size
-- @var min_mb "At least, in MB", "100"
select schemaname, relname, pg_total_relation_size(relid) / 1024 / 1024 as mb
from pg_stat_user_tables
where pg_total_relation_size(relid) > {min_mb}::bigint * 1024 * 1024
order by mb desc;
```

### A field that starts with the row's value

```sql
select film_id, title, rental_rate from film order by title;

-- @button Change price
-- @var rate "New rental rate", "$rental_rate"
update film set rental_rate = {rate}::numeric where film_id = $film_id;
```

### Write a value once

```text
# @dir out Pick where the object tree goes
# @var tree={out}/{db}-objects
# @confirm Write the tree to {tree}?
# @alert-on-success "Object tree finished", "The tree is in {tree}."
plumesql dump-tree --out={tree}
```

## Behavior

- Everything one statement asks for is asked in one form, in the order written. Closing the form runs nothing.
- **With no default, an answer is required.** With a default, even the empty one `""`, the field may be left as it is.
- The value is data, never code. In SQL it is a bound parameter; in a command it is one argument.
- For a query, a switch beside the field gives NULL. An empty field is an empty string.
- A default may hold placeholders and, above a button, the row's `$column` values.
- A set value may use placeholders and asked inputs, but not another set `@var`. An empty one is reported.
- A name PlumeSQL already fills, such as `{db}`, cannot be used, and a name is declared once.

::: warning
The value is shown wherever the file uses it. Never ask for a password with `@var`.
:::

## Related

- [`@pick`](./pick) - a list to choose from, from a query or a table
- [`@choices`](./choices) - one of the values written here
- [`@help`](./help) - an explanation beside the field
- [`@inputs`](./inputs) - answers written in the file
- [Parameters](../guide/parameters)
