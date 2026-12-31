# PlumeSQL's documentation

This folder is the one source of PlumeSQL's documentation. Two readers take it
from here:

- the site, [plumesql.com/docs](https://plumesql.com/docs/), built from `main`
  at each of its deploys;
- the app's Documentation tab, which reads a page when it is opened, or downloads
  them all as one file. A workflow makes both of every push to `main`. The
  pictures are read one at a time.

| Where | What |
| --- | --- |
| `guide/` | a page for each part of the app |
| `annotations/` | a page for each annotation |
| `reference/` | settings, shortcuts, the console line and the file formats |
| `media/` | the pictures the pages show, as `/media/<name>.webp` |
| `contents.json` | the order of the pages: a new page needs a line here |
| `videos.json` | the videos a page can show, as `<TourVideo name="..." />` |
| `tools/` | what makes the app's files of all this |
| `docs.json`, `pages/` | those files, made by `node docs/tools/book.mjs`: a version's branch holds them for the builds of that version |

`ACTIONSPEC.md`, `GRIDJSSPEC.md`, `EXTENSIONPOINTS.md`, `THEMES.md` and
`CONNECTIONFILES.md` are pages under `reference/` too, on the site and in the app.
They, `CATALOG.md`, `plumesql-extension.d.ts`, `reference/settings/` and
`reference/shortcuts.md` are written from the app itself: a change to them by hand
is lost.

## Writing a page

- Plain Markdown, with `::: tip`, `::: info`, `::: warning` and `::: danger`
  blocks and `<TourVideo />`. No other HTML and no components: the app reads the
  same page.
- Link to another page as `/guide/safety` or `/guide/safety#the-production-group`.
- Keep a page's address and its headings: the app and other sites link to them. A
  heading that has to change keeps its old place with `{#old-place}`.

`node docs/tools/book.mjs` checks every link, place, picture and video.

A mistake? [Open an issue](https://github.com/hercstack/plumesql/issues/new?title=Docs%3A+).

## The editor's help

What PlumeSQL shows when the mouse is over an annotation or a placeholder in the editor is read
from these pages:

- an annotation: `annotations/<name>.md`, its opening, the table of the kinds of file, and the
  sections `## Syntax` and `## Behavior`. Keep those three as they are named;
- a placeholder: its row in the tables of `reference/actions.md`, one row for each.
