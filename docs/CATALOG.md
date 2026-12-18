# The PlumeSQL Extensions Marketplace: the public repository

What an extension author or a reviewer needs of the marketplace
specification: the repository's layout, `manifest.json`, the index the
application reads and what the validator and the public CI enforce.
These are sections 3, 4, 5 and 12 of the full specification, kept in
PlumeSQL's own repository, and they keep their numbers so a reference
from the contributor guide or a review reads the same in both.

## 3. The public repository layout

```
main branch:
extensions/
  README.md                       how to contribute: the checklist, the schemas, the review rubric
  tools/catalog.mjs               the validator (every PR) and the index generator (CI, after a merge)
  tools/execute.mjs               every .plumesql.sql executes on a PostgreSQL matrix
  <Category>/<id>/manifest.json   section 4
  groups.json                     the audience groups the categories belong to (4.2)
  <Category>/<id>/<id>.plumesql.sql | <id>.plumesql.run | <id>.plumesql.js | <id>.plumesql-theme.json | <id>.plumesql-icons.json | <id>.plumesql-diagram-style.json | <id>.plumesql-pack.json
  <Category>/<id>/*.js            helper modules a grid extension imports (optional)
  <Category>/<id>/README.md       the page the app renders in the detail view
  <Category>/<id>/media/*         screenshots, gifs, clips the README references
.github/workflows/validate.yml    manifests, ids, files, versions, discussions (every PR and push)
.github/workflows/execute.yml     every .plumesql.sql executes on the PostgreSQL matrix (every PR and push)
.github/workflows/publish.yml     builds the index after every push to main and publishes it

catalog branch (orphan, one commit, written only by publish.yml):
  catalog.json                    the slim catalog, section 5
  locks/<id>.json                 one lock per extension, section 5
  changelog.json                  the releases whose notes are in changelog/ (each
                                  <tier>-v<version> directory holding a README.md,
                                  as GitHub's contents list them: name, type "dir"),
                                  for the app's release notes
```

The directories and their manifests are the source of truth. No pull
request adds or edits an index file (a local `catalog.mjs --write` builds
one for a dev build pinned at the checkout, gitignored on main), so two
contributors adding extensions never collide, and the index cannot
disagree with the manifests it was built from.

`<Category>` is the extension's PRIMARY category, and a category IS a
directory under `extensions/` (section 4.2). An extension lives in
exactly one category directory; further categories are listed in its
manifest.

Paths inside the repository are referenced with forward slashes and
are case sensitive.
## 4. `manifest.json`

One JSON object per extension, UTF-8, no comments. Fields:

