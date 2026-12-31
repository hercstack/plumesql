---
outline: [2, 3]
title: "Formatting"
description: "Format a statement, a selection or a whole script. Choose the case of keywords, where commas stand, the indent and the width, define variants of your own, or set a style per file."
---

# Formatting

The formatter lays out SQL: keywords in one case, clauses on their own lines, long lists broken. It changes layout and nothing else. After formatting, PlumeSQL compares the result with your statement, token by token, and keeps your text if anything differs.

## Format

| What | macOS | Windows and Linux |
|---|---|---|
| The whole script | `Shift+Alt+F` | `Shift+Alt+F` |
| The statements the selection touches | `Cmd+K Cmd+F` | `Ctrl+K Ctrl+F` |
| One statement | The **Format** button beside it in the gutter | The same |

The commands are also in the right-click menu: **Format Statement**, **Format Document With…**, **Format Selection With…**.

```sql
SELECT c.customer_id, c.first_name, c.last_name, c.email, count(*) AS rentals FROM customer c JOIN rental r ON r.customer_id = c.customer_id WHERE c.active = 1 GROUP BY c.customer_id ORDER BY rentals DESC;
```

becomes

```sql
select
    c.customer_id,
    c.first_name,
    c.last_name,
    c.email,
    count(*) as rentals
from customer c join rental r on r.customer_id = c.customer_id
where c.active = 1
group by c.customer_id
order by rentals desc;
```

A statement that fits the width stays on one line, and so does each clause that fits.

## Choose how

A format asks how, with this list:

| Variant | What it does |
|---|---|
| **Default** | Your settings |
| **Compact** | One line where the statement allows it |
| **Expanded** | Every clause and every item on its own line |
| **Uppercase Keywords** or **Lowercase Keywords** | The other case than your settings |
| **Leading Commas** or **Trailing Commas** | The other comma style than your settings |

If you always want the default, set [`format.ask`](../reference/settings/formatting#format-ask) to `off`. The list is then still under **Format Document With…** and in the right-click menu of the gutter's **Format** button.

### Your own variants

Name a set of options in [`format.variants`](../reference/settings/formatting#format-variants), and it joins the list. In `settings.json`:

```json
{
  "format.variants": {
    "Report style": {
      "keywordCase": "upper",
      "commaStyle": "leading",
      "maxWidth": 60
    }
  }
}
```

The same query in this style:

```sql
SELECT
    c.customer_id
    , c.first_name
    , c.last_name
    , c.email
    , count(*) AS rentals
FROM customer c
JOIN rental r ON r.customer_id = c.customer_id
WHERE c.active = 1
GROUP BY c.customer_id
ORDER BY rentals DESC;
```

An option you leave out keeps your setting.

| Option | Values |
|---|---|
| `keywordCase` | `lower`, `upper`, `preserve` |
| `commaStyle` | `trailing`, `leading` |
| `indent` | A number of spaces, 1 to 16 |
| `maxWidth` | A number of characters |

## One file, its own style

Annotations in a file's header override the settings, so a file is formatted the same for everyone:

```sql
-- @format-keywords upper
-- @format-commas leading
-- @format-indent 2
-- @format-width 100

SELECT film_id, title FROM film;
```

See [`@format-keywords`](../annotations/format-keywords), [`@format-commas`](../annotations/format-commas), [`@format-indent`](../annotations/format-indent) and [`@format-width`](../annotations/format-width).

To give a team one style, put the settings in the workspace, in a `.plumesql/settings.json` that you commit. See [Settings and keyboard](./settings-and-keyboard) and [`settings.workspaceStorage`](../reference/settings/application#settings-workspacestorage).

## What it leaves alone

- A statement with a syntax error stays as you typed it. The others are formatted.
- Comments stay where they are, and strings keep every character.
- [Run parameters](./parameters) such as `$name` and `:name` are kept.
- The body of a function between `$$` stays as you wrote it, in every language.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`format.keywordCase`](../reference/settings/formatting#format-keywordcase) | `lower` | Case of keywords. `preserve` keeps them as typed. |
| [`format.commaStyle`](../reference/settings/formatting#format-commastyle) | `trailing` | Commas at the end of a line, or at the start of the next |
| [`format.indent`](../reference/settings/formatting#format-indent) | `4` | Spaces per level |
| [`format.maxWidth`](../reference/settings/formatting#format-maxwidth) | `80` | The width a statement breaks at, 20 or more |
| [`format.ask`](../reference/settings/formatting#format-ask) | `on` | Asks how before each format |
| [`format.variants`](../reference/settings/formatting#format-variants) | `{}` | Your own variants |
| [`outline.format`](../reference/settings/outline#outline-format) | `button` | The format variants in the Outline |

## Related

- [Refactoring](./refactoring) - changes to the query itself
- [Annotations](./annotations) - comments that work
- [Settings: Formatting](../reference/settings/formatting) - every option
