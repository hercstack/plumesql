---
outline: [2, 3]
title: "@format-commas"
description: "Where commas go when a list is broken over lines."
---

# @format-commas

Choose where the formatter puts commas in this file.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | at the top of the file |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @format-commas trailing | leading
```

## Examples

`trailing` ends the line with the comma:

```sql
select film_id,
       title,
       rating
from film;
```

`leading` starts the next line with it:

```sql
select film_id
     , title
     , rating
from film;
```

## Behavior

- It is only for this file. Without it, the Formatting settings count.
- Another value is ignored.

## Related

- [`@format-keywords`](./format-keywords), [`@format-indent`](./format-indent), [`@format-width`](./format-width)
- [Formatting](../guide/formatting)
