# PlumeSQL 0.34.0

## Highlights
- **Your database's structure for Claude Code and Cursor:** a built-in MCP server gives an AI
  tool you run the tables, columns, keys, comments and DDL PlumeSQL has read, without contacting
  the database. A button in the title bar shows while it runs, and the AI page lists what it
  serves and every request it answered.
- **Model extensions:** a new kind of extension marks the database's model on diagram cards,
  in a Database Dictionary's preview, in the object tree and on Properties pages, or writes the
  model for another tool (DBML, PlantUML, dbt sources).
- **The Marketplace says what an extension changes:** each extension shows the parts of the
  window it changes once installed (Results, SQL editor, Objects, Diagram and more), and its
  page draws the window with those parts marked.
- **Tags in comments:** `@owner: payments` or `@pii: email` at the end of a comment shows as a
  chip wherever the comment shows, in the color your team gives the key, and a model extension
  can read it. A statement of a script carries tags the same way, in the comment above it. Click
  a tag to find what carries it, in the object tree, on a diagram, in a Database Dictionary or
  across your scripts, add them to a diagram, list them on the console line, or let an AI client
  ask for them.
- **Snippets:** your own pieces of SQL in VS Code's snippet format, written by typing a prefix
  or picked from Insert Snippet, kept for yourself or shared with your team in the workspace's
  settings, listed and edited on the Settings page; Import from VS Code brings your SQL snippets
  over.
- **Diagram styles:** a diagram's look saved as a style file that several diagrams draw in,
  shared with your team in the repository, and four ready styles in the Marketplace.
- **Six shapes on diagrams:** data store, service, queue, cloud, actor and decision, to draw
  what stands around the database, added from Insert ▸ Shape or the Properties Tools page.
- **Comic strip balloons on diagrams:** a note can be a speech balloon or a thought balloon that
  points at what it is attached to, with a tail or a trail of bubbles.
- **Keyboard shortcuts you can change in one window:** record a new shortcut on its row, see
  when two commands are on the same keys, and search by the keys themselves. The Settings page's
  map is in four parts, and Modified shows only what you changed.
- **Every view where you want it:** drag a tab to move Connections, Objects, Explorer,
  Extensions, Search, Properties, the Terminal or the Console between the two sidebars and the
  bottom panel, or stand it above or below another view in a sidebar; the Console also becomes a
  tab of the editor. Reset Layout puts them all back.
- **Views of your own:** gather extensions, files and folders, or tables and functions into a
  view you name, a tab of its own beside Extensions, the Explorer or Objects. A sidebar with
  more tabs than it has room for puts the rest under a **…** button.
- **Split terminals:** two or three terminals side by side in one tab, as in VS Code and with
  VS Code's keys.
- **Command extensions open where you want them:** psql, a backup or any other command
  extension can open in the editor area, the bottom panel or either sidebar, each extension with
  its own choice, and a running one moves between them like any terminal.
- **Run an extension from the terminal:** `pl psql` in PlumeSQL's terminal runs the psql
  extension, and `pl help` lists what you can run there.
- **Languages from Open VSX:** a file PlumeSQL shows as Plain Text, such as a `.dbml`, can be
  colored by a language made for VS Code, found from a suggestion in the Console and installed
  from open-vsx.org with its license shown first. Only its grammar is kept; the package's code
  never runs.
- **A menu bar that fits beside the MacBook camera:** eight menus instead of eleven, with
  connections, diagrams and dictionaries together in one Database menu.
- **Every layout from the View menu:** sidebars, panels, arrangements, tab layouts and Zen Mode
  in View ▸ Layout.
- **One error for a server that is down:** while a database is not answering, the attempts to
  reach it are counted on one Console entry instead of adding an error each time.
- **The console line runs scripts and builds diagrams:** paste several lines and they run one
  statement at a time; `diagram.new("shop", db.shop)` makes a diagram, and `diagram` does most
  of what the canvas does. `connect("postgres://…")` makes a connection and `settings.editor.fontSize = 15`
  changes a setting. Help ▸ Console Reference lists everything the line offers.

## AI: the MCP server

PlumeSQL can now give an AI tool you run on your computer, such as Claude Code or Cursor, the
structure of your databases as PlumeSQL last read it: the connections, and for each its schemas,
tables, views, functions and types with their columns, keys, references, comments and DDL. The
tool asks; PlumeSQL answers from what it already holds. It never contacts a database, runs no
query and sends no rows.

Turn it on in **Help ▸ AI** (or **PlumeSQL: AI** in the palette), on the **MCP server** page:

- It listens on `127.0.0.1` at port 7434, which you can change, and answers only a client that
  sends its token. The page shows the token and has **New Token**. A port another program uses
  is refused when you set it, with the reason in the Console, and the server stays at the port
  it had.
- **Claude Code**: the page has the `claude mcp add` command to run once, with the address filled
  in. The command reads the token from the file PlumeSQL keeps it in, so the token is not on the
  screen and does not stay in your shell's history. **Copy Command** copies it, and **Run in
  Terminal** runs it in PlumeSQL's Terminal. Below it is the command that takes PlumeSQL out of
  Claude Code again, `claude mcp remove plumesql --scope user`, with the same two buttons.
  **Cursor**: the page has the entry to add to `~/.cursor/mcp.json`.
- Connections of the **Production** group are left out unless you choose **Show**.
- A connection is described only after PlumeSQL has read its structure, which happens the first
  time you open it.

The server is off until you turn it on. **AI features** on the AI page's Overview is one switch
for PlumeSQL's AI features, today the MCP server: off, it stops the server, and the page then
shows that switch alone.

### You see when it runs and what it is asked

While the server runs, a plug button stands at the right end of the title bar, after a thin line
that follows the Console button, and it goes away when the server stops. Each time an AI tool
calls one of the server's tools, a ring ripples out of the button. Its tooltip says the server's
address, how many connections it serves and how many it leaves out, and how many tool calls it
has answered since PlumeSQL started, with the last one. A click opens the AI page. Taken out of
the title bar (right-click the title bar), the button stands in the status bar instead.

The Console says when the server starts, with the connections it serves, its tools and what it
leaves out; when it stops; when it moves to another port, since an AI tool set up with the old
address needs the new one; and when it cannot open its port.

The AI page has three more pages beside **MCP server**:

- **What it answers**: the connections it serves and when PlumeSQL last read each one, those it
  leaves out and why, the text an AI tool is given when it connects, each tool with what the AI
  tool is told about it and what it answers, the prompts, what is never sent and who can reach
  the server.
- **Recent calls**: the last 50 tool calls an AI tool made since PlumeSQL started, with their
  arguments and how large each answer was, in characters and about how many tokens.
- **Try it**: run a tool yourself and read exactly the answer an AI tool would get. A try is not
  counted as a call. The answer shows as a formatted document, with headings, lists and tables,
  as a Markdown file's Preview does; **Source** shows the text exactly as the AI tool gets it.

### Hide a connection from AI tools

**Hide from AI tools**, in the Properties section of a connection's editor and on its Properties
page (AI tools), leaves that connection out whatever its group.

### Made for a conversation

- While only one connection has been read, an AI tool can leave the connection out of its
  requests.
- A name in another case still finds the object, a schema or a connection, and an object name
  that finds nothing is answered with the closest names there are.
- The list of connections names each one's schemas, with how many objects each holds.
- The overview of a schema says when PlumeSQL read its structure, since the database may have
  changed after that, and lists each table's indexes: their columns, whether they are unique and
  their type when it is not the default btree. An AI tool writing a query or a migration knows
  what is indexed without asking for every table's DDL.
- Two prompts start the conversations it serves best: **explain_schema** and **write_query**.
  Claude Code lists them as `/mcp__plumesql__explain_schema` and `/mcp__plumesql__write_query`.

## Diagrams

### Comic strip balloons

Right click a note and choose **Shape**, or set Shape on its Properties page, to make it a
**speech balloon** (an oval) or a **thought balloon** (a cloud). A text can be a balloon too; a
query, script or file card cannot.

A balloon attached to a card, a line or another note points at it: a speech balloon with its
tail, a thought balloon with a trail of bubbles. Its color, background, border, shadow, opacity,
font and Sketch work as they do on a note.

- **Callout** is a new choice for a connector's **End** (right click ▸ Connector, or the
  Connector section of Properties). On a sticky note it draws a tail out of the note's edge
  instead of an arrow. Balloons have it unless you choose another End, such as **Arrow**.

### Shapes for what stands around the database

The same **Shape** has six more: **Data Store** (a drum, for another database), **Service** (a
box with a header band, for an application), **Queue** (a pipe lying down, for Kafka, pgmq or
LISTEN and NOTIFY), **Cloud** (for an external API or a SaaS), **Actor** (a figure beside the
words, for a person or a role) and **Decision** (a diamond). A shape takes the note's colors,
border, opacity, font and Sketch. Attached to something, it is joined by an arrow, like a sticky
note; it has no tail. A diagram saved with a shape opens in an older PlumeSQL with that note as
plain paper.

To add a shape directly, use **Insert ▸ Shape** on the diagram's toolbar, **Add Shape Here** in
the canvas's right click, or the shape tiles in the **Insert** section of the Properties **Tools**
page. That section also has the rest of the Insert menu: Note, Text, Query…, Table…, Area and
Import from Mermaid…. A shape needs no words: left empty, it stays on the diagram, where a new
note left empty is taken away. A new note you right click before typing in it stays too, so you
can give it a shape or a color first.

### Style files

A diagram's look can now live in a file of its own, `<name>.plumesql-diagram-style.json`, and
several diagrams can draw in it. A style holds the notation, the line style, the canvas color
and pattern, Sketch, the schemas' frames and how objects, kinds and schemas are shown and look.
It does not hold the objects, their places or the layout.

The **Style** section of a diagram's Properties (with nothing selected) has:

- **Style**, a box that opens a list, as the **Connection** box does: **Default** (the default
  style described below, or the built-in look when none is set), **None** when a default style
  is set (this diagram keeps the built-in look whatever the default), the installed diagram
  styles, the style files anywhere in the diagram's workspace (or in its script store when the
  diagram is kept there), and **Browse Diagram Styles…**, which opens the Extensions tab on the
  Marketplace's diagram styles. Moving through the list previews each on the diagram, and Escape
  leaves it as it was. The style you choose replaces the look the diagram had set for itself, so
  the style shows as it is; Undo brings it back. The arrow beside the row's name takes the
  diagram back to Default.
- **Save Style As…** saves the diagram's look as a new style and first asks where: **Beside the
  Diagram** writes a style file next to the diagram, for whoever opens the diagram, and never
  writes over a file that already exists; **In My Extensions** makes it a diagram style of your
  own, which you have in every workspace and can make your default style. The diagram draws in
  the new style from then on.
