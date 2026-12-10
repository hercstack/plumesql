# Color themes

PlumeSQL ships two color themes, Dark and Light, built in: neutral greys
with one blue accent, their palette taken (since 0.27.0) from the Plain
variants of [Monochromator](https://codeberg.org/beem/monochromator) by
Josias Beem, MIT licensed. The blue-slate palette they had before lives on
as Classic Dark and Classic Light in the PlumeSQL Classic theme
extension. Every other theme is a THEME EXTENSION: a fourth kind of marketplace extension, next
to the query, command and grid extensions, whose file is a JSON
document of colors. A theme is data and nothing else. Beside its colors,
or in place of them, a theme may carry PICTURES for the window's icons
in a second file, `<id>.plumesql-icons.json`, specified in
the catalog specification, section 4.10; this document is about the colors. It names hex
colors for the application's design tokens and, if it wants, the NAMES
of two faces and a shape (square corners, hard shadows, controls in
relief); it cannot load
a file, reach a URL or run code, which is why it installs on one click
with no consent, like a grid extension.

This document specifies the theme file (sections 1 to 3), says how the
application applies a theme (section 4) and how it reads a VS Code theme
into one (section 5). It is published from PlumeSQL's own repository;
the application and the marketplace's validator both answer to it.

The key words MUST, MUST NOT, SHOULD and MAY are used as in RFC 2119.

## 1. The file

A theme extension's colors are in `<id>.plumesql-theme.json`, where `<id>`
is the extension id; a theme that carries pictures alone has no such
file. It is UTF-8 JSON (no comments) holding one object:

```json
{
  "themes": [
    {
      "id": "nord",
      "name": "Nord",
      "base": "dark",
      "colors": { "bg": "#2e3440", "panel": "#272c36", "text": "#d8dee9", "accent": "#88c0d0" },
      "syntax": { "keyword": "#81a1c1", "string": "#a3be8c", "comment": "#6d7a96" },
      "terminal": { "red": "#bf616a", "green": "#a3be8c" }
    }
  ]
}
```

- `themes` (required): a non-empty list. One file MAY carry several
  themes, the faces of one family (Solarized Dark and Solarized Light,
  the four Catppuccin flavors).
- `format` (optional): the integer `1`. No other top-level field is
  allowed.

Each theme is an object with exactly these fields:

| Field | Required | Meaning |
|---|---|---|
| `id` | yes | Lowercase letters and digits in words joined by single hyphens, starting with a letter, at most 48 characters, unique within the file. |
| `name` | yes | What the picker shows, 1 to 40 characters. |
| `base` | yes | `dark` or `light`: the built-in theme this one is laid over (section 3). |
| `highContrast` | no | `true` draws the editor on its high contrast base, which outlines focused and hovered widgets. |
| `colors` | yes | The surface and state tokens (section 2.1). `bg`, `panel`, `text` and `accent` are required. |
| `syntax` | no | The editor's syntax colors (section 2.2). |
| `terminal` | no | The terminal's sixteen ANSI colors (section 2.3). |
| `fonts` | no | The interface's and the code's faces, and text smoothing (section 2.4). |
| `shape` | no | Square corners, hard shadows and controls in relief (section 2.5). |
| `text` | no | How the words of a place are written: face, weight, italic, size, color (section 2.6). |

Every color value MUST be a hex literal: `#rgb`, `#rgba`, `#rrggbb` or
`#rrggbbaa`. Nothing else is a color here: no `rgb()`, no names, no
`var()`, no `url()`. An unknown field or an unknown token is an error. A
file whose theme has an error loses THAT theme; its other themes load.

### 1.1 The id a setting stores

The application's `theme` setting stores `dark`, `light`, or a theme's
id qualified by its extension: `<extension id>/<theme id>`
(`solarized/light`). A theme whose id equals its extension's id is
stored as the extension id alone (`nord`), so a file of one theme reads
naturally. The ids `dark` and `light` are reserved for the built-in
themes, and `system` is reserved for following the operating system:
the setting's default, which shows the theme `theme.preferredDark`
names while the system prefers dark and the one `theme.preferredLight`
names while it prefers light (`dark` and `light` unless set), switching
the moment the system does.

## 2. The tokens

### 2.1 `colors`

| Token | What it paints |
|---|---|
| `bg` | The deepest surface: the editor, the result grid, the documents. |
| `panel` | The side bars, the tab strip, the toolbars, the menus. |
| `panel-2` | Inputs, buttons, hovered and pressed controls, grid headers. |
| `editor-gutter` | The editor's line number margin. |
| `border` | Every divider and control edge. |
| `text` | Body text everywhere. |
| `muted` | Secondary text: descriptions, counts, hints, line numbers. |
| `accent` | Focus, links, the active tab's mark, primary buttons, the cursor. |
| `accent-dim` | Selection: the selected row, the editor selection, the focused suggestion. Text sits on it and MUST stay readable. |
| `green` | Success, a live connection, an added line. |
| `red` | Failure, a broken connection, an error squiggle, a removed line. |
| `amber` | Warnings, an open transaction. |
| `violet` | Grid extension marks, and the default color of annotations and types. |
| `row-hover` | A hovered row in trees and grids; the editor's current line. |
| `grid-line` | The result grid's cell lines. |
| `grid-null` | NULL in the result grid. |
| `grid-hl` | The result grid's crosshair and highlighted row. |
| `find-match`, `find-match-hl` | The current find match and the other matches, wherever PlumeSQL marks what was searched for: the editor, the trees, a page's find, and (the other matches' color) the Search pane's results, the Console's filter and the result grid's. Usually translucent. |
| `float-border` | The edge of floating windows (find bars, filters), a step brighter than `border`. |
| `footer-bg`, `footer-text`, `footer-muted` | The status bar. |
| `footer-conn`, `footer-conn-hover` | The status bar's connection segment. |

