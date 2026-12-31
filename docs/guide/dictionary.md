---
outline: [2, 3]
title: "Database Dictionary"
description: "A Markdown document of your database that PlumeSQL keeps up to date: tables, columns, keys and comments you can edit in place, for your team and for GitHub."
---

# Database Dictionary

A Database Dictionary is one Markdown file about one database: what each table is for, its columns, keys and indexes, and how the tables join. PlumeSQL writes it from the database and keeps it up to date. You and your team write the comments and any text around them.

The file is in your workspace, so it goes into git with your code, and GitHub shows it as a page.

![A Database Dictionary: the rental table with its comment, its statistics, and its columns with types and links](/media/db-database-dictionary.webp)

## Make one

<TourVideo name="dictionary" />

- In [Objects](./objects), right-click a connection, a schema, a folder, a table or a function, and choose **Add to Dictionary…**. Pick a dictionary you have, or accept the path for a new one: `docs/database/<database>.md`.
- In the Explorer, right-click a folder and choose **New Database Dictionary Here…**.

What you clicked is what the document holds. Add more the same way, or use **Add Object…** in the **Dictionary** menu.

### Choose what it holds

**Dictionary Properties** has a tree of the schemas and their objects. A check means that the object is in the document. **Leave Out of Dictionary** in an object's menu takes one out.

## What is in it

- The database's own comment and its extensions, and how much of it has comments.
- A table of contents.
- The tables and their foreign keys as a Mermaid diagram, which GitHub draws.
- For each table: its comment, its columns with types, defaults and keys, what references it, and its checks, indexes, triggers and policies.
- Views, functions, procedures, enums and domains.
- Notes that a [diagram](./diagrams) attaches to a table.

Every column has its own link, so you can point at one in a review. **Copy Link to Column** is in the right-click menu.

**Dictionary Properties** says how each part looks: contents as a list or a table, sections by schema or by kind, long column tables folded, the SQL of views, the direction of the diagram. The choices are saved in the file, so your team sees the same document.

## Write the comments

Click a comment in the document and type. An empty one invites you to write. What you write is a comment in PostgreSQL, so it waits in your pending changes:

```sql
comment on column public.rental.return_date is
  'Null while the film is still out. Set once, at return.';
```

**Review Changes** shows the script, and **Run Changes** runs it. The document shows your text at once.

You can write a comment in other places too, and it is the same comment everywhere: **Edit Comment…** in the menu of a column, a diagram card or an open object's tab, the **Comment** field in Properties, and the comment column of the [table form](./table-design).

### Text of your own

Choose **Markdown** at the top to see the source. The parts PlumeSQL writes are shaded. Write headings, links and paragraphs around them: PlumeSQL never touches that text. An edit inside a shaded part that is not a comment is not kept, and the Console says where it was.

## Keep it up to date

The document follows the database by itself: it is written again when PlumeSQL reads a change in the structure. There is no update button. A file with nothing new in it is not written, so it does not show up in git.

To read a change that somebody else made, press Refresh in Objects.

### Statistics

Under each table stands how many rows it has, its size and when it was last read. These are collected only when you choose **Collect Statistics**, so the file does not change with every insert. They are written as ranges, such as `10k to 100k rows`, unless you choose exact numbers.

## Work as a team

A teammate can edit a comment in the file with any editor or on GitHub, without PlumeSQL. When you pull, PlumeSQL takes the new words into your pending changes. The Console names every comment it took and quotes what the database said before.

If two people changed the same comment, git reports a conflict. PlumeSQL leaves such a file alone until you resolve it.

On another computer, the file knows it is a dictionary but not which connection to use. Choose **Bind to a Connection…** once. Until then it is shown and never written. When you bind it, each comment in the file that differs from the database becomes a pending change. If the file is older than the database, read the script before you run it.

## Tags

A tag is a line `@key: value` at the very end of a comment. It holds a fact that a person can read and an extension can use:

```sql
comment on table customer is
'Everyone who rents from us.

@owner: sales
@retention: 7 years';

comment on column customer.email is
'Where receipts are sent.

@pii: email';
```

A key is in lower case, with letters, digits and hyphens. Tags show as small chips in the tree, in Properties, in the dictionary and on diagram cards.

| Do | How |
|---|---|
| Add a tag | **Add Tag** in Properties, or write the line in the comment |
| Color a key | **Tag Colors…** in Properties. The colors of the workspace are your team's |
| Find objects | **Find by Tag** in the Objects menu |
| Make a diagram of them | **Only objects tagged** in **Add to Diagram…** |

Some extensions read tags: [Personal data columns](https://plumesql.com/extensions/pii-columns/) marks columns with `@pii`, and [Owners](https://plumesql.com/extensions/owners/) shows `@owner` as a badge.

## Find what has no comment

The extension [Documentation coverage](https://plumesql.com/extensions/doc-coverage/) marks the tables, views and columns with no comment. Its results show in the tree, on diagrams and in the dictionary's preview.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`dictionary.folder`](../reference/settings/objects#dictionary-folder) | `docs/database` | Where a new dictionary is proposed |
| [`dictionary.statistics`](../reference/settings/objects#dictionary-statistics) | `ranges` | How a new one writes statistics: `ranges`, `exact` or `none` |
| [`dictionary.relationships`](../reference/settings/objects#dictionary-relationships) | `diagram` | The diagram after the contents, or none |
| [`dictionary.lensMarks`](../reference/settings/objects#dictionary-lensmarks) | `on` | Marks of extensions in the preview. They are never written into the file |
| [`tags.keys`](../reference/settings/objects#tags-keys) | none | The colors of tag keys |

The first ones are for new dictionaries. Each file keeps its own choice.

## Related

- [Diagrams](./diagrams) - the same tables as a picture
- [Objects](./objects) - the tree, comments and tags on its rows
- [Table design](./table-design) - pending changes and how they run
- [AI tools](./ai-tools) - tools read your comments too
