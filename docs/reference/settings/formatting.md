---
title: "Settings: Formatting"
description: "Every Formatting setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Formatting

6 settings, under **Settings > Formatting** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

### Formatter keyword case {#format-keywordcase}

`format.keywordCase`

How the formatter writes SQL keywords.

- **Default:** `lower`
- **Values:**
  - `lower`: In lowercase: `select`.
  - `upper`: In uppercase: `SELECT`.
  - `preserve`: As you typed them.
- **Scope:** global or workspace
- **Since:** 0.21.0

A keyword used as a name (a column called `name`) is never changed. A file's own `@format-keywords` line overrides this for that file.

### Formatter comma style {#format-commastyle}

`format.commaStyle`

Where the comma goes when the formatter splits a list over several lines.

- **Default:** `trailing`
- **Values:**
  - `trailing`: At the end of each line.
  - `leading`: At the start of the next line, which makes each item easy to comment out.
- **Scope:** global or workspace
- **Since:** 0.21.0

A list that fits on one line is not affected. A file's own `@format-commas` line overrides this for that file.

### Formatter indent width {#format-indent}

`format.indent`

Spaces per nesting level in formatted SQL, for example the items of a split list, a subquery's body or a condition continued under its WHERE.

- **Default:** `4`
- **Scope:** global or workspace
- **Since:** 0.21.0

### Formatter line width {#format-maxwidth}

`format.maxWidth`

The line width the formatter aims for, in characters. A statement that fits stays on one line. A longer one is split into its clauses, and a list or condition that is still too long gets one item per line.

- **Default:** `80`
- **Scope:** global or workspace
- **Since:** 0.21.0

Comments do not count toward the width. The smallest width is 20. A file's own `@format-width` line overrides this for that file.

### Ask how to format {#format-ask}

`format.ask`

When on, every format (Format Document, Format Selection, and Format in the gutter and the lens) first asks which variant to use, in a list beside the caret or the button you clicked. When off, it formats with these settings at once, and Format With... asks.

- **Default:** `on`
- **Values:** `off`, `on`
- **Scope:** global or workspace
- **Since:** 0.24.0

The variants: Default (these settings, with a file's own `@format-*` lines over them), Compact, Expanded, the keyword case and the comma style turned the other way, and your own from `format.variants`.

### Your format variants {#format-variants}

`format.variants`

Your own named format variants, offered by Format With... and, when `format.ask` is on, by every format. A variant changes only the settings it names and keeps the rest.

- **Default:** `{}`
- **Scope:** global or workspace
- **Since:** 0.24.0

Edit them in settings.json, for example `"Report style": { "keywordCase": "upper", "commaStyle": "leading", "maxWidth": 60 }`. The fields are `keywordCase` (`lower`, `upper`, `preserve`), `commaStyle` (`trailing`, `leading`), `indent` (1 to 16) and `maxWidth`.