- **Update Style** writes what the diagram set for itself into its style (a style file, or one
  of your own in My Extensions), so every diagram that uses the style shows it.
- **Detach** copies the style's look into the diagram and stops using the style.

What a diagram sets for itself wins over its style, and the section says how many settings
that is, with **Clear** to remove them. A diagram refers to its style by a path relative to the
diagram, so a team that commits both sees the same look. When you change a style file in
PlumeSQL, its diagrams redraw when you save it; when it changes outside PlumeSQL, they redraw
when you come back to the window. Scripts and Workspace Scripts accept style files, and the
Explorer lists them with the diagrams, marked with an icon of their own: a diagram's card with a
brush, in violet.

A style can also be an extension. The Marketplace's new **Diagram Styles** category has four:

- **Blueprint**: a dark blue canvas with grid lines, dark blue square cards and pale lines.
- **Whiteboard**: everything drawn as by hand on an off-white board.
- **Print**: black on white, without kind colors, icons or words, for documents.
- **Overview**: only the key columns, with short type names and small text, for a large schema.

A diagram style is to a diagram what a color theme is to the window. Its page in the Extensions
tab draws it on a small sample diagram, so you see the look before you install it, and has three
buttons; the row's right-click menu has the same:

- Not installed: **Install** adds the style to the **Style** list of every diagram's Properties,
  and no diagram changes. **Install as Workspace Default** and **Install as Global Default**
  also make it the default diagram style for the workspace or for every workspace.
- Installed: **Uninstall**, **Set as Workspace Default** and **Set as Global Default**. The page
  says where the style is the default. Uninstalling clears the default style settings that name
  it, here and globally, and removes it from the diagrams of the workspace and of your script
  stores that use it; the Console lists those diagrams.

Every diagram that does not name a style of its own draws in the default style, and its file is
not changed. The default is the new **Default style** setting under Settings ▸ Diagrams ▸ Style;
a workspace's default applies there instead of the global one. Because it is your setting,
other people see such a diagram in their own default style; a diagram that must look the same
for everyone names its style in its Style list. A diagram that uses an extension's style names it by its id;
someone who opens that diagram without the extension installed sees it in its own look, and the
Style section offers **Open Its Page**. **New Extension ▸ Diagram style extension** starts your
own from the look of the diagram in front.

### A Tools page for the diagram

A diagram's Properties has a new **Tools** page with the toolbar's gestures a click away, and
what its right click keeps under **Copy and Save**:

- **Clipboard**: Cut, Copy, Paste and Duplicate as large buttons. When one has nothing to act
  on, it is disabled and its tooltip says why.
- **Insert**: **Add Objects…**, then what the toolbar's **Insert** menu adds (Note, Text,
  Query…, Table…, Area and Import from Mermaid…), and the six shapes as large buttons, each
  drawn as its shape.
- **Arrange**: Auto Layout, Align..., Bring to Front, Send to Back, and Lock or Unlock.
- **View**: the zoom, the pointer tool, Fit the Diagram, Fit the Selection, Find and Open as
  Code. These were on the Diagram page before.
- **Export**: Copy and Save (Save in the desktop app), each with its format beside it (PNG, SVG
  or Mermaid), and Export as, a button for each export your installed extensions add, such as
  DBML, dbt sources or AI context.

Export takes the selected objects, or with nothing selected every object the diagram shows. It
says which ("2 selected", "All 5 shown"), and so do its buttons: Copy Selection as PNG, Copy
Diagram as Mermaid. Export is there while nothing or objects are selected.

## Tags in comments

Lines like `@owner: payments` or `@pii: email` at the end of an object's or a column's comment
are tags. PlumeSQL reads them from the last line up and stops at the first line that is not
one, so a line in that form above other words, or inside a code block, stays text. The tags stay in the comment as you
wrote them, so `COMMENT ON` carries them to the database, and PlumeSQL shows them apart from
the comment's words:

- on a diagram card, as chips in a row under the comment's words; right click a chip for
  **Remove Tag**;
- on a column's line on a card, as chips after the column's name: **Column tags** in the
  diagram's Show menu, on by default, while **Column comments** (off by default) adds the column
  comment's words under it; **Remove Tag** works there too;
- in the object tree, as chips under the comment of a table or a column;
- in **Properties**, as a group of their own: each tag a row whose value you can change, **×**
  (or Delete) to take it out, and **Add Tag**, where you type `key: value` or just the key; its
  list offers the tags the database already has, so you can pick up your team's tags without
  knowing them. The **Comment** field then holds the comment's words alone, and every change is
  written into the comment as a pending change, applied when you run the Changes script;
- in the editor's hover and in a completion's details, as chips after the comment's words,
  behind a tag icon;
- in a Database Dictionary's preview, as chips under an object's comment and in a column's
  cell;
- in the Outline, as chips after an object's name, and after a column's type once you open the
  object; **Tags** in the Outline's menu turns them off.

**Your team's tag colors.** The **Tag colors** setting (under Objects in Settings, or **Tag
Colors…** at the end of the Tags group in Properties) gives each tag key a color. It lists the tags
of the connection the Objects tab shows, the most used first with how many places carry each, and
for each you pick a color, or no color, the default. A new key shows up there with its first tag.
There is no JSON to edit; in settings.json the setting reads:

```json
"tags.keys": {
  "owner": { "color": "blue" },
  "pii": { "color": "red" }
}
```

The key of a chip then shows in its color in the object tree, on diagram cards, in the editor's
hover and completion, in a Database Dictionary's preview and in the Outline; in Properties a
tag's row shows its name in the color, and **Add Tag** offers the keys of the setting after the
ones your database already uses. The colors are yellow, green, blue, red, violet and gray, taken
from the theme you use. Keys in the global settings are yours in every workspace; the
workspace's settings hold the team's when they are the repository's `.plumesql/settings.json`.
The two add up, and a workspace key replaces a global one of the same name. A key that is not in
the setting looks as before, and nothing of the setting is written into the database.

**A tag you have not applied yet.** When you add, change or remove a tag (in Properties, or with
Remove Tag on a card), the change waits in the pending changes until you run the Changes script.
Meanwhile PlumeSQL shows the comment as it will be wherever it shows comments and tags: on diagram
cards, in the object tree and its find, in Find by Tag, in the editor's hover and completion, in
the Outline, and on the console line. Each of these marks it as pending: the object tree marks the row **pending**
and shows the comment in the accent color, with the comment as the database has it in its tooltip;
the diagram card is marked **Pending**; the hover says so in a line of its own; the Outline
draws the chips with dashed borders. **Discard
Changes** shows the database's comment again everywhere.

**Find by tag.** The object tree's find takes a tag: `@pii` keeps the objects whose comment, or a
column's, carries `pii`, and `@owner: payments` those tagged `owner: payments`; the chips that
answer it light up. The Objects pane's menu has **Find by Tag**, every tag of the connection's objects with
how many objects and columns carry it, such as `owner: payments (3)`, and a key with several
values once more alone, such as `owner (5)`; a pick runs that find.

Every find takes a tag the same way, and shows the tags it can find as pills under its field (in
a Database Dictionary, under its strip while you use its search): the keys first, the most used
first with how many places carry each, then a key's values once you type it whole. Click a pill
to find it. Click a tag's chip to find that tag where the chip is:

- in the object tree or the Outline, the object tree's find opens on it;
- on a diagram, the canvas's **Find** opens on it, and finds the cards whose object, or one of
  its columns, carries the tag;
- in a Database Dictionary's preview, its search finds the chips that carry the tag, not the
  words;
- on a statement of a script, the **Search** view searches for it (below).

A right click on a chip on a diagram card still offers **Remove Tag**.

**Tags in scripts.** A statement carries tags like a table does: the `-- @key: value` lines at
the end of the comment directly above it.

```sql
-- Orders of the day.
-- @owner: sales
-- @pii:
select * from orders where placed_on = current_date;
```

The editor colors them (the key in bold, in its tag color when it has one, and the value in the
text's color rather than the comment's), the Outline and the Explorer (a script unfolded into
its statements) show them as chips on the statement's row, and a diagram's query card
shows its statement's tags under its name; **Find** on the diagram finds query cards by them
too. A comment a blank line separates from the statement is not its comment, so its tag lines
stay plain text. The **Search** view finds a tag (`@owner: sales`, the regular expression switch
off) as a tag: the statements of your scripts that carry it, and, with **Objects** checked, the
DDL of the objects that carry it; a line that only looks like a tag elsewhere is not listed. A
line of that form (`@owner:`, the colon right after the name) is never an annotation, so a query
or command extension no longer reports it as an unknown one.

**Add to Diagram by tag.** When Add to Diagram asks what a diagram takes from a schema or the
whole connection, **Only objects tagged** narrows it to the objects that carry the tag chosen; a
tag on one of a table's columns takes the table.

**On the console line,** `db.tags` lists every key and value with how many objects and columns
carry it, and `db.tags.owner.payments` the objects and columns that carry that one, each with its
object and `reveal()`; completion offers the keys and values there are.

An AI client connected to PlumeSQL's MCP server sees the tags too: `list_objects` and
`schema_overview` show them after a comment's first line, `list_objects` with the query `@pii` or
`@owner: payments` lists the objects that carry one, and the query `@` lists every tag with its
count. It sees the tags the database has: a tag you changed reaches it once you run the Changes
script.

## Snippets

A snippet is a piece of SQL you keep under a name and write into a script whenever you need it.
Snippets live in the **Snippets** setting (`editor.snippets`) in VS Code's snippet format, so a
VS Code snippet file pastes in as it is:

```json
"editor.snippets": {
  "Recent rows": {
    "prefix": "recent",
    "body": ["select *", "from ${1:table}", "order by ${2:created_at} desc", "limit ${3|10,100,1000|};"],
    "description": "The newest rows of a table"
  }
}
```

- In a SQL script, typing the prefix offers the snippet in the completion list, with the SQL it
  writes in its details. Tab moves through its placeholders, and at a placeholder the list keeps
  offering your tables and columns. Snippets are not offered in a comment or in a string. The
  setting **Snippets in the completion list** puts them, together with the statement templates
  the completion already offered (a function, a view, `with recursive` ...), among the other
  offers (the default), above them, below them, or out of the list.
- **Insert Snippet…** lists them all.
- **Surround With Snippet…** writes a snippet whose body holds `$TM_SELECTED_TEXT` around the
  selected SQL; it is also in the lightbulb list when you open it with Ctrl+. (⌘. on macOS) over
  a selection.
