---
outline: [2, 3]
title: "Publishing Extensions"
description: "Send a PlumeSQL extension to the public Marketplace: the manifest, the README, the icon and pictures, the checks, and the pull request."
---

# Publishing Extensions

The Marketplace is a public repository, [hercstack/plumesql](https://github.com/hercstack/plumesql). To publish an extension you send a pull request. A maintainer reviews it, and after the merge everyone can install it. PlumeSQL prepares most of it for you.

## The short way

1. Write and test the extension in **My Extensions**.
2. Right-click it and choose **Prepare to Publish…**.
3. Answer the questions: a description, a category, an author and a license, if they are missing.
4. PlumeSQL checks the extension, completes the manifest, writes a `README.md` to fill in, and opens `PUBLISH.md`.
5. Fix what `PUBLISH.md` lists, finish the README, and choose **Prepare to Publish…** again.
6. Follow the steps in `PUBLISH.md` to open the pull request.

Nothing is sent from your computer by this command. You send the pull request yourself.

::: tip With the GitHub CLI
The extension [Publish with gh](https://plumesql.com/extensions/publish-with-gh/) does step 6. It adds an entry to the menu of your own extensions that forks the repository, copies the files, runs the checks and opens the pull request.
:::

## What is in the directory

```text
extensions/Activity and Locks/idle-too-long/
    idle-too-long.plumesql.sql
    manifest.json
    README.md
    icon.svg
    media/
        idle-too-long.webp
```

The directory name is the id. The main file is named after it:

| Kind | Main file |
|---|---|
| Query | `<id>.plumesql.sql` |
| Command | `<id>.plumesql.run` |
| Grid, refactor, model | `<id>.plumesql.js` |
| Theme | `<id>.plumesql-theme.json`, `<id>.plumesql-icons.json` or both |
| Diagram style | `<id>.plumesql-diagram-style.json` |
| Pack | `<id>.plumesql-pack.json` |

The main file of the first three rows starts with a `@description` line.

### The id

The id has 3 to 48 characters: lowercase letters, digits and single hyphens, starting with a letter. It must be free in the whole Marketplace. **It is permanent.** Scripts use it in `-- @extension <id>`, so choose it with care.

## The manifest

`manifest.json` describes the extension:

```json
{
  "format": 1,
  "id": "idle-too-long",
  "version": "1.0.0",
  "plumesql": ">=0.36.0",
  "name": "Idle too long",
  "description": "Sessions that hold a transaction open and do nothing, the longest first.",
  "categories": ["Activity and Locks"],
  "tags": ["transactions", "activity", "pg_stat_activity"],
  "requires": { "pgExtensions": [], "pgVersion": ">=13" },
  "files": ["idle-too-long.plumesql.sql", "icon.svg"],
  "dependencies": [],
  "permissions": { "fork": true },
  "discussion": 0,
  "author": { "name": "Example Author", "url": "https://example.com" },
  "license": "MIT",
  "icon": "icon.svg"
}
```

### Fields you must have

| Field | What it is |
|---|---|
| `format` | Always `1` |
| `id` | The directory name |
| `version` | `MAJOR.MINOR.PATCH` |
| `plumesql` | The oldest PlumeSQL version that can run it, such as `">=0.36.0"` |
| `name` | The name people see, at most 40 characters, no period at the end |
| `description` | One sentence, at most 140 characters |
| `categories` | The category directory first. Others can follow. |
| `files` | Every file that is installed, the main file first. Not `manifest.json`, `README.md` or anything in `media/`. |
| `discussion` | The number of the extension's discussion thread, `0` until there is one |
| `author` | `name`, and `url` if you want |
| `license` | An SPDX name, such as `MIT` |

### Fields you can add

| Field | What it is |
|---|---|
| `tags` | At most 12 lowercase words for the search |
| `requires` | PostgreSQL extensions and the oldest server version it needs. PlumeSQL uses this to recommend it. |
| `dependencies` | Ids of extensions it uses, in an `@extension` line or a `$ext` import |
| `externals` | Every web address it loads code from |
| `icon` | A square SVG or PNG, at most 64 KB |
| `demo` | One picture or short GIF in `media/`, at most 4 MB |
| `permissions` | `{ "fork": false }` takes away **Copy to My Extensions…**. Everyone can still read the code. |
| `scope` | For grid and refactor extensions: where it applies right after the install |
| `types` | For grid and refactor extensions: the PostgreSQL types it is for, such as `geometry` |

`dependencies` and `externals` must match the code exactly. **Prepare to Publish…** reads them from the code for you.

An unknown field is an error. The [catalog specification](https://github.com/hercstack/plumesql/blob/main/docs/CATALOG.md) has every rule.

## The README

The README is shown on the extension's page and on the website. A reader must be able to use the extension without opening the code. Use this shape:

```markdown
# Idle too long

Sessions that hold a transaction open and do nothing, the longest first.
Open it when vacuum does not clean up, or when locks stay for no visible reason.

![Idle too long](media/idle-too-long.webp)

## What it shows

One row per session. The button on **pid** ends that session, after a question.

## Inputs

| Input | Default | Meaning |
|---|---|---|
| Idle for at least | 5 minutes | Shorter ones are left out |

## Requirements

PostgreSQL 13 or later. The role pg_read_all_stats, to see the queries of other users.

## Notes

It does not end anything on its own.
```

Leave out **Inputs** when there are none.

## Pictures

- **At least one screenshot** in `media/`, used in the README.
- Take it in the default dark theme, in a window of 1440 x 900, and cut it to the part that matters.
- Use sample data, such as Pagila. Check that no real name, host or path is visible.
- **The icon** is a colored picture next to the main file. Without one, the list shows a default icon.
- **An SVG** must be drawing only: no scripts, no event attributes, no references to other files.

## Version numbers

Change `version` each time an installed file changes. A change to the README, the pictures or the manifest needs no new version.

| Part | When |
|---|---|
| Patch, `1.0.1` | A fix |
| Minor, `1.1.0` | Something was added |
| Major, `2.0.0` | Something that worked before works differently |

## Check it yourself

In your clone of the repository, with Node.js installed:

```bash
node extensions/tools/catalog.mjs --check --allow-missing-discussion
```

This checks the manifest, the file names, the annotations, the pictures and the lists of dependencies. `--allow-missing-discussion` is for an extension whose thread does not exist yet.

A query extension is also run on PostgreSQL 13 to 19 for the pull request. To do that on a server of your own:

```bash
node extensions/tools/execute.mjs --pg 127.0.0.1:5432:pagila:postgres:postgres --only idle-too-long
```

Use a test server. The arguments after `--pg` are host, port, database, user and password.

## Send it

1. Fork [hercstack/plumesql](https://github.com/hercstack/plumesql) and clone your fork.
2. Make a branch named `ext/<id>`.
3. Copy the directory to `extensions/<Category>/<id>`, and delete `PUBLISH.md` from the copy.
4. Run the check.
5. Commit, push, and open a pull request against `main` with the title `ext: <id> <version>`. `PUBLISH.md` has a text for the body.

Send one extension per pull request.

Each extension has a thread in the repository's Discussions, in the category **Extensions**, titled with the id. Its number goes in `discussion`. If you do not open one, leave `0` and the reviewer will ask for it or open it.

## What the reviewer looks at

- It does what the README says, and nothing else.
- Nothing is changed or deleted without `@confirm`.
- Names have their schema: `pg_catalog.pg_class`, never only `pg_class`.
- `{password}` is only in `@env`.
- The name, description and pictures are clear to someone who has not seen it.

After the merge, the extension appears in the list the next time PlumeSQL reads it, which is at its start and once a day. **Refresh** in the **Extensions** tab reads it at once.

## Publish an update

Change the files, raise the version, and send another pull request. People who have the extension see **Update**. If the new version can do more than the old one, for example a new button that deletes, PlumeSQL tells them before they accept.

## Share without the Marketplace

You do not have to publish. Send the directory to a colleague, who puts it in the directory of **My Extensions**. **Reveal in Finder** on any extension there shows where it is.

## Related

- [Extensions](./extensions) - install, use and manage them
- [Writing query extensions](./writing-query-extensions) - a saved query with buttons
- [Writing command extensions](./writing-command-extensions) - a program on your connection
- [Writing grid extensions](./writing-grid-extensions) - formats and computed columns
- [Writing result views](./writing-result-views) - charts and tables
- [Themes](../reference/themes) - the format of a theme
