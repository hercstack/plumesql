# PlumeSQL 0.36.0

## Highlights

## What changed

Scripts that run on several connections:

- **The top of such a script no longer pretends to be on one of them.**
  A script can run its parts on different databases, each part under a
  `-- @connection` line, and PlumeSQL follows the cursor from part to
  part. The comments at the top, above the first of those lines, belong
  to no part, but with the cursor there the window kept showing whichever
  database the cursor had visited last. Now, in a script that names more
  than one connection, the connection beside the Run button, in the
  status bar and in the title bar shows a small stack of icons and how
  many there are, such as "20 connections", and its tooltip lists each
  connection with its line. The Objects tree shows no database there and tells
  you to put the cursor in a part to see its objects. Nothing is
  disconnected on the way: move into a part and its database is back as
  you left it.
- **The Explorer shows how many connections a script runs on.** A
  script's row shows a small icon for each connection it names, but only
  the first four fit, and a script naming twenty looked like one naming
  four. A script naming more than four now shows a stack of icons and the
  number, and the tooltip counts how many are connected and how many are
  not before listing each line.

![A script on six databases with the cursor in its top comments: the title bar, the connection beside Run and the Objects tree show "6 connections" with a stack of icons, and the script's row in the Explorer shows the stack and the number 6](media/script-head.webp)

## Fixed

The terminal and AI tools:

- **Open files show what a program in the terminal changed.** When an AI
  agent such as Claude Code, running in PlumeSQL's terminal, changed a
  file you had open in a tab, the tab kept showing the old text until you
  switched to another window and back. Now PlumeSQL checks your open files
  when the agent finishes its turn and waits for you, and when a longer
  command you ran there (a build, a script) finishes. A file without
  unsaved edits shows the new text. A file with unsaved edits keeps them:
  its tab is marked as changed on disk, its auto save pauses, and the
  Console says so.

Themes:

- **A theme of your own changed outside PlumeSQL shows its new colors.**
  When the window wore one of your own themes (from My Extensions), you
  had its file open in a tab, and the file changed on disk (an AI agent
  edited it, or another editor did), the tab showed the new text but the
  window kept the old colors. The window now takes the new colors as soon
  as the tab shows the new text, just as when you save the file in
  PlumeSQL.
- **No more red in a theme of your own.** A theme file may give a color
  some transparency, with an eight-digit value such as `#1e1e2ecc`. The
  editor could not read such a color and painted it pure red instead: a
  see-through panel color turned the command palette, the list of
  suggestions, the find box and the editor's tooltips red, and a
  see-through selection color turned the selection red. The editor now
  shows the theme's color. The themes in the Marketplace were not
  affected.

## Tell us what you think

Questions and ideas go to
[Discussions](https://github.com/hercstack/plumesql/discussions) or to our
community on [Discord](https://plumesql.com/discord), bugs to
[Issues](https://github.com/hercstack/plumesql/issues) or Report a Bug in
the app's menu. More videos are on
[YouTube](https://www.youtube.com/@plumesql).
