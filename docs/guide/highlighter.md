---
outline: [2, 3]
title: "Highlighter"
description: "Mark text in documentation, notes and scripts with five colors, and find every mark again in one list. The files themselves are not changed."
---

# Highlighter

The highlighter marks text in color, as a pen does on paper. Use it while you read documentation, a note or a long function, and come back to the marked parts later.

It never changes the file. The marks are kept by PlumeSQL, on your computer.

## Mark some text

<TourVideo name="highlighter" />

1. Press the **Highlighter** button in the title bar. A small window opens.
2. Click one of the five pens: yellow, green, pink, orange or blue.
3. Select the text.

![The Highlighter window over a note with yellow and green marks](/media/app-highlighter.webp)

The pen is put down after each mark. Click it again for the next one. `Escape` puts it down without marking.

If the button is not there, right-click the title bar and tick it. The command palette has the same commands under **Highlighter**.

## Erase and change

- Click the eraser, then the mark.
- A new mark over an old one takes the part they share.
- **Strength** makes all marks lighter or stronger. A double click on it goes back to 100 %.

## Where it works

| It works in | It does not work in |
|---|---|
| Documentation | Diagrams |
| The preview of a Markdown file | Results and the grid of a CSV or Excel file |
| Files that are saved | A script that you have not saved yet |
| The SQL of a database object | |
| Settings, System, About, Welcome and the form of a connection | |

Where it does not work, the pens are dimmed.

## Find your marks

After the first mark, the **Explorer** has a group **Highlights**. Each row shows the marked text, and the document it is in.

![The Highlights group in the Explorer, with a marked query and a marked paragraph](/media/app-highlighter-explorer.webp)

Click a row to open the document at that place. The **X** removes the mark.

Marks in the files of a folder show when that folder is open. All others show in every workspace.

## Limits

- The marks stay on this computer. They are not in your Git repository, and other people do not see them.
- For a comment that others should read, write it in the script, or in the [comment of the database object](./objects).

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`files.showHighlights`](../reference/settings/files#files-showhighlights) | `on` | Shows the **Highlights** group in the Explorer |

## Related

- [PostgreSQL Documentation](./postgresql-docs) - the manual inside PlumeSQL
- [Files and Notes](./files-and-notes) - Markdown notes
- [Layout](./layout) - buttons of the title bar
