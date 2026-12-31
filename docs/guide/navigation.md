---
outline: [2, 3]
title: "Navigation"
description: "Hover over a name, go to a table's definition, find every use of a column, rename it and update the scripts that name it, and find your way in a long script with the Outline."
---

# Navigation

Every name in a script leads somewhere: a table to its definition, a column to the places that use it, a keyword to its page in the PostgreSQL documentation. The keys are the ones Visual Studio Code uses.

<TourVideo name="navigate" />

## Keys

| Do | macOS | Windows and Linux |
|---|---|---|
| Show the hover at the cursor | `Cmd+K Cmd+I` | `Ctrl+K Ctrl+I` |
| Go to definition | `F12` or `Cmd+click` | `F12` or `Ctrl+click` |
| Peek at the definition | `Alt+F12` | `Alt+F12` |
| Go to references | `Shift+F12` | `Shift+F12` |
| Find all references | `Shift+Alt+F12` | `Shift+Alt+F12` |
| Rename | `F2` | `F2` |
| Next, previous problem | `F8`, `Shift+F8` | `F8`, `Shift+F8` |
| Go to an object | `Cmd+Shift+O` | `Ctrl+Shift+O` |
| Go to a tab or file | `Cmd+P` | `Ctrl+P` |
| Go back | `Ctrl+-` | `Alt+Left` |
| Open Properties, with the Outline | `Cmd+Shift+Y` | `Ctrl+Shift+Y` |

## Hover

Rest the mouse on a word.

- On a table, view, column or function: what it is, its comment, its size, a part of its definition, and links to browse its rows, open its DDL or show it in the object tree.
- On a keyword or an operator: what it does, with the syntax for your server's version and a link to its page. See [PostgreSQL documentation](./postgresql-docs).
- On an [annotation](./annotations): what it does.
- On a marked word: the [problem](./checks) and its fixes.

The eye icon on a hover turns it off for that kind of object or that keyword, turns off all hovers, or shows them only while `Cmd` / `Ctrl` is held.

## Go to definition

`F12` on a name opens where it is defined:

| On | It opens |
|---|---|
| A table, view, function or type | Its DDL |
| An alias of a table | The DDL of that table |
| A variable or parameter in a function's body | Its declaration |
| A keyword or one of PostgreSQL's functions | Its page in the documentation |
| The path of an [`@include`](../annotations/include) line | That file |

On the name of a CTE use `Shift+F12`, which lists its places in the query.

`Alt+F12` shows the same as `F12` in place, under the line, without leaving the script.

::: tip In a browser
There `F12` opens the browser's developer tools. Use `Cmd+click` / `Ctrl+click`.
:::

## Find every use

`Shift+F12` on a column, a table or a function lists its uses in place: in your scripts, and in the views and functions of the database. `Shift+Alt+F12`, **Find All References**, lists them in the **Search** tab, where they stay while you work through them.

```sql
select c.first_name, c.last_name
from customer c;
```

On `first_name`, the list has the views that select it and the scripts of the workspace that name it. A column of the same name in another table is not listed.

![The uses of first_name: in this script, in a view, and in two report scripts](/media/editor-references.webp)

## Rename

`F2` depends on what the cursor is on:

- **An alias, a CTE, a variable or a parameter** is renamed in every place in the statement or the function.
- **A table, a column or another object** is renamed in the database. PlumeSQL writes the `alter ... rename` into a new script, for you to read and run:

```sql
alter table public.customer
    rename column first_name to given_name;
```

### Update the scripts that name it

PostgreSQL follows a rename in views. It does not follow it in the text of function bodies, and your files are outside of the database. After the rename is committed, the Console offers **Update usages**. It lists every place, grouped by file:

- a ticked place reads the renamed object for certain;
- the others are for you to decide, such as an old migration.

Untick what should stay and confirm. The files are changed, nothing is run.

![The dialog after a rename: four places ticked, a migration left unticked](/media/editor-update-usages.webp)

## The Outline

The Outline is in the **Properties** tab, `Cmd+Shift+Y` / `Ctrl+Shift+Y`. It lists the script's statements, and under each its CTEs and the objects it reads and writes. In a function it shows parameters, variables, blocks and queries.

- Click a statement to go to it.
- Click an object to find it in the script. Double-click it to open its DDL. Both can be changed.
- Right-click a statement to run, explain, select or copy it. Right-click a CTE to run its body alone.
- Right-click an object to browse its data, peek at its definition, show it in the object tree or copy its name.
- Problems the server found show on the statement's row.

The button in its header opens the statement under the cursor and closes the others as you move.

## Inlay hints

Inlay hints are small labels in the text that name what you do not see: the parameter of each argument in a call, and what the function returns. They are off. `Alt+I` switches them on:

```sql
select film_in_stock(1, 2);
```

is then shown with `p_film_id:` and `p_store_id:` in front of the two numbers. Your text does not change. Types of selected columns can be shown too.

## Many places at once

| Do | macOS | Windows and Linux |
|---|---|---|
| Add the next occurrence to the selection | `Cmd+D` | `Ctrl+D` |
| Select all occurrences | `Cmd+Shift+L` | `Ctrl+Shift+L` |
| Move the line | `Alt+Up`, `Alt+Down` | `Alt+Up`, `Alt+Down` |
| Copy the line | `Shift+Alt+Up`, `Shift+Alt+Down` | `Shift+Alt+Up`, `Shift+Alt+Down` |
| Comment the line | `Cmd+/` | `Ctrl+/` |
| Search in files | `Cmd+Shift+F` | `Ctrl+Shift+F` |

## Limits

- Names come from what PlumeSQL has read of the connection's objects. Without a connection, only names inside the script are followed.
- SQL built from strings, as in `execute format(...)`, is not followed.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`editor.hover`](../reference/settings/assistance#editor-hover) | `on` | Hovers: `on`, `off` or `onKeyboardModifier` |
| [`editor.hoverDelay`](../reference/settings/assistance#editor-hoverdelay) | `300 ms` | How long the mouse rests before one shows |
| [`editor.hoverObject`](../reference/settings/assistance#editor-hoverobject) | `on` | Hovers on your objects |
| [`editor.hoverReference`](../reference/settings/assistance#editor-hoverreference) | `on` | Hovers on keywords and operators |
| [`editor.inlayHints`](../reference/settings/assistance#editor-inlayhints) | `off` | Inlay hints |
| [`editor.inlayColumnTypes`](../reference/settings/assistance#editor-inlaycolumntypes) | `off` | Types after selected columns, when the hints are on |
| [`outline.click`](../reference/settings/outline#outline-click) | `find` | What a click on an object does |
| [`outline.dblclick`](../reference/settings/outline#outline-dblclick) | `ddl` | What a double click does |
| [`outline.autoExpand`](../reference/settings/outline#outline-autoexpand) | `on` | Opens the statement under the cursor |

## Related

- [Objects](./objects) - the object tree
- [PostgreSQL documentation](./postgresql-docs) - the pages the hovers link to
- [Highlighter](./highlighter) - mark text to come back to
- [Keyboard shortcuts](../reference/shortcuts) - all of them
