---
outline: [2, 3]
title: "Snippets"
description: "Save a piece of SQL under a name and write it from the completion list or around a selection. The snippet format, your own and the workspace's snippets, and the import from VS Code."
---

# Snippets

A snippet is a named piece of SQL you write often. Type its prefix, choose it in the completion list, and it is written with places to fill in. The format is the one of Visual Studio Code, so its snippet files work unchanged.

## Save one from your script

1. Select the SQL.
2. Right-click and choose **Snippets**, then **Save Selection as Workspace Snippet…** or **Save Selection as Global Snippet…**.
3. Give it a name. The prefix is made from the name.

A global snippet is yours in every workspace. A workspace snippet is in this workspace's settings. To share it with your team, those settings must be in the folder, in `.plumesql/settings.json`. By default PlumeSQL keeps them outside of it: see [`settings.workspaceStorage`](../reference/settings/application#settings-workspacestorage).

## Use one

- **From the list.** Type the prefix and choose the snippet. `Tab` goes to the next place to fill in.
- **From the menu.** Right-click, **Snippets**, **Insert Snippet…**, and pick one by name. This reaches a snippet with no prefix too.
- **Around a selection.** Select SQL, then **Snippets**, **Surround With Snippet…**. It is there when a snippet uses the selection, and lists those that do.

## Edit them

**Settings > Assistance > Snippets** lists them, with **Edit**, **Delete…** and **Add Snippet**. A snippet has a name, a prefix, a description and a body.

They are stored in [`editor.snippets`](../reference/settings/assistance#editor-snippets), which you can edit as text:

```json
{
  "editor.snippets": {
    "Recent rows": {
      "prefix": "recent",
      "description": "The newest rows of a table",
      "body": [
        "select *",
        "from ${1:payment}",
        "order by ${2:payment_date} desc",
        "limit ${3:100};",
        "$0"
      ]
    }
  }
}
```

Typing `recent` offers it, and `Tab` goes from the table to the column to the number.

| Field | What it is |
|---|---|
| `prefix` | What you type, one string or a list of them |
| `body` | The text: one string, or a list of lines |
| `description` | Shown in the list |
| `scope` | Languages, separated by commas. Only SQL ones are read: `sql`, `pgsql`, `postgres`, `postgresql`, `plpgsql`. |

A workspace snippet replaces a global one with the same name. The rest of both are kept.

### In the body

| Write | You get |
|---|---|
| `$1`, `$2` | Places to fill in, in this order |
| `${1:payment}` | A place with a text in it already |
| `${1\|asc,desc\|}` | A place with a choice |
| `$0` | Where the cursor ends |
| `$TM_SELECTED_TEXT`, `$SELECTION` | The selected text |
| `$CLIPBOARD` | The clipboard |
| `$CURRENT_DATE` and the other date variables | Today's parts |

A place used twice is filled in twice at once.

::: tip Run parameters
A run parameter such as `$1` in a body must be written `\$1`, or it is read as a place to fill in. In JSON the backslash is doubled: `"where customer_id = \\$1"`.
:::

### A snippet for a selection

This one shows what a statement would do and takes it back:

```json
{
  "editor.snippets": {
    "Try and roll back": {
      "prefix": "try",
      "body": ["begin;", "$TM_SELECTED_TEXT", "rollback;"]
    }
  }
}
```

Select an `update`, then **Surround With Snippet…**, **Try and roll back**.

## Import from VS Code

**Import from VS Code…**, in the same place of the settings, reads the SQL snippets of the editors it finds: VS Code, VS Code Insiders, VSCodium, Cursor and Windsurf. Snippets of other languages are left out.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`editor.snippets`](../reference/settings/assistance#editor-snippets) | `{}` | Your snippets |
| [`editor.snippetSuggestions`](../reference/settings/assistance#editor-snippetsuggestions) | `inline` | Where they stand in the completion list: `inline`, `top`, `bottom`, or `none` to use them from the menu only |

## Related

- [Completion](./completion) - the list, and its ready statements
- [Refactoring](./refactoring) - built-in wraps for a selection
- [Settings and keyboard](./settings-and-keyboard) - global and workspace settings