A part of the window has tokens of its own, each inheriting another until a
theme names it (section 3), so a theme says only what it wants different:

| Part | Tokens, and what each inherits |
|---|---|
| The title bar | `titlebar-bg` (`panel`), `titlebar-text` (`text`), `titlebar-muted` (`muted`), `titlebar-border` (`border`) |
| The editor tabs | `tabs-bg` (a step off `panel`, section 3), `tabs-text` (`muted`), `tabs-hover` (`text` at 6%), `tabs-border` (`border`) |
| The active tab | `tab-active-bg` (`panel`), `tab-active-text` (`text`), `tab-active-border` (`border`) |
| The sidebars | `sidebar-bg` (`panel`), `sidebar-text` (`text`), `sidebar-muted` (`muted`), `sidebar-hover` (`row-hover`), `sidebar-selected` (`accent-dim`), `sidebar-border` (`border`) |
| The sidebars' tabs | `rail-bg` (`sidebar-bg`), `rail-text` (`muted`), `rail-border` (`border`) |
| The editor's toolbar | `toolbar-bg` (`panel`), `toolbar-text` (`text`), `toolbar-muted` (`muted`), `toolbar-border` (`border`) |
| The editor | `editor-bg` (`bg`), `editor-text` (`text`), `editor-line-number` (`muted`), `editor-line` (`row-hover`), `editor-selection` (`accent-dim`) |
| The result grid | `grid-bg` (`bg`), `grid-text` (`text`), `grid-header-bg` (`panel-2`), `grid-header-text` (`text`) |
| The bottom panel | `bottom-bg` (`panel`), `bottom-text` (`text`), `bottom-muted` (`muted`), `bottom-border` (`border`) |
| The menus | `menu-bg` (`panel`), `menu-text` (`text`), `menu-selected` (`accent-dim`), `menu-border` (`border`) |

A theme that names one of these needs PlumeSQL 0.31.0 or later: an older
release refuses the theme for its unknown color. An extension carrying one
MUST declare that release in its manifest (`"plumesql": ">=0.31.0"`), so an
older release never offers it.

### 2.2 `syntax`

