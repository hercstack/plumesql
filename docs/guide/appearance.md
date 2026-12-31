---
outline: [2, 3]
title: "Appearance"
description: "Change how PlumeSQL looks: color themes, themes from Open VSX, icon themes, icons and colors for single objects, a color for each window, fonts and zoom."
---

# Appearance

Themes change the colors of the whole window: the editor, the trees, results, the terminal and charts. Icons, fonts and sizes are separate choices, so you can combine them.

## Choose a color theme

Press `Cmd+K Cmd+T` / `Ctrl+K Ctrl+T`, or choose **View > Color Theme**. The window changes while you move through the list. `Enter` keeps a theme, `Escape` goes back to yours.

PlumeSQL has **Dark** and **Light** built in and follows your system between them. To use other themes for the two, set [`theme.preferredDark`](../reference/settings/appearance#theme-preferreddark) and [`theme.preferredLight`](../reference/settings/appearance#theme-preferredlight).

### More themes

**Browse Color Themes**, in the command palette, opens the themes of the Marketplace. Each is drawn as a small window with a **Use** button. Among them are [Nord](https://plumesql.com/extensions/nord/), [Dracula](https://plumesql.com/extensions/dracula/), [Solarized](https://plumesql.com/extensions/solarized/), [Gruvbox](https://plumesql.com/extensions/gruvbox/), [Catppuccin](https://plumesql.com/extensions/catppuccin/) and [High Contrast](https://plumesql.com/extensions/high-contrast/).

### Old computers

Some themes change more than colors:

| Theme | Looks like |
|---|---|
| [Desktop 95](https://plumesql.com/extensions/desktop-95/) | The grey desktop of the nineties, with raised buttons, and two database studios of later years |
| [Retro](https://plumesql.com/extensions/retro/) | Green, amber and blue terminals, home computers and a DOS editor, in a pixel font |
| [Green Screen](https://plumesql.com/extensions/green-screen/) | Green on black, the code font everywhere, with its own icons |
| [Paper and Ink](https://plumesql.com/extensions/paper-and-ink/) | A notebook: warm paper, dark ink, its own icons |

### Themes made for VS Code

<TourVideo name="themes" />

Open VSX is a free, public collection of extensions for VS Code. PlumeSQL can use the color themes in it:

1. Run **Browse Open VSX Themes** from the command palette. The first time, PlumeSQL asks before it contacts open-vsx.org.
2. Choose a theme. You see its license.
3. PlumeSQL makes a copy of its colors in **My Extensions**.

You can also use a file: **Import VS Code Theme…** takes a theme or a `.vsix`. If you use VS Code on this computer, the **Welcome** page can bring over the theme you have there.

A converted theme can look a little different, because PlumeSQL has parts that VS Code does not have, such as the results grid.

### Make your own

<TourVideo name="own-theme" />

Open **View > Appearance**, then the **Theme Editor**. Click a part of the sample window, and you see the colors it uses. Change one, and the real window changes at once. **Save as New Theme** keeps it.

**Save Current Appearance as Theme…** saves the colors and icons you use now as a theme of your own. The format of the file is in [Themes](../reference/themes).

## Icon themes

There are two kinds:

- **File Icon Theme…** draws files and folders in the Explorer, on tabs and in Search.
- **Product Icon Theme…** draws tables, views, functions and the other kinds of objects.

Both are under **Themes** in the app menu. [Lucide Objects](https://plumesql.com/extensions/lucide-objects/) and [Duotone Objects](https://plumesql.com/extensions/duotone-objects/) have both. Icon themes of VS Code work too.

For colors without a new icon theme, turn on **Color the object kinds** in **Settings > Objects**: tables blue, views green, functions violet, indexes yellow.

## An icon for one thing

<TourVideo name="icons" />

Right-click a table, a schema, a file or a folder and choose **Icon…**. Type a word to search, or type an emoji. Add a color if you want one.

![The icon gallery for the table customer: icons, a color, and where the choice is kept](/media/app-icon-gallery.webp)

- **Apply to** says whether it is for this row, for a folder with everything in it, or for all objects of the kind.
- **Kept for** says where it counts: this connection, this workspace or everywhere.

Connections have **Icon** and **Color** in their menu. See [Connections](./connections#colors-icons-and-notes). A script can have a color with [`-- @color`](../annotations/color).

## A color for each window

<TourVideo name="workspace-look" />

When you have several windows open, give each its own color:

1. Run **Workspace Color…** from the command palette and choose one. The title bar, the side tabs and the status bar take it.
2. Run **Workspace Logo…** to put an icon, an emoji or a picture of yours at the left of the title bar.

**Global Color…** and **Global Logo…** do the same for all windows.

## Fonts and sizes

**View > Appearance** has the fonts and sizes with a sample beside them. Four parts can have their own:

| Part | Font | Size |
|---|---|---|
| The editor, the terminal, the Console | [`editor.fontFamily`](../reference/settings/editor#editor-fontfamily) | [`editor.fontSize`](../reference/settings/editor#editor-fontsize) |
| Trees, tabs and menus | [`window.uiFontFamily`](../reference/settings/application#window-uifontfamily) | [`window.uiTextSize`](../reference/settings/application#window-uitextsize) |
| Pages such as Settings and documentation | [`window.pageFontFamily`](../reference/settings/application#window-pagefontfamily) | [`window.pageTextSize`](../reference/settings/application#window-pagetextsize) |
| Results | [`results.fontFamily`](../reference/settings/results#results-fontfamily) | [`results.fontSize`](../reference/settings/results#results-fontsize) |

You can use any font that is installed on your computer.

### Zoom

| Do | macOS | Windows and Linux |
|---|---|---|
| Larger | `Cmd+=` | `Ctrl+=` |
| Smaller | `Cmd+-` | `Ctrl+-` |
| Normal size | `Cmd+Numpad0` | `Ctrl+Numpad0` |

`Cmd` / `Ctrl` with the mouse wheel does it too. Zoom goes from 50 to 300 percent. In a browser, use the zoom of the browser.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`theme`](../reference/settings/appearance#theme) | `system` | The color theme |
| [`files.iconTheme`](../reference/settings/appearance#files-icontheme) | empty | Icons of files and folders |
| [`window.productIconTheme`](../reference/settings/appearance#window-producticontheme) | empty | Icons of database objects |
| [`window.color`](../reference/settings/appearance#window-color) | empty | The color of the window |
| [`window.zoom`](../reference/settings/application#window-zoom) | `100` | Zoom, in percent |
| [`marketplace.openVsx`](../reference/settings/extensions#marketplace-openvsx) | `ask` | Themes and languages from open-vsx.org |

## Related

- [Layout](./layout) - where things stand in the window
- [Themes](../reference/themes) - the format of a theme file
- [Extensions](./extensions) - install and remove
- [Publishing Extensions](./publishing-extensions) - share a theme of yours
