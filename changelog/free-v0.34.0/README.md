# PlumeSQL 0.34.0

[![PlumeSQL 0.34.0: what's new, a tour of the release](media/overview.jpg)](https://youtu.be/-MiFUFIlw5g)

A tour of the release in under eleven minutes, a chapter for each part.

## Highlights

- **Your database for AI tools:** a built-in MCP server gives Claude Code or Cursor the structure
  PlumeSQL has read, without contacting the database.
- **Tags in comments:** `@owner: payments` or `@pii: email` at the end of a comment shows as a
  chip everywhere the comment shows, in your team's colors, and every find finds by it.
- **Model extensions, and 17 new extensions:** lenses that mark problems on diagrams, in the
  Objects tree and in Properties, exports to DBML, PlantUML, dbt and AI context, four diagram
  styles and Backend resources.
- **Diagrams:** six shapes for what stands around the database, comic strip balloons, style
  files and a Tools page.
- **Snippets:** your own SQL in VS Code's snippet format, and **Import from VS Code** brings
  yours over.
- **The console line runs scripts and builds diagrams,** connects from a URL, changes settings
  and reaches every palette command; Help ▸ Console Reference lists it all.
- **Every view where you want it:** drag Connections, Objects, the Terminal, the Console or any
  other view to either sidebar or the bottom panel, and gather what you use into views of your
  own.
- **Split terminals,** command extensions that open where you want them, and `pl psql` to run an
  extension from the terminal.
- **Languages from Open VSX:** a `.dbml`, `.prisma` or `.yaml` file colored by a VS Code grammar.
- **Keyboard shortcuts you change in one window,** and a Settings page in four parts with
  **Modified**.
- **The Marketplace says what an extension changes:** Results, SQL editor, Objects, Diagram and
  the other parts of the window, drawn on its page.

## Your database for AI tools: the MCP server

PlumeSQL can give an AI tool on your computer, such as Claude Code or Cursor, the structure of
your databases as PlumeSQL last read it: schemas, tables, views, functions and types with their
columns, keys, references, comments, tags and DDL. It answers from what it already holds: it
never contacts a database, runs no query and sends no rows.

- **Turn it on** in **Help ▸ AI**, on the **MCP server** page. It listens on `127.0.0.1` (port
  7434 by default) and answers only a client that sends its token.
- **Claude Code:** the page has the `claude mcp add` command, with **Copy Command** and **Run in
  Terminal**; the command reads the token from a file, so it stays out of your shell's history.
  **Cursor:** the page has the entry for `~/.cursor/mcp.json`.
- **What it leaves out:** the **Production** group's connections unless you choose **Show**, and
  any connection with **Hide from AI tools** on (its editor's Properties section).
- **You see it work:** while it runs, a plug button stands at the end of the title bar and
  ripples on every call; the Console says when it starts, stops or moves to another port.
- **The AI page shows what it answers:** **What it answers** (each tool with what an AI tool is
  told about it), **Recent calls** (the last 50, with about how many tokens each answer took)
  and **Try it** (run a tool yourself and read the exact answer).
- **Made for a conversation:** names are found in any case, a name that finds nothing is answered
  with the closest ones, a schema's overview lists its indexes, and two prompts start the work
  it serves best: `explain_schema` and `write_query`.

The server is off until you turn it on. **AI features** on the AI page's Overview turns
PlumeSQL's AI features off in one switch.

## Tags in comments

Lines like `@owner: payments` or `@pii: email` at the end of a table's or a column's comment are
tags. They stay in the comment as you wrote them, so `COMMENT ON` carries them to the database,
and PlumeSQL shows them apart from the comment's words, as chips:

- on diagram cards (under the comment, and after a column's name), in the Objects tree, in
  Properties, in the editor's hover and completion, in a Database Dictionary's preview and in
  the Outline;
- in **Properties** each tag is a row you change or remove, and **Add Tag** offers the tags your
  database already has. A change waits in the pending changes until you run the Changes script,
  and until then shows marked **pending** on diagram cards, in the Objects tree, the hover and
  the Outline.

**Your team's colors.** The **Tag colors** setting (under Objects, or **Tag Colors…** in
Properties) lists the tags of the connection and gives each key a color, picked from a list: no
JSON to edit. Kept in the repository's `.plumesql/settings.json`, the colors are the team's.

**Find by tag.** Every find takes a tag, `@pii` or `@owner: payments`, and offers the tags there
are as pills under its field: the Objects tree's, a diagram's **Find**, a Database Dictionary's
search. A click on a chip finds its tag where the chip is, and **Find by Tag** in the Objects
menu lists every tag with its count.

**A statement carries tags too,** in the comment right above it:

```sql
-- Orders of the day.
-- @owner: sales
select * from orders where placed_on = current_date;
```

The editor colors them, the Outline and the Explorer show them on the statement's row, and the
Search view finds the statements of your scripts that carry one.

Tags also narrow **Add to Diagram** (**Only objects tagged**), are listed by `db.tags` on the
console line, and reach an AI tool through the MCP server.

## Model extensions, and 17 new extensions

A **model extension** is a new kind of extension that reads the database's model: tables,
views, functions and types with their columns, keys, indexes, CHECK constraints, comments, tags
and, once collected, statistics. It runs in the same sandbox as other extensions and reaches
no database, network or file.

- **A lens** marks the model: a badge on a diagram card, a mark on a column's line, a tint over
  the card, the same badges in a Database Dictionary and in the Objects tree, and a **Findings**
  section on the object's Properties page. **Lens Marks** in each place's menu turns them off
  there, and **Settings ▸ Extensions ▸ Lenses shown** turns one lens off.
- **An export** writes the model as another tool's text in a new unsaved tab. **Export as** is
  on a diagram (the chosen cards or all of them), in a Database Dictionary, on the Objects
  tree's connection, schema and object rows, and in the palette.

**New in the Marketplace with this release:**

**Marks on diagrams, in Database Dictionaries, the Objects tree and Properties**

| Extension | What it does |
|---|---|
| [Missing primary key](https://github.com/hercstack/plumesql/tree/main/extensions/Modeling/missing-primary-key) | Marks every table without a primary key |
| [Foreign key without an index](https://github.com/hercstack/plumesql/tree/main/extensions/Modeling/unindexed-foreign-keys) | Marks foreign keys no index starts with: each row deleted from the referenced table then reads the referencing table whole |
| [NOT NULL as a CHECK](https://github.com/hercstack/plumesql/tree/main/extensions/Modeling/not-null-checks) | Finds columns kept from NULL by a `CHECK` instead of `NOT NULL`, which PostgreSQL still treats as nullable |
| [Personal data columns](https://github.com/hercstack/plumesql/tree/main/extensions/Modeling/pii-columns) | Marks columns with a `@pii` tag, or whose name contains email, phone, iban or another word you list |
| [Naming conventions](https://github.com/hercstack/plumesql/tree/main/extensions/Modeling/naming-conventions) | Marks names not in your case (snake_case, camelCase or PascalCase) |
| [Size heatmap](https://github.com/hercstack/plumesql/tree/main/extensions/Modeling/size-heatmap) | Tints each table by its size on disk, its estimated rows or its sequential scans |
| [Documentation coverage](https://github.com/hercstack/plumesql/tree/main/extensions/Documentation/doc-coverage) | Marks tables, views and columns with no comment |
| [Owners](https://github.com/hercstack/plumesql/tree/main/extensions/Documentation/owners) | The team in each object's `@owner` tag as a badge, each team in its own color |

**Export as**

| Extension | What it does |
|---|---|
| [DBML export](https://github.com/hercstack/plumesql/tree/main/extensions/Modeling/dbml-export) | Tables, keys and comments as DBML, for dbdiagram.io |
| [PlantUML export](https://github.com/hercstack/plumesql/tree/main/extensions/Modeling/plantuml-export) | An entity diagram for wikis and Confluence |
| [dbt sources](https://github.com/hercstack/plumesql/tree/main/extensions/Documentation/dbt-sources) | A `sources.yml`, each comment a description, tags as meta |
| [AI context](https://github.com/hercstack/plumesql/tree/main/extensions/Documentation/llm-context) | The structure as compact Markdown for an AI tool |

**Diagram styles**

| Extension | What it does |
|---|---|
| [Blueprint](https://github.com/hercstack/plumesql/tree/main/extensions/Diagram%20Styles/diagram-blueprint) | A dark blue canvas with grid lines, like an engineering drawing |
| [Whiteboard](https://github.com/hercstack/plumesql/tree/main/extensions/Diagram%20Styles/diagram-whiteboard) | Everything drawn as by hand on an off-white board |
| [Print](https://github.com/hercstack/plumesql/tree/main/extensions/Diagram%20Styles/diagram-print) | Black on white, for documents and printing |
| [Overview](https://github.com/hercstack/plumesql/tree/main/extensions/Diagram%20Styles/diagram-overview) | Key columns only, small text, for a large schema |

**Activity**

| Extension | What it does |
|---|---|
| [Backend resources](https://github.com/hercstack/plumesql/tree/main/extensions/Activity%20and%20Locks/backend-resources) | What each PostgreSQL process costs the server's machine: CPU, memory and disk (below) |
**Two packs** install them by topic:
[Data modeling](https://github.com/hercstack/plumesql/tree/main/extensions/Packs/data-modeling) (the checks, the size heatmap, naming, DBML and PlantUML)
and [Documentation](https://github.com/hercstack/plumesql/tree/main/extensions/Packs/documentation) (coverage, owners, dbt sources, DBML and AI context).

```extensions
missing-primary-key
unindexed-foreign-keys
not-null-checks
pii-columns
naming-conventions
size-heatmap
doc-coverage
owners
dbml-export
plantuml-export
dbt-sources
llm-context
diagram-blueprint
diagram-whiteboard
diagram-print
diagram-overview
backend-resources
```

**Backend resources** (Activity and Locks) shows, beside what each backend runs, how much of a
core it used, the memory it holds and how fast it reads and writes the disk, with **cancel
query** and **terminate** on every row. It reads Linux's `/proc` through `pg_read_file`, so it
needs PostgreSQL on Linux and a superuser, or a role given `pg_read_server_files` and the right
to call `pg_read_file`; on managed services such as Amazon RDS it stops with PostgreSQL's own
error.

![Backend resources: three busy backends at the top, a sort holding 1489.1 MB at 100.0 percent of a core, a cross join at 99.3 percent and a CREATE TABLE writing 218.02 MB a second, then PostgreSQL's own processes](media/backend-resources.webp)

Also new since 0.33.0, from the community:
[Save as XLSX](https://github.com/hercstack/plumesql/tree/main/extensions/Backup%20and%20Tools/save-as-xlsx)
saves a result as an Excel workbook from **Save As**, by ibelic.

A model extension's options, such as the table prefix Naming conventions checks, are set in the
**Settings** section of its page. **New Extension ▸ Model extension** starts your own.

## Diagrams: shapes, balloons and styles

- **Six shapes** for what stands around the database: **Data Store**, **Service**, **Queue**,
  **Cloud**, **Actor** and **Decision**. Add one from **Insert ▸ Shape**, **Add Shape Here** in
  the canvas's right click, or the Tools page; a note's **Shape** turns it into one.
- **Comic strip balloons:** a note can be a **speech balloon** with a tail or a **thought
  balloon** with a trail of bubbles, pointing at the card, line or note it is attached to.
  **Callout** is the new connector end that draws the tail.
- **Style files:** a diagram's look (notation, lines, canvas, Sketch, how objects show) saved in
  a `.plumesql-diagram-style.json` that several diagrams draw in, so a team that commits both
  sees the same look. The **Style** section of a diagram's Properties picks a style, previewing
  each, and has **Save Style As…**, **Update Style** and **Detach**.
- **Four styles in the Marketplace:** Blueprint (dark blue, grid lines), Whiteboard (drawn by
  hand), Print (black on white, for documents) and Overview (key columns only, for a large
  schema). Install one, or install it as the workspace's or your global **Default style**, which
  every diagram that names no style of its own draws in.
- **A Tools page** in a diagram's Properties: Clipboard, Insert (with the six shapes), Arrange,
  View, and Export (Copy, and in the desktop app Save, as PNG, SVG or Mermaid, and **Export as**
  through your model extensions), over the chosen objects or the whole diagram.

## Snippets

A snippet is a piece of SQL you keep under a name. Snippets live in the **Snippets** setting in
VS Code's snippet format, so a VS Code snippet file pastes in as it is.

- **Type its prefix** in a script and the completion offers it; Tab moves through its
  placeholders, where the list still offers your tables and columns.
- **Insert Snippet…**, **Surround With Snippet…**, and **Save Selection as Global Snippet…** or
  **as Workspace Snippet…** are in the editor's right-click menu under **Snippets** and in the
  palette.
- **Settings ▸ Assistance ▸ Snippets** lists them, with **Edit** in place, **Delete…** and **Add
  Snippet**.
- **Import from VS Code** brings your SQL snippets from VS Code, VS Code Insiders, VSCodium,
  Cursor or Windsurf, each listed and checked before anything is written.

Global snippets are yours in every workspace; the workspace's, kept in the repository's
`.plumesql/settings.json`, are the team's.

## The console line

The line at the foot of the Console runs JavaScript against your databases and the app. In this
release:

- **Scripts:** paste several lines, or press Shift+Enter for another; Enter runs them one
  statement at a time, each with its own answer, and stops at the first that fails.
- **Diagrams:** `diagram.new("shop", db.shop)` makes a diagram and opens it; `diagram.add`,
  `diagram.insert.note(…)`, `diagram.find("order")`, `align.top()`, `look({ shape: "speech" })`
  and `copyAs.svg()` do what the canvas does, and `card.table.addColumn(…)` changes a table as a
  pending change.
- **Connections and settings:** `connect("postgres://user@host/db")` makes a connection,
  `settings.editor.fontSize = 15` changes a setting, `settings.find("tab size")` finds one.
- **The rest of the app:** `commands.newTerminal()` runs a palette command, `psql()` runs an
  extension, `layout.search.toPanel()` moves a view, `log.errors` reads the Console's errors,
  `connection.pending` lists the pending changes and `db.shop.orders.insert(rows)` opens Paste
  on a table.
- **Code prints as code:** SQL and DDL show as a code block with **Copy code**, and an object's
  name in a table is a link that reveals it in the Objects tree.
- **Help ▸ Console Reference** lists everything the line offers, with a search and **Put in the
  console line**; F12 on a global opens its declaration.

`conn` is now `connection` (`conn` still works), and some diagram names of 0.33.0 changed:
`diagram.note(…)` is `diagram.insert.note(…)`, `diagram.link(…)` is `diagram.insert.link(…)`
and `diagram.import(…)` is `diagram.insert.mermaid(…)`.

## Every view where you want it

**Connections**, **Objects**, **Explorer**, **Extensions**, **Search**, **Properties**, the
**Terminal** and the **Console** each live in the left sidebar, the right sidebar or the bottom
panel. In 0.33.0 the Terminal and the Console stayed in the panel.

- **Drag a view's tab** to another sidebar or the panel; a label by the pointer says where it
  will land. Drop it on the top or bottom third of a view in a sidebar and the two share the
  sidebar, one above the other.
- **Right-click a view's tab** to move it (**Move Search to Panel** and the like), or use **Move
  View…** in the palette.
- **The Console as an editor tab:** drag it onto the editor's tabs, or **Move Console to Editor
  Area**.
- **Reset Layout** puts every view back where it started; when it removed a setting, its Console
  entry has **Undo**.

![The Search tab dragged onto the lower part of the Connections view in the right sidebar: its bottom half tinted, a label saying Search → Below Connections](media/views-drag-below.webp)

**Views of your own.** Gather the extensions you are trying out, a folder of reports or the
tables of one part of the database into a view you name, a tab of its own. **Show in View** is
on the menu of an extension, a file or folder in the Explorer, and an object or schema in
Objects; **New View…** makes one. An object view keeps its objects by schema and name, so it
works on another database with that schema.

![A file view named Reports in the left sidebar with the reports folder open and a migration beside it; an object view named Orders in the right sidebar with two tables, a function and the views folder of the shop schema](media/views-your-own.webp)

A sidebar with more tabs than it has room for puts the rest under a **…** button, as VS Code
does. **View ▸ Layout** has every layout command in one place: sidebars, panels, **Everything
Left**, **Split**, **Write**, **Inspect**, tab layouts and **Zen Mode**.

## Terminals: split, and extensions run from them

- **Split Terminal** opens a second or third shell beside the one you are in, in the same tab:
  the split button beside **+**, a terminal's right-click menu, or ⌘\\ on macOS and
  Ctrl+Shift+5 on Windows and Linux, pressed inside the terminal. ⌥⌘← and ⌥⌘→ (Alt+← and Alt+→ on Windows and Linux) move
  between them, as in VS Code. A split tab moves to the editor area whole.
- **A command extension opens where you want it:** psql, a backup or any other command extension
  can open in the editor area, the Panel or either sidebar (**Opens In** on its tab or its row,
  or **Command extensions open in** in Settings), and a running one moves like any terminal.
- **`pl` in the terminal:** `pl psql` runs the psql extension in this PlumeSQL, `pl help` lists
  what you can run, and in zsh and bash an extension's name typed alone runs it when no program
  has that name. `pl backup --wait` waits and exits with the program's exit code. Windows has no
  `pl`; `plumesql run` does the same once the `plumesql` command is installed.
- **`exit` closes the terminal,** and `\q` closes psql's, as in VS Code; a program that fails
  keeps its terminal so you can read how it ended.
- **A program waiting for you stops sweeping** its tab: Claude Code's tab moves while it works
  and stands still at its prompt.

![The bottom panel's tab zsh 1, zsh 2 with its split glyph, two terminals side by side in it: the left one printed a migration's create table, the right one counted the lines of the workspace's SQL files; a tab zsh 3 beside it, then the plus and the split button](media/terminal-split.webp)

## Languages from Open VSX

A file PlumeSQL has no colors for, such as a `.dbml`, a `.prisma` or a `.yaml`, shows as Plain
Text. It can now be colored by a language made for VS Code, from open-vsx.org.

- When such a file opens, the Console says so once, with **Search Open VSX** (or **Turn On Open
  VSX and Search**). Nothing reaches open-vsx.org before you click.
- The Extensions tab's **Open VSX** section has **Languages** beside the themes. **Install**
  shows the package's license first, then keeps only its TextMate grammars: the package's own
  code never runs, so a preview, error checking or completion it brings is not there.
- The file opens colored in your theme's colors, and the status bar names its language.

![The Extensions side tab's Open VSX section on Languages, searching dbml: four DBML packages, the first one installed, the others each with its Install button, and beside it a .dbml file colored by its grammar, the status bar naming DBML](media/languages-dbml.webp)

## Settings and keyboard shortcuts

**Help ▸ Keyboard Shortcuts** (⌘K ⌘S, Ctrl+K Ctrl+S) is where you change them now: press Enter
on a row, then the new keys, then Enter. **Delete** removes one and **↺** resets it. Two
commands on the same keys say so on both rows, **Record Keys** searches by the keys you press,
and **Modified** shows only what you changed.

![The Keyboard Shortcuts window searching for tab: Next tab is recording a new shortcut, ⌥⌘→, Enter saves; the window's search, Record Keys, Modified and the Global and Workspace choice at the top](media/shortcuts-record.webp)

- **The Settings page reads as a map** in four parts: Scripts, Database, Workspace and PlumeSQL.
  **Modified** beside the search shows only what the scope's settings file sets.
- **settings.json explains its keys:** a key says on hover what it does, its values and its
  default, and completion offers the keys not set yet.

## The Marketplace says what an extension changes

Each extension in the Extensions tab shows, as chips, the parts of the window it changes once
installed: Results, SQL editor, Objects, Diagram, Dictionary, Properties, Extensions toolbar,
Connections, Explorer, Extensions tab, Terminal or Appearance. A query extension also says **Runs
SQL** and a command extension **Runs a program**, the two kinds that ask before they install.
Click a chip to see only the extensions that change that part. On an extension's page, **What it
adds** draws the PlumeSQL window with those parts marked, and what happens when it runs.

A command extension now asks its questions before its tab opens, so Escape leaves no tab behind,
and its terminal says what it runs and how it ended. An extension attached to a table or a
statement runs only from that thing's menu.

## Several objects at once in the Objects tree

⌘-click (Ctrl+click on Windows and Linux) and Shift+click choose several objects, as in the
Explorer. A right click then offers what acts on all of them: **Compare Selected**, **Add to
Diagram**, **Add to Dictionary** and **Export as**, so an AI tool can get the context of the
five tables you ask about instead of the whole schema. Dragging them drops their names into the
editor, or their cards onto a diagram.

## For extension authors

- **An extension's own tests:** a grid, refactor or model extension lists `tests` in its module.
  They run as you edit the file, on **PlumeSQL: Run Extension Tests**, and before an update: a
  version whose test fails is not installed.
- **Errors that say where:** a failing inspector or refactor names the extension, the part, what
  it was given and the line, with **Open at Line**.
- **The kind is read from the files,** so `manifest.json` no longer needs `kind`.
- **PlumeSQL: Try Model Extension on…** runs a lens or an export over your connection and puts the
  answer in the Console. The format is in `docs/GRIDJSSPEC.md` (section 16).

## What changed

### The statement lens shows where you work

The statement lens (Run, Explain, Select and Copy) now shows by default only above the statement
the cursor is in and the one under the mouse, and takes no line of its own, so no line moves.
For a row above every statement, right click in a script, **Lens and Gutter ▸ Statement Lens ▸
Above Every Statement**.

```setting
editor.statementLensShow
```

### One lens for a selection across statements

Select two or more statements and the first one's lens reads **Run Selection (3 statements) |
Copy Selection**; the other rows stay blank, so nothing moves while you select. **Selection
Lens** in the lens's ⚙ menu picks the commands.

![A script of four statements with the truncate, the insert and the analyze selected: above the truncate one lens reads Run Selection (3 statements) | Copy Selection, the rows above the insert and the analyze are empty, and the last select keeps Run, Explain, Select and Copy](media/selection-lens.webp)

### The Log is now the Console

The tab where every error and message goes, with the console line at its foot, is called
**Console**, as in a browser's developer tools. Nothing moved, and its settings keep their
names (`log.onError` and the rest).

### A server that is down is one error

While a database does not answer, every later attempt that fails the same way is counted on the
first error's Console entry (**×7**); before, each one added an error and opened the Console
again. The first successful contact says the server is back and dismisses the error.

### A menu bar that fits beside the MacBook camera

Eight menus instead of eleven: **File, Edit, View, Go, Run, Database, Window, Help**. Database
holds what Connection, Diagram and Dictionary held, and Selection is a submenu of Edit. No item
was removed. On Windows all seven show in a window 820 pixels wide; in 0.33.0 they folded at
1200 pixels.

### The window loads nothing from other hosts

PlumeSQL's window refuses any fetch, socket, image, font, script or stylesheet aimed at another
host, whether the window, a console line or an extension's code asks. What extensions need from
outside (a CDN library, a map's tiles) is downloaded by PlumeSQL, only from the hosts in
**Allowed remote script hosts** and **Allowed map tile hosts**. The one exception is the YouTube
player on Welcome, Videos and release notes, which loads when you press play.

### Smaller changes

- **The editor's language in the status bar**, after the cursor position, as in VS Code.
- **The bottom panel's toggle** (⌘J, Ctrl+J) stands at the right end of the status bar; right
  click the title bar and check **Bottom Panel** to have it there instead.
- **New files flash in the Explorer,** such as the CSV an export just wrote.
- **About 230 tooltips** that repeated what a button already says are gone.
- **A pack whose extensions are all installed has the gear,** with Disable, Uninstall… and View
  Source for the whole pack.
- **Properties:** a choice of five or fewer shows side by side when it fits; File is the last
  page; the Editor page shows only while an editor is on screen.
- **Follow the Cursor** moved from the Objects header's crosshair button to the Objects menu.
- **Welcome** has a Console card and a **Try it** card (Marketplace, New Diagram…, New
  Dictionary…, the AI page).
- **A new diagram is laid out as a Tree,** written into its file; older diagrams keep Layered.
- **A schema's frame** has **Remove from Diagram** in its right click, and a double click on its
  title selects its objects.
- **PostgreSQL 19:** a `REPACK` without `CONCURRENTLY` gets the lock hint `VACUUM FULL` gets,
  with the Quick Fix **Repack it CONCURRENTLY**, and `TD` completes in a PL/Python event trigger.
- **Four settings are gone,** each one repeating another: the **Statistics in an object's
  Properties** switch, **Don't ask for these sources**, the refactor's **Identity column** and
  **Session save delay**. A file that still sets one is read as before. If you had set Don't ask
  for these sources, installs and updates ask again until you choose **Don't ask again for
  anything but command extensions** in the question.

## Fixed

- **A terminal looks the same when you come back to it.** Switching terminals redrew a program
  that draws on the whole screen, such as Claude Code, with its lines broken; hidden terminals
  now keep their screens.
- **The terminal shows its last line whole,** a prompt or Claude Code's mode line included.
- **A second command sent to the same terminal runs,** such as **Open in Integrated Terminal**
  on a second folder.
- **No empty Docker volume left behind** when you stop psql, pg_dump or another client tool
  PlumeSQL runs in a temporary Docker container.
- **Select All selects the text you are typing** in a diagram note, the editor's Find box and
  other fields of the desktop app on macOS and Linux, and the editor's shortcuts pressed in a
  field no longer reach into the SQL editor.
- **REPACK asks first where data changes ask first:** the Production group's guard counted
  PostgreSQL 19's `REPACK` as a statement that only reads.
- **Typing in settings.json no longer fills the Console with errors;** a half-typed line waits
  unsaved, the tab's dot saying why.
- **Searching Settings no longer holds the window still** for a moment.
- **Release notes keep every section:** a line starting with inline code in four backticks cut
  0.33.0's notes after Diagrams.
- **Files that are no script no longer act as one:** a library's types, an extension's source and
  a file dropped on the window in the browser showed a connection picker and SQL checks.
- **The console line on a diagram reads the diagram's connection** for `\d` and the other psql
  commands.
- **Changed connection settings that do not connect are an error** in the Console, with **Edit
  connection**, as a failed Test is.
- **The red count on the Console tab dismisses the errors,** as the Console button's count does.
- **The Console names an extension by its name,** not by a path of PlumeSQL's own.
- **Copying the same thing again says so again.**
- **More and Copy code under a wide command show whole** in the Console of the desktop app.
- **Diagrams:** a click on a card under a line chooses the card; a right click on a schema
  frame's handles opens the frame's menu, and the diagram's keys work after a click on its title
  row; Highlight and Focus stay on when you come back to the tab, and Reveal in Diagram's
  Highlight stays stopped; `diagram.add(db.sales)` adds what Add to Diagram adds for a schema;
  `diagram.layout()` lays out once; the canvas color shows without a pattern; and the minimap can
  be seen in the light theme.

## Tell us what you think

Questions and ideas go to
[Discussions](https://github.com/hercstack/plumesql/discussions), bugs to
[Issues](https://github.com/hercstack/plumesql/issues) or Report a Bug in
the app's menu. The video tour is on
[YouTube](https://www.youtube.com/@plumesql).