- **Save Selection as Global Snippet…** and **Save Selection as Workspace Snippet…** keep the
  selected SQL as a snippet in your global settings or in the workspace's: right click the
  selection, choose one under **Snippets**, type a name and press Enter. The prefix comes from
  the name (`Recent rows` gives `recent_rows`) and is shown as you type. The Console says where
  the snippet went, with **Open Snippet Settings**, and for a global one **Move to Workspace**,
  which moves it into the workspace's settings to share it with your team.

They are in the command palette, and in the editor's right-click menu under **Snippets**, which
also has **Snippet Settings** (Workspace or Global). Without a selection, the two saves are
greyed out.

**Settings**, **Assistance**, **Snippets** lists the snippets of the scope you are looking at
(Global or Workspace): each with its name, prefix, description and the first lines it writes.
**Edit** opens it in place to change its name, prefix (several separated by commas), description
or body; **Delete…** asks before it takes the snippet out; **Add Snippet** writes a new one,
its prefix following the name until you type your own. On the Workspace tab, the global snippets
that also apply in the workspace follow the workspace's own, to read; you change them on the
Global tab. A snippet PlumeSQL leaves out (one written for another language, or one that does
not read) is listed with the reason. From the keyboard, the arrows move along the list, Enter
edits a snippet and Delete (⌘⌫ on macOS) deletes it. **Edit in settings.json** is still there
for pasting a VS Code snippet file.

Snippets in the global settings are yours in every workspace; the workspace's settings hold the
team's when they are the repository's `.plumesql/settings.json`. The two add up, and a workspace
snippet replaces a global one of the same name.

**Import from VS Code** also takes your SQL snippets from VS Code, VS Code Insiders, VSCodium,
Cursor or Windsurf into the global settings, and the workspace's `.vscode/*.code-snippets` into
the workspace's settings. Each snippet is listed, checked, before anything is written.

## Model extensions

A **model extension** is a new kind of extension that reads the database's model: its tables,
views, functions and types with their columns, keys, foreign keys, indexes, CHECK constraints,
comments and tags, and the statistics once you have collected them. It runs in the same sandbox
as other extensions and reaches no database, network or file. It can have two kinds of part.

- **A lens** puts marks on the model: a badge on a diagram card's header, a mark at the end of
  a column's line, a tint over the card, the same badges in a bound Database Dictionary's
  preview and after a row's name in the object tree, and a **Findings** section on the
  object's Properties page. The marks are drawn on screen and never written into a file. Each
  surface has its own **Lens Marks** switch (a diagram's Show menu, a dictionary's right click,
  the object tree's menu), and **Settings ▸ Extensions ▸ Lenses shown** turns a lens off.
- **An export** writes the model as another tool's text and opens it in a new unsaved tab named
  after it, which you save where you want. **Export as** is in a diagram's Copy and Save (the
  chosen cards, or every card) and on its Tools page in Properties, in a Database Dictionary's
  right click, on the object tree's connection and schema rows, and in the palette as
  **PlumeSQL: Export Model as…**.
- **A model extension's options**, such as the table prefix **Naming conventions** checks, are
  set in the **Settings** section of its page (click it in the Extensions side tab) or under its
  lens in **Settings ▸ Extensions ▸ Lenses shown**, in the Global or the Workspace settings. A
  refactor extension's options moved to the same section, after the README, from the top of
  its page.

**New Extension ▸ Model extension** starts one: a lens that marks tables without a primary key,
with its tests. **PlumeSQL: Try Model Extension on…** runs a lens or an export of the extension
in front over your connection's model and puts the answer in the Console, without drawing or
opening anything. The format is in `docs/GRIDJSSPEC.md` (section 16) and every extension
point in `docs/EXTENSIONPOINTS.md`.

The Marketplace's **Data modeling** and **Documentation** packs hold the first model
extensions: missing primary keys, foreign keys no index starts with, columns a
`CHECK (column IS NOT NULL)` keeps from NULL without a `NOT NULL` of their own (PostgreSQL's
planner counts only `NOT NULL`, so on PostgreSQL 19 a `NOT IN` over such a column does not
become an anti join), personal data columns,
documentation coverage, a size heatmap, owners from tags and naming conventions, and exports to
DBML, PlantUML, dbt sources and **AI context**, a compact text of the model for an
AI tool, which a bound Database Dictionary's Export as writes from what the dictionary holds.

## The Marketplace says what an extension changes

In the Extensions side tab, each extension shows the parts of the window it changes once
installed, as chips under its description: Results, SQL editor, Objects, Diagram, Dictionary,
Properties, Extensions toolbar, Connections, Explorer, Extensions tab, Terminal or Appearance.
An extension that changes several parts shows each of them. A query extension also says
**Runs SQL** and a command extension **Runs a program**: these two kinds ask you before they
install. Click a chip to see only the extensions that change that part; click it again to see
them all. The Extensions filter (the funnel) lists the same parts under **Areas**, each with
its count and **Only**, where it listed kinds before. A chip that does not fit beside the
others is never cut: the chips that do not fit become one **+N** chip, whose tooltip names
them and whose click opens the extension's page at **What it adds**.

An extension attached to something, such as **Export to CSV** to a table or **Query to CSV**
to a statement, runs only from that thing's menu, which hands it the table or the statement.
The Extensions side tab, its gear menu and its page no longer offer **Run** for it, since
there it had nothing to run on; its page says where it runs instead. A command extension
that asks for one value, such as the file name these two ask for, asks in the input box at
the top of the window instead of a dialog, with the file name selected up to `.csv`.

A command extension now asks its questions and its confirmation before its tab opens, and
the tab opens only when the program starts: if you press Escape or Cancel, no tab is left
behind. Its tab shows the program and no longer shows the extension's code, which **View
Source** in the tab's header opens (**Edit** for a command file in your workspace). A tab
whose program is not running, such as one restored after PlumeSQL restarts, says **Not
running** and offers **Run**. The terminal now says what it runs, above the program's
output, and how it ended, below it ("Finished in" and how long it took, the exit code, or
"Stopped"), as VS Code's task terminal does. Export to CSV writes its rows to the file and
prints nothing, so its terminal used to stay blank. A command extension's form no longer has
a **NULL** toggle, which a program's argument cannot be.

An extension's page says the same in its header and in its facts as **Changes**, and its
Related section names each extension by what it changes. **What it adds** now draws the
PlumeSQL window for every kind of extension and marks the parts it changes, numbered like the
lines under it: a toolbar button, the editor's lightbulb, a result's views and formats, the
marks in the Objects tree, Export as, a diagram's cards, Findings in Properties, or the look a
diagram style gives the cards. For an extension that runs, it also draws what happens when it
does: the questions it asks, the tab it opens and its last message.

For extension authors: the parts are read from the extension's files (the double extension,
what a module's default export declares, a query's `@toolbar` and `@for` lines), and so is the
kind, so `manifest.json` no longer needs `kind`. When it has one, it must match what the files
say. **Prepare to Publish** writes the manifest without it.

## Several objects at once in the Objects tree

As in the Explorer, ⌘-click (Ctrl+click on Windows and Linux) adds an object in the Objects tree
to the selection or takes it out, Shift with a click or with the up and down arrows takes a
range, and Escape or a plain click lets the selection go. Only objects join, not folders. A right
click on a chosen object offers what acts on all of them: **Compare Selected** for two, **Diagram
▸ Add to Diagram (n objects)…**, **Dictionary ▸ Add to Dictionary (n objects)…** and **Export
as**, which exports exactly the chosen objects, so an AI tool can get the context of the five
tables you ask about instead of the whole schema. Dragging a chosen object drags them all: their
names, comma separated, into the editor, or onto a diagram the ones it draws.

**Export as** for one object is now on the object's own menu instead of inside Dictionary.

## For extension authors

### An extension's own tests

A grid, refactor or model extension can list **tests** in its module: each names a part, what
the part is given and what it should answer. A test passes when every key it names matches;
other keys in the answer are ignored. The tests run in three places, and never when the
extension simply loads:

- when you edit the file, where a failing test is marked on its own line;
- on **PlumeSQL: Run Extension Tests** in the palette, for the file in front or every loaded
  extension, with the result in the Console and **Open at Line** on a failure;
- before an update: a newer version whose test fails is not installed, and the Console names the
  test.

### Errors that say where

When an inspector or a refactor of an extension fails, its Console entry names the extension and
the part, says what the part was given (the statement, or the value and its column) and, when
the error's stack passes through the extension's file, the line, with **Open at Line**. A
refactor runs every time the cursor settles in a statement, so one slower than the new **Slow
extension notice** setting (50 ms) on three calls is named in the Console once per version.

## Finding your way in Settings

![The Settings page with Modified on: the map on the left under the headings Scripts, Workspace and PlumeSQL, and the page showing only the settings the Global settings file sets, with a line saying one keyboard shortcut is set there too](media/settings-modified.webp)

- **The map is in four parts.** The categories on the left of the Settings page stand under
  Scripts, Database, Workspace and PlumeSQL. Formatting now sits with the script categories and
  Application with PlumeSQL's own; both used to come last, below Experimental. **Search results
  cap** moved to Files, so Search is no longer a category of one setting, and Session, the other
  one, is gone with its setting (below, under What changed).
- **Modified**, beside the search, shows only the settings that the settings file of the scope
  you are looking at sets: Global or Workspace. Its count says how many before you press it, and
  it narrows the search's results too.

### Keyboard shortcuts are changed in their own window

