---
outline: [2, 3]
title: "Extensions"
description: "Find, read, install, run, update, disable and remove PlumeSQL extensions from the Marketplace, keep your own in My Extensions, and pin them to the extensions toolbar."
---

# Extensions

An extension is a small file that adds something to PlumeSQL: a saved query with buttons, a chart, a format for a column, a backup command, a rewrite in the lightbulb, a theme. The Marketplace has over 240 of them, all free, and the code of each one can be read before you install it. You can also write your own.

## What extensions do

| Kind | What it does | Example |
|---|---|---|
| Query | Runs SQL and shows the rows, often with buttons on them | [Blocking locks](https://plumesql.com/extensions/blocking-locks/) |
| Command | Runs a program in a terminal on your connection | [Backup](https://plumesql.com/extensions/backup/) |
| Grid | Formats a result, adds computed columns, or draws it as a chart or another table | [Pivot](https://plumesql.com/extensions/pivot/) |
| Refactor | Offers rewrites in the SQL editor's lightbulb, or marks problems as you write | [Readability refactors](https://plumesql.com/extensions/readability-refactors/) |
| Model | Marks tables and columns in **Objects**, diagrams and dictionaries, or exports the model as text | [Missing primary key](https://plumesql.com/extensions/missing-primary-key/) |
| Theme | Colors and icons of the window | |
| Diagram style | A look for diagrams | [Blueprint](https://plumesql.com/extensions/diagram-blueprint/) |
| Pack | A set of extensions to install together | [Data modeling](https://plumesql.com/extensions/data-modeling/) |

In the list, PlumeSQL shows which parts of the window an extension changes (**Results**, **SQL editor**, **Objects**, **Diagram** and so on) instead of its kind.

::: info Two meanings of the word
A PostgreSQL extension, such as PostGIS, is installed in a database with `create extension`. This page is about PlumeSQL extensions, which are installed in the app and change nothing in your database until you run one that does. For the other meaning, see [PostgreSQL extensions](./postgresql-extensions).
:::

## Find an extension

Open the **Extensions** side tab with `Cmd+Shift+X` / `Ctrl+Shift+X`. The same list, with pictures, is on [plumesql.com/extensions](https://plumesql.com/extensions/).

- **Search** matches the id, name, description, tags and category. With several words, every word must match.
- **The filter** beside the search box hides areas, categories and sections. While something is hidden, a line under the box says how many extensions are shown, with **Clear filters**.
- **Group By** in the tab's menu shows sections by status (**Pinned**, **New**, **Installed**, **My Extensions**, **Recommended**, **Available**) or by category.
- **Sort By** in the same menu orders the rows, for example by name or by most downloaded.

**Recommended** depends on your databases. If one of them has TimescaleDB, the extensions made for TimescaleDB are there.

A row also says **Runs SQL** or **Runs a program** when the extension does one of these.

The list ends with **Open VSX**, a public registry of editor extensions. PlumeSQL can use its color themes, icon themes and languages. See [Appearance](./appearance).

## Read an extension before you install it

Click a row to open the extension's page.

| Section | What it tells you |
|---|---|
| **What it adds** | Where in the window the extension appears, as a map. Many have a **Demo** picture too. |
| **Use it in a script** | The annotation lines to copy into your SQL, for an extension that works on results |
| **Run it from the terminal or the Console** | The two ways to run it by name, for a query or command extension |
| **Dependencies** | Other extensions, programs and web libraries it needs |
| **Code** | The whole source, file by file |
| **README** | The author's own description, inputs and requirements |

Above **Code**, one sentence says what the extension can do. PlumeSQL gets this from the code itself, not from the author's description. It can say, for example, that the extension reads only, that its button ends other sessions, or that it runs `pg_dump` and gives it your connection's password.

### What each kind can reach

| Kind | What it can reach |
|---|---|
| Query | Whatever your database user may do. It runs SQL on your connection. |
| Command | Whatever a program you start may do on your computer |
| Grid, refactor, model | The data PlumeSQL gives it. The code runs in a sandbox, with no database and no network of its own. |
| Theme, diagram style | Nothing. These are data, not code. |

Every extension in the Marketplace was reviewed by a maintainer before it was added. This is not a guarantee, so read the code of the ones that run SQL or a program.

## Install an extension

1. Press **Install** on the row or on the page.
2. PlumeSQL asks, for example, **Install Blocking locks 1.0.0?** and says what the extension can do.
3. Choose **Install**, or **Show code** to read the source first.

If the extension needs other extensions, the question names them and they are installed with it. If it loads a library from a web host you have not allowed, PlumeSQL asks about the host too.

The question has a **Don't ask again for** choice, for one kind, one category, one author or everything. A command extension is only covered when you choose the command kind itself. To be asked again, use the button in the Console entry, or change the [settings](#settings).

### Packs

A pack's button is **Review (n)**, where `n` is the number of its extensions you do not have. It opens the pack's page. **Install all (n)** there lists them with a checkbox each, so you can leave some out.

### How downloads are checked

The Marketplace list holds a fingerprint (a SHA-256 hash) for every version of every extension. PlumeSQL compares each downloaded file with it and refuses a file that does not match.

If an installed file is later changed on disk, PlumeSQL stops running that extension and shows **Restore**, which writes the original back. To change an extension, [make your own copy](#copy-one-and-change-it).

### Without a network connection

PlumeSQL shows the last list it downloaded, and installed extensions keep working. By default it also downloads the code of listed extensions in advance ([Read ahead](../reference/settings/extensions#marketplace-readahead)), so their pages open quickly. Installing needs a connection.

## Use an extension

### Run a query or a command

Press **Run** on the row, on the page or on the toolbar button. A query extension opens its rows in a tab. A command extension starts its program in a terminal.

Some ask for values first. A form shows one field per value, and **?** beside a field explains it.

![A form that asks for values: a list, numbers with a NULL checkbox, a true and false switch, and a row of choices with its help text open](/media/extensions-form-choices.webp)

You can also run one by name:

- **In PlumeSQL's [terminal](./terminal):** `pl psql`. `pl help` lists the names. In zsh and bash the name alone works too, if no program has that name.
- **On the [Console's](../reference/console) line:** `psql()`.

Some command extensions take the options of their program, for example `pl psql --csv -c "select 1"`. The page lists the options, and `pl help psql` prints them. From a menu, use **Run with Arguments…**. Options that choose another connection are refused.

![The psql extension's page: how to run it from the terminal and the Console, and the psql options it takes](/media/extensions-run-options.webp)

A command extension's program opens in the editor area by default. To open it in the panel or a sidebar, right-click the extension and choose **Opens In**.

### Run one from an object's menu

Some extensions belong to a kind of object. [Table indexes](https://plumesql.com/extensions/table-indexes/) belongs to tables, for example. These have no **Run** button in the list. Right-click a table in **Objects** and choose **Run Table indexes**. If there are many, they are in the **Extensions** submenu.

An extension can also belong to a connection, a file, a directory, a statement, a result column or one value in a result. Its page says where it runs.

### Use one on a result

Grid extensions change results. There are three ways to apply one:

- **In the script.** Put a line above the query:

  ```sql
  -- @extension pivot open
  select store_id, rating, count(*)
  from inventory
  join film using (film_id)
  group by store_id, rating;
  ```

- **From the result.** Right-click a column header and choose **Extensions**, then **Add Extension…**. You can apply it once, or let PlumeSQL write the line for you.
- **On the extension's page.** Under **Applies to**, choose **Everywhere**, **This workspace**, a script, a table or a pattern that the query must match.

A newly installed grid extension normally applies to nothing until you do one of these. When extensions change a result, the result shows **⧉ Extensions** with their number. Its menu says why each one applies and how to take it off.

See [Result views](./result-views) for charts and pivots, and [`@extension`](../annotations/extension) for the line.

## The extensions toolbar

Query and command extensions can have a button of their own in the extensions toolbar, a row under the title bar. Drag a button to move it.

To choose where a button is, right-click it and use **Pin to**, or right-click the extension in the list and use **Button**:

| Place | Where the button is |
|---|---|
| **Extensions toolbar** | Under the title bar |
| **Editor toolbar** | Above the SQL editor. It runs on that script's connection. |
| **Result header** | In the header of a result |
| **Hidden** | Nowhere. **Button** in the list brings it back. |

You can hide the toolbar or change its labels in [the toolbar settings](../reference/settings/toolbar-and-lenses).

**Pin to Top** is something else: it keeps the extension at the top of the **Extensions** list.

## Update

PlumeSQL checks for new versions when it starts and once a day.

- **Update** on a row asks first and says what the new version can do that the old one could not. **Show changes** shows the difference in the code.
- **Update All** in the tab's menu lists every update in one question.
- Before an update is applied, the new version's own tests are run. If one fails, the installed version stays and the Console says which test failed.

To go back, open the extension's menu and choose **Roll Back to** with the previous version. One previous version is kept. The version you left is not offered again, but the next one is.

Grid extensions, refactors and themes can update without asking: turn on [Update extensions automatically](../reference/settings/extensions#marketplace-autoupdate).

## Disable or remove

**Disable**, in the extension's menu, switches it off and keeps it installed. The row is dimmed, its buttons and menu entries are gone, and `-- @extension` lines that name it do nothing. **Enable** switches it on again.

**Uninstall** removes it. An extension that another one needs cannot be removed before that one.

To switch off all grid and refactor extensions at once, set [Enable extensions](../reference/settings/extensions#extensions-enabled) to off.

## My Extensions

**My Extensions** holds the ones you wrote or copied. They work the same as installed ones, and you can edit them.

### Create one

Choose **New Extension…** at the top of the **Extensions** tab, or **PlumeSQL: New Extension…** in the command palette (`F1`). Choose a kind and a starting point, then type an id. The file opens in the editor.

### Make one from a script

<TourVideo name="own-extension" />

Right-click a script and choose **Save as Extension…**. PlumeSQL copies the script into **My Extensions** and opens the copy. The script stays as it was.

An extension is one query and its buttons, on a connection of its own. A script that needs more, such as a temporary table, a transaction or a second query without `-- @button`, is not saved. The Console lists the lines that prevent it.

### Copy one and change it

Right-click an installed extension and choose **Copy to My Extensions…**. The copy gets a new id, and the installed one does not change.

### Manage them

Right-click a row:

| Entry | What it does |
|---|---|
| **Edit** | Opens the main file |
| **Edit Manifest** | Opens `manifest.json`, with the name, version and category |
| **Rename…** | Changes the id. Lines in your scripts that use the old id are not changed. |
| **Duplicate…** | Makes a copy under a new id |
| **Delete** | Deletes the files, after a question |
| **Prepare to Publish…** | Checks it for the Marketplace. See [Publishing extensions](./publishing-extensions). |
| **Reveal in Finder** | Shows the directory in your file manager |

### The first run of your own command

A command extension of your own shows its command and asks before it runs the first time, and again after you change its text. A command installed from the Marketplace is not asked about in this way, because its text is the one you accepted.

## Where the files are

Installed extensions and your own are in PlumeSQL's data directory on your computer, not in your workspace. The [System page](./system) shows the exact place and the size. Do not edit the installed ones. PlumeSQL would stop running them.

Extensions run only from there. A `.plumesql.js` file in your workspace is an ordinary JavaScript file.

To give an extension to a colleague, send them the directory, or [publish it](./publishing-extensions).

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`marketplace.review`](../reference/settings/extensions#marketplace-review) | `always` | Ask before each install and update |
| [`marketplace.reviewSkipKinds`](../reference/settings/extensions#marketplace-reviewskipkinds) | empty | Kinds that do not ask |
| [`marketplace.reviewSkipCategories`](../reference/settings/extensions#marketplace-reviewskipcategories) | empty | Categories that do not ask |
| [`marketplace.reviewSkipAuthors`](../reference/settings/extensions#marketplace-reviewskipauthors) | empty | Authors that do not ask |
| [`marketplace.autoUpdate`](../reference/settings/extensions#marketplace-autoupdate) | `off` | Update grid, refactor and theme extensions without asking |
| [`marketplace.suggest`](../reference/settings/extensions#marketplace-suggest) | `on` | Suggest extensions for your databases in the Console |
| [`marketplace.readAhead`](../reference/settings/extensions#marketplace-readahead) | `on` | Download the code of listed extensions in advance |
| [`marketplace.groupBy`](../reference/settings/extensions#marketplace-groupby) | `status` | Sections by status or by category |
| [`marketplace.openVsx`](../reference/settings/extensions#marketplace-openvsx) | `ask` | Show Open VSX in the list |
| [`extensions.enabled`](../reference/settings/extensions#extensions-enabled) | `on` | Grid and refactor extensions |
| [`extensions.commandOpensIn`](../reference/settings/extensions#extensions-commandopensin) | `editor` | Where a command extension's program opens |
| [`extensions.remoteScriptHosts`](../reference/settings/extensions#extensions-remotescripthosts) | empty | Web hosts that extensions may load libraries from |

## Related

- [Result views](./result-views) - charts, pivots and other views of a result
- [Writing query extensions](./writing-query-extensions) - a saved query with buttons
- [Writing command extensions](./writing-command-extensions) - a program on your connection
- [Writing grid extensions](./writing-grid-extensions) - formats and computed columns
- [Writing result views](./writing-result-views) - charts and tables of your own
- [Publishing extensions](./publishing-extensions) - send one to the Marketplace
- [Extension settings](../reference/settings/extensions) - every setting in full
