---
outline: [2, 3]
title: "Annotations"
description: "Every annotation PlumeSQL reads in the comments of a SQL script or an extension: buttons on rows, forms, formats, charts, connections, safety and commands."
---

# Annotations

An annotation is a line in a comment that PlumeSQL reads, such as `-- @button Mark paid`. To `psql` and every other tool it is a comment. For how they work, start with the [Annotations guide](../guide/annotations). Not every annotation works in every file: see [where each one works](#where-each-one-works).

```sql
-- @format amount = fmt.currency(value, 'USD')
-- @hide payment_id
select payment_id, payment_date, amount
from payment
order by payment_date desc
limit 50;

-- @button Refund
-- @confirm Refund $amount?
update payment set amount = 0 where payment_id = $payment_id;
```

## Buttons on rows

- [`@button`](./button) - a statement that acts on the clicked row
- [`@open`](./open) - a statement that opens the clicked row's details
- [`@on`](./on) - put the button on an existing column
- [`@at`](./at) - where the button's own column stands
- [`@confirm`](./confirm) - ask before it runs
- [`@link`](./link) - open another script with this row's values
- [`@hide`](./hide) - keep a column out of the grid
- [`@noedit`](./noedit) - the buttons are the only way to change rows
- [`@inline`](./inline) - for statements that take no parameters

## Questions and answers

- [`@var`](./var) - ask for a value, or name one
- [`@pick`](./pick) - a list from a query or a table
- [`@choices`](./choices) - one of the values written in the file
- [`@help`](./help) - an explanation beside the field
- [`@file`](./file) - ask for a file
- [`@dir`](./dir) - ask for a folder
- [`@inputs`](./inputs) - the answers, written in the file
- [`@ask`](./ask) - always ask
- [`@noask`](./noask) - never ask

## How the result looks

<TourVideo name="annotations-look" />

- [`@format`](./format) - format a column with a formula
- [`@computed`](./computed) - add a calculated column
- [`@extension`](./extension) - apply an extension, such as a chart

## Where and what runs

- [`@connection`](./connection) - the connection it runs on
- [`@include`](./include) - run another file here
- [`@refresh`](./refresh) - run again on a timer

## Safety

<TourVideo name="annotations-file" />

- [`@readonly`](./readonly) - change nothing, enforced by the server
- [`@confirm-writes`](./confirm-writes) - ask before every change

## The editor

- [`@allow`](./allow) - quiet a check
- [`@parse`](./parse) - where the server's findings are shown
- [`@format-keywords`](./format-keywords) - keyword case
- [`@format-commas`](./format-commas) - where commas go
- [`@format-indent`](./format-indent) - spaces per level
- [`@format-width`](./format-width) - line width

## How a file is shown

<TourVideo name="annotations-more" />

- [`@description`](./description) - one line about it
- [`@color`](./color) - its color
- [`@toolbar`](./toolbar) - a button for a script or an extension
- [`@face`](./face) - what a click on it opens
- [`@remember`](./remember) - open a script's fields with their last values
- [`@for`](./for) - the things an extension is offered on

## Command extensions

- [`@env`](./env) - an environment variable, and the only place for the password
- [`@args`](./args) - let the caller add arguments
- [`@open-on-success`](./open-on-success), [`@open-on-failure`](./open-on-failure), [`@open-on-done`](./open-on-done) - open a file afterwards
- [`@alert-on-success`](./alert-on-success), [`@alert-on-failure`](./alert-on-failure), [`@alert-on-done`](./alert-on-done) - show a message afterwards

## Where each one works

- **Script**: a `.sql` file, or a query tab.
- **[Query extension](../guide/writing-query-extensions)**: a `.plumesql.sql` file. It runs SQL.
- **[Command extension](../guide/writing-command-extensions)**: a `.plumesql.run` file. It runs a program, and its comments start with `#`.
- **[JavaScript extension](../guide/writing-grid-extensions)**: a `.plumesql.js` file, with formats, [views](../guide/writing-result-views), refactors or model exports. Its comments start with `//`.

Themes, icon themes, diagram styles and packs are not SQL or programs, and read no annotations.

| Annotation | Script | Query extension | Command extension | JavaScript extension |
|---|:---:|:---:|:---:|:---:|
| [`@button`](./button) | yes | yes |  |  |
| [`@open`](./open) | yes | yes |  |  |
| [`@on`](./on) | yes | yes |  |  |
| [`@at`](./at) | yes | yes |  |  |
| [`@confirm`](./confirm) | yes | yes | yes |  |
| [`@hide`](./hide) | yes | yes |  |  |
| [`@noedit`](./noedit) | yes | yes |  |  |
| [`@inline`](./inline) | yes | yes |  |  |
| [`@var`](./var) | yes | yes | yes |  |
| [`@pick`](./pick) | yes | yes | yes |  |
| [`@choices`](./choices) | yes | yes | yes |  |
| [`@help`](./help) | yes | yes | yes |  |
| [`@file`](./file) |  | yes | yes |  |
| [`@dir`](./dir) |  | yes | yes |  |
| [`@inputs`](./inputs) | yes | yes |  |  |
| [`@ask`](./ask) | yes | yes |  | its own |
| [`@noask`](./noask) | yes | yes |  |  |
| [`@format`](./format) | yes | yes |  |  |
| [`@computed`](./computed) | yes | yes |  |  |
| [`@extension`](./extension) | yes | yes |  |  |
| [`@connection`](./connection) | yes | yes | yes |  |
| [`@link`](./link) | yes |  |  |  |
| [`@include`](./include) | yes |  |  |  |
| [`@refresh`](./refresh) |  | yes |  |  |
| [`@readonly`](./readonly) | yes | yes |  |  |
| [`@confirm-writes`](./confirm-writes) | yes | yes |  |  |
| [`@allow`](./allow) | yes | yes |  |  |
| [`@parse`](./parse) | yes | yes |  |  |
| [`@format-keywords`](./format-keywords) | yes | yes |  |  |
| [`@format-commas`](./format-commas) | yes | yes |  |  |
| [`@format-indent`](./format-indent) | yes | yes |  |  |
| [`@format-width`](./format-width) | yes | yes |  |  |
| [`@description`](./description) | yes | yes | yes | yes |
| [`@color`](./color) | yes | yes | yes | yes |
| [`@toolbar`](./toolbar) | yes | yes | yes |  |
| [`@face`](./face) | yes | yes | yes |  |
| [`@remember`](./remember) | yes |  |  |  |
| [`@for`](./for) |  | yes | yes | its own |
| [`@env`](./env) |  |  | yes |  |
| [`@args`](./args) |  |  | yes |  |
| [`@open-on-success`](./open-on-success) |  |  | yes |  |
| [`@open-on-failure`](./open-on-failure) |  |  | yes |  |
| [`@open-on-done`](./open-on-done) |  |  | yes |  |
| [`@alert-on-success`](./alert-on-success) |  |  | yes |  |
| [`@alert-on-failure`](./alert-on-failure) |  |  | yes |  |
| [`@alert-on-done`](./alert-on-done) |  |  | yes |  |

**its own**: a JavaScript extension reads a line with this name, but it means something else there. The annotation's page says what.

In a query extension, most annotations go above the query, the first statement in the file. Only [`@button`](./button), [`@open`](./open), [`@on`](./on), [`@at`](./at), [`@confirm`](./confirm), [`@inline`](./inline) and the inputs ([`@var`](./var), [`@pick`](./pick), [`@choices`](./choices), [`@help`](./help), [`@file`](./file), [`@dir`](./dir)) can go above a button's statement.

## Other names

| Name | Is |
|---|---|
| `@desc` | [`@description`](./description) |
| `@row-action`, `@action` | [`@button`](./button) |

## Related

- [Annotations guide](../guide/annotations) - placement, values, placeholders
- [The specification](../reference/annotations) - the formal text, for tools that read or write these files
- [Writing query extensions](../guide/writing-query-extensions), [Writing command extensions](../guide/writing-command-extensions)