`keyword`, `string`, `number`, `comment`, `operator`, `type`, `func` and
`annotation` (an extension's `@` annotations inside comments). Every
Monaco surface colors by them: SQL, the DDL viewer, JSON, the extension
editors.

### 2.3 `terminal`

`black`, `red`, `green`, `yellow`, `blue`, `magenta`, `cyan`, `white` and
their `bright` forms (`brightBlack` ... `brightWhite`). Each one left out
falls back to the palette (red to `red`, blue to `accent`, and so on).

### 2.4 `fonts`

| Field | Value | What it does |
|---|---|---|
| `ui` | a family name | The interface's face: the trees, the tabs, the menus, the pages, the result grids. |
| `code` | a family name | The code face: the editor, the terminal, code in a page. |
| `smoothing` | `true` or `false` | `false` draws text without antialiasing, the crisp edges a pixel face is drawn for. The platform decides whether it can (macOS can). `true` when absent. |

A family name is 1 to 64 characters of letters, digits, spaces, `.`, `_`
and `-`, beginning with a letter or a digit: a NAME, never a list, a URL
or a file. The face draws when the computer has the family or the
application carries it; any other leaves the base's face, so a theme
MUST still read in the base's faces. The application carries two pixel
faces, under the SIL Open Font License: **Departure Mono** (monospaced)
and **Pixelify Sans** (proportional). The user's own font settings stand
over the theme's: a face the user picked is never replaced by one a
theme names.

### 2.5 `shape`

| Field | Value | What it does |
|---|---|---|
| `corners` | `"rounded"` or `"square"` | `square` draws every corner of the window square, the editor's widgets included. `rounded` when absent. |
| `shadows` | `"soft"` or `"hard"` | `hard` gives the floating windows (menus, dialogs, the find bar, the suggestions) a hard shadow: an offset in a solid shade, no blur. `soft` when absent. |
| `bevels` | `"flat"` or `"raised"` | `raised` draws the controls in relief, the way a desktop of the nineties drew them: buttons, tabs, scroll bars, a grid's column headers, the menus and floating windows raised, inputs sunken, an active tab or a pressed button pressed in. The four edges come from the theme's `panel`: a highlight near white, a shadow a third of the way to black, an outer edge near black. Nothing moves or changes size. `flat` when absent. |

A theme that names `fonts` or `shape` needs PlumeSQL 0.28.0 or later,
and one that names `shape.bevels` needs 0.29.0 or later: an older
release refuses the theme for its unknown field. An extension carrying
one MUST declare that release in its manifest (`"plumesql": ">=0.28.0"`,
`">=0.29.0"` for `bevels`), so an older release never offers it.

### 2.6 `text`

How the words of a place are written, beside the colors that paint it.
`text` is an object whose keys name PLACES and whose values say what
the text there is like:

```json
"text": {
  "sidebar": { "weight": "medium" },
  "tree.comment": { "italic": false, "color": "#8b97a6", "size": -1 },
  "objects.tables": { "weight": "semibold" }
}
```

A place is one of three things, and nothing else can be named.

| Place | What it is |
|---|---|
| `titlebar`, `tabs`, `sidebar`, `toolbar`, `bottom`, `statusbar` | A PART of the window: its text, wherever an element inside sets none of its own. The code editor and the results grid are not parts here: their face and size are the user's own settings. |
| `tree.name`, `tree.comment`, `tree.stats`, `tree.count` | A PIECE of a row of a tree (the Objects tab, the Explorer, Connections): the row's name, the comment under an object's or a column's row, the statistics at the row's trailing edge, the count beside a folder or a group. |
| `objects.<kind>` | A KIND of node of the object tree, by the keys an icons file names kinds with (`objects.tables`, `objects.views`, `objects.functions` ...): the name of the kind's folder and of the objects in it. It wins over `tree.name`. |

| Field | Value | What it does |
|---|---|---|
| `family` | `"ui"` or `"code"` | Which of the window's two faces writes it: the interface's or the code's, the theme's own (section 2.4) or the user's. Never a third face. |
| `weight` | `"normal"`, `"medium"`, `"semibold"` or `"bold"` | The weight. |
| `italic` | `true` or `false` | Italic or upright (`false` sets a comment upright, which the app writes italic). |
| `size` | a whole number from -3 to 3 | Pixels added to the size the text has. The size itself stays the user's (Interface text size): a theme moves a place a step from it, never sets it. |
| `color` | `#rgb` or `#rrggbb` | The text's color, for a piece or a kind. A part takes none: its colors are its tokens in `colors` (section 2.1). |

An unknown place, an unknown field or a value outside the table is an
error, as everywhere in the file. There is no selector, no CSS and no
font file: a theme says words from these two tables. A theme that names
`text` needs PlumeSQL 0.35.0 or later, declared in its manifest
(`"plumesql": ">=0.35.0"`).

## 3. Completion: a dozen colors paint the whole window

A theme names what it cares about; the application derives the rest, in
the same proportions the built-in themes follow. With `mix(a, b, t)` for
CSS `color-mix(in srgb, a t, b)`:

| Token | When absent |
|---|---|
| `panel-2` | `mix(text, panel, 8%)` on a dark base, 5% on a light one |
| `editor-gutter` | `mix(text, bg, 2.5%)` |
| `border` | `mix(text, panel, 16%)` dark, 14% light |
| `muted` | `mix(text, bg, 62%)` |
| `accent-dim` | `mix(accent, bg, 32%)` dark, 24% light |
| `green`, `red`, `amber`, `violet` | the base theme's |
| `row-hover` | `mix(text, bg, 7%)` dark, 5% light |
| `grid-line` | `mix(text, bg, 45%)` dark, 30% light |
| `grid-null` | `mix(amber, text, 50%)` dark, `amber` light |
| `grid-hl` | `mix(accent, bg, 16%)` dark, 14% light |
| `find-match` | `mix(accent, bg, 50%)` at 75% opacity |
| `float-border` | `mix(text, panel, 30%)` dark, 32% light |
| `footer-bg` | `mix(accent, bg, 18%)` |
| `footer-text`, `footer-muted` | `text`, `mix(text, bg, 80%)` |
| `footer-conn`, `footer-conn-hover` | `green`, `mix(green, text, 82%)` |
| `tabs-bg` | `mix(panel, bg, 72%)` dark, `mix(panel, text, 94%)` light |
| `tabs-hover` | `text` at 6% opacity |
| Every other token of a part (section 2.1) | what it inherits |
| `syntax.keyword`, `func` | `accent` |
| `syntax.string`, `number`, `comment` | `green`, `amber`, `muted` |
| `syntax.operator`, `type`, `annotation` | `text`, `violet`, `violet` |

Two tokens are always derived, never named: the text color ON an
accent fill and ON a red fill (a primary button, a checked box, a
danger badge), white or near-black `#111418`, whichever reads better on
the fill; a light accent would swallow white text.

What a theme cannot name at all (the spacing, the sizes) stays its
base's, and so do the faces and the shape it does not name (section 2.4
and 2.5): the system's interface and code faces, rounded corners, soft
shadows. A theme's `text` SHOULD read at 4.5:1 or better on its
`bg` (WCAG AA); the validator warns under that, it does not refuse.

