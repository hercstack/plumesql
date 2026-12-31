---
outline: [2, 3]
title: "Workspace"
description: "A workspace is the folder you open in PlumeSQL. How to open one, what comes back the next time, workspace settings, and how to move around."
---

# Workspace

A workspace is the folder you have open. Your scripts are in its **Explorer**, and PlumeSQL remembers how you left it: the tabs, the layout, the connection of each script.

PlumeSQL writes nothing about itself into the folder, unless you ask it to.

## Open a folder

<TourVideo name="connections" />

| From | How |
|---|---|
| The app | **File > Open Folder…** The folder opens in this window |
| The app, a new window | **File > New Project…** |
| A terminal | `plumesql ~/projects/shop` or `plumesql .` |
| The file manager | Open the folder with PlumeSQL. It gets its own window. On Windows, [add the menu entry](./system#file-manager) first |

**Open Recent…**, in the menu of the **Explorer** tab, lists the folders you had open. **File > Close Folder** leaves the window without a folder.

You can also work with no folder at all. Your scripts then go to [Global Files](./files-and-notes#global-files).

## The parts of the window

| Part | What is there |
|---|---|
| Left sidebar | **Explorer** (files), **Extensions**, **Search**, **Documentation** |
| Middle | Your tabs, with the result of each script under it |
| Right sidebar | **Connections**, **Objects**, **Properties** |
| Bottom panel | **Terminal** and **Console** |
| Title bar | The connection of the tab in front, back and forward, buttons for the panels |
| Status bar | The folder, the file, the check of your SQL, the connection |

You can move all of these. See [Layout](./layout).

## What comes back

When you open the folder again, you get:

- the open tabs, with the cursor, scroll and folded parts of each
- text that you did not save
- the connection each file used last
- the sidebars, the panel and their sizes
- what was unfolded in the trees, and their filters
- the history of **Go Back**

PlumeSQL connects to nothing at start only because a tab was open. A tab connects when you run something in it.

To always start with the same tab, right-click it and choose **Set as Home Tab**.

If you move or rename the folder, PlumeSQL treats it as a new workspace. Files you kept in **Global Files** for the old one can be [moved over](./files-and-notes#after-you-move-or-rename-a-folder).

## Workspace settings

A setting can have one value for all your work and another for this folder. The one for the folder wins. Choose **Workspace** at the top of **Settings** and change it there.

These settings are kept outside the folder. To share them with your team, put them in the repository:

1. In the **Explorer**, right-click the folder at the top.
2. Choose **Store Workspace Settings in the Repository**.

PlumeSQL then uses the file `.plumesql/settings.json` in the folder. Commit it, and everyone who opens the folder gets the same settings. If the file is there, it always wins.

```json
{
  "discover.depth": 3,
  "connection.searchPath": "app, public"
}
```

Settings that could run something or send something, such as **Run on connect**, are never read from a workspace.

## Move around

| Do | macOS | Windows and Linux |
|---|---|---|
| Any command | `F1` | `F1` |
| Go to a tab or a file | `Cmd+P` | `Ctrl+P` |
| Go to a database object | `Cmd+Shift+O` | `Ctrl+Shift+O` |
| Search in all files | `Cmd+Shift+F` | `Ctrl+Shift+F` |
| Go back, go forward | `Ctrl+-`, `Ctrl+Shift+-` | `Alt+Left`, `Alt+Right` |
| Next tab | `Ctrl+Tab` | `Ctrl+Tab` |

**Go Back** works for everything you looked at: files, objects, settings, documentation. It opens a tab again if you have closed it.

The command palette and **Go to Tab or File** put what you use often first.

## Messages

Errors and messages go to the **Console** in the bottom panel (`Cmd+Shift+U` / `Ctrl+Shift+U`). An error opens it. Other messages show for a few seconds in the corner. Most have a button for what to do next, such as **Edit connection**.

The Console also has a line where you type commands. See [Console](../reference/console).

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`settings.workspaceStorage`](../reference/settings/application#settings-workspacestorage) | `global` | Where workspace settings are kept |
| [`files.autoSave`](../reference/settings/files#files-autosave) | `on` | Saves files a second after you stop typing |
| [`files.autoRefresh`](../reference/settings/files#files-autorefresh) | `off` | Looks for changes made by other programs, also while the window has focus |

## Related

- [Files and Notes](./files-and-notes) - the Explorer, Global Files, Markdown, search
- [Layout](./layout) - move tabs and views
- [Settings and Keyboard](./settings-and-keyboard) - the two levels of settings
- [Command Line](./command-line) - open a folder from a terminal
