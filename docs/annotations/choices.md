---
outline: [2, 3]
title: "@choices"
description: "Make an input a choice among values written in the file."
---

# @choices

Make an asked input a choice among a few values.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | above a statement or a button's statement, or in the file's header |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, or above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @choices <name> <value> [= <description>] [, ...]
```

## Examples

```sql
-- @var {rating} "Rating", "PG"
-- @choices {rating} G = everyone, PG = parents decide, R = 17 and over
select title, rental_rate
from film
where rating = {rating}::mpaa_rating
order by title;
```

A value or a description with a comma or an `=` is written in double quotes:

```sql
-- @choices storage ssd = "local SSD, or NVMe", network = a cloud volume, hdd = spinning disks
```

## Behavior

- The answer is one of the values, exactly as written. Nothing else can be typed, and NULL is not offered.
- Up to four short values stand side by side; more or longer ones are a drop-down list. The descriptions are shown beside them.
- The server is not asked for anything.
- There are at least two values, and each is written once.
- If the input has a default, it has to be one of the values.
- In a script the name is the parameter's, with its mark (`$rating`, `{rating}`) or without it.
- A command extension accepts the line, but its form shows an ordinary text field.
- Without a [`@var`](./var) for the name, `@choices` declares the input itself.

## Related

- [`@pick`](./pick) - values from a query or a table
- [`@help`](./help) - explain the input
- [`@var`](./var)