## 4. In the application

- **The window's color.** The `window.color` setting (a workspace's over
  the global one; the commands Workspace Color and Global Color) is one
  color the USER lays over whatever theme shows, on the title bar, the
  extensions toolbar under it, the strip of side tabs and the status bar: it replaces the values of
  `titlebar-*`, `rail-*` and `footer-*` with the color and an ink
  computed to read on it, and nothing else of the theme. It is not part of a theme file and a theme cannot
  set it; changing the theme keeps it.

- **Picking.** Select Color Theme (the cog menu, the command palette, its
  shortcut; VS Code's command) lists Dark and Light and every installed
  theme, light themes first, then dark, each with its extension's name.
  The window repaints as the highlight moves; Enter keeps the theme,
  Escape puts the previous one back. A page's Preview still showing ends
  as the picker opens, so the highlight's preview is what the window
  shows and the theme marked current is the one in use; the theme that
  was previewed leads the list as a Use row. The Settings page lists the
  same themes under Appearance.
- **Applying.** The page keeps the base's `data-theme` (so everything
  written for "both themes" still holds) and lays the theme's tokens
  over it as custom properties on the document root; its faces go ahead
  of the system's lists there, and its shape and smoothing are attributes
  of the root the stylesheet answers. The editor, the
  terminal, the result grid, the trees and every floating window read
  the same tokens, so one switch repaints all of them.
