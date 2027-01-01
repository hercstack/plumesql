---
outline: [2, 3]
title: "@toolbar"
description: "A button for a script or an extension in the extensions toolbar, over the editor or on a result."
---

# @toolbar

Give the file a button that is always one click away.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | at the top of the file, beside [`@face result`](./face) or `run` |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @toolbar [<place>] [<icon>] [<label>]
```

Everything is optional. `@toolbar` alone puts an icon in the extensions toolbar, named after the file.

## Places

| Place | Where |
|---|---|
| no word, or `start` | the extensions toolbar, a row under the title bar. This is the default |
| `editor` | the toolbar of the script you are in; it runs on that script's connection |
| `results` | the header of the first result |

Older files can have other words: `end`, `left`, `right`, `left-below`, `right-below`, `left-bottom`, `right-bottom` and `statusbar`. They are still read, and the button stands in the extensions toolbar.

## Icons

| Written | Is |
|---|---|
| `<svg ...>...</svg>` | your own drawing |
| `<logo/>` | the extension's icon in the Marketplace |
| `<kind/>` or nothing | the icon of its kind, query or command |

## Examples

```sql
-- @description What is running now
-- @toolbar <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> Activity
select pid, usename, state, query
from pg_stat_activity
where state <> 'idle';
```

A button on a result, for the tables its query reads:

```sql
-- @toolbar results Size
-- @for table
select pg_size_pretty(pg_total_relation_size({object}::regclass)) as total;
```

## Behavior

- The button runs the extension. A script's button opens the script, as a click on it does.
- A script's button stands in the extensions toolbar only. A script in the workspace's folder asks first, in the Console: **Add Button** or **Don't Add**.
- Of an SVG only plain shapes and drawing attributes are kept: `g`, `path`, `circle`, `ellipse`, `rect`, `line`, `polyline`, `polygon`. Scripts, styles and links are taken out.
- `currentColor` follows the theme.
- A label that starts with a place word is written after an icon.

## Related

- [`@color`](./color), [`@face`](./face)
- [Extensions](../guide/extensions)
