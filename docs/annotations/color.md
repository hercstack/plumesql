---
outline: [2, 3]
title: "@color"
description: "A color for a file's row, tab and button."
---

# @color

Give the file a color. Its row, its tab and its toolbar button wear it.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | at the top of the file |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | **yes** | at the top of the file, after `//` |

## Syntax

```text
-- @color <name>
```

The names: `blue`, `cyan`, `teal`, `green`, `olive`, `amber`, `orange`, `red`, `pink`, `lavender`.

## Examples

```sql
-- @description Delete the test orders
-- @color red
delete from orders where note = 'test';
```

## Behavior

- Each name is drawn in a shade that reads well in the theme you use, so values such as `#ff0000` are not accepted.
- A color only marks the file. To be asked before it runs, add [`@confirm`](./confirm).

## Related

- [`@toolbar`](./toolbar)
- [Appearance](../guide/appearance)
