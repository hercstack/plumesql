---
outline: [2, 3]
title: "PostgreSQL Documentation"
description: "Read and search the PostgreSQL documentation inside PlumeSQL, for your server's version and offline, with the PostgreSQL Wiki and the manuals of your database's extensions beside it."
---

# PostgreSQL Documentation

The PostgreSQL documentation opens in a tab of PlumeSQL, for the version your server runs. It can be stored on your disk, so it opens and is searched without a network. The PostgreSQL Wiki and the manuals of your extensions can stand beside it.

## Open a page

<TourVideo name="docs" />

- Hold the mouse over a keyword, a function or an operator, and click the link to the reference, which names your server's version, such as **PostgreSQL 17 reference**. The small icon beside it opens the page in your browser.
- Press `F12` on a keyword or on one of PostgreSQL's functions.
- Open the **Documentation** tab in the left sidebar.

The page opens at the place it is about, which is marked. `F12` on `jsonb_set` opens the page of JSON functions at that row:

```sql
select jsonb_set('{"a": 1}', '{a}', '2');
```

![The entry of jsonb_set marked in the documentation of PostgreSQL 17](/media/editor-docs-tab.webp)

### Read it

- A link opens in the same tab. `Cmd+click` / `Ctrl+click` opens it in a new one.
- Rest the mouse on a link to see the start of the page it leads to.
- The picker in the header shows the page in another version.
- **Find in the page** searches the open page.
- The **Properties** tab lists the page's sections, examples, terms and notes.
- Each block of code has a copy button.

You can mark text in a page. See [Highlighter](./highlighter).

## Search

Type in the field at the top of the **Documentation** tab, or run **Search PostgreSQL Documentation…** from the command palette. It finds functions, types, settings and catalogs by name, and any word in the text. `Enter` opens the first answer at its place.

![A search for join: titles first, then places in the text, and the page beside them](/media/editor-docs-search.webp)

Without a downloaded version, words in the text are found only in pages you have read.

Below the field:

| Part | What it has |
|---|---|
| **Pinned** | Pages and sections you kept with **Pin to Top** |
| **Frequent** | Pages you read on the most days |
| **Recent** | Pages you read, by day |
| **Contents** | The table of contents. It needs a downloaded version. |

## Read it offline

A page you opened stays on your disk. To have all of a version:

1. Run **Download PostgreSQL Documentation** from the command palette, or use the button in a page's header.
2. The status bar shows how far it is.

A version takes about 15 MB. It comes from postgresql.org. When your connections run a version you do not have, the Console offers it: **Download**, **Later** or **Don't Ask Again**. After **Download**, a new version your connections run is downloaded without a question.

**System ▸ Documentation** lists what you have, with the size, and **Download**, **Update** and **Delete**.

## The PostgreSQL Wiki

The wiki has the community's articles, such as *Don't Do This* and *Lock Monitoring*. The first time you read the documentation, the Console asks whether to add it. **Add** downloads the parts useful for daily work, about 5 MB.

Its answers have a group of their own in the search. A wiki page says that the community wrote it and when it was last edited. PlumeSQL looks for edited pages once a week.

## The manuals of your extensions

<TourVideo name="docs-extensions" />

When a database has an extension PlumeSQL knows, the Console offers its documentation, for the version installed. Among them are PostGIS, TimescaleDB, Citus, pgvector, pg_cron, pg_partman, pgAudit, pg_repack, HypoPG and pgTAP.

- Each is a book of its own in the **Documentation** tab while you work on that database, and is searched with the rest.
- The hover on a function of PostGIS, TimescaleDB or Citus shows what it does.
- **System ▸ Documentation** also offers manuals of extensions you do not have, to read before you install one.

[AI tools](./ai-tools) connected to PlumeSQL can read the same documentation, PlumeSQL's own too.

## PlumeSQL's own documentation {#plumesql}

The same tab has **PlumeSQL**: this guide, every annotation and every setting, the same pages as on plumesql.com. You can search them, pin a page and mark text in them.

- A page is downloaded when you first need it, and kept.
- For the contents, the search and reading without a network, press **Download It** under **PlumeSQL**. It has the text of all pages. A picture is downloaded when you first open a page that shows it.
- When a page was downloaded for the first time, the Console offers **Download** for all of them.
- Hold the mouse over an [annotation](./annotations) in a script to read what its page says.

**Update** and **Delete** are in **System ▸ Documentation**.

## Limits

- TimescaleDB's manual is one for all versions. Each page says since which release a function exists.
- Links to other sites open in your browser.
- With [`editor.hoverReference`](../reference/settings/assistance#editor-hoverreference) off, hovers and `F12` on keywords do not use the documentation.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`docs.download`](../reference/settings/application#docs-download) | `ask` | Downloads the versions your connections run |
| [`docs.wiki`](../reference/settings/application#docs-wiki) | `ask` | Adds the PostgreSQL Wiki |
| [`docs.extensions`](../reference/settings/application#docs-extensions) | `ask` | Downloads the manuals of your extensions |
| [`docs.showFrequent`](../reference/settings/application#docs-showfrequent) | `on` | Shows **Frequent** in the tab |
| [`docs.revealSide`](../reference/settings/application#docs-revealside) | `off` | Shows the tab when a page opens |
| [`window.linkPreview`](../reference/settings/assistance#window-linkpreview) | `on` | The card over a link |
| [`editor.hoverReference`](../reference/settings/assistance#editor-hoverreference) | `on` | Hovers on keywords and operators |

## Related

- [Navigation](./navigation) - hovers and `F12` on your own objects
- [Highlighter](./highlighter) - mark what you read
- [Installed PostgreSQL extensions](./postgresql-extensions) - what a database has
- [PostgreSQL versions](../reference/postgresql-versions) - what is supported
