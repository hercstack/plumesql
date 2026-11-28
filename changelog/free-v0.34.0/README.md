# PlumeSQL 0.34.0

## Highlights
- **Comic strip balloons on diagrams:** a note can be a speech balloon or a thought balloon that
  points at its table with a tail or a trail of bubbles.

## Diagrams

### Comic strip balloons

A note on a diagram can be a **speech balloon** or a **thought balloon**: right click it, **Shape**.
Attached to a table, a speech balloon points at it with its tail and a thought balloon with a
trail of bubbles, in the note's own colors.

- **Callout** is a new end for every note's connector: a plain sticky note gets a tail too.
- Colors, borders, Sketch and the rest of a note's look work on balloons as on paper.

## What changed

### A menu bar that fits beside the camera

The menu bar had grown to ten titles, and on a MacBook Air with a camera notch the last ones
moved to the right of the camera. It has eight now: **File, Edit, View, Go, Run, Database,
Window, Help**.

- **Database** holds what Connection, Diagram and Dictionary held: your connections first (New
  Connection…, Switch Connection for This Tab, Disconnect, Check Connections), then **Add to
  Diagram…** with a **Diagram** submenu for the diagram in front, and **Add to Dictionary…**
  with a **Dictionary** submenu for the dictionary in front.
- **Selection** is a submenu at the end of **Edit**, with the same items and shortcuts, and
  **Select All** stands in Edit itself, after Paste.

Every item is in the Command Palette too, and on Windows the menu bar no longer folds into one
button in a window of ordinary width.

### Every layout from the View menu

**View ▸ Layout** lays the window out every way PlumeSQL can, without hunting for the right
button or command:

- each sidebar, the bottom panel, Properties and the extensions toolbar, on and off;
- the arrangements: **Everything Left**, **Everything Right**, **Split** (files left, database
  right), **Write** (the editor takes the room) and **Inspect** (the results take the room);
- **Tab Layout**: a single row, multiple rows, vertical on either side, and small tabs;
- **Hide Sidebars and Panel**, **Zen Mode**, and **Reset Layout** to start over.

### A server that is down is one error, not one per click

When a database stops answering, PlumeSQL used to write a new error and open the Log every time
something tried it again: each table you clicked, each return to the window. Now the first
failure is the error, and every later attempt while the server stays down counts on that same
entry (**×7**), with who tried and when listed under it.

- A table you browse says since when the server is not answering and when it was tried last,
  with **Try again**, **Open DDL** and **Show in Log** beside it.
- The arrow keys in the object tree show the DDL while the server is down; a click still tries.
- The first successful contact ends it: "reachable again" in the Log, and the error clears.

## Fixed

- **Select All selects what you are typing.** In the desktop app, Cmd+A in a diagram note, a
  card's comment or the editor's Find box selected nothing. It selects that text now.
- **Editor shortcuts stay where you press them.** Cmd+/, Cmd+D and the other editor shortcuts,
  pressed in the result grid, the Log's filter or the Find box, used to jump into the SQL editor
  and comment or change your query. They do nothing outside the editor now, as in VS Code; the
  Edit menu's items still act on the editor when you click them.
- **No Docker volume left behind by a stopped tool.** Stopping psql, pg_dump or another client
  tool that runs in Docker, or closing its tab, removed its container but left the container's
  data volume on the disk, one for every Stop. The volume goes with the container now.
- **Release notes keep every section.** A line that began with a code span of backticks made
  the notes' contents stop there and showed everything after it as code: 0.33.0's notes listed
  Highlights and Diagrams alone. Markdown is read the way GitHub reads it now, in the release
  notes, an extension's README, a Database Dictionary and the Markdown editor's colors.

## Tell us what you think

Questions and ideas go to
[Discussions](https://github.com/hercstack/plumesql/discussions), bugs to
[Issues](https://github.com/hercstack/plumesql/issues) or Report a Bug in
the app's menu. The video tour is on
[YouTube](https://www.youtube.com/@plumesql).