- **Result views.** A view's `ctx.theme` stays the base (`'dark'` or
  `'light'`), so every view keeps working; `ctx.palette` hands it the
  active theme's colors by role (`background`, `surface`, `text`,
  `muted`, `border`, `accent`, `green`, `red`, `amber`, `violet` and the
  syntax colors), so a chart can paint in the theme.
- **Installing.** A theme extension installs and updates on one click,
  like a grid extension, and updates automatically when the
  `marketplace.autoUpdate` setting says so. An install opens the picker
  on the extension's themes at once, led by a Keep row for the theme
  showing, which holds the first highlight: nothing repaints until the
  highlight moves to one of the new themes, which previews it, and
  Enter on Keep or Escape keeps the window as it was. An install offers
  its themes; it never switches to one. Its page draws every theme it
  carries as a small window in its own colors, each with two buttons,
  the same on every page that draws themes (an Open VSX or a VS Code
  package's too): **Preview** paints the whole window in the theme for a
  look (never saved; the title bar says "Previewing <name>" with Use and
  Cancel beside it, in place of its middle controls, so the choice can be
  made wherever you went to look:
  it stays while you move between tabs, to see a script, a grid or the
  trees in the theme; its Use keeps the theme exactly like a card's Use,
  and Cancel, Escape, the card's Stop, opening Select Color Theme or
  quitting ends it), and **Use** switches the window to it, installing the
  extension first when it is not installed (that install opens no
  picker, and one that does not land changes nothing). The theme in use
  says "in use" instead of the buttons. The row's menu has Preview… too
  before an install, opening the page on its first theme. Installed, the
  row's button in the Extensions tab is Use, and its menu's Use Theme…,
  which open the picker narrowed to that extension's themes.
- **A missing theme.** When the setting names a theme nothing installed
  answers (the extension was removed, the settings file names something
  else), the window shows Dark and the Console says so once, with Select
  Color Theme as its button. Startup opens nothing for it.
- **Your own.** Save Current Appearance as Theme writes a theme
  extension into My Extensions holding the colors on screen (and the
  part colors, terminal colors, faces, shape and text of the theme
  showing, when it names any) and, in its
  file of pictures, the icons in use (the catalog specification,
  section 4.10), opens the colors' file and makes it the theme showing
  (the window looks the same). While the editor shows the file of the
  theme showing, the window follows the text as it is typed: a text
  without a problem is applied at once, one with a problem keeps the
  last good colors, and leaving the editor goes back to the saved file.
  The editor helps with the file: a swatch and the color picker on
  every hex value, completions of what a place may still hold (the
  document's fields, a theme's fields with `base` as a choice, the
  tokens a group lacks), what each field and token is on hover, and
  the places and fields of `text` included, and
  the file checked as it is written by the parser the app loads it
  with: each problem is marked on the place it names (an unknown token
  on its key, a missing required color on its group, a low contrast as
  a warning), the reason on hover. The pictures' file gets the same
  help (the catalog specification, section 4.10). Every hover in either
  file ends with a Reference link to its entry in the Theme Reference,
  a tab that lists everything the two files may say, generated from the
  registries the parsers read (the command palette, the Help menu, and
  the row menu and the page of a theme of the user's own).
  Prepare to Publish checks it with the same parser the application
  loads it with.
- **The Appearance tab's Theme Editor.** A sample of the window to select in, what is selected
  in the Properties tab: with nothing selected the general tokens above, one row
  each; with a part selected its own tokens, each saying what it inherits, with a
  way back to inheriting, and the editor's code colors under the editor. A theme
  that then names a part's token declares the release it needs in its manifest.
  A change paints the whole window at once through the same tokens and
  saves nothing, a draft held in memory; a picker's highlight and a page's
  Preview show over it, and picking a theme, Discard or closing the tab
  lets it go. Save as New Theme writes a theme extension into My Extensions
  holding every color on screen and the faces and shape of the theme it
  started from, and switches to it. On a theme of the user's own, Save to
  writes `colors` and `syntax` back into its entry and leaves the rest of
  the file as it was, the tokens then all named; Open Its File is the road
  to what has no row, the terminal's colors, the faces and the shape.

## 5. Importing a VS Code theme

Import VS Code Theme reads a VS Code color theme, as its `.json` file or
as the `.vsix` package it ships in, and writes a theme extension of the
user's with every theme the package contributes. VS Code themes are data
too, so nothing of VS Code runs. The source of a `.vsix` is the user's
choice; Open VSX (open-vsx.org) serves them openly. The Visual Studio
Marketplace's terms limit its use to Microsoft's products, so PlumeSQL
never fetches from it.

The conversion reads the workbench colors that mean the same thing and
leaves the rest to section 3:

| PlumeSQL | VS Code (the first present wins) |
|---|---|
| `bg` | `editor.background` |
| `panel` | `sideBar.background`, `activityBar.background`, `editorGroupHeader.tabsBackground`, `panel.background` |
| `panel-2` | `input.background`, `dropdown.background`, `editorWidget.background` |
| `editor-gutter` | `editorGutter.background` |
| `border` | the first NEUTRAL one (chroma under 22%) of `sideBar.border`, `editorGroup.border`, `panel.border`, `tab.border`, `editorGroupHeader.tabsBorder`, `input.border`, `contrastBorder`: it draws every divider, so an accent a theme puts on one edge stays out |
| `text` | `editor.foreground`, `foreground` |
| `muted` | `descriptionForeground`, `editorLineNumber.foreground`, `tab.inactiveForeground` |
| `accent` | the first of `textLink.foreground`, `focusBorder`, `button.background`, `activityBarBadge.background`, `progressBar.background`, `editorCursor.foreground` that reads at 2.6:1 on `bg` |
| `accent-dim` | `list.activeSelectionBackground`, `editor.selectionBackground` (dropped when `text` would read under 3:1 on it) |
| `green` | `terminal.ansiGreen`, `gitDecoration.addedResourceForeground` |
| `red` | `errorForeground`, `editorError.foreground`, `terminal.ansiRed` |
| `amber` | `editorWarning.foreground`, `terminal.ansiYellow` |
| `violet` | `terminal.ansiMagenta` |
| `row-hover` | `list.hoverBackground` |
| `find-match`, `find-match-hl` | `editor.findMatchBackground`, `editor.findMatchHighlightBackground` |
| `float-border` | `editorWidget.border`, `widget.border` |
| `terminal.*` | `terminal.ansi*` |

A translucent color is laid over `bg` for every token that must be a
solid surface. The syntax colors come from the TextMate `tokenColors`:
for each token, a list of scopes is tried in order, and the LAST rule
naming the scope exactly wins, then the last naming a narrower scope of
the same family (`keyword.control` for `keyword`):

| Token | Scopes |
|---|---|
| `keyword` | `keyword.other.DML.sql`, `keyword.other.sql`, `keyword`, `storage.modifier`, `storage` |
| `string` | `string.quoted.single.sql`, `string.quoted`, `string` |
| `number` | `constant.numeric`, `constant.language`, `constant` |
| `comment` | `comment.line`, `comment`, `punctuation.definition.comment` |
| `operator` | `keyword.operator`, `punctuation.separator`, `punctuation` |
| `type` | `storage.type`, `support.type`, `entity.name.type`, `support.class` |
| `func` | `entity.name.function`, `support.function`, `meta.function-call` |
| `annotation` | `storage.type.annotation`, `meta.decorator`, `entity.name.decorator`, `variable.parameter`, `entity.other.attribute-name` |

The base is the package's `uiTheme` (`vs` and `hc-light` light, `vs-dark`
and `hc-black` dark, the `hc-` ones high contrast), else the theme's own
`type`, else the lightness of its background. A theme that `include`s
another (inside the package) is read with the included one underneath.
The import is a reading, not a promise: the file it writes is there to
adjust, and redistributing an imported theme is for its license to say.

The picker's **Search Open VSX…** row finds theme packages in the open
registry on request, shows each package's license before its download
and imports the downloaded package the same way.