![The Keyboard Shortcuts window searching for tab: Next tab is recording a new shortcut, ⌥⌘ArrowRight, Enter saves; the window's search, Record Keys, Modified and the Global and Workspace choice at the top](media/shortcuts-record.webp)

**Help ▸ Keyboard Shortcuts** (⌘K ⌘S on macOS, Ctrl+K Ctrl+S on Windows and Linux) used to only
list the shortcuts. Now you change them there:

- On a shortcut's row, press **Enter**, then the new keys, then **Enter**. Two combos one after
  the other make a chord, such as ⌘K ⌘S. **Escape** keeps the old shortcut.
- **Delete** removes a shortcut, and **↺** takes your change back out of the settings file.
- When two commands are on the same keys where both would run, both rows say so, because only
  one of them runs. The results grid's keys and the trees' keys are told apart: F2 edits a row
  in the grid and renames one in a tree.
- **Record Keys** searches by the keys you press instead of by words, and **Modified** shows
  only the shortcuts that the settings file sets.
- Changes go to the Global settings, or with a workspace open, to the Workspace settings when you
  choose Workspace at the top of the window.

The Settings page no longer lists the shortcuts. Its Keyboard section opens the window, and when
a search or Modified on the page finds shortcuts, it says how many and opens them in the window.

## Settings and the console line

- **The settings files explain their keys.** In the global and the workspace settings.json, a
  key, commented out or not, says on hover what it does, its values, its default, where it can
  be set and the version that added it. Keys the file does not set yet complete with their
  defaults, and a choice's value completes from its options.
- **`settings` on the console line** reads and changes every setting by its key, completed part
  by part as you type. `settings.editor.fontSize` is the value in effect;
  `settings.editor.fontSize = 15` writes it into the workspace settings, and
  `delete settings.editor.fontSize` takes it out of them. A setting that exists only globally,
  or a window with no workspace open, writes the global settings; an editor setting the file in
  front has its own value for changes that value. `settings.global.…` and
  `settings.workspace.…` read and write one settings file's own values. A value a setting does
  not take is refused, and nothing changes. `settings.log` lists the `log` settings as a table.
  `settings.find("tab size")` finds settings by a word, `settings.about.editor.fontSize`
  describes one with its value now and where that value comes from (completed key by key, as the
  values are), `settings.changed()` lists
  what is not at its default, and `settings.jsonSchema.copy()` copies every setting as a JSON
  Schema.
- **`connect(...)` on the console line** makes a connection in one line: paste a URL
  (`connect("postgres://user@host:5432/database")`), or type `connect()` and answer its
  questions about the host, port, user and database. A password the URL leaves out is asked in a
  masked box. PlumeSQL checks that the server answers, asks for a name, then keeps the connection
  where you choose: in the Vault, as a line in the workspace's `.env` file (which then holds the
  password in plain text), or nowhere. A new script opens on it. The Console and the console's
  history show a URL's password as `***`.
- **Scripts on the console line.** Paste several lines, or press Shift+Enter for another one;
  the line grows up to twelve lines. Enter runs them one statement at a time, in order, each with
  its own answer in the Console, and the first that fails stops the rest. A statement may go over
  several lines, and a line that starts with `.` continues the one before. A name declared with
  `const`, `let` or `var` stays for the lines after it until the window reloads or PlumeSQL restarts. Up and Down
  move inside the script before they reach the history, and the history keeps a script whole.
  The Keyboard Shortcuts sheet has a group for the console line.
- **Diagrams from the console line.** `diagram` follows one rule for what a call does: `add`
  puts on the diagram what exists elsewhere, `insert` makes something new on it, and
  `card.table` changes a table as pending changes. Each change is one step of the diagram's
  Undo.
  - `diagram.new("shop", db.shop)` makes a diagram of the connection of the tab in front, of the
    objects you name from `db`, saves it in the workspace (or among your scripts when no folder is
    open) and opens it; `diagram.open.shop()` opens one by its name, `diagram.list()` lists them.
    The next line's `diagram` is the one made or opened. With no diagram open, `diagram` has
    these three alone, and anything else says that no diagram is open; it was `null`.
  - `diagram.add(...)` adds objects from `db`; a whole schema (`db.shop`) gives what Add to
    Diagram gives for one, without a card for each key or index. `diagram.addFile("report.sql")`
    adds a file's card.
  - `diagram.insert.note`, `.text`, `.area`, `.query` (a query card, not run: its Refresh runs
    it), `.table("coupons", "code text not null")` (a table not created yet), `.link` and
    `.mermaid` make something new, as the canvas's Insert menu does.
  - `diagram.find("order")` finds cards by name; cards, notes, areas and lines are lists to
    filter (`diagram.cards.filter(…)`) and change: move, size, lock and order them (`moveTo`,
    `moveBy`, `resize`, `lock`, `toFront`; an area moves with what stands in it), align cards
    (`align.top()`), read or set a look (`look()`, `look({ shape: "speech", color: "blue" })`;
    a value the diagram does not take is said, and nothing changes), hide a column on a card
    (`card.columns.email.hide()`), trace from a card or Focus (`trace({ depth: 1, focus: true })`), duplicate a
    note, Make Table and Make Note.
  - `diagram.makeTables()`, `align.top()`, `lock()` and `duplicate()` work on the elements you
    give them, or on what is chosen on the canvas when you give none.
  - `card.table.addColumn`, `.setComment`, `.primaryKey`, `.reference`, and a column's own
    `card.table.columns.email.drop()`, `.rename("e_mail")`, `.setType("text")` and `.notNull()`,
    edit a table as its card does: the changes go into the pending changes, and nothing runs until
    you run the Changes script.
  - `diagram.style.use`, `.saveAs`, `.update` and `.detach` work with its style
    (`diagram.style.use.` completes the style files beside the diagram and the installed diagram
    styles); `copyAs.svg()` and `saveAs.png()` copy or save it as PNG, SVG or Mermaid (saving in
    the desktop app), and `exportAs.DBML()` exports it through a model extension.
  - `reveal()` brings a card, a note, an area or a list of them into sight without changing what
    is chosen, and `diagram.reveal(…)` the elements you give it; `diagram.zoom = 150` (or
    `zoomTo(150)`) sets the zoom, and `diagram.view` is where the canvas looks: change a part of
    it (`diagram.view.zoom = 150`), or keep it (`const saved = diagram.view`) and go back there
    later (`diagram.view = saved`).

  Names of 0.33.0 that changed: `diagram.note(…)` is `diagram.insert.note(…)`, `diagram.link(…)`
  is `diagram.insert.link(…)`, `diagram.import(…)` is `diagram.insert.mermaid(…)`, and a card's,
  note's or area's look is read with `look()`, and a card's `reveal()` no longer chooses the card
(`select()` does). `help.diagram` lists everything in these groups,
  and completion offers each member as you type.
- **`clear` on the console line** empties the Console, as the Clear button in the Console's bar does;
  `clear()` and `console.clear()` do the same.
- **Go to Definition on the console line.** F12 (or Cmd+click on macOS, Ctrl+click elsewhere)
  on a global or one of its members (`diagram.layout`, `settings.find`) opens the console's types
  in a read-only tab, on the member's declaration with its description, one member a line. The
  types follow what is on screen, and the tab shows them as they are when you press F12.
- **Pending changes from the console line.** `connection.pending` lists what the status bar's
  pending changes are about, one line per object as the Changes tab shows them (also by name:
  `connection.pending.orders`). `connection.pending.sql` is the whole Changes script and
  `connection.pending.statements` its statements one by one, each with the object it changes and what
  it risks; an object has its own. `connection.pending.review()`, `.undo()`, `.redo()` and
  `.discard()` do what the status bar's menu does (Review Changes, Undo Change, Redo Change,
  Discard All Changes), and `connection.pending.orders.discard()` takes one object out. Nothing runs
  from the console line: Run Changes stays in the Changes tab.
- **The console line keeps its connection on a tab that is no script.** With the Console
  Reference, Settings, Welcome or a library's types in front, `connection`, `db` and a psql command
  answer about the connection the Objects tree shows, the last one you used, instead of no
  connection. A script still answers with its own.
- **`connection` is the console line's connection.** It was `conn`, which still works as a
  short alias of it; help, the Console Reference and completion say `connection`, as
  `tab.connection` does.
- **The command palette from the console line.** `commands` has a member per palette command,
  named after it (`commands.consoleReference()`, `commands.newTerminal()`), and completion offers
  them in the palette's order, recently used first. A call does what choosing the command in the
  palette does, its questions and pickers included, and it joins the palette's recently used.
  `commands.find("terminal")` finds commands as the palette's filter does.
- **Extensions by name.** A query or command extension with a **Run** button (one not attached
  to an object, a column or a file with `@for`) runs from the console line by the name
  `extensions` gives it: `psql()`, or `psql` alone on the line, does what `extensions.psql.run()`
  does, a command extension in a terminal tab and a query extension with its result in a tab.
  A hyphen in the name is an underscore (`current_activity()`). Completion offers them with
  what each does. A name the console line or JavaScript already uses gets no short form, and a
  name you declare on the line (`const psql = 1`) takes its place; `extensions.psql.run()` works
  in every case.
- **A forgotten `()` is one click away.** A line that names a method without calling it, such
  as `commands.colorTheme`, answers with what the method is and, when it takes no argument, a
  **Run commands.colorTheme()** button that makes the call.
- **Commit and Rollback from the console line.** With a script in front,
  `connection.commit()` and `connection.rollback()` end its open transaction as the toolbar's
  **Commit** and **Rollback** do, `connect()` and `disconnect()` beside them. On a tab that is no
  script they are not offered, and calling one stops the line with an error that says why.
- **Code prints as code.** On the console line, a value that holds SQL or other code
  (`connection.pending.sql`, `outline[0].text`, `await db.tables.orders.ddl.sql`, a column's `def`,
  `diagram.mermaid.text()`) shows as a code block with **Copy code**, as a table's DDL does,
  instead of a quoted string with `\n` for its line breaks. It is still a string to JavaScript.
- **A table changed without a diagram.** A table's `edit` changes it as the table editor does,
  each change pending: `db.tables.orders.edit.addColumn("note", "text")`, a column's
  `edit.columns.email.drop()` (or `.rename(…)`, `.setType(…)`), `edit.primaryKey(…)` and
  `edit.reference(…)`. It is the same as a diagram card's `table`.
- **`log` on the console line** reads the Console's entries: `log` is the last 50 as a table,
  `log.errors` the errors not dismissed, `log.session` what came since PlumeSQL started,
  `log.sources.connection` one source's entries and `log.find("timeout")` the entries a word
  finds. An entry or a list has `reveal()`, `copy()` and `dismiss()`, as the Console's buttons do.
- **Rows into a table from the console line.** `db.shop.orders.insert(rows)` opens the Paste
  dialog on that table with the rows you give: objects such as `results`, arrays, or a text of
  CSV or TSV, matched to the columns by name. `db.newTable(rows, "coupons")` opens Paste as Table
  with that name proposed. Nothing is written until you press **Paste** or **Create**.
- **A schema's objects by kind.** `db.tables.shop.orders` reaches a table of a schema that is not
  on the search path, as `db.views.shop.<name>` and `db.functions.shop.<name>` reach its views and
  functions; after `db.tables.`, completion offers the schemas beside the tables. A table on the
  search path named like a schema keeps `db.tables.<name>`, and that schema's objects stay
  `db.shop.orders`. `db.schemas.shop` is the same as `db.shop`.
- **Names that reveal their objects.** In a table the console line answers with, such as
  `db.tables`, a schema's objects, an object's `usedBy` and `db.tags.owner`, each database
  object's name is a link: a click, or Enter on it, shows the object in the Objects tree. The
  links still work after a restart, and once an object or its connection is gone its name is
  plain text. **Copy as Markdown** copies the names without the links. One object printed, such
  as `db.tables.shop.customers` with its CREATE TABLE, has **Reveal in Objects Tree** beside
  **Copy code**.
