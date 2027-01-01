---
outline: [2, 3]
title: "Files and Notes"
description: "Work with files in PlumeSQL: the Explorer, Global Files that show in every workspace, Markdown notes with a preview, more languages and search in all files."
---

# Files and Notes

PlumeSQL works with plain files: SQL scripts, Markdown notes, CSV and Excel tables, diagrams. You find them in the **Explorer** (`Cmd+Shift+E` / `Ctrl+Shift+E`).

## The Explorer

The Explorer shows the folder you have open, and above it some groups that collect files from it.

| Group | What is in it |
|---|---|
| **Frequent** | What you open most |
| **Diagrams**, **Reports**, **Database Dictionaries**, **Data Files** | The files of that kind, from every folder |
| **Highlights** | What you marked with the [highlighter](./highlighter) |
| **Global Files** | Files of yours that are not in this folder |
| The folder | Its files |

Choose which groups you see in the menu of the tab (**…**), under **Roots**.

### Some files are hidden

At first the Explorer shows the kinds of files that PlumeSQL works with, and says **Filtered: other files hidden**. **Show All** shows the rest. In the menu, **File Kinds** switches each kind on or off.

### Work with files

- One click opens a file in a preview tab, which the next file replaces. A double click keeps the tab.
- Drag files to another folder. A small menu asks: **Move Here** or **Copy Here**.
- `F2` renames a file.
- **Delete** has an **Undo** in the Console, and [Undo in the title bar](./undo) brings the file back too, until you close PlumeSQL. After that, [Deleted Files](./file-history#bring-back-a-deleted-file) has the text files.
- Right-click for **New Script**, **New Folder**, **New Diagram**, **Copy Path** and **Open in Integrated Terminal**.

A script unfolds to show its statements, and a click goes to one. The icon of the connection it used stands on its row.

### Describe and color a script

Two comments at the top of a script show in the Explorer:

```sql
-- @description Rentals that are late, by store
-- @color orange
select * from rental where return_date is null;
```

See [@description](../annotations/description) and [@color](../annotations/color).

### Find by a tag

Write a tag above a statement:

```sql
-- @owner: sales
select sum(amount) from payment;
```

Then type `@owner: sales` in the find field of the Explorer (the magnifier). Only the scripts with that tag stay.

## Global Files

<TourVideo name="global-files" />

Keep the files you need everywhere in **Global Files**: the query you always look for, notes, a list of regions in a CSV file. They are stored outside your folder, so they never land in its Git repository.

![Global Files with scripts, a note and a table. Two files have a folder mark: they show only in this workspace](/media/app-global-files.webp)

A file there shows in every workspace. It can also show in one only, which a folder mark on its row says.

| To | Do this |
|---|---|
| Make a script for every workspace | **New Script** (`Cmd+N` / `Ctrl+N`) |
| Make one for this workspace only | Right-click **Global Files** and choose **New Only in This Workspace** |
| Change where a file shows | Right-click it and choose **In All Workspaces** or **Only in This Workspace** |

When other scripts include the file with [`@include`](../annotations/include), PlumeSQL writes its new path in them, after it has told you which ones.

### After you move or rename a folder

A folder that you move or rename is a new workspace for PlumeSQL, so the files that showed only in the old one are out of sight. To get them back:

1. Right-click **Global Files** and choose **Show Files of Other Workspaces**.
2. Right-click the old workspace and choose **Move to This Workspace**.

## Save

PlumeSQL saves a file a second after you stop typing. `Cmd+S` / `Ctrl+S` saves at once.

If another program changed the file in the meantime, PlumeSQL does not write over it. It shows you that and asks.

To save by hand only, turn off [`files.autoSave`](../reference/settings/files#files-autosave). A tab with changes then has a dot, and closing it asks. Text you have not saved is still there after a restart.

## Markdown notes

Make a file that ends in `.md`, and you have a note. Above it are three buttons:

| | |
|---|---|
| **Preview** | The finished page. A double click goes to that line in the text |
| **Split** | Text on the left, page on the right. They scroll together |
| **Source** | The text, with buttons for headings, bold, links, lists and code |

A Markdown file opens as **Preview**. PlumeSQL remembers what you chose for each file. Change the first choice with [`markdown.openAs`](../reference/settings/files#markdown-openas).

Tables, task lists and code in colors work as on GitHub. Links to other files of the folder open in PlumeSQL.

## Other files

- **CSV and Excel** files open as a grid that you can filter and edit. See [Data Files](./data-files).
- **Pictures** open as pictures.
- A file that is not text can be opened with **Open Anyway**, or with **Open in Default App**.

### Colors for more languages

PlumeSQL has colors for SQL, Markdown, JSON and JavaScript. For another kind of file, such as `.yaml` or `.prisma`, you can add a language from Open VSX, a free collection of extensions for VS Code:

1. Open such a file. The Console offers **Search Open VSX**, or **Turn On Open VSX and Search** if you have not used it before.
2. Choose a language and press **Install**. You see its license first.

Only the colors are taken. Completion and checks of that extension do not come with it, and none of its code runs.

## Search in files

`Cmd+Shift+F` / `Ctrl+Shift+F` searches in your scripts, in the files of the folder and in the SQL of the database objects. So you can find each function that uses a column.

- The three buttons in the field are **Match Case**, **Match Whole Word** and **Use Regular Expression**.
- `F4` and `Shift+F4` go to the next and the previous result.
- `Cmd+Shift+H` / `Ctrl+Shift+H` opens **Replace**. Replace one match, all in a file or all. Database objects are never changed by it.

The search stops at 2,000 results. Change that with [`search.maxResults`](../reference/settings/files#search-maxresults).

## Compare two files

Select two files, right-click and choose **Compare Selected**. Or choose **Select for Compare** on the first and **Compare with Selected** on the second. Files and database objects can be compared with each other. See [Compare](./compare).

## Earlier versions of a file

PlumeSQL keeps the versions of a file as you save it. The arrow beside the file opens them under **History**: see [File history](/guide/file-history).

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`files.autoSave`](../reference/settings/files#files-autosave) | `on` | Saves while you work |
| [`files.hideKinds`](../reference/settings/files#files-hidekinds) | `other` | Kinds of files that are hidden |
| [`files.exclude`](../reference/settings/files#files-exclude) | empty | Patterns of files to leave out |
| [`files.sortOrder`](../reference/settings/files#files-sortorder) | `name` | The order of files |
| [`markdown.openAs`](../reference/settings/files#markdown-openas) | `preview` | How a Markdown file opens |
| [`marketplace.openVsx`](../reference/settings/extensions#marketplace-openvsx) | `ask` | Themes and languages from open-vsx.org |

## Related

- [Workspace](./workspace) - open a folder, and what comes back
- [Highlighter](./highlighter) - mark text in notes and files
- [Data Files](./data-files) - CSV and Excel
- [Running Scripts](./running-scripts) - one script that includes another
