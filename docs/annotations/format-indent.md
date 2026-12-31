---
outline: [2, 3]
title: "@format-indent"
description: "Spaces per level when this file is formatted."
---

# @format-indent

Choose how many spaces the formatter indents by in this file.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | at the top of the file |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @format-indent <spaces>
```

## Examples

```sql
-- @format-indent 2
```

## Behavior

- The value is a whole number from 1 to 99.
- It is only for this file. Without it, the Formatting settings count.

## Related

- [`@format-keywords`](./format-keywords), [`@format-commas`](./format-commas), [`@format-width`](./format-width)
- [Formatting](../guide/formatting)
