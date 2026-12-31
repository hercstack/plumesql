---
outline: [2, 3]
title: "Layout"
description: "Arrange the PlumeSQL window: tabs, moving views between sidebars and panel, views of your own, ready layouts and Zen Mode."
---

# Layout

Every view of PlumeSQL can stand where you want it: in the left sidebar, the right sidebar or the bottom panel. The window remembers it for each folder.

## Show and hide

| Do | macOS | Windows and Linux |
|---|---|---|
| Bottom panel | `Cmd+J` | `Ctrl+J` |
| Go through the side tabs | `Ctrl+Q` | `Ctrl+Q` |
| Go to the sidebar, to the editor | `Cmd+0`, `Cmd+1` | `Ctrl+0`, `Ctrl+1` |
| Go to the next part of the window | `F6` | `F6` |

The title bar has a button for each sidebar. Right-click the title bar to choose its buttons.

## Move a view

<TourVideo name="layout" />

Drag the tab of a view, such as **Search**, to another sidebar or to the panel. A label at the pointer says where it will land.

Drop it on the upper or lower third of another view, and the two share the sidebar, one above the other.

Without the mouse, right-click the tab for its places, or run **Move View…** from the command palette. The **Console** and an AI tool can also be a tab of the editor.

**Reset Layout** puts everything back.

## Change how a tab looks

Right-click a tab in a sidebar and open the entry with its name, such as **Explorer Tab**. You can hide its name, or give it another icon and color.

If a sidebar has more tabs than fit, the rest are under **…**.

## Views of your own

Put the things of one task into a view with its own tab. For example, a view **Orders** with two tables and a function, or a view **Reports** with one folder of scripts.

1. Right-click a file, a folder, a database object or an extension.
2. Choose **Show in View**, then **New View…**.
3. Give it a name.

![Two views of your own: Reports with files on the left, Orders with database objects on the right](/media/app-views-your-own.webp)

A view holds files, or objects, or extensions. Connections have it too. A view of objects remembers their schema and name, so it also works on another database with the same schema.

**Rename View…** and **Delete View** are in the menu of its tab. Deleting a view does not delete what is in it.

## Ready layouts

**View > Layout** has arrangements for the whole window:

| Layout | What it does |
|---|---|
| **Everything Left**, **Everything Right** | All views in one sidebar |
| **Split (files left, database right)** | Files on the left, database on the right |
| **Write (editor takes the room)** | More room for the script |
| **Inspect (results take the room)** | More room for the result |
| **Hide Sidebars and Panel** | Only tabs, script and result. The same command brings the rest back |
| **Zen Mode** | Only the script |

### Zen Mode

`Cmd+K Z` / `Ctrl+K Z` shows the file alone, without tabs, bars and panels. Press the first keys together, let go, then press `Z`. To leave, press `Escape` twice or use the same keys.

## Tabs of the editor

- A tab with a name in *italics* is a preview. The next thing you open replaces it. Double-click it, edit it or run it to keep it.
- **View > Layout > Tab Layout** has four ways to show them: **Single row**, **Multiple rows** (the default), **Vertical left** and **Vertical right**.
- **Toggle Small Tabs** makes them smaller.
- Right-click a tab for **Pin Tab**, **Set as Home Tab** and the commands to close others.
- **Go Back** opens a tab that you closed.

The small mark on the icon of a script shows its session: grey for not connected, green for connected, amber for an open transaction, red for a failed one.

## Extensions toolbar

Query and command extensions can have a button in a row under the title bar. Right-click an extension and use **Pin to**. The row is there only when it has a button. Drag the buttons to change their order.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`tabs.layout`](../reference/settings/appearance#tabs-layout) | `wrap` | How editor tabs are shown |
| [`tabs.preview`](../reference/settings/appearance#tabs-preview) | `on` | Opens things in a preview tab first |
| [`sidebar.tabLabels`](../reference/settings/appearance#sidebar-tablabels) | `on` | Names on the side tabs |
| [`sidebar.revealActiveTab`](../reference/settings/appearance#sidebar-revealactivetab) | `on` | Shows the open file or object in its tree |
| [`window.titleButtons`](../reference/settings/appearance#window-titlebuttons) | all but the panel | The buttons of the title bar |

Each view also has a setting for its place. See [Settings: Appearance](../reference/settings/appearance).

## Related

- [Workspace](./workspace) - what comes back when you open a folder again
- [Appearance](./appearance) - themes, fonts and icons
- [Keyboard shortcuts](../reference/shortcuts) - every shortcut
