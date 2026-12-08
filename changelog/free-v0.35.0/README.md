# PlumeSQL 0.35.0

[![PlumeSQL: a tour for PostgreSQL professionals](media/overview.jpg)](https://youtu.be/Ljjnxsff8iM)

A tour of PlumeSQL in a little over nine minutes, 20 features with a chapter
each. The Welcome tab now leads with it.

A new video tour, completion that offers what you mean first, Quick
Fixes for misspelt names, psql commands that answer as psql does, and
big results that hold still while they load.

## Highlights

- **A new video tour:** 20 features in use, a chapter each, at the top of
  the Welcome tab (Help ▸ Welcome), played in place.
- **Completion:** your schemas before PostgreSQL's catalogs, a list as
  wide as its suggestions, and a temporary table offered the moment you
  create it, inside a transaction too.
- **Did You Mean:** a misspelt PL/pgSQL variable, table or enum value gets
  a one-click replacement.
- **psql commands:** `\df`, `\di` and `\dn` answer as psql does, and
  `\d shop.` completes inside the schema.
- **Big results:** the rows you are looking at hold still while millions
  more stream in.
- **Connection icons:** a connection or a group can show a rocket, a
  cloud, a flask or an emoji in place of the PostgreSQL elephant, in its
  color.
- **Groups inside groups:** connection groups nest like folders and move
  by dragging, a connection takes what it does not set from the groups
  around it, and the tree drops its Vault and Discovered folders.

## Writing SQL

### Did You Mean for misspelt names and values

When PlumeSQL checks a script against your database, a misspelt PL/pgSQL
variable (`return v_cont;`), table (`from shop.ordres`), type, function or
enum value (`status = 'shiped'`) now gets a Quick Fix: **Did You Mean**,
with **Replace with** the one existing name that reads like it. When no
name is close, or several are, it offers none. A misspelt column offers
the column PostgreSQL's own hint names, or without a hint its closest
three.

A misspelt column after a table alias (`o.orderd_at`) is now underlined
whole, not only the alias, so hovering the column shows the error and its
Quick Fix.

```setting
parser.suggestions
```

### Completion offers what you mean first

- After `from`, `join` or `update`, your own schemas come before
  PostgreSQL's catalog tables, and in every list of schemas they come
  before `pg_catalog` and `information_schema`.
- At an empty value of a key column (`o.customer_id = `), **Pick from
  customer…** is the first row even when the query uses aliases, so
  Ctrl+Space and Enter open the table to pick the value from.
- A temporary table created inside an open transaction is offered by its
  plain name at once, as it already was in the object tree, instead of
  only after COMMIT or ROLLBACK. The session's internal `pg_temp_` schema
  is no longer offered among the schemas.

### The completion list fits its suggestions

The list grows to its widest suggestion, up to the width of the editor,
so a join's whole condition and each jsonb operator's description show
when there is room. A suggestion still too long has its description
shortened before its name. A column's suggestion shows its type beside
its name; its whole definition (NOT NULL, a default, an identity) is in
the details pane. A width you set by dragging the list's edge is kept for
the lists that follow.

### Performance refactors, where a filter needs an index

On a query that filters or joins on a column of a big table (at least
10,000 rows by the table's statistics) that no index starts with, the
lightbulb now suggests installing
[Performance refactors](https://github.com/hercstack/plumesql/tree/main/extensions/Performance/performance-refactors).
Its refactor writes the missing CREATE INDEX above your query, without
running it. PlumeSQL reads the table's statistics the first time the
lightbulb opens on a connection, so the suggestion can show from the
second time on.

```extensions
performance-refactors
```

## psql commands

### `\df`, `\di` and `\dn` answer as psql does

In a script and on the Console's line:

- `\df` shows psql's columns (Schema, Name, Result data type, Argument
  data types, Type) and finds a function by its name alone. An argument's
  default value is not shown.
- `\di` lists your indexes with their tables; it showed none. `\d` with an
  index's name shows its definition.
- `\dn` lists every schema, as psql does, instead of only the schemas on
  the search path.

### Completion inside a schema

After `\d shop.` or `\df shop.` the list offers only that schema's
objects, and picking one writes `\d shop.orders` instead of repeating the
schema. The hint in an empty script now suggests `\d` with a table of its
connection, instead of `\d film`.

## Big results hold still

In a result of more than about 600,000 rows:

- the rows you are looking at no longer drift forward while more rows
  arrive;
- moving down with the arrow keys no longer leaves the active row up to
  4 pixels under the bottom edge.

## Connection icons

A connection could already have a color. Now it can also have an icon in
place of the PostgreSQL elephant: one of 29 glyphs drawn in the
connection's color, such as a rocket, a cloud, a flask, a bug or a
house, or an emoji, which keeps its own colors.

- Choose it in the connection editor, under **Properties ▸ Icon**: the
  elephant comes first, then the glyphs, then a field where you type an
  emoji. The glyph grid works with the arrow keys.
- A group's editor has the same **Icon**. Its connections that have no
  icon of their own show the group's, as they do with its color.
- In the Connections tree, **Icon** in a connection's right-click menu
  lists the glyphs and **Emoji…**, and the **Icon** row of the connection's
  page in the Properties tab offers the glyphs (see below).

The icon shows where the elephant stood for that connection: in the
Connections tree, on the connection editor's tab, in the script toolbar
and the status bar, at the top of the Objects tab, in the Explorer's marks
of a script's connections and on a diagram's query cards. None of the
glyphs is one PlumeSQL already uses for something else, such as a file, a
table or the padlock of a read-only connection, so a connection never
looks like one of those.

## The Connections tree

### Groups inside groups

A group can now hold other groups, as a folder holds folders, for
example **Production ▸ EU ▸ Frankfurt**. The groups inside a group are
listed first, then its connections, and the number beside a group counts
everything inside it.

- **New Group Inside…** in a group's right-click menu makes a group in it.
  The name is typed in place, right under that group.
- Drag a connection onto any group to move it there, or onto the empty
  space of the tree to take it out of its group.
- Drag a group onto another group to put it inside, or onto the empty
  space to bring it to the top level. Everything inside it moves along:
  its groups, its connections and their settings. **Move Group to…** in
  its right-click menu does the same from the keyboard.
- **Rename group…** renames only the group's own level; the groups inside
  it keep their names.
- **Remove group** no longer leaves its connections without a group: what
  the group held, its connections and the groups inside it, moves up into
  the group around it, or to the top level.
- In the connection editor, typing `Production/EU` in **Group** puts the
  connection in the group EU inside Production.

A connection takes each property it does not set itself from the nearest
group around it that sets it: color, icon, the production guard, the
transaction options, session parameters, client tools and whether it is
checked automatically. **Read only** applies from any group around it.
The connection editor and the Properties tab say which group a value comes
from ("Inherited from group "Production""), with a link to that group's
editor, and a group's own editor now shows what it inherits from the
groups around it.

### No more Vault and Discovered folders

The tree no longer sorts connections into **Vault** and **Discovered**
folders: it holds your groups and your connections, and a connection
outside any group stands at the top level. Its kind is a small round mark
at the right of its row: the vault's mark, or a compass in the accent color
for a connection found in a file or in the environment. The tooltip of the
row names it in a highlighted line ("Discovered: its parameters live in
config/.env"), and when a connection is not available, why it is not
stands below in the error color.

The **Connection kind nodes** and **Connections tree order** settings are
gone with the folders. **Unhide Hidden Connections**, which was on the
Discovered folder's menu, is in the Connections pane's **⋯** menu.

### Quick changes without the editor

- Click a connection in the tree and the Properties tab shows its page:
  its name, description, icon, group, read only, production guard,
  transaction options, session parameters and availability check change
  there at once. What it connects to (host, port, database, user, SSL, the
  SSH tunnel) is shown there and changed in the editor, through
  **Edit Connection…** at the top of the page. A change to read only or to
  a session parameter offers to reconnect the tabs on that connection, as
  the editor does.
- A connection's right-click menu has **Rename**, **Color** (the editor's
  colors), **Icon** and **Properties**.
- **F2** on a connection renames it in place, as on a group or a file. It
  used to open the connection's editor; **Edit**, in the right-click menu
  and on the row, still does.
- With the pointer on a connection, **New Script**, **Browse Objects** and
  **Edit** appear at the right of its row, as an Objects row shows its own;
  a group shows **Edit group**.

## What changed

### The command palette matches the menus

Commands such as **Check Connections**, **New Connection…** and **Cancel
Query** are now spelled the same in the command palette as in the menus.

### A shorter diagram menu

Right-clicking an empty spot on a diagram opens a compact menu at the
pointer: Add Note, Text and Shape Here, Paste Here, Fit the Diagram, Copy
and Save, Show and Display Properties. The rest is grouped under
**Insert Here**, **Layout Method**, **Select By** and, while something is
chosen, **Arrange**, as on the diagram's toolbar.

### `@extension` suggests only what applies

An `-- @extension` line now suggests only extensions that change your
results or offer refactors, and warns when a line names a library that
does nothing on its own.

## Fixed

- **JSON keys show a sample value again** in the completion list's details
  pane, and a foreign key column without a comment shows its definition
  there.
- **Picked values leave the caret after the closing quote.** Picking an
  enum label, a JSON key or path, or an array position from the completion
  list puts the caret after the quote or bracket the editor closed for
  you, so you can keep typing the statement.
- **Completion details wrap between words,** breaking a word only when it
  is wider than the pane.
- **PL/Python completion across lines.** A `plpy.prepare` call written over
  several lines gives the rows of `plpy.execute(plan, ...)` their columns
  as completions, as a one-line call did.
- **Truer warnings for a trigger's missing column.** In PL/V8 and
  PL/Python trigger functions, assigning to a column the table does not
  have now says what happens to the value (it reaches no column, and in
  PL/Python the trigger fails when it returns "MODIFY"), instead of the
  wording for a read.
- **Cleaner hovers in PL/V8.** Hovering a row field the table has no
  column for shows the warning alone, without a bare `any` under it.
- **The Console is called the Console** on its button's tooltip, in its
  filter field and in its messages.
- **No repeated MCP notice.** Reloading or restarting PlumeSQL with the
  MCP server on no longer adds the same "The MCP server is running" entry
  to the Console each time.
- **A click at the end of a line puts the caret there.** The statement's
  commands that stand after a line's text (Run, Explain, Select, Copy)
  began so close to it that a click just past the end of the line, meant
  to put the caret there, could run the statement. They now begin five
  characters after the text.
- **No false warning on a sum of each row's value.** A sum such as
  `sum(oi.quantity * p.price)` over order lines joined to their product
  through its key was marked as counting rows more than once; it no
  longer is. A sum of the looked-up table's own column, such as
  `sum(o.total)` over the lines of each order, is still marked, and its
  warning now names the table whose rows repeat it.
- **Commit's and Rollback's tooltips tell the time right.** A
  transaction opened seconds ago no longer says "open 0s". The tooltips,
  the Properties page and the Settings label for the lock hint say
  "structure changes" where they said "schema changes", the words the
  Console and the production guard already used.
- **No trailing space after a join written for you.** When a dot after a
  foreign key column adds a join and the FROM line ended in a space, the
  space no longer moves to the end of the new join line.
- **The Open VSX section stays open after an install.** Installing a
  theme with Use on its Open VSX page opens Installed in the Extensions
  side tab without folding the Open VSX list you were browsing.

## Tell us what you think

Questions and ideas go to
[Discussions](https://github.com/hercstack/plumesql/discussions), bugs to
[Issues](https://github.com/hercstack/plumesql/issues) or Report a Bug in
the app's menu. The video tours are on
[YouTube](https://www.youtube.com/@plumesql).
