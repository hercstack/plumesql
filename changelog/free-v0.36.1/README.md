# PlumeSQL 0.36.1

Fixes for a window that stopped answering for many seconds, and fixes
for choices made in one workspace (the folder PlumeSQL has open) that the
global settings, the ones every workspace shares, quietly overruled.

## Highlights

- **Three causes of a frozen window, fixed:** several terminals showing,
  several long queries running, and settings changed while an AI tool's
  access to the window was on.
- **A sidebar tab moves where you send it:** Move to Right Sidebar and a
  drag to the other sidebar work when the global settings place the tab
  somewhere else.
- **Moving a tab from Appearance can be undone:** the Console says where
  the tab went, with Undo.
- **Turning a lens or a check back on works:** and so does emptying the
  Explorer filter's patterns.

## Three causes of a frozen window, fixed

In the desktop app, a click could go unanswered for many seconds: a
switch that did not switch, an Explorer that did not list its files, a
tab that did not connect. Nothing was wrong with the click. The window
talks to PlumeSQL's own background program over a small number of
connections, six at a time, and three things could take all of them, so
everything else waited in line. All three are fixed. The times below were
measured in the engine the desktop app uses on macOS.

- **Changing settings while an AI tool's access was on.** With **Window**
  or **Run read-only statements** turned on in the AI page's MCP server
  settings (MCP is the way an AI tool such as Claude Code or Cursor talks
  to PlumeSQL), every setting you changed, on any page, left one
  connection busy for up to twenty seconds. After a few changes in a row
  the next click waited up to 18 seconds.
- **Several terminals on screen.** Each terminal that showed kept one
  connection. With three terminals split in the panel, one more in the
  editor area and an AI tool's access on, a click waited 5 to 11 seconds;
  with six terminals showing, longer than 15 seconds, for as long as they
  stayed on screen.
- **Several long queries at once.** Each query kept one connection while
  it ran. With five long queries running, a click waited longer than 12
  seconds.

Now the terminals and the AI tool's access share one connection, however
many there are, and no more than three running queries keep a connection
of their own; a fourth and further ones share that same one. Two
connections stay free for your clicks. With six terminals showing, or
seven long queries running, what a click asks is answered in a few
thousandths of a second.

Changing a setting also does less work than it did: it no longer makes
the Explorer list its files again or the Connections tree read its
connections again.

## A sidebar tab moves where you send it

Each sidebar tab (Connections, Objects, Properties, Explorer and the
others) has a place: the left sidebar, the right sidebar or the bottom
panel. The place can be set for one workspace or in the global settings.

When the global settings placed a tab away from where it stands out of
the box, for example Properties on the left, that tab could not be moved
back in a workspace. **Move Properties to Right Sidebar** in the tab's
right-click menu did nothing, and dragging the tab to the other sidebar
did nothing either. Both move the tab now.

The Layout menu had the same problem with its arrangements, and one of
its own: **Everything Left** left Connections, Objects and Properties in
the right sidebar. It moves them to the left now.

## Moving a tab from Appearance can be undone

The Appearance tab has a group named **Sidebars and panel**, with a row
for each sidebar tab's place. One click on such a row moves the tab at
once, and unless the workspace has a place of its own for that tab, it
moves it in every workspace. Nothing said that this had happened.

Now each such change writes a line in the Console that names the tab,
its new place and whether it was set for the workspace or in the global
settings. The line has an **Undo** button that puts the tab back where
it was. The same goes for the **Position** row of that group.

## Turning a lens or a check back on works

Three more choices had the problem the sidebar tabs had: made in a
workspace, they were overruled by the global settings.

- **Settings ▸ Extensions ▸ Lenses shown:** a lens turned off in the
  global settings could not be turned on in a workspace: checking its
  box did not turn it on.
- **Settings ▸ Checks ▸ Extensions' checks:** the same for a check an
  extension brings.
- **The Explorer filter's patterns:** when the global settings held
  include or exclude patterns, emptying the field in a workspace brought
  them straight back. An emptied field now means no patterns in that
  workspace.
