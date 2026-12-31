---
outline: [2, 3]
title: "Settings and Keyboard"
description: "Change settings of PlumeSQL for all your work, one folder, a group or one connection. Edit settings.json, learn the shortcuts and change them."
---

# Settings and Keyboard

Open **Settings** with `Cmd+,` / `Ctrl+,`. A change counts at once. Every setting has a page in the [Settings reference](../reference/settings/).

## Find a setting

Type in the search at the top. It finds settings by name, by key and by the words of their description.

**Modified**, beside the search, shows only the settings you changed.

Many menus have an entry such as **Files Settings**, which opens only the settings for that part. **Show all settings** brings back the rest.

## Where a setting counts

<TourVideo name="setting-levels" />

| Level | Counts for |
|---|---|
| **Global** | All your work |
| **Workspace** | The folder you have open |
| A group of connections | Every connection in the group |
| A connection | That connection |

The most specific one wins: connection, then group, then workspace, then global. Choose **Global** or **Workspace** at the top of the page. The settings of a group and of a connection are in their own forms, and only the settings that make sense there.

Some settings are global only. For example, a folder cannot choose SQL to run on your server. The reference says it for each setting.

A few settings can also be written in a script and count for that file. See [Annotations](../annotations/).

## settings.json

Every level is also a file. Choose **Edit in settings.json** on the page:

```json
{
  // comments are allowed
  "editor.fontSize": 14,
  "results.copyFormat": "markdown",
  "connection.confirmCommit": "on"
}
```

- Completion offers the keys that are not in the file yet. A hover says what a key does.
- When you save the file, the changes count.
- A mistake in the file is reported in the **Console**, with a button that opens it.

The file for a folder is kept outside it. To share it with your team, see [Workspace settings](./workspace#workspace-settings).

You can read and change settings from the [Console](../reference/console#settings) too:

```js
settings.editor.fontSize = 14
```

## Keyboard shortcuts

PlumeSQL uses the shortcuts of VS Code where VS Code has the same command. These are the ones to learn first:

| Do | macOS | Windows and Linux |
|---|---|---|
| Run the selection. Without one, the first press selects the statement under the cursor and the second runs it | `Cmd+Enter` or `F5` | `Ctrl+Enter` or `F5` |
| Every command | `F1` | `F1` |
| Go to a tab or a file | `Cmd+P` | `Ctrl+P` |
| Go to a database object | `Cmd+Shift+O` | `Ctrl+Shift+O` |
| New script | `Cmd+N` | `Ctrl+N` |
| Completion | `Ctrl+Space` | `Ctrl+Space` |
| Quick fixes and refactorings | `Cmd+.` | `Ctrl+.` |
| Go to definition | `F12` | `F12` |
| Rename | `F2` | `F2` |
| Next problem | `F8` | `F8` |
| Format the file | `Shift+Alt+F` | `Shift+Alt+F` |
| Search in all files | `Cmd+Shift+F` | `Ctrl+Shift+F` |
| Terminal | `` Ctrl+` `` | `` Ctrl+` `` |
| Bottom panel | `Cmd+J` | `Ctrl+J` |

The full list is in [Keyboard shortcuts](../reference/shortcuts). A shortcut also stands in the tooltip of its button and beside its command in the palette.

### Change a shortcut

1. Open **Help > Keyboard Shortcuts** (`Cmd+K Cmd+S` / `Ctrl+K Ctrl+S`).
2. Find the command. **Record Keys** finds it by the keys you press.
3. Press `Enter` on its row, press the new keys, then `Enter` again.

`Delete` removes a shortcut, and the arrow on the row brings back the first one. If two commands have the same keys, both rows say so.

If you come from VS Code, the **Welcome** page can bring over your own keys from there.

### What is different from VS Code

- `Cmd+Enter` / `Ctrl+Enter` and `F5` run SQL.
- `Enter` on a row of a tree opens it on every system. `F2` renames.
- `F6` goes to the next part of the window. Inside a part, the arrow keys move.

### In a browser

A browser keeps some keys for itself, such as `Ctrl+N` and `Ctrl+W`. Use the command palette for those commands, or change their shortcut. The desktop app does not have this limit.

## Related

- [Settings reference](../reference/settings/) - every setting
- [Keyboard shortcuts](../reference/shortcuts) - every shortcut
- [Appearance](./appearance) - themes, fonts and zoom
- [Connections](./connections#groups) - settings of a group
