---
outline: [2, 3]
title: "Undo and Redo"
description: "One Undo in PlumeSQL's title bar takes back your latest change: text, a diagram, a setting, the layout, or a file you renamed or deleted. What it covers, and what it does not."
---

# Undo and Redo

**Undo** and **Redo** in the title bar work on one history of your changes, in the order you made them. It does not matter where the change was: in a script, on a diagram, in the settings or in the file list.

![The title bar's Undo and Redo, with the list of recent changes open](/media/app-undo.webp)

## Take a change back

- Hold the mouse over **Undo** to see what it will take back, such as "Undo: Edits in orders.sql".
- If the change was made in another tab, PlumeSQL shows you that tab first.
- The small arrow beside the buttons opens **Recent Changes**. Pick one to take back only that one. The others stay.
- **Redo** does again what you took back, until you make a new change. A deleted file that you brought back has no Redo.

A change stays when the same thing was changed again since. The list says so. An older edit of a file can go only after the newer edits of that file.

## What it takes back

| Change | After a restart |
|---|---|
| Text you typed in a script or a file | no |
| Changes on a diagram | no |
| Table changes that wait in your [pending changes](./table-design) | no |
| Cells you edited in a grid and did not save | no |
| A file or a folder you deleted | no |
| A file you renamed or moved | yes |
| A setting, the theme, the toolbars | yes |
| A panel you moved, resized or hid | yes |
| The name, color, icon, group or notes of a connection, and whether it is read only | yes |
| Pins, hidden rows and filters in the side tabs | yes |

The last 100 steps are kept.

## What it does not take back

- **Anything that ran on your database.** For a row that you saved from a grid, the Console has an **Undo** of its own. See [Editing data](./editing-data#undo) and [Transactions](./transactions).
- How a connection connects: its host, database, user and password, and [what runs on connect](../reference/settings/connections).
- Extensions that you installed or removed.

## The keyboard

`Cmd+Z` / `Ctrl+Z` belongs to the place where you work. In a script it undoes that script, on a diagram that diagram, in a grid the cells you edited there. In a side tab, on the tabs or on a page such as Settings, it is the Undo of the title bar. In the Explorer it takes back only files.

The two never undo a change twice: what you undo in a script leaves this history too.

## An AI tool's changes

What an [AI tool](./mcp-server) changes in the window is in the same history, each action a step of its own, so you can take it back as you do your own.

A tool can take back only its own last change, and only while you changed nothing after it. It can never undo what you did, and its Undo leaves out two changes that only you can undo: a connection moved to another group, and a connection hidden from AI tools.

## Related

- [Files and notes](./files-and-notes) - deleting and renaming files
- [Layout](./layout) - panels and tabs
- [The System page](./system) - **Deleted files**, and how to empty them