- **The console line says what it is.** While empty, the line under the Console reads "Console:
  JavaScript with results[0], tab, conn, db … help; Up recalls the history".
- **A choice is completed, not typed as a word.** Where a call takes one of a fixed set, the
  line offers each as a member: `diagram.align.top()`, `copyAs.svg()`, `exportAs.DBML()`,
  `diagram.open.shop()`, `extensions.current_activity.pin.statusbar()`, a card's columns
  (`card.columns.email.hide()`) and `settings.about.<key>`. The form of 0.33.0,
  `pin("statusbar")`, still runs. Inside an options object or
  a string, completion now offers what fits there: `connect("postgres://…", { s` offers `save`,
  and `settings.set("editor.fontSize", 15, "` offers `file`, `workspace` and `global`.
- **`window`, `document`, `fetch` and the window's other globals are not on the console
  line.** Each says so when you use it, and completion offers nothing on it; the line reaches
  PlumeSQL through its own globals.
- **The Console Reference.** Help ▸ Console Reference (or PlumeSQL: Console Reference in the
  Command Palette) opens a page with everything the console line offers: a section for each
  global with every member and what it does, a search, and **Put in the console line**, which
  puts a section's example on the line without running it. **Open the Types** opens the line's
  declarations. `help` at the line now answers with a short card (a topic's first eight
  members) and a **Console Reference** button that opens the page on that topic. New topics:
  `help.console`, `help.copy`, `help.$_`, `help.keys` (the line's own keys) and `help.page`.

## Every view where you want it

The eight views, **Connections**, **Objects**, **Explorer**, **Extensions**, **Search**,
**Properties**, the **Terminal** and the **Console**, each live in the left sidebar, the right
sidebar or the bottom panel. In 0.33.0 the six side tabs could only change sidebars, and the
Terminal and the Console stayed in the panel (one shell at a time could move to the editor).

- **Drag a view's tab** onto the tabs of another sidebar or of the bottom panel, or anywhere
  over that sidebar or the panel, and the view moves there. While you drag, a label by the
  pointer says where the view will land ("Search → Panel"), and that place is tinted. Dragging
  a tab along its own row puts it in another order.

![The Search tab dragged from the left sidebar onto the bottom panel: the panel tinted, a label by the pointer saying Search → Panel](media/views-drag-panel.webp)

- **Above or below another view in a sidebar:** drop a tab on the top third of a view in a
  sidebar and it stands above that view, on the bottom third below it, the two sharing the
  sidebar with a splitter between them, as **Show Above** and **Show Below** in a tab's right
  click do. Dropped on the middle, or where the sidebar has no room for one more view, it
  becomes one more tab of that sidebar.

![The Search tab dragged onto the lower part of the Connections view in the right sidebar: its bottom half tinted, a label saying Search → Below Connections](media/views-drag-below.webp)

- **Right-click a view's tab**, in a sidebar or in the panel, for **Move Search to Left
  Sidebar**, **Move Search to Right Sidebar** or **Move Search to Panel**, with the view's own
  name and without the place it already has. The palette has **Move View…**: choose the view,
  then the place.
- Where each view is, is a setting: **Settings ▸ Appearance ▸ Sidebar** has a location for each
  view, **Terminal location** and **Console location** among them. A move writes it into the
  workspace settings, or the global ones when no folder is open.
- **The Console as a tab of the editor.** Drag the Console's tab onto the editor's tabs, click the arrow
  its tab in the panel shows under the pointer, or choose **Move Console to Editor Area**. There it
  has the editor's room, and it is still there after PlumeSQL restarts. It never opens itself
  there: an error that would open the Console shows its card in the corner instead, and the tab
  counts the errors. Its arrow, or closing the tab, sends the Console back.

![The Console as a tab of the editor beside a script, with its filter, its Copy all and Clear, and the console line; Search in the bottom panel](media/views-arranged.webp)

- **The Console in a sidebar** shows its filter under its header, and in a narrow sidebar each
  entry's time above its message.
- **The Terminal in a sidebar** shows its shells' tabs in a row above the shell. In the panel,
  while no shell is open, it has one **Terminal** tab where it had a lone **+**; a click on it
  starts a shell. Closing the last shell turns the panel to another view it holds, or hides the
  panel when it holds none, and a sidebar does the same; when the Terminal stands above or below
  another view in a sidebar, it says "No terminal is open" with a **New Terminal** button
  instead. Moving a view out of the panel, or closing a shell, never starts a shell to fill the
  room.
- **Reset Layout** (the Layout button's menu, **View ▸ Layout** and the palette) puts every view
  back where it starts: Explorer, Search and Extensions on the left; Connections, Objects and
  Properties on the right; the Terminal and the Console in the panel; the tabs in their first order.
  It removes the location settings and Sidebar position from your workspace settings and your
  global settings, brings the Console's editor tab and the terminals you moved to the editor back to
  the panel (no shell is ended), and parts the views stacked in a sidebar. When it removed a
  setting, its entry in the Console has **Undo**, which writes them back.
- **On the console line**, `layout` lists where each view is; `layout.search.toPanel()`,
  `layout.terminal.toLeft()` and `layout.log.toEditor()` move one, completion offering each view
  and each place, and `layout.reset()` is Reset Layout.

## Views of your own

When a list grows long, gather what you work with into a view you name: the extensions you are
still trying out, the folder of reports you keep opening, the tables and functions of one part
of the database. A view is a tab like Extensions, the Explorer or Objects, its icon the first
letter of its name. It starts beside the view it gathers from, and it moves, stacks and drags
like the views above.

![A file view named Reports in the left sidebar with the reports folder open and a migration beside it; an object view named Orders in the right sidebar with two tables, a function and the views folder of the shop schema](media/views-your-own.webp)

- **Show in View** is on the menu of an extension in Extensions (one installed or one of your
  own), of a file or a folder in the Explorer, and of an object, a type folder or a schema in
  Objects. **New View…** makes a view holding it and offers the row's name, selected: Enter
  keeps it, typing replaces it. The views of that kind are listed too, each checked while it
  holds the row; a click adds the row or takes it out.
- **One kind per view:** a view holds extensions, or files and folders, or database objects.
- **In a view** only its rows show, in your order, a folder with what it holds. They answer
  clicks, keys and their menu as they do where they come from, and the menu adds **Move Up** and
  **Move Down** (Alt+Up and Alt+Down) and **Remove from View**. Opening a folder in a view does
  not open it in the Explorer or in Objects, nor the other way round. Filters hide nothing in a
  view: a folder shows its files whatever the Explorer's filter hides, and the hide list and
  filter of Objects hide none of its objects.
- **Extension views** keep each extension's buttons and menu. They belong to the installation,
  so they are there in every workspace.

![The Extensions view with Health check's menu open at Show in View, the view To test checked; To test in the right sidebar lists Blocking locks, Duplicate indexes and Health check](media/views-extensions.webp)

- **File views and object views** belong to the workspace. A file or folder you rename or move
  in the Explorer stays in its views under the new name; one that is gone is listed as not
  found, with **Remove from View**.
- **An object view shows its objects on the connection Objects shows.** It keeps each object by
  its schema and name, so the same view works on another database with that schema, and an
  object that database lacks is listed as not on it, with **Remove from View**.
- **A view's tab** and the **…** menu of its header have **Rename View…** and **Delete View**.
  Delete asks first when the view holds something, and only the view goes: the extensions, files
  and objects stay where they are, and the delete's Console entry has **Undo**. The palette has
  **Show** with the view's name, and on the console line `layout.view("To test")` is that view,
  moved like the others.

### More tabs than a sidebar has room for

When a sidebar holds more views than its height shows, it shows as many tabs as fit, in their
order, and puts the rest under a **…** button at the end of its tabs, as VS Code does. Pick a
view in its menu and it shows, in the last place; **Move ▸** sends one to another place. The
view you are on always shows, and the app menu at the foot of the tabs stays on screen. The
arrow keys reach the **…** button and Enter opens its menu. A taller window, **Tab labels**
switched off in the tabs' right-click menu, or a view moved elsewhere brings the tabs back.

![The right sidebar's tabs Connections, Objects, Orders, Customers and Catalog, then the … button with its menu open listing Reporting, To test and Properties, and Move](media/views-more.webp)

## Two or three terminals in one tab

**Split Terminal** opens a second shell beside the terminal you are in, in the same tab, as VS
Code does. It is the split button to the right of the Terminal's **+**, an entry in a terminal's
right-click menu, in its tab's right-click menu, in the Terminal's **⋯** menu and in the command
palette, and ⌘\\ on macOS or Ctrl+Shift+5 on Windows and Linux, pressed inside the terminal. The
new shell takes the focus.

![The bottom panel's tab zsh 1, zsh 2 with its split glyph, two terminals side by side in it: the left one printed a migration's create table, the right one counted the lines of the workspace's SQL files; a tab zsh 3 beside it, then the plus and the split button](media/terminal-split.webp)

- In the bottom panel the terminals stand side by side; with the Terminal in a sidebar, one
  above the other.

- Drag the line between two terminals to give one more room. Inside a split terminal, ⌥⌘← and
  ⌥⌘→ on macOS, Alt+← and Alt+→ on Windows and Linux, move to the previous or next terminal of
  the tab; ⌃⌘ with an arrow on macOS and Ctrl+Shift+← or → on Linux move the line. Windows has
  no key for that by default, as in VS Code. These keys act only while the tab is split: in a
  terminal of its own, Alt+← and Alt+→ still reach the shell.
- The tab names its terminals together, such as *zsh 1, zsh 2*. Its × closes all of them; a
  terminal with a program at work asks first, as a single terminal does.
- **Unsplit Terminal** in the tab's right-click menu moves the terminal you were in last to a
  tab of its own. **Move to Editor Area** in a terminal's own right-click menu moves only that
  terminal.
- The tab's arrow, or **Move to Editor Area** in the tab's right-click menu, moves the whole tab
  to the editor area: its terminals stand side by side in one editor tab, each with the room it
  had. There they split and unsplit as in the panel (**Split Terminal** and **Unsplit Terminal**
  in the tab's or a terminal's right-click menu, and the split key inside a terminal; a terminal
  you unsplit gets an editor tab of its own), the same keys move between them and move the line
  between them, and the tab's × closes them all. **Move to Panel**, **Move to Left Sidebar** or
  **Move to Right Sidebar** takes them back together, split as they were, and moves the Terminal
  there. A single terminal moved to the editor area splits the same way.
- A tab holds three terminals at most; the split button says so when the tab is full.
- A reload of the window keeps the split and the room each terminal takes. Terminals that were in
  the editor area come back in the Terminal, a split tab as one split tab.

![The Terminal in the right sidebar, its tab zsh 1, zsh 2 holding two terminals one above the other](media/terminal-split-sidebar.webp)

The keys are in **Help ▸ Keyboard Shortcuts** under Terminal, where you can change them.

## Command extensions where you want them

A command extension, such as psql or a backup, runs its program in a tab of its own in the editor
area. That tab now moves like a terminal, and each extension can say where it opens.

- The arrow on the tab, or **Move to Panel**, **Move to Left Sidebar** and **Move to Right
  Sidebar** in the tab's right-click menu or the terminal's own, takes the running program to the
  Terminal. The program keeps running there as a terminal tab with the extension's name; the
  command palette's **Move Command to …** does the same.
- There it is a terminal like any other: split it, or move it to the other sidebar.
  **Move to Editor Area** in its right-click menu brings back the extension's tab, with the
  program, its header and how it ended.
- What the extension does when its program ends, such as opening the file it wrote or showing a
  message, happens wherever the program is. Closing its terminal stops the program as closing its
  tab would, asking first while it runs.
- Running the extension again while its program still runs in the Terminal shows that terminal
  instead of starting a second one.

**Where it opens.** Settings ▸ Extensions has two settings for every command extension.
**Command extensions open in** picks the editor area (the default), the Panel, the Left Sidebar
or the Right Sidebar. **Command extensions remember their position** opens each extension where
its program was the last time you moved it. Each extension can have its own choice, so psql can
open in the Panel while a backup keeps its tab:

- the **Settings** section on the extension's page, with **Opens in** as a choice of the four
  places and **Remember last position** as a check box, set for this workspace or for all of
  them;
- **Opens In** in the extension's tab's right-click menu and in its row's menu in Extensions.

The Terminal is one view, in one place. An extension set to open in a place where the Terminal
is not moves the Terminal there, with the terminals in it. An extension that opens in the Panel
or a sidebar starts there directly: no tab appears in the editor area first, and the tab you were
looking at stays in front. When you change where an extension opens, the new place counts from
the next run, even with Remember last position on, until you move the program again.

## Run an extension from the terminal

PlumeSQL's terminal has commands of its own, as VS Code's terminal has `code`. In a terminal
opened in PlumeSQL:

- `pl psql` runs the psql extension in this PlumeSQL, as its **Run** in Extensions does: its
  questions are asked in the window, and its program opens where that extension opens.
  `plumesql run psql` is the same.
- `pl help`, or `pl` alone, lists these commands and every extension you can run, each with its
  description. `pl` and Tab completes an extension's name.
- In zsh and bash, an extension's name typed alone runs it when no program has that name, so
  `backup` runs the backup extension. A program keeps its name: `psql` is still the psql
  program, and the extension is `pl psql`.
- `pl backup --wait` waits for the program to end and exits with its exit code, so a script can
  go on after it: `pl backup --wait && echo done`.
- `plumesql open notes.sql` opens a file in this PlumeSQL.

A new terminal says so in one faint line before its first prompt. **Say that pl is there** in
Settings ▸ Terminal turns that line off, and **Commands of PlumeSQL in the terminal** turns the
commands off; both apply to terminals opened after the change.

To make this work, PlumeSQL starts zsh and bash with a startup file of its own that reads yours
first (your `.zshrc`, or for bash your `.bashrc` or login files), then adds `pl`, its completion
and the extension names. If you already handle unknown commands in your shell, your handler
still answers for every name that is not an extension. In other shells, such as fish, `pl` and
the `plumesql` commands work, without the name typed alone and without completion. On Windows
there is no `pl`: `plumesql run`, `plumesql help` and `plumesql open` work when the `plumesql`
command is installed. A command typed in the terminal can only ask this PlumeSQL
to do what these commands do; it cannot reach the rest of PlumeSQL.

## Languages from Open VSX

A file PlumeSQL has no colors of its own for, such as a `.dbml`, a `.prisma` or a `.yaml`, shows
as Plain Text. It can now be colored by a language made for VS Code, from open-vsx.org, the open
registry of VS Code extensions PlumeSQL already reads themes from.

When such a file opens, the Console says so, once for each file extension each time PlumeSQL
starts: *shop.dbml shows as Plain Text: PlumeSQL has no language for .dbml files. Open VSX may
have one.* The same goes for the unsaved tab an export opens, such as a diagram exported to a
`.dbml` before you save it. Text and data files (`.txt`, `.log`, `.csv` and the like) and files
with no extension are never named.

**Search Open VSX** opens the Extensions side tab's Open VSX section searching for the
extension's word. If you have not turned Open VSX on yet, the button says **Turn On Open VSX and
Search**: it turns on the **Open VSX** setting (`marketplace.openVsx`), the Console says so, and
the search follows. Nothing reaches open-vsx.org before you click.
**Don't Show Again** stops the suggestion for that file extension in every workspace, and the
Console entry that records it has **Show Again** to take it back.

The **File** page of the Properties tab names the file's language too, under its name. For Plain
Text it says PlumeSQL has no language for the extension and has the same search button; for a
language installed from Open VSX it shows the package it came from, with its page a click away,
and the files the language claims.

![A .dbml file shown as Plain Text. In the Console below it: shop.dbml shows as Plain Text: PlumeSQL has no language for .dbml files. Open VSX may have one, with Turn On Open VSX and Search and Don't Show Again. On the right, the Properties tab's File page: Language Plain Text, PlumeSQL has no language for .dbml files, Turn On Open VSX and Search](media/languages-suggestion.webp)

The section is called **Open VSX** now instead of Open VSX Themes. Its kind menu has
**Languages** beside the color and icon themes, which searches the registry's Programming
Languages category. A row shows the languages a package carries and has an **Install** button
(**Update** when a newer version is out, as on the Marketplace's own rows), and its page lists
each one with the files it claims. **Install** shows the package's license first (dbdiagram's DBML package, for
one, says "All rights reserved" and points to its terms of service), then keeps only the
languages and their TextMate grammars, the kind of grammar VS Code colors files with. The
package's own code never runs, so what needs it, such as a diagram preview, error checking or
completion, is not there.

![The Extensions side tab's Open VSX section on Languages, searching dbml: four DBML packages, the first one installed, the others each with its Install button, and beside it a .dbml file colored by its grammar, the status bar naming DBML](media/languages-dbml.webp)

A file the language claims opens colored, a file already open at once, in your theme's colors
for keywords, strings, comments and the rest, so it matches the SQL beside it in every theme.
The status bar names the language, and **Toggle Line Comment** and the brackets follow it.
**Uninstall** turns the files back to Plain Text. **Browse Open VSX Languages**, in the command
palette and in the Extensions side tab's **⋯** menu, opens the list directly. With the setting
**Open VSX** (`marketplace.openVsx`) or **Suggest extensions and languages**
(`marketplace.suggest`) turned off, the Console makes no suggestion.

## What changed

### Backend resources, new in the Marketplace

A new extension, **Backend resources** (Activity and Locks), shows what each PostgreSQL process
costs the server's machine: how much of one core it used during a one-second measurement, how
much memory it holds of its own, how fast it reads from and writes to the disk, and the processor
time it has used, beside what it runs, with **cancel query** and **terminate** on every row. It
answers which query keeps the CPU busy without a terminal on the server, and refreshes every five
seconds while its tab is showing.

![Backend resources: three busy backends at the top, a sort holding 1489.1 MB at 100.0 percent of a core, a cross join at 99.3 percent and a CREATE TABLE writing 218.02 MB a second, then PostgreSQL's own processes](media/backend-resources.webp)

It reads the `/proc` files of the server's machine through `pg_read_file`: it starts no program
on the server and creates nothing. That takes PostgreSQL on Linux and a superuser, or a role given
`pg_read_server_files` and the right to call `pg_read_file`. Managed services such as Amazon RDS
give no role that access, and there the run stops with PostgreSQL's own error in the Console.

### The editor's language in the status bar

As in VS Code, the status bar now names the language the editor reads the file as, right after
the cursor position and the selection: **SQL**, **JSON**, **JavaScript**, **Markdown**,
**Dotenv** and others, and **Plain Text** for a file PlumeSQL has no colors for, such as a CSV or
a log. A tab without an editor, such as Settings, a result grid or a Markdown file shown
rendered, shows no language. On a SQL script the tooltip names the PostgreSQL version whose
grammar colors it, the version of the tab's server once PlumeSQL knows it. The **File** page of
the Properties tab names the language too, in a **Language** row under the file's name.

### The bottom panel's toggle in the status bar

**Toggle Bottom Panel** (⌘J on macOS, Ctrl+J on Windows and Linux) now stands at the right end
of the status bar, under the corner where the panel's own Hide button is. One click hides the
panel, the next brings it back as it was, whatever it holds. It is no longer in the title bar by
default: to have it there, right-click the title bar and check **Bottom Panel**, and it moves up
beside the sidebar buttons; unchecking it moves it back to the status bar. While the panel holds
no view, neither place shows the button, as a sidebar's button does not show while the sidebar
has no tabs. The filled part of the sidebar and panel buttons now eases in and out as they open
and close.

### More room after a terminal tab's name

A Terminal tab keeps a little space between the shell's name and its Move to Editor Area arrow,
so a click meant to switch to the tab no longer lands on the arrow by mistake.

### One lens for a selection across statements

Select two or more statements and the lens above the first one reads **Run Selection (3
statements) | Copy Selection**. Run Selection runs exactly what is selected, as the toolbar's Run
does, and Copy Selection copies it. The lenses of the other selected statements go blank until
the selection goes, and their rows keep their place, so no line moves while you select. A
selection inside one statement leaves the lenses as they are.

![A script of four statements with the truncate, the insert and the analyze selected: above the truncate one lens reads Run Selection (3 statements) | Copy Selection, the rows above the insert and the analyze are empty, and the last select keeps Run, Explain, Select and Copy](media/selection-lens.webp)

Which of the two commands the selection's lens shows is up to you: the **Selection Lens** submenu
of the lens's ⚙ menu has both, and so does **Selection lens commands** on the Properties tab's
Editor page, as two buttons to press. The setting is `editor.selectionLens`. With neither, every selected statement keeps
its own lens, as in earlier versions. Run Selection stays out of the lens while the gutter shows
its Run button beside the selection.

![The lens's ⚙ menu open at its Selection Lens submenu, Run Selection and Copy Selection both checked](media/selection-lens-menu.webp)

When the lens shows only at the cursor or under the mouse, the lens at the selection's first
statement is the selection's, and the other selected statements show none.

### The statement lens shows where you work

The statement lens (Run, Explain, Select and Copy above a statement) now shows by default only
for the statement the cursor is in and the one under the mouse. It takes no line of its own, so
no line moves when it comes and goes. If you have not changed this setting, this is what you
see after the update. To have a row above every statement again, right click in a script and
choose **Lens and Gutter**, **Statement Lens**, **Above Every Statement**, or choose **Always**
for **Statement commands** on the Properties tab's Editor page. The setting is
`editor.statementLensShow`, now `current` by default instead of `on`.

### Lens commands and gutter buttons on the Editor page

On the Properties tab's Editor page, **Statement lens commands** and **Selection lens commands**
are now buttons to press, one per command, instead of links that opened a menu. A command the
gutter shows beside every statement (the lightbulb, by default) is greyed out there, and its
tooltip says why. The gutter buttons are a choice per line, **Gutter line 1**, **Gutter line 2**
and so on, for the lines in use and one more; a command already on another line is greyed out
in the list and names that line. The lens's ⚙ menu still has the same choices.

### New files flash in the Explorer

A file or folder that was not in the Explorer the last time you saw it now flashes its row for
a moment, the way a file shown by **Reveal in Explorer** does. That is a file a command
extension just wrote (the CSV file **Export to CSV** writes, a dump), a file another program
made, or a file that appeared while the Explorer was hidden behind another side tab or a
collapsed sidebar, which flashes the moment the Explorer shows again. When a command extension
finishes, the Explorer now lists the workspace again, so the file it wrote shows without you
switching to another window and back. Opening a folder for the first time does not flash what
it holds. The Explorer remembers what it has shown only while PlumeSQL runs: files made while
PlumeSQL was closed do not flash at the next start.

### The Log is now the Console

The tab at the bottom of the window where every error and message goes, with the console line at
its foot, is now called **Console**, as in a browser's developer tools: it was always more than a
log, and the line in it runs JavaScript against your databases and the app. Nothing moved: the
same tab, the same button, the same entries. Its settings keep their names (`log.onError`,
`log.onInfo` and the rest), so what you set carries over, and `log` on the console line still
reads its entries. The settings are under **Console** on the Settings page.

### A menu bar that fits beside the camera

On a MacBook Air with a camera notch, PlumeSQL's last menus moved to the right of the camera:
it had eleven menus besides the PlumeSQL menu. It has eight now: **File, Edit, View, Go, Run,
Database, Window, Help**. No item was removed.

- **Database** holds what Connection, Diagram and Dictionary held: your connections first (New
  Connection…, Switch Connection for This Tab, Disconnect, Check Connections), then **Add to
  Diagram…** with a **Diagram** submenu for the diagram in front, and **Add to Dictionary…**
  with a **Dictionary** submenu for the dictionary in front.
- **Selection** is a submenu at the end of **Edit**, with the same items and shortcuts. **Select
  All** is in Edit itself, after Paste.

On Windows the menus share the title bar and fold into one button when they do not fit. In
0.33.0 they folded in a window 1200 pixels wide; now all seven show in a window 820 pixels wide.

### REPACK and PL/Python event triggers from PostgreSQL 19

- With **Hint at schema changes that lock a table** on (Settings ▸ Checks, on unless you turned
  it off), a `REPACK` without `CONCURRENTLY` gets the dotted hint that `VACUUM FULL` and
  `CLUSTER` get: it rewrites the table under an `ACCESS EXCLUSIVE` lock, so nothing reads or
  writes the table until it is done, and a `REPACK` that names no table does that to every
  table it takes, one after another. When the statement names a table, the Quick Fix
  **Repack it CONCURRENTLY** writes the option in.
- In a PL/Python function that returns `event_trigger`, `TD` completes and explains its two
  keys, `event` and `tag`, as it does a trigger function's.

### Every layout from the View menu

**View ▸ Layout** has the window's layout commands in one place:

- turn each sidebar, the bottom panel, Properties and the extensions toolbar on and off;
- **Everything Left** and **Everything Right** put every side tab in one sidebar, and **Split**
  puts your files on the left and the database on the right;
- **Write** closes both sidebars and the bottom panel and gives the editor most of the room, and
  **Inspect** does the same for the results;
- **Tab Layout**: a single row, multiple rows, vertical on the left or the right, and small tabs;
- **Hide Sidebars and Panel**, **Zen Mode**, and **Reset Layout**, which opens both sidebars at
  their first width, closes the bottom panel and puts every view back in its place (Every view
  where you want it, above).

### The window loads nothing from other hosts

PlumeSQL's window no longer loads anything from another host itself. Its security policy
refuses a fetch, a socket, an image, a font, a script, a stylesheet or a form aimed at another
host, whether a console line, an extension's code or the window itself asks for it. The one
exception is the YouTube player on Welcome and Videos, which loads when you play a video.

What extensions need from outside still comes, through PlumeSQL: the libraries a result view
imports from a CDN, their types in the extension editor, and a map's basemap are downloaded by
PlumeSQL, only from the hosts in **Allowed remote script hosts** and **Allowed map tile hosts**
(checked again when a host redirects), and kept as before (System ▸ Storage).

**What it means for extensions.** The code of a grid, refactor or model extension and a result
view have run in a sandbox without network since 0.22.0, so they could not send your data
anywhere; a map reaches only its tiles, from the hosts you allowed. Now the window around them
is closed as well: code running in the window itself, a line on the console included, is
refused when it reaches for another host, and the copies of the libraries extensions download
can no longer be changed from the window. A command extension still runs a program on your
computer and a query extension runs SQL on your server, with what those can reach.

### Fewer tooltips

About 230 tooltips that repeated what a button or a label already says, or explained it, are
gone, and about 40 are shorter. A tooltip names an icon and its shortcut, says why something is
unavailable, shows a value cut off on screen (a path, a comment, the exact time beside "3 min
ago"), or says what a control runs on a server or writes.

### The gear marks what is installed

In the Extensions side tab, a pack whose extensions are all installed now has the gear, as an
installed extension does, instead of a grayed-out **Installed** button. Its menu does to the
pack's extensions what an extension's menu does to one: **Disable** (and **Enable** afterwards),
**Uninstall…**, which first asks and names every extension it will remove (one that an extension
outside the pack needs stays, and the question says so), and
**View Source**, with each extension of the pack to pick from. A package
from Open VSX or from VS Code that you installed has the gear in its section's search results
too, instead of a green **✓ Installed**. A package not installed yet has an **Install** button on
its row in both sections; before, Install was only in the row's menu and on the package's page.

### File is the last page in Properties

Where a tab's Properties has a **File** page, the file's facts, it is now the last page: a
diagram shows Diagram, Tools, File; a JSON file Outline, Editor, File; a `.env` file PlumeSQL
found connections in Connection, Editor, File; any other file Editor, File. Properties still
opens on the page you picked last when the tab has it, and otherwise on the first page.

### The Editor page shows only what works in the editor

The **Editor** page in Properties is now there only while an editor is on screen. A Markdown
file shown as a document has none, and neither has a Database Dictionary: the page comes back
when you switch to the source (**Source** or **Split** for a Markdown file, **Markdown** for a
Dictionary). The page also lists only the settings that work for what you edit. **Run messages
in the editor** is for SQL only. **Hovers** are for SQL, JavaScript extensions, `.run`
commands and the settings and theme files. **Lightbulb** is for SQL and JavaScript. Any other
file, such as another JSON file, `.env`, Markdown or CSV, has the **Text** and **Display**
settings.

### Choices in Properties are one click

A property with five choices or fewer now shows them side by side, so you choose with one click
instead of opening a list, whenever their words fit beside the property's name. Where they do
not fit, it stays a list; a wider Properties pane shows more of them side by side.

### Follow the Cursor moved to the Objects menu

The crosshair button in the Objects header is gone. **Follow the Cursor** in the Objects tab's ⋯
menu turns it on and off, as does the **Follow the cursor** setting under Objects in Settings; it
is still on unless you turned it off.

### A server that is down is one error, not one per click

When a database stopped answering, every later attempt to reach it wrote a new error and, with
the Console's default settings, opened the Console again: each table you clicked in the object tree,
each refresh of the DDL snapshot when you came back to the window, each Run. Now the first
failure is the error. While the server stays down, every attempt that fails the same way is
counted on that entry (**×7**), and the entry lists who tried and when. A failure with a
different message gets an entry of its own.

- A table you browse says since when the server has not answered and when it was last tried,
  with **Try again**, **Open DDL** and **Show in Console**.
- The tooltip of the Objects header shows the error and since when.
- Moving through the object tree with the arrow keys shows a table's DDL instead of its rows
  while the server is down. A click still tries to read the rows.
- The first successful contact ends the outage: the Console says the server is reachable again, and
  the error is dismissed.

### Welcome introduces the Console and what to try

The Welcome tab has a **Console** card under Connections. It says what the Console holds, how its button
opens and closes it, and lists every global of the console line at its foot. A click on a global
opens the Console with its help question in the console line, such as `help.results`, for you to
run with Enter. **Open the Console** opens it with the cursor in the console line.

Under it, a **Try it** card has a row for four things PlumeSQL does, each with a sentence and its
buttons. The first is extensions: what they add (charts and views of a result, rewrites in the SQL
editor, dashboards and forms that run SQL, programs like psql in a terminal, themes) and how many
the Marketplace holds, with **Browse the Marketplace** and **New Extension…**, which starts one of
your own. **New Diagram…** asks which connection (when you have several), then which diagram (or
the name of a new one) and which objects, and draws them. **New Dictionary…** asks which
connection (the same way), then which Database Dictionary (or the path of a new one), and adds the whole
database to it. **Show AI Page**
opens the page that connects AI tools such as Claude Code and Cursor to PlumeSQL (the row is not
there when the **AI features** setting is off). **New Diagram…** and **New Dictionary…** are
unavailable until you add a connection. **Watch**, beside Extensions, Diagrams and Database Dictionary, opens their playlist in
the video tour below.

The Console entry a first start writes about the four connection groups it creates (Production,
Staging, Development and Local) had one **Open group** button, which opened Production. It has
one button per group now: **Open Production group**, **Open Staging group**, **Open Development
group** and **Open Local group**. An entry already in your Console names its button **Open Production
group**.

### A new diagram is laid out as a Tree

**Settings ▸ Diagrams ▸ New diagrams ▸ Layout method** is **Tree** by default instead of
**Layered**. A new diagram has the method written into its file, so everyone who opens it gets
the same layout. A diagram made before keeps Layered. Layered is still in that setting and in a
diagram toolbar's **Layout Method** menu.

### A schema's frame

A schema's frame has **Remove from Diagram (N)** in its right click, which takes the schema's
cards off the diagram in one step that Undo brings back; Delete does the same while the schema is
chosen. A double click on its title row selects its objects; it opened the schema's DDL, which
**Open DDL** in the same menu still does.

### A program waiting for you stops sweeping in its terminal tab

A terminal tab running a program wears a moving line under its name. A program you have typed
into, such as Claude Code, psql or an editor, now wears it only while it is printing on its own,
and drops it while it is quiet waiting for you, about a second and a half after its last output.
So Claude Code's tab moves while Claude works and stands still at its prompt. A program you have
not typed into since it started, such as a build or a dump, keeps the line until it ends, as
before. The tab keeps the program's name either way. On macOS and Linux, Claude Code's tab reads
**claude** instead of **claude.exe**.

A program stopped at a prompt before you typed anything also stands still: psql at its first
`postgres=#`, or a program asking `Password:`, after the same second and a half of quiet. A
command extension's program, such as psql started from Extensions, follows the same rules as a
program you started in a shell.

### A terminal closes when you exit

Typing `exit` in a shell, or `\q` in psql, closes that terminal, as in VS Code: in the bottom
panel, a sidebar or the editor area, and a command extension's tab with it, after what the
extension does when its program ends. A program that fails, or ends by itself while you never
typed into it, such as a dump, keeps its terminal so you can read how it ended. **Close a terminal
when you exit** in Settings ▸ Terminal turns this off.

### Four settings are gone

Each of them said what another setting already says. A settings file that still sets one is
read as before, and the setting is ignored without a message.

- **Statistics in an object's Properties**, the switch (`stats.inDdl`). The list of the same
  name (`stats.ddlMetrics`) shows no statistics in the Properties tab when you leave it empty.
  The connection editor's Statistics section lost the switch beside that list too.
- **Don't ask for these sources** (`marketplace.reviewSkipSources`). PlumeSQL reads one
  source, the PlumeSQL Marketplace, so this did what **Don't ask again for anything but command
  extensions** does. If you had set it, installs and updates ask again until you choose that in
  the question.
- **Identity column** of the Add an identity primary key refactor (`editor.refactorIdentity`).
  The refactor now writes the column the way **Identity** under Objects ▸ Editing tables says
  (`tableEdit.identity`), as a new table does.
- **Session save delay** (`session.saveDelay`). The session is saved 600 ms after your last
  change, as it was by default. Leaving the setting empty used to stop saving the session; that
  is no longer possible.

## Fixed

- **A terminal looks the same when you come back to it.** Switching to another terminal and
  back, or moving a terminal to the editor area, drew it again from the output PlumeSQL keeps, so
  a program that draws on the whole screen, such as Claude Code, came back with its lines broken
  and drawn over each other. Up to eight hidden terminals now keep their screens and add what
  their programs printed in the meantime.
- **A second command sent to the same terminal runs.** Choosing **Open in Integrated Terminal**
  on one folder and then on another, or running a second command from the System page in the
  Terminal, typed nothing the second time while the same terminal stayed open. Each one runs now.
- **The terminal no longer cuts its last line.** The terminal counted the margin around its text
  as room for one more line, so the bottom line, a prompt or Claude Code's mode line, could be
  cut at the bottom of the panel. The whole last line shows now, with a small margin under it.
- **Copying the same thing again says so again.** After the Console's notification of a copy had
  closed, copying the same text again, such as **Copy Command** on the AI page twice, showed
  nothing at all, so the click seemed to do nothing. Each copy shows its notification now.
- **Hide Sidebars and Panel is in Keyboard Shortcuts.** The window listed every other shortcut
  you can change but left this one out. Its row is under Focus and panels now; it has no
  shortcut until you give it one.
- **Searching Settings no longer holds the window still.** Typing in the search box of the
  Settings page could freeze the window for a moment while the page narrowed to what matches,
  most often at the second letter. It now narrows without that pause.
- **REPACK asks first where data changes ask first.** PostgreSQL 19's `REPACK` rewrites a
  table, but PlumeSQL counted it as a statement that only reads. On a connection whose
  **Production guard: data changes** is **ask** (the Production group's, unless you changed it)
  it ran without asking, and where that guard is **block** it ran anyway. It now counts as a
  data change, as `VACUUM FULL` and `CLUSTER` do.
- **Files that are no script no longer act as one.** These tabs were treated as SQL scripts and
  showed a connection picker:
  - the read-only tab F12 opens on an imported library in an extension's editor; its picker
    said no connection, a strip spoke of a large script, and while it was in front the Objects
    tree said **No connection**;
  - a Marketplace extension's file opened with **View Source** or **Show code**;
  - in the browser, a file dropped on the window, such as a `notes.md` or a `data.json`, which
    was also highlighted and checked as SQL.

  None of them is a script now: no picker and no SQL checks, the Objects tree keeps the
  connection it showed, and a dropped file is highlighted as what its name says. The console
  line's own types (F12 on the console line, **Open the Types**) behave the same.
- **The console line on a diagram reads the diagram's connection.** With a diagram tab in front,
  `\d`, `\conninfo` and the other psql commands on the console line said that no object
  dictionary was loaded and that you were not connected, though the status bar named the
  diagram's connection. They read the connection the diagram draws from now, and `tab.kind` says
  `diagram` (or `markdown`, `data` …) for a file instead of `sql`.
- **Changed connection settings that do not connect are an error.** When you save a connection's
  settings, PlumeSQL checks that they connect. A failure was written to the Console as information;
  it is an error now, with the server's words and **Edit connection**, as a failed **Test** is.
  With the Console's default settings, the Console opens to show it.
- **The red count on the Console tab dismisses the errors.** A click on the red count of the Console tab in
  the bottom panel only showed the Console; it dismisses the errors now, as a click on the count of
  the Console button in the title bar does.
- **More and Copy code under a command are no longer cut off.** In the desktop app, the box of a
  command line too wide for the Console, such as the `docker run` line of a client tool PlumeSQL
  runs in Docker, could grow over the **More** and **Copy code** links under it, and the next
  entry hid the rest of them. The box keeps its height now, and the links show under it.
- **A click on a card under a line chooses the card.** Where a line ran over a card (a chosen
  card's lines are drawn above the other cards, and Tree does not route lines around them), a
  click on that spot chose the line. It chooses the card now; a line you chose yourself still
  takes its click.
- **A right click on a diagram opens the diagram's menu.** A right click on the handles of a
  chosen schema frame opened PlumeSQL's general menu (Command Palette, Settings …). It opens the
  frame's menu now, and a right click anywhere else on the canvas opens a menu of the diagram.
- **Keys after a click on a schema's title row.** The click took the keyboard away from the
  diagram, so the diagram's keys (Shift+F10 for the schema's menu among them) did nothing until
  you clicked the canvas.
  They work now.
- **A whole schema added from the console line.** `diagram.add(db.sales)` put a card on the
  diagram for each of the schema's keys, indexes and triggers, and one for the schema itself. It
  adds what Add to Diagram adds for a schema now.
- **`diagram.layout()` lays out once.** After `diagram.layout()` or `diagram.fit()` on the console
  line, the diagram was laid out (or fitted) again each time its tab was shown again or the theme
  changed, so cards moved by hand since went back. It happens once now.
- **Typing in settings.json no longer fills the Console with errors.** PlumeSQL saves a settings file
  a second after you stop typing and applies it at once, so a line not finished yet was reported
  as an error at each pause (*Could not parse settings.json*), and with the Console's default
  settings the Console opened each time. Now the file is saved automatically only once it reads
  again and your edit adds no unknown key and no value its setting does not take; until then the tab keeps its
  unsaved dot, whose tooltip says why. Cmd+S (Ctrl+S on Windows and Linux) still saves it as it
  is.

- **Select All selects the text you are typing.** In the desktop app on macOS and Linux, Cmd+A
  (Ctrl+A) in a diagram note, a card's comment, the editor's Find box and some other fields
  selected nothing. It selects the field's text now.
- **Editor shortcuts no longer reach into the editor from elsewhere.** In the desktop app on
  macOS and Linux, the editor's shortcuts for comments, cursors, occurrences and selection
  (Cmd+/, Cmd+D, Shift+Cmd+L and others), pressed in the Console's filter, the editor's Find box or
  another field, moved the keyboard into the SQL editor, and the comment shortcuts commented a
  line of your query; on macOS the same happened from the result grid. They do nothing there
  now, as in VS Code. An item clicked in the Edit menu still acts on the editor, unless you are
  typing in a field.
- **No empty Docker volume left behind.** Stopping psql, pg_dump or another client tool that
  PlumeSQL runs in a temporary Docker container, or closing its tab, left an empty volume behind,
  one for every Stop. It goes with the container now.
- **The Console names an extension by its name.** A command extension's entries in the Console
  named it by a path of PlumeSQL's own, such as `~file:extensions/psql/psql.plumesql.run`, and a
  query extension's by its folder and file name. They name the extension now, as the Extensions
  tab does; a command or query file in your workspace or your Scripts is named by its path there.
  Stopping a program that ran in a Docker container asked *Stop docker?* and wrote *Stopped
  docker* in the Console; it names the extension now, or for such a file the program the file
  runs, such as pg_dump.
- **Release notes keep every section.** A line that began with inline code written between four
  backticks was read as the start of a code block, so the notes' contents stopped there and the
  rest showed as code: 0.33.0's notes listed only Highlights and Diagrams. Code blocks are now
  recognized the way GitHub recognizes them, everywhere PlumeSQL shows Markdown and in the
  Markdown editor's highlighting.
- **Reveal in Diagram's Highlight stays stopped.** After Reveal in Diagram (right click an object
  in the object tree) and Stop Trace (Escape), showing another tab and coming back to the
  diagram, or changing the theme, chose the card and highlighted its relations again. It stays
  stopped now.
- **Highlight and Focus stay on when you come back to a diagram.** Showing another tab and
  coming back, or changing the theme, ended a diagram's Highlight or Focus. It stays on now,
  with its options, while the diagram's tab is open. After a restart a diagram opens without it,
  as before.
- **A diagram's canvas color shows without a pattern.** With the canvas's **Background** set to
  none, the **Color** set in the Canvas section of a diagram's Properties did not show, and the
  canvas kept the theme's background. It shows now.
- **The minimap can be seen in the light theme.** In the light theme, the minimap of a diagram,
  and of a graph a result view draws, showed its cards in a color close to its background. The
  cards stand out from it now, the part in view is outlined, and the minimap has a border.

## Tell us what you think

Questions and ideas go to
[Discussions](https://github.com/hercstack/plumesql/discussions), bugs to
[Issues](https://github.com/hercstack/plumesql/issues) or Report a Bug in
the app's menu. The video tour is on
[YouTube](https://www.youtube.com/@plumesql).
