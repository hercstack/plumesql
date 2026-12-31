---
outline: [2, 3]
title: "@parse"
description: "How the editor shows what the server finds in this file."
---

# @parse

PlumeSQL sends every statement to the server to be parsed, without running it. This line says where the findings are shown for this file.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | at the top of the file |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @parse off | markers | outline | both
```

| Value | Shown |
|---|---|
| `off` | nowhere |
| `markers` | as squiggles in the editor |
| `outline` | on the statement's row in the Outline |
| `both` | in both |

## Examples

```sql
-- @parse off

-- A script for another server, where these tables exist.
select * from legacy_orders;
```

## Behavior

- Without the line, the **Dynamic parser** setting counts.
- To quiet one error code only, use [`@allow`](./allow).
- A value that is none of the four is ignored.

## Related

- [`@allow`](./allow)
- [Checks](../guide/checks)