| Field | Required | Meaning |
|---|---|---|
| `format` | yes | The manifest format version, the integer `1`. A reader refuses a manifest whose `format` it does not know. |
| `id` | yes | The extension id (4.1). MUST equal the directory name. |
| `kind` | no | Derived from the files (4.9) and best left out: `query`, `command`, `grid`, `refactor`, `model`, `theme`, `diagram-style` or `pack`. When present it MUST equal what the files say, or the validator refuses it (rule 3). A `.plumesql.js` module is a `refactor` extension when its default export declares refactors (or checks and none of a grid's parts), a `model` extension when it declares lenses or exports, and a `grid` extension otherwise. A refactor extension's module declares refactors, checks and options and nothing else, a model extension's lenses and exports and nothing else (docs/GRIDJSSPEC.md, Refactors; Lenses and exports): the app reads only what the kind allows, and the deep check refuses the rest. A `model` extension needs PlumeSQL 0.34.0 (`"plumesql": ">=0.34.0"`): an older reader skips the kind. The catalog and the lock always carry the derived kind, so an older app that reads it there is unaffected. |
| `version` | yes | Semantic version `MAJOR.MINOR.PATCH` of this extension. Bumped on every change to a file the app installs (`files`: everything in the directory but `manifest.json`, `README.md` and `media/`; the validator enforces the bump against the previous catalog's lock). A change to the manifest alone (its tags, description, categories) keeps the version: it reaches every reader with the next catalog read and offers no update, since the installed files are the same. |
| `plumesql` | yes | The minimum PlumeSQL version this extension needs, `">=X.Y.Z"`: the first release that has every feature the extension uses. A release of the app that does not meet it leaves the extension out of Recommended and Available (a search still finds it), refuses to install it, and does not offer an update to a version that needs more; a development build, running ahead of its last release, meets every requirement. |
| `name` | yes | The display name, at most 40 characters. Title case, no trailing period. |
| `description` | yes | One sentence, at most 140 characters, what the extension answers or does. The row's second line. |
| `categories` | yes | Non-empty list; the first entry MUST be the directory's category. Every entry MUST be a category directory of the repository (4.2). |
| `tags` | no | Free words for search and recommendation (4.3), lowercase, at most 12. Searchable and visibly so: the page lists them as links that search for them, and a row the search kept by a tag alone shows that tag as a chip with the hit marked. They also decide which extensions an extension's page shows as Related (9.2), so a tag names what the extension is ABOUT (`json`, `locks`, `backup`), from the words other extensions on the same topic already use, rather than what it is (`formatter`, `query`). One tag is a role: `library` marks a module other extensions build on, which Related offers only on another library's page. The kind and the categories are not tags; they have their own filters. |
| `requires` | no | `{ "pgExtensions": ["timescaledb"], "pgVersion": ">=14" }`: PostgreSQL extensions the target database must have and the minimum server version. Both optional. Drives recommendations and the "needs" line of the detail view; nothing is blocked by it. |
| `files` | yes | The list of every file in the directory the app installs, paths relative to the directory, the main file first, `manifest.json`, `README.md` and `media/` excluded. |
| `dependencies` | no | Ids of other marketplace extensions this one references (4.4). |
| `permissions` | no | `{ "fork": true }` (4.5). Defaults apply when absent. |
| `discussion` | yes | The number of this extension's thread in the public repository's Discussions, category "Extensions". |
| `author` | yes | `{ "name": "...", "url": "..." }`, `url` optional. |
| `license` | yes | An SPDX identifier. The repository's own license applies to what is contributed; the field makes it explicit per extension. |
| `featured` | no | `true` for the curated few the panel shows first under Recommended when nothing else recommends them. Maintainers set it. |
| `recommend` | no | App-side signals that put the extension under Recommended (4.3), a list of known words: `my-extensions` (the user has extensions of their own). The validator refuses an unknown word. |
| `suggest` | no | A refactor extension alone: the statement signals on which the editor's lightbulb offers its install (4.3), a list of known words, each once: `numbers` (a query returning a number column that is no key), `arrays` (a query over an array column), `unindexed` (a query filtering on a column of a big table that no index starts with). The validator refuses an unknown word (rule 8i). Maintainers set it, as they set `featured`: a signal puts the extension in the lightbulb of every matching query, so it is granted to an extension whose refactors genuinely fit such queries, never asked for by declaring it. |
| `types` | no | A grid or a refactor extension alone: the PostgreSQL data types whose values a grid extension reads (its inspectors), or that a refactor extension's refactors rewrite, bare lowercase names as `format_type` spells them without a schema or a modifier (`geometry`, `vector`, `double precision`), 1 to 12, each once. For a grid extension, a result column declared one of them offers the extension while it is not installed, and a query returning one suggests it in the editor's lightbulb; for a refactor extension, a statement over a column of one of them suggests its install in the lightbulb (4.3). |
| `forkedFrom` | no | The id the extension was copied from in the app, informational; the validator accepts an id. |
| `externals` | when the code loads any | Every external library the extension loads at run time, as https URLs: a grid view's `scripts: [...]`, an `import` from a CDN. The validator checks the list against the code both ways (rule 8b of section 12), so a manifest never hides what the code fetches. The app shows them under Dependencies with their hosts, says which hosts the allowlist (`extensions.remoteScriptHosts`) has, and offers to allow the rest. |
| `icon` | no | The extension's logo: the path of a PNG or SVG (JPEG, WebP and GIF are accepted too) inside the directory, square, at most 64 KB, and listed in `files`, so it is hashed, installed and served like every other file. The panel's row and the detail view's header show it; without one they draw the default icon, the kind's glyph in the kind's colour (the same glyph a logo wears as its corner mark). A logo is a branded mark in colour and separate from the `@toolbar` line's icon, which is a single-colour glyph on the button that follows its colour. |
| `demo` | no | A recording of the extension in USE (never its install): the path of a GIF, WebP, PNG or JPEG directly under `media/`, at most 4 MB. It rides the lock and the README cache, never the install, and the detail view shows it as the second face of its "What it adds" section behind a Map / Demo switch, loading it only when picked; the README's own copy of the same picture is not drawn there twice. |
| `scope` | no | A grid or a refactor extension's STARTING scope: `{ "for": [...], "query": [...] }`, where it applies right after its first install on a machine (7.7). `for` takes the breadth words `global` and `workspace` alone (a marketplace extension knows no script of the user's), `query` a table or a `/regex/` as 7.7 describes; at least one target. For an extension that exists for one kind of result and is useless until attached (the Explain plan view on an EXPLAIN). Any other kind refuses it (rule 8g). |

Unknown fields are refused by the validator and ignored by the app (a
newer manifest read by an older app still installs; the validator keeps
the repository at the format the apps know).

### 4.1 Ids

An id is 3 to 48 characters of `a-z`, `0-9` and `-`, starting with a
letter, no double or trailing hyphen: `blocking-locks`, `table-sizes`,
`plot-heatmap`. It is UNIQUE across the whole marketplace, whatever the
category, because references, the installed store and the on-disk
directory key on it alone. An id is permanent: renaming an extension is
removing one id and adding another, and the validator refuses a PR that
reuses a removed id for a different extension (the catalog keeps a
`retired` list). The main file is named `<id>.<double extension>`.

### 4.2 Categories

The categories are the directories under `extensions/` (`tools/` and
`locks/` aside), nothing more: no list is kept anywhere, in the
validator or in this document. A new category is a new directory in the
pull request that adds its first extension, and the pull request review
is what decides whether the marketplace wants that rubric. The
validator enforces only what keeps the set readable (rule 4): a
directory name MUST read as a category, words of letters, digits and
underscores separated by single spaces, at most 40 characters, because
the app shows it exactly as spelled (`Backup and Tools`, `pg_cron`,
`TimescaleDB`); two directories MUST NOT differ only in case, spacing or
underscores (`Backup`, `backup` and `Back_up` would split one rubric
three ways); and a category directory MUST NOT stand empty. The catalog's
`categories` lists them sorted case-insensitively, which is the order
the panel offers them in. The initial set mirrors the feature folders
the starters shipped in.

Every category belongs to exactly one AUDIENCE GROUP, listed in
`extensions/groups.json`: `{ "groups": [{ "name", "description",
"categories": [...] }, ...] }`, the groups in the order the panel shows
them, a name of at most 40 characters, a description of one sentence of
at most 140. The groups answer "who is it for" (Database administration,
Data and analysis, For everyone, For extension authors); the categories
answer "what does it do". A pull request that adds a category adds it to
a group in the same change, and the validator refuses a category no
group names, a group naming a category that is not a directory, and a
category in two groups (rule 4b). The catalog carries the groups (section
5); a reader that does not know the field ignores it, and a catalog
without it reads as one flat list of categories.

### 4.3 Tags and recommendation

`tags` are matched, case insensitively, against the PostgreSQL
extensions the app's object dictionary found on any connection (the
managed families TimescaleDB and Citus included) and against
`requires.pgExtensions`. An extension whose
`requires.pgExtensions` names an extension installed on one of the
user's databases, or whose tags include its name, is Recommended in
the app's Extensions tab. Nothing is installed by a recommendation.

Such a match by a database (by `requires.pgExtensions` or a tag, never
by `featured` or a signal) may also be suggested in the app's Console, once
per extension in an installation's life, with buttons to show and to
install it; a pack that holds the match is suggested in its place. The
user can turn the suggestions off. Tag an extension with a PostgreSQL
extension's name only when it is genuinely for databases that have it.

"The user's databases" means every connection the app knows (saved,
discovered in the opened workspace, or given on the command line) whose
DDL snapshot is cached, whether or not the connection was opened in
this run: the extensions are read from the cached snapshot, never by
contacting the server. A connection that is deleted stops counting with
its snapshot, and one that has no snapshot yet counts from its first.

A manifest may also name APP-SIDE signals in `recommend`, words the app
knows and the validator checks: `my-extensions`, on when the user has at
least one extension of their own, so an extension that helps
authors (Publish with gh) is recommended only to people with something
to publish. New signals are new words in
both places; an unknown word fails validation.

