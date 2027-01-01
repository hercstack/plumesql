---
outline: [2, 3]
title: "File history"
description: "PlumeSQL keeps the earlier versions of your files: see what each save changed, compare, and bring an older text back."
---

# File history

PlumeSQL keeps the earlier versions of your files. When you save over something you still needed, the old text is in the file's history, with or without Git.

## See what changed

1. In the **Explorer**, click the arrow beside the file, then click **History** under it. A file has the row once it has two versions.
2. Click a version. PlumeSQL shows it beside the version before it, with the changes marked.

**Show All…** under the ten newest opens the whole list, on the **History** page of **Properties**. There the arrow keys move from version to version and show each one.

Each version says how it came to be:

| It says | The text was kept |
|---|---|
| **Saved** | When you saved the file, or auto save did |
| **First version** | Just before PlumeSQL wrote the file for the first time |
| **Changed outside PlumeSQL** | When PlumeSQL found that another program had changed the file, such as Git or another editor |
| **Replaced in Search** | After a replace in the Search view |
| **Changes applied** | After a set of changes you approved was written, or taken back |
| **Edited in the grid** | After you saved a CSV file from its grid |
| **Saved with an AI tool's text** | When you saved a file after an AI tool wrote into its editor in PlumeSQL |
| **Deleted** | Just before you deleted the file in PlumeSQL |

A tool that writes to the disk by itself, such as Claude Code editing files from a terminal, shows as **Changed outside PlumeSQL**. When the file was open in PlumeSQL, the text from before that change is kept too.

Saves a few seconds apart are one version, so auto save does not fill the list.

## Bring an older text back

Right-click the version and choose **Restore Contents**. Its text goes into the editor, and the file on disk changes only when you save. `Ctrl+Z` (`Cmd+Z` on macOS) takes it back, and the text you replaced is a version too.

The same menu has:

| Command | What it does |
|---|---|
| **Compare with Previous** | What this version changed |
| **Compare with File** | This version beside the file as it is now, with what you have not saved |
| **Select for Compare** | The first half of a [comparison](/guide/compare) with anything else |
| **Show Contents** | The whole text, read only |
| **Rename…** | Gives the version a name, such as "before the rewrite". A named version is kept until you delete it |
| **Delete** | Deletes this version. The file stays as it is |

## Bring back a deleted file

Right after you delete a file, use [Undo](/guide/undo). After PlumeSQL restarts, use its history:

1. Open the `⋯` menu of the **Explorer** and choose **Deleted Files…**. The command palette has it too.
2. Pick the file. PlumeSQL shows its last text.
3. Click **Restore File**. The file is back where it was.

The list has text files you deleted in PlumeSQL, and files another program deleted if PlumeSQL kept a version of them. The rules below decide which files and for how long.

## How long versions are kept

At first PlumeSQL keeps 50 versions of a file, for 90 days, of files up to 256 KB. Change it in **Settings**, **Files**, **History**, for everything or for one workspace. The newest version of a file and the versions you named always stay.

The versions are on your computer, in PlumeSQL's own folder. They are never in your workspace, so they never get into your repository. To delete them:

- **one file's**: right-click **History** under the file and choose **Delete History**
- **all of them**: open [System](/guide/system), **Storage**, and empty **File history**

::: warning Files with passwords
PlumeSQL keeps no versions of the files that usually hold passwords and keys, such as `.env`, `.pgpass` and `*.pem`. It cannot know about a password you wrote into another file, such as `docker-compose.yml`. Add such a file to **Files without a history** in the same settings.
:::

## Related

- [Undo and Redo](/guide/undo)
- [Files and notes](/guide/files-and-notes)
- [Compare](/guide/compare)
