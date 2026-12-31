---
outline: [2, 3]
title: "@format-width"
description: "The line width the formatter aims for in this file."
---

# @format-width

Choose how long a line may be before the formatter breaks it in this file.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | at the top of the file |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @format-width <columns>
```

## Examples

```sql
-- @format-width 100
```

## Behavior

- The value is a whole number from 20 to 999.
- It is only for this file. Without it, the Formatting settings count.

## Related

- [`@format-keywords`](./format-keywords), [`@format-commas`](./format-commas), [`@format-indent`](./format-indent)
- [Formatting](../guide/formatting)
