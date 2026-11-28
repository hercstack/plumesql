# PlumeSQL 0.34.0

## Highlights
- **Comic strip balloons on diagrams:** a note can be a speech balloon or a thought balloon that
  points at what it is attached to, with a tail or a trail of bubbles.
- **A menu bar that fits beside the MacBook camera:** eight menus instead of eleven, with
  connections, diagrams and dictionaries together in one Database menu.
- **Every layout from the View menu:** sidebars, panels, arrangements, tab layouts and Zen Mode
  in View ▸ Layout.
- **One error for a server that is down:** while a database is not answering, the attempts to
  reach it are counted on one Log entry instead of adding an error each time.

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

## What changed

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

### Every layout from the View menu

**View ▸ Layout** has the window's layout commands in one place:

- turn each sidebar, the bottom panel, Properties and the extensions toolbar on and off;
- **Everything Left** and **Everything Right** put every side tab in one sidebar, and **Split**
  puts your files on the left and the database on the right;
- **Write** closes both sidebars and the bottom panel and gives the editor most of the room, and
  **Inspect** does the same for the results;
- **Tab Layout**: a single row, multiple rows, vertical on the left or the right, and small tabs;
- **Hide Sidebars and Panel**, **Zen Mode**, and **Reset Layout**, which opens both sidebars at
  their first width and closes the bottom panel (which sidebar holds which tab stays as it is).

### A server that is down is one error, not one per click

When a database stopped answering, every later attempt to reach it wrote a new error and, with
the Log's default settings, opened the Log again: each table you clicked in the object tree,
each refresh of the DDL snapshot when you came back to the window, each Run. Now the first
failure is the error. While the server stays down, every attempt that fails the same way is
counted on that entry (**×7**), and the entry lists who tried and when. A failure with a
different message gets an entry of its own.

- A table you browse says since when the server has not answered and when it was last tried,
  with **Try again**, **Open DDL** and **Show in Log**.
- The tooltip of the Objects header shows the error and since when.
- Moving through the object tree with the arrow keys shows a table's DDL instead of its rows
  while the server is down. A click still tries to read the rows.
- The first successful contact ends the outage: the Log says the server is reachable again, and
  the error is dismissed.

## Fixed

- **Select All selects the text you are typing.** In the desktop app on macOS and Linux, Cmd+A
  (Ctrl+A) in a diagram note, a card's comment, the editor's Find box and some other fields
  selected nothing. It selects the field's text now.
- **Editor shortcuts no longer reach into the editor from elsewhere.** In the desktop app on
  macOS and Linux, the editor's shortcuts for comments, cursors, occurrences and selection
  (Cmd+/, Cmd+D, Shift+Cmd+L and others), pressed in the Log's filter, the editor's Find box or
  another field, moved the keyboard into the SQL editor, and the comment shortcuts commented a
  line of your query; on macOS the same happened from the result grid. They do nothing there
  now, as in VS Code. An item clicked in the Edit menu still acts on the editor, unless you are
  typing in a field.
- **No empty Docker volume left behind.** Stopping psql, pg_dump or another client tool that
  PlumeSQL runs in a temporary Docker container, or closing its tab, left an empty volume behind,
  one for every Stop. It goes with the container now.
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
- **The minimap can be seen in the light theme.** In the light theme, the minimap of a diagram,
  and of a graph a result view draws, showed its cards in a color close to its background. The
  cards stand out from it now, the part in view is outlined, and the minimap has a border.

## Tell us what you think

Questions and ideas go to
[Discussions](https://github.com/hercstack/plumesql/discussions), bugs to
[Issues](https://github.com/hercstack/plumesql/issues) or Report a Bug in
the app's menu. The video tour is on
[YouTube](https://www.youtube.com/@plumesql).
