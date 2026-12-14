# PlumeSQL 0.36.0

## Highlights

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
