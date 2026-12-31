---
outline: [2, 3]
title: "@format-keywords"
description: "The case of SQL keywords when this file is formatted."
---

# @format-keywords

Choose how the formatter writes keywords in this file.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | at the top of the file |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @format-keywords lower | upper | preserve
```

| Value | Keywords |
|---|---|
| `lower` | are written in lower case |
| `upper` | are written in upper case |
| `preserve` | stay as you typed them |

## Examples

```sql
-- @format-keywords upper

SELECT title FROM film WHERE rating = 'PG';
```

## Behavior

- It is only for this file. Without it, the Formatting settings count.
- The other `@format-*` lines can stand beside it, one per option.
- Another value is ignored.

## Related

- [`@format-commas`](./format-commas), [`@format-indent`](./format-indent), [`@format-width`](./format-width)
- [Formatting](../guide/formatting)