A grid extension that READS a type names it in `types`: the types a
PostgreSQL extension brings (PostGIS's `geometry` and `geography`,
pgvector's `vector`, `halfvec` and `sparsevec`), which the app never reads
itself. It is how a user meets the extension that reads them: a result
column whose declared type is one of them (the schema and the modifier
aside, so `public.geometry(Point,4326)` is `geometry`; an array of the type
is not the type) offers, in its header menu, one entry per catalog
extension that reads it and is not installed, "Read <type> values:
<name>…", which opens that extension's page. Nothing opens by itself and
nothing is written to the Console; an installed extension is never offered,
and a catalog that was not read yet offers nothing.

The SQL editor's lightbulb reads `types` too, on the query rather than
on a result: a SELECT whose result has a column of one of them (its last
run's columns, or before a run the plain columns and stars the statement
selects) offers "Use the <name> extension on this query", which writes
`-- @extension <id>` above the statement. It offers the catalog's grid
extensions that read the type and a user's own (My Extensions) that
declare it, installed or not; an installed one already applying to the
statement is not offered, and one that is not installed reads "(from the
Marketplace)", its `-- @extension` line then flagged not installed with
a quick fix that installs it. The offer is one of the editor's refactors
(`suggest-extension`), turned off with them.

A REFACTOR extension's `types` name the column types its refactors
rewrite (pgvector refactors: `vector`, `halfvec`, `sparsevec`). It is
not attached to a query but to the editor, so the lightbulb offers its
INSTALL instead: a statement whose tables have a column of one of the
types, or whose result has one, offers "Install <name> (from the
Marketplace)" for each catalog refactor extension that declares it and
is not installed. Choosing it installs the extension, attached where an
install attaches it (its manifest's `scope`, 7.7), and its refactors are
in the list from the next ask on. A refactor extension that requires
`timescaledb` (`requires.pgExtensions`) is offered the same way on a
statement over a TimescaleDB hypertable, which is no column type. An
installed refactor extension is never offered, wherever it is attached
or whichever of its refactors are turned off: that is the user's choice.
The column header's "Read <type> values" offer is for grid extensions
alone; a refactor extension reads no values. Same `suggest-extension`
switch.

A refactor extension whose refactors fit a SHAPE of statement rather
than a column type names it in `suggest`, words the app knows and the
validator checks. Maintainers set the field, as they set `featured`
(section 4): a signal such as `numbers` matches a great many queries, so
it is a place in other people's lightbulbs that the review grants, not
one an author claims. `numbers` is on for a query (a SELECT, or a WITH whose
main statement is one, not a set operation) that returns a number
column that is no key: a column of type smallint, integer, bigint,
real, double precision, numeric or decimal whose name is not `id` and
does not end in `_id`, or a count, sum or avg aggregate. What the query
returns is its last run's columns when the statement ran as written,
else what its select list says (a column of its tables, typed by the
dictionary, and a star's tables' columns). Such a statement offers
"Install <name> (from the Marketplace)" exactly as a type does, under
the same rules. `arrays` is on for a query whose result (its last run's
columns, else what its select list says) or whose tables have a column
of an array type (`text[]`, `integer[]`): the type a `types` entry
cannot name, since an array of a type is not the type. `unindexed`
(PlumeSQL 0.35.0 and later) is on for a query whose WHERE or a join's ON,
at its main SELECT's level, compares a column (an operand of `=`, `<>`,
`<`, `<=`, `>` or `>=`, the value of a BETWEEN, an IN, a LIKE or an
ILIKE, their NOT forms included, through AND, OR and NOT, never inside a
subquery) of a table, not a view nor a system catalog, that has at least
10,000 rows by the statistics' estimate and no index whose first key is
that column. The facts are the dictionary's (the table's indexes) and
the statistics', which the app reads when the lightbulb's list is first
opened on the connection: before they are read, and for a table never
analyzed, the signal is off. A word a later catalog brings and the app
does not know offers nothing, never a reason to refuse the catalog.

Every install the lightbulb offers is a suggestion the user may decline
for good. The install's question (2.1), asked from a suggestion, has
"Don't suggest it again" beside its answers: the extension is then
never offered in the lightbulb again, in any workspace, whatever the
signal, until the user takes it back (the Console's entry for the answer has
Suggest again; the setting is a list of ids). A standing answer that
installs without asking installs at once, as from any other door. The
same list silences a grid extension's "Use the <name> extension on this
query", which has no question to carry the button.

### 4.4 Dependencies

A query extension that hands its result to a grid extension
(`@extension <id>`) or a grid extension that imports
another one (`import '$ext/<id>/...'`) lists that id in
`dependencies`. Rules:

- Installing an extension installs its dependencies first, in one
  operation, each with its own row in the Console; if any dependency fails
  to install, nothing is written. An install or an update also brings
  a dependency that is installed at an older version to the catalog's.
  The question before it (2.1) names every dependency that comes along
  this way, so nothing lands unseen.
- A dependency is removed only when no installed extension lists it,
  and the removal dialog says which ones still do.
- Dependency chains are resolved from the catalog; a dependency that
  is not in the catalog fails validation.
- A command extension is never a dependency and never has one: it is
  installed only by an explicit gesture on itself.
- A theme extension has no dependencies (it is its colors' file, its
  pictures' file or both, 4.10, and nothing else) and loads nothing from
  the network.

### 4.5 Permissions

`permissions` is an object with one key today:

- `fork` (boolean, default `true`): whether the app offers "Fork to
  Scripts" and any other gesture that copies the extension's files out
  of the marketplace store as a user file. `false` removes the gesture;
  it does not hide the source, which the viewer still shows.

The object exists so team policy (private marketplaces, who may
install, approval) has a place later
without a format change. `fork: false` is POLICY, not protection: the
files are on the user's disk. The validator refuses unknown permission
keys.

### 4.6 Packs

A pack names a set of other extensions to install together (the DBA
essentials, an analyst's everyday set): its main file is
`<id>.plumesql-pack.json`, `{ "members": ["<id>", ...] }`, two or more
distinct ids of extensions in the repository, none of them a pack, and
no other field. The pack file is the directory's only file besides the
manifest, the README and `media/`; a pack has no `dependencies` and no
`externals` (its members are not dependencies: nothing of the pack runs,
and a query member must keep its own consent, 4.4).

A pack is never installed, and it is REVIEWED before it installs: its
row's button is **Review (n)**, n the members that are missing and that
this app supports, and opens the pack's page on its members (section
9.2's What it adds, its Install all focused), each a link to its own
page. The page's **Install all (n)**, like every install of several at
once (Install recommended (9.1, 9.3), a set of suggested extensions
(9.6)), asks ONE question, ALWAYS, whatever the set holds: a click alone
never installs a set. The question (the SET question) lists every
extension the set brings by kind, nothing landing before the answer,
each name a link that opens its page (its code, its facts) in a tab of
its own: the question waits unanswered, nothing installed, and the tab
it was asked from is KEPT (a pack's page in the preview slot becomes a
tab of its own first, the pages looked at in turn sharing the preview
slot, VS Code's way), so the review happens on a full page and coming
back to that tab finds the question again (unless one of the set was
installed meanwhile: then Install all asks anew with what is still
missing). It marks
the query and command extensions with what they run, and its answer is
the consent to their code. It is a PICK: each extension of the set
carries a checkbox, all ticked to begin with, with an All box above
them; a dependency is listed while one of the ticked extensions needs
it, and only what stays ticked installs, with what it needs. Two
answers: Install n installs the n ticked (a theme without opening the
theme picker; with none ticked it is off), Cancel installs nothing. What landed is ONE Console entry naming every
extension, beside the entries of those that brought a button (each
with its Show Button). The row's button's tooltip names every member. A member removed later, or
one the user skipped, is simply missing again; nothing tracks the pack.
A pack with nothing left to bring (every member it can install is
installed, at least one of them) is COMPLETE: it counts as installed
where the app lists extensions (its row carries the gear with its menu,
as an installed extension's does, it stands with the installed ones,
and it is no longer recommended), and it
becomes incomplete again the moment a member is removed. A complete
pack's gear menu does to its installed members what an installed
extension's menu does to it: **Disable** switches every member off
(**Enable**, once all are, switches them back on; one Console entry
names them, with Enable while one is still off), **Uninstall…** asks,
naming every member it takes away (a member an extension outside the
pack needs stays, and the question says by which), then uninstalls each
as its own Uninstall does, and **View Source** lists the members, each
opening its source. The catalog
carries a pack's `members` (section 5), so the panel and the page list
them without a lock.

### 4.8 Diagram styles

A diagram style extension (`"kind": "diagram-style"`, PlumeSQL 0.34.0
and later) is a LOOK database diagrams draw in: no code, no
dependencies, no externals, its main file `<id>.plumesql-diagram-style.json`
the directory's only file besides the manifest, the README and `media/`.
A diagram names it by the extension's id (`"style": {"extension": "<id>"}`
in the diagram's file), so a diagram shared with a team draws the same
on every computer that has the extension installed, and in its own look
on one that has not. Its settings stand UNDER the diagram's own: what a
diagram sets for itself still wins. The same file kept beside a diagram
in a repository, named by its path, is a style without the Marketplace.

```json
{
  "diagramStyle": 1,
  "name": "Blueprint",
  "settings": {"notation":"crowsfoot","canvas":"#13315c","background":"lines","display":{"fill":"#163b6e","textColor":"#e8f0ff","border":"#9fc2ff"}}
}
```

`diagramStyle` is the format's version, 1. `name` (1 to 80 characters)
is what a diagram's Style section shows. `settings` takes these keys,
each as a diagram's own settings take it; a key or a value not listed is
left out when the style is read:

| Key | Values |
|---|---|
| `notation` | `crowsfoot`, `arrow`, `uml`, `none` |
| `lines` | `routed`, `step`, `smooth`, `straight` |
| `jumps` | `arc`, `gap`, `off` |
| `background` | `dots`, `lines`, `cross`, `none` |
| `canvas` | a color under the pattern |
| `sketch`, `roughness` | `true` or `false` (everything drawn as by hand); `light`, `normal`, `strong` |
| `display` | how every object is shown, as below |
| `kinds` | by a kind's word (`table`, `view`, `function`, `index`...), how every object of that kind is shown, as below |
| `schemas` | by a schema's name, how every object of that schema is shown, as below |
| `frame`, `frames` | every schema's frame, and one schema's by name: `fill`, `border`, `title`, `titleFill` (colors), `borderWidth` (`"1"` to `"3"`), `borderStyle` (`solid`, `dashed`, `dotted`), `corners` (`square`, `rounded`, `round`), `titleWeight` (`normal`, `bold`), `sketch`, `info` (a list of `count`, `owner`, `privileges`, `comment`, `documented`) |
| `fkLine`, `depLine` | every foreign key line, every dependency line: `style` (`solid`, `dashed`, `dotted`), `curve` (`routed`, `step`, `smooth`, `straight`), `color`, `labelColor`, `labelFill` (colors), `width` (`"1"` to `"3"`), `attach` (`column`, `card`), `label` (a list of `name`, `comment`, `columns`, `actions`), `labelSize` (8 to 18), `labelTurn` (`along`, `level`), `sketch` |

How an object is shown (`display`, a kind's, a schema's): its look,
`header`, `color` (a band along the header), `titleColor`, `fill`,
`textColor`, `border` (colors), `titleWeight` (`auto`, `normal`,
`bold`), `titleAlign` (`left`, `center`), `borderWidth` (`"1"` to
`"3"`), `borderStyle` (`auto`, `solid`, `dashed`, `dotted`), `textSize`
(`small`, `normal`, `large`), `corners` (`square`, `rounded`, `round`),
`opacity` (`"100"`, `"75"`, `"50"`, `"25"`), `width` (120 to 800 pixels),
`height` (40 to 3000 pixels); and what it shows, `columns` (`none`,
`keys`, `all`), `columnOrder` (`table`, `keys`, `name`), `nullability`
(`off`, `mark`, `words`), `routine` (`name`, `signature`, `details`),
`schemaName` (`auto`, `on`, `off`), `commentLines` (`summary`, `"4"`,
`"8"`, `all`), and `true` or `false` for `kindIcon`, `kindWord`,
`types`, `defaults`, `columnComments`, `columnTags`, `comment`, `indexes`,
`constraints`, `triggers`, `policies`, `stats`, `values`, `shortTypes`,
`definition`, `collapsed`, `fkLines`, `depLines` and `sketch`.

A color is a hex literal: `#rrggbb`, `#rgb`, or either with an alpha.
Widths and opacities are strings, as written above.

A style never says what a diagram holds, where its objects stand or how
it is laid out, and its colors are its own, the same under every theme
of the app: a style that sets a fill sets the text and the border that
read on it too.

A diagram style is to a diagram what a color theme is to the window.
Its page draws it on a sample diagram, so its look is seen before it is
installed, and offers three buttons. Not installed: **Install** (the
style joins the **Style** list of every diagram's Properties, and no
diagram changes), **Install as Workspace Default** and **Install as
Global Default** (installed, and made the default diagram style there:
every diagram that names no style of its own draws in it, its file
untouched; the workspace's stands over the global one, as every
setting). Installed: **Uninstall** (the default style settings that
name it are cleared, and the diagrams that name it name no style any
more), **Set as Workspace Default** and **Set as Global Default**. The
row's menu has the same entries.

### 4.10 A theme's pictures

A theme extension changes the window's look, and it may change either
part of it or both: its COLORS (`<id>.plumesql-theme.json`,
docs/THEMES.md) and its PICTURES (`<id>.plumesql-icons.json`, this
section, PlumeSQL 0.35.0 and later). A theme of pictures alone is what
other tools call an icon theme; here it is a theme, one kind for one
idea, and its page says which parts it changes. The two files are the
directory's only ones besides the manifest, the README and `media/`;
the colors' file is the main one (the first in `files`) when both are
there, the pictures' when it stands alone. A theme that carries
pictures says `"plumesql": ">=0.35.0"`: an older app reads the catalog
entry as a theme it cannot install yet, and says so.

The pictures are data like the colors: no code, no dependencies, no
externals. The file may draw three things, each optional, down to a
single picture:

- the KINDS of database objects (`icons`), wherever the app names a kind
  with one: the Objects tab's rows and folders, the Object filter
  window, the Outline, a DDL viewer's header and tab, and a diagram's
  cards;
- the FILES and folders (`files`): the Explorer's rows, the editor tabs
  and Search;
- the window's own ICONS (`ui`): every icon PlumeSQL draws in its
  chrome, from the side tabs and the title bar's toggles to a result's
  toolbar, a field's pickers and the menu dots.

The three parts of a look are chosen apart, the way VS Code's are: the
colors in Color Theme (docs/THEMES.md 4), and the pictures as follows.
Its kinds and chrome as the
product icon theme, chosen in Product Icon Theme and kept in the global
`window.productIconTheme` setting as `ext:` and the extension's id; its
files as the file icon theme, chosen in File Icon Theme and kept in the
global `files.iconTheme` setting the same way. Use on its page puts the
pictures on wherever they draw, Stop Using takes them off everywhere; a
theme that has colors too offers each of its color themes beside them,
with its own Use.

```json
{
  "iconTheme": 1,
  "name": "Lucide Objects",
  "definitions": {
    "sql": { "svg": "<path d=\"M10 12.5 8 15l2 2.5\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/>", "color": "blue" },
    "folder": "<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\"/>"
  },
  "icons": {
    "tables": "<path d=\"M12 3v18\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M3 15h18\"/>"
  },
  "files": {
    "folder": "#folder",
    "fileExtensions": { "sql": "#sql" },
    "folderNames": { "scripts": "#folder" }
  },
  "ui": {
    "view.search": "<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>"
  }
}
```

`iconTheme` is the format's version, 1. `name` (1 to 80 characters) is
what the pickers list. Every other field is optional; a file that draws
nothing at all is not worn.

A PICTURE, wherever one stands, is the inside of an SVG drawn in a 24 by
24 box, with no fill, stroked 2 wide with round ends and joins, as
PlumeSQL draws its own, in the color of what it marks (the row's text,
a kind's color under `objects.iconColors`). It is written as the shapes
alone, as `#` and the name of one of `definitions`, or as an object
`{ "svg": ..., "color": ... }` whose `svg` is either of those and whose
`color` is one of the app's named colors, `yellow`, `green`, `blue`,
`red`, `violet` or `gray` (design tokens, so a color follows the color
theme showing), or a hex color, `#rgb` or `#rrggbb` with no alpha, which
is the same on every color theme: right for a theme that carries its own
colors' file, a risk for pictures worn with someone else's colors. A
value that is neither is drawn in the row's color, and the Console says
so.

`definitions` holds pictures by a name (letters, digits, `.`, `_` and
`-`, up to 64), for a picture several entries share; a definition is
shapes, never another definition.

`icons` holds, by a kind's key, its picture. The keys are `schema`,
`extensions`, `roles`, `tables`, `views`, `materialized_views`,
`functions`, `procedures`, `sequences`, `types`, `enums`, `ranges`,
`domains`, `aggregates`, `constraints`, `indexes`, `foreign_tables`,
`servers`, `foreign_data_wrappers`, `statistics`, `event_triggers`,
`publications`, `column` (a relation's column), `option` (a foreign
server's or table's option), `mapping` (a user mapping), `parameter` (a
routine's parameter), `triggers`, `policies`, `rules`, and from PlumeSQL
0.36.0 `collations`, `text_search_configurations` and
`text_search_dictionaries` (an older app leaves a key it does not know
out, with a warning). A kind the theme has no picture for keeps PlumeSQL's
own.

`files` holds VS Code's file icon theme maps by their VS Code names
(docs/VSCODEIMPORT.md 5), read by VS Code's rules, each value a picture:
`file`, `folder` and `folderExpanded` (the defaults), and the maps
`fileExtensions` (`"sql"`, `"test.sql"`), `fileNames` (`"package.json"`),
`folderNames`, `folderNamesExpanded` and `languageIds`, each at most
2,000 entries. Names are matched in lower case. A file or folder the
theme has no picture for keeps PlumeSQL's own mark.

`ui` holds, by name, the pictures of the window's own icons. A name is
an area and what the icon is, joined by a dot: `view.search` (the
Search side tab), `button.terminal` (Toggle Terminal), `more` (the three
dots of the menu buttons), `app.run` (Run beside the editor),
`results.copy-all-rows`, `field-control.pick-date`, `tab.settings`.
The Documentation's books are `docs.` and the book (PlumeSQL 0.36.0 and
later): `docs.postgresql` (PostgreSQL's own documentation, the elephant,
whose picture is longer than a theme's may be, so a theme leaves it to
PlumeSQL), `docs.wiki`, `docs.extension` (every extension's manual, the
one picture shown by default), and, shown when the user's setting asks
for each extension's own, `docs.book` (an extension's manual with no
picture of its own) and each extension's by its name with dashes for its
underscores (`docs.postgis`, `docs.pg-cron`, `docs.pg-stat-monitor`).
The app holds every name it draws (generated from its own components,
about 290 of them), and the simplest way to read them is to write them
out: **Save Current Appearance as Theme…** (below) writes every name with the
picture showing there now, so a file edited by hand changes one picture
without looking a name up. Where an icon is drawn by a theme, the whole
icon is the theme's picture, stroked like PlumeSQL's own (lines 2 units
wide, round ends, in the color of the text around it) unless its shapes
say otherwise.

A name the app does not draw is left out (the Console says which); the
validator holds a name only to its shape, lowercase words and dashes
joined by dots, so a theme keeps installing when a later release adds a
name or retires one. A name the app RETIRED, one it drew in an earlier
release, is left out without a word, so a theme made then reads clean:
`conn-tree.kind-vault`, the Connections tree's mark of a Vault
connection, which PlumeSQL draws no more from 0.36.0 (a Vault connection
wears no mark there; a discovered one keeps `conn-tree.kind-discovered`).

A picture's shapes are PLAIN SHAPES and nothing else: the elements
`path`, `rect`, `circle`, `ellipse`, `line`, `polyline`, `polygon` and
`g`, each shape closed by `/>` or its end tag, with these attributes
alone:

| Attribute | Value |
|---|---|
| `d` | path data: its letters, numbers, commas, spaces and signs |
| `points` | numbers, commas and spaces |
| `x`, `y`, `width`, `height`, `rx`, `ry`, `cx`, `cy`, `r`, `x1`, `y1`, `x2`, `y2` | a number |
| `fill`, `stroke` | `none` or `currentColor` |
| `opacity`, `fill-opacity`, `stroke-opacity` | a number from 0 to 1 |
| `stroke-width` | a number from 0.5 to 4 |
| `stroke-linecap` | `round`, `butt`, `square` |
| `stroke-linejoin` | `round`, `miter`, `bevel` |
| `fill-rule`, `clip-rule` | `nonzero`, `evenodd` |
| `stroke-dasharray` | `none` or numbers, commas and spaces |

So a picture has no text, no image, no link, no style and no script; its
color is the picture's named color or the row's. A tint is
`fill="currentColor"` with a `fill-opacity`. A picture is at most 4,096
characters and the file at most 256 KB. The app reads every picture
through this grammar and writes the shapes out again; a picture it
refuses, or a key it does not know, is left out (the Console says
which).

A theme worn draws OVER the icons the user chose in the icon gallery
(docs/CONNICONS.md: a whole kind's, a folder's and everything in it, a
row's, in the Objects tab and the Explorer) wherever it has a picture:
the user's icon stays saved, to come back when the theme is no longer
worn, and the color the user chose still applies where the picture names
none. Where the theme has no picture, the user's icon stands. A VS Code
product or file icon theme draws over them the same way.

**Save Current Appearance as Theme…** (Select Color Theme's and Product
Icon Theme's lists, the Themes menu, the command palette, and New
Extension's Theme extension) writes the window's look as a theme
extension of the user's in My Extensions, to keep, share or publish like
any other: its colors' file holds the colors on screen and what else
the theme showing says (a part's own colors, its terminal colors, its
faces, shape and text; docs/THEMES.md
4) and its pictures' file the icons in use, and it becomes what the
window wears (its colors, and its icons unless a VS Code icon theme is
worn, which stays), so the window looks the same. The id asked for may
name a theme the user already has in My Extensions: after a yes its two
files are written over, its name, version and README as they were. While the editor shows
one of the two files of a theme of the user's own that the window wears,
the window follows the text as it is typed: a text the app's parser
takes is applied at once, one with an error keeps the last good one, and
leaving the editor goes back to the saved file. The pictures' file
holds every kind as it
is drawn now (the icon the user chose for the kind, else the theme
worn, else PlumeSQL's own) in the kind's own color, every icon
of the window (the worn theme's picture, else PlumeSQL's own), and the
files of the theme worn as the file icon theme. What cannot be
plain shapes (an emoji, a VS Code theme's font glyph or picture) is left
out, and the Console says what.

The editor helps with the pictures' file as with the colors'
(docs/THEMES.md 4): completions of its sections, of every kind of
database object under `icons`, of every name of the window's icons
under `ui`, of the `files` maps, of `svg` and `color` in a picture
written as an object, of the named colors with a Custom color row that starts a hex one, and of the file's own
definitions once a value starts with `#`; what each key is on hover,
with the picture it draws above the words (a definition named or a
color given followed, in the color it would have; drawn only when it
passes the grammar);
and the file checked as it is written, what the app would leave out
marked as a warning on its key and what makes it refuse the file as an
error.

On the page of a theme that carries both parts, the row over them
(Preview, Install and Use, and Use once installed) puts the theme on
whole, and Stop Using takes it off whole (PlumeSQL's icons, and Dark or
Light by the base of the color theme that was on): its pictures and its colors, the first color theme for a
preview, the one color theme or the user's pick among several for good.
The buttons by each color theme are for the colors alone, and the
pickers choose either part apart.

Its page says first what the theme changes, a line for each part and how
much of it: the window's colors with the names of its color themes, the
icons of database objects (how many of the kinds), the icons of files
and folders, the window's own icons (how many of them). Then it draws
each color theme as a small window in its palette, and for the pictures
a sample Objects tree twice, as it is now and as it will
be after Use (the user's own kind colors applied), then every kind in
its picture with PlumeSQL's own beside it, so the theme is seen before
it is installed. **Preview** puts it on the Objects tab for a look,
installed or not; **Stop Preview**, Escape or leaving the page puts the
worn icons back, and nothing is written. Not installed: **Install** (the
pickers list it, nothing changes) and **Install and Use** (installed and
worn). Installed: **Uninstall** (where it is worn, PlumeSQL's icons come
back) and **Use**, or **Stop Using** while it is worn. The row's menu
has Use Icons or Install and Use Icons, beside Use Theme… for one with
colors. An Install from the list of a theme that is pictures alone opens
Product Icon Theme on it beside the icons worn now, previewing it, as a
color theme's install opens Color Theme. Switched off, it is not worn and the window
shows PlumeSQL's icons until it is switched on again.

### 4.7 Rolling back

An update keeps the version it replaces: its files move whole to
`<globalDir>/marketplace/previous/<id>/` and its installed record to
`previous/<id>.json`, one version deep (the next update replaces them).
**Roll Back to <version>** (the extension's row and page menus, and
the update's own Console entry while it stands) puts that version back:
the kept files are checked against the kept record first (a kept
version changed on disk is refused), the record takes the old version's
lock facts and keeps its bookkeeping (who needs it, who asked for it),
and a dependency only the newer version needed, that nobody else needs
or asked for, goes. The version rolled back from is HELD (the record's
`held`): no update offers it again, Update all and `marketplace.autoUpdate`
included, until a newer one appears; the page says so, with **Update
to <version>** for a user who changes their mind, and any update of the
id clears the hold. A rollback uses the kept version up; a removal
deletes it. An old version needing a dependency that is no longer
installed is refused, naming it.

### 4.9 Kind and areas

Both are read from the files, by the validator for the catalog
(`extensions/tools/areas.mjs` in the public repository) and by the app,
with the same rules, for the user's own extensions; a test holds the two
to the same answer over every extension of the repository.
Nothing in the manifest declares them, so they cannot drift from the
code.

The KIND follows from the main file `<id>.<double extension>`:
`.plumesql.sql` a query extension, `.plumesql.run` a command extension,
`.plumesql-theme.json` or `.plumesql-icons.json` a theme (its colors, its pictures, 4.10),
`.plumesql-diagram-style.json` a diagram style, `.plumesql-pack.json` a pack, and `.plumesql.js` a module whose
kind is its parts: the keys of its default export written `key: value`
whose value is not an empty list (comments are not read; `export default
[ ... ]`, the older shape, is a list of rules). Refactors make a refactor
extension, lenses or exports a model extension, checks a refactor
extension too when the module declares no rules, views, inspectors or
formats, and anything else (rules, views, inspectors, formats, or none at
all) a grid extension. A module's areas are those of the parts its kind is
read for (a grid's rules, views, inspectors and formats; a refactor's
refactors and checks; a model's lenses and exports): a key of another
kind's name inside the export (a test's data that says `checks:`) changes
nothing.

The AREAS are the places of the window an extension changes once
installed, in this order (each with the words a user reads):

| Area | Label | What lands there |
|---|---|---|
| `results` | Results | A module's rules, views, inspectors or formats; a query's `@for` on a column or a value (`column`, `column(...)`, `value(...)`); a query's or command's `@for statement` (the menu of the result the statement gave); a `@toolbar results` button on a result's header |
| `editor` | SQL editor | A module's refactors (the lightbulb) and checks (marks on the script); a query's or command's `@for statement` (the editor's Statement Actions); a `@toolbar editor` button |
| `objects` | Objects | A model's lenses (marks on the tree's rows) and exports (Export as on its rows); a query's `@for` on an object kind (the row menu); a theme's pictures |
| `diagram` | Diagram | A model's lenses (marks on the cards) and exports; a diagram style |
| `dictionary` | Dictionary | A model's lenses (badges in a Database Dictionary's preview) and exports |
| `properties` | Properties | A model's lenses (Properties' Findings) |
| `toolbar` | Extensions toolbar | A query's or command's `@toolbar` button in any window place (`start`, `end`, `left-*`, `right-*`, `statusbar`, none): every one stands in the extensions toolbar under the title bar; a query's `@for` on an object kind (its pin while that object's tab is active) |
| `connections` | Connections | A query's `@for connection` |
| `explorer` | Explorer | A query's `@for file` or `@for directory` |
| `extensions` | Extensions tab | Every query and command extension with no `@for`: its row's Run; `@for my extension` |
| `terminal` | Terminal | Every command extension, which runs in a terminal |
| `appearance` | Appearance | A theme; an icon theme |

A query or command extension that `@for` attaches to a thing spends what
that thing supplies (`{object}`, `{statement}`, `{column}`, `{value}`), so
it runs from that thing's menu alone: no door with nothing in hand offers
it a Run (its row carries the gear, its page says where it runs instead),
and the Extensions tab is not one of its areas.

The last armed `@toolbar` line decides the button's area (a disarmed
`-- -@toolbar` is not read), as the app pins it. A query's own result
(`@open`, `@button`, `@refresh`, a view it opens) is its run's answer,
not an area it changes. A pack's areas are the union of its members'; a
library (a module whose default export declares nothing) has none, and
its page says it changes nothing on its own.

The catalog writes `areas` for every entry, an empty list for a library.
A reader leaves out an area it does not know and keeps the entry; an
entry without the field (a catalog older than it) reads as its kind's
usual areas. Whether an extension runs something (a query runs SQL, a
command a program) is the kind's, and the list and the page say it
beside the areas.
## 5. The index: `catalog.json` and `locks/<id>.json`

Built by `tools/catalog.mjs --write` from every manifest and every file,
by the `publish catalog` workflow after each push to `main`, pinned to
that push's commit, and force-pushed as the single commit of the orphan
branch `catalog`. Nobody edits that branch.

The catalog holds only what search and the list need. It is JSON with a
comment header (JSONC): the first lines, all opening with `//`, say what
generated the file, from what and when, so nobody edits it by hand; the
app strips them before parsing. The locks are plain JSON, since their
bytes are what the catalog hashes.

```
// The PlumeSQL Extensions Marketplace catalog: the search index of every extension.
// GENERATED by `node extensions/tools/catalog.mjs --write` ... Never edit by hand.
// Built from commit <sha> at <RFC 3339>.
{
  "format": 1,
  "commit": "<40-hex commit of main the index was built from>",
  "generatedAt": "<RFC 3339>",
  "categories": ["Activity and Locks", ...],
  "groups": [{ "name": "Database administration", "description": "...", "categories": ["Activity and Locks", ...] }, ...],
  "retired": ["<id>", ...],
  "extensions": [
    {
      "id": "blocking-locks",
      "kind": "query",
      "version": "1.0.0",
      "plumesql": ">=0.21.0",
      "name": "Blocking locks",
      "description": "...",
      "categories": ["Activity"],
      "tags": ["locks", "activity"],
      "requires": { "pgExtensions": [], "pgVersion": ">=13" },
      "path": "Activity/blocking-locks",
      "featured": false,
      "areas": ["toolbar", "extensions"],
      "recommend": ["my-extensions"],
      "icon": "icon.png",
      "author": "Jane Doe",
      "hosts": ["cdn.jsdelivr.net"],
      "lockSha256": "<hex, the hash of locks/blocking-locks.json>"
    },
    { "id": "dba-essentials", "kind": "pack", "members": ["current-activity", "blocking-locks", ...], ... },
    { "id": "postgis", "kind": "grid", "types": ["geometry", "geography"], ... }
  ]
}
```

`areas` (derived from the files, 4.9, always written), `icon` (the
manifest's, absent when none), `author` (the manifest
author's name alone), `recommend` (the manifest's signals, absent when
none), `suggest` (the manifest's, absent when none), `types` (the
manifest's, absent when none) and `hosts` (the
distinct hosts of the manifest's `externals`, absent when none) ride the
catalog because the row shows them without a
lock in hand; the author's URL, the externals themselves
and the rest stay in the lock. A reader leaves out a word of `types` that
is not a bare type name, and keeps the entry: the words only drive an
offer, never a reason to refuse the catalog.

A few hundred bytes per extension; a thousand extensions are a few tens of
kilobytes compressed, fetched once an hour with `If-None-Match`, so an
unchanged catalog moves no bytes at all.

One lock per extension holds everything an install or the detail view
needs, canonical JSON (stable key order, two-space indent, a trailing
newline) so the same content always hashes the same:

```
{
  "format": 1,
  "id": "blocking-locks",
  "kind": "query",
  "version": "1.0.0",
  "plumesql": ">=0.21.0",
  "commit": "<40-hex commit of main the files are served from>",
  "path": "Activity/blocking-locks",
  "files": [{ "path": "blocking-locks.plumesql.sql", "sha256": "<hex>", "bytes": 1234 }],
  "dependencies": [],
  "externals": ["https://cdn.jsdelivr.net/npm/vega@6/build/vega.min.js"],
  "demo": "media/blocking-locks.webp",
  "scope": { "for": ["global"], "query": [] },
  "permissions": { "fork": true },
  "discussion": 42,
  "author": { "name": "...", "url": "..." },
  "license": "MIT"
}
```

The chain of trust: the catalog names each lock's hash, the lock names
each file's hash, and the files are fetched from the immutable commit
the lock names. The app refuses a lock whose bytes do not hash to the
catalog's value, or whose id, kind, version or path disagree with the
catalog entry, and a file whose bytes do not hash to the lock's value.
`retired` lists ids that once existed and may never come back.
## 12. What the validator and the public CI enforce

`tools/catalog.mjs --check` runs locally and in `validate.yml` on every
PR and push; `--write` builds the index (locally for a dev build pinned
at the checkout, in `publish.yml` for the `catalog` branch). It fails
when:

1. a manifest is missing, not valid JSON, has unknown fields or an
   unknown `format`;
2. an `id` breaks 4.1, differs from its directory name, duplicates
   another id or reuses a retired id;
3. a `kind` the manifest declares differs from the one the files say
   (4.9), or the main file is not `<id>.<double extension>`, or `files` omits a file present in the
   directory (other than manifest, README and media) or lists one absent;
3b. a pack has a file besides its pack file, lists a dependency or an
   external, or its pack file is not `{ "members": [...] }` with two or
   more distinct ids (4.6);
4. a category directory's name does not read as a category, two differ
   only in case, spacing or underscores, a category directory is empty,
   a manifest names a category that is not a directory, or the first
   category is not the directory's;
4b. `groups.json` is missing or malformed, a category belongs to no group
   or to two, or a group names a category that is not a directory (4.2);
5. a dependency is not a catalog id, is a command extension, or forms a
   cycle;
5b. a pack's member is not an extension of the repository, or is a pack;
6. `version` is not semver, or a file changed against the previous
   catalog without a version bump, or a version went backwards;
7. `plumesql` is not a `>=X.Y.Z` range;
8. `discussion` is missing, the thread does not exist or its title is
   not the id (GITHUB_TOKEN in the Action; skipped locally with a
   warning);
8a. `icon` names a file that is absent, is not listed in `files`, is
   not a PNG, SVG, JPEG, WebP or GIF by extension, or is larger than
   64 KB;
8b. `externals` disagrees with the code: an https URL the extension's
   files name (a view's `scripts`, an import) is not listed, a listed
   one is not in the code, or an entry is not an https URL. A link into
   the documentation PlumeSQL reads itself (an address under
   `https://www.postgresql.org/docs/`, `https://wiki.postgresql.org/wiki/`
   or `https://postgis.net/docs/`, such as a check mark's `link`) is a
   page to read, never a load, and is not an external;
8c. `dependencies` disagrees with the code: an id the code references
   (`@extension <id>`, an import from `$ext/<id>/`) is not
   listed, or a listed one is not referenced;
8d. `demo` is not a file directly under `media/`, is not a GIF, WebP, PNG
   or JPEG by extension, or is larger than 4 MB;
8e. an SVG anywhere in the directory (the icon, an image under `media/`)
   is not inert: it carries a `<script>` or a `<foreignObject>` (with or
   without a namespace prefix), an `on…` event attribute, a
   `javascript:` URL, a DOCTYPE or entity declaration, a CSS `@import`,
   or a reference outside the file (an `href` or `xlink:href` that is
   not a `#fragment` or a `data:image/` PNG, JPEG, GIF or WebP, a CSS
   `url()` that is not a `#fragment`). PlumeSQL serves marketplace files
   sandboxed and shows images through `<img>`, but a catalog is read in
   more places than PlumeSQL, so the file itself must be inert;
8f. a theme extension carries a file besides its colors' file and its
   pictures' file, lists a
   dependency, or its colors' file breaks docs/THEMES.md section 1 (not
   JSON, an unknown field or token, a color that is not a hex literal,
   a required color or field missing, a repeated theme id); a theme
   whose text reads under 4.5:1 on its background is a warning;
8g. `scope` is present on an extension that is not a grid or a refactor extension, has
   a key besides `for` and `query`, a value that is not a list of
   strings, no target at all, or a `for` target other than `global` and
   `workspace`;
8h. `types` is present on an extension that is neither a grid nor a
   refactor extension, is
   not a list of 1 to 12 strings, lists one twice, or lists one that is
   not a bare lowercase type name (a schema, a modifier or an array's
   `[]` in it);
8i. `suggest` is present on an extension that is not a refactor
   extension, is not a non-empty list of strings, lists one twice, or
   lists a word the validator does not know (`numbers`, `arrays` and
   `unindexed` today);
8j. a diagram style extension carries a file besides its style file,
   lists a dependency or an external, asks for a PlumeSQL older than
   0.34.0, or its style file breaks section 4.8 (not JSON, no
   `diagramStyle: 1`, a key of `settings` or a value section 4.8 does
   not list, a color that is not a hex literal, no `name`);
8k. a theme extension with pictures lists
   an external, asks for a PlumeSQL older than 0.35.0, or
   its pictures' file breaks section 4.10 (not JSON, no `iconTheme: 1`, a
   field besides `iconTheme`, `name` and `icons`, no `name`, a key that is
   not a kind, a picture that is not plain shapes as listed there);
8l. a command extension carries `# @args` (docs/ACTIONSPEC.md 8.39) and
   asks for a PlumeSQL older than 0.36.0, which reads the line as an
   unknown annotation and refuses to run the file, or the line carries
   a value (the arguments are the caller's, never the file's), or a
   query extension carries it;
9. `permissions` has an unknown key;
10. reserved;
11. a `.plumesql.sql` or `.plumesql.run` does not parse under the action
    parser's rules (the same parser PlumeSQL uses, vendored as a module
    the validator imports);
12. a `.plumesql.js` is not `@ts-check` clean against the PlumeSQL
    extension types.

`execute.yml` runs every `.plumesql.sql` against PostgreSQL 13 to 19,
TimescaleDB and Citus containers (the private repository's schema
matrix recipe, duplicated), with the inputs' defaults bound, and fails
the PR on any error. It is the one live proof of the published queries.

The contributor checklist in `extensions/README.md` restates 1 to 12 in
prose, adds the review rubric and the README template.

The validator is plain Node and structural on purpose, so a contributor
runs it with nothing installed. The DEEP check lives with the
application and reads a checkout with the app's own parsers: every annotation VALUE
under the real action parser, a grid module evaluated and read as the
app reads it, `@ts-check` against the extension types the editors use
(the app's own TypeScript target), `@inputs` keys against the referenced
views, and 8b and 8c again. It runs before content is published and in
the private CI; a finding there is fixed in the extension, never waived.
