---
title: "Settings: Appearance"
description: "Every Appearance setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Appearance

41 settings, under **Settings > Appearance** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

## Window

### Theme {#theme}

`theme`

The colors of the whole app: `system`, `dark`, `light`, or the id of a theme from a theme extension, such as `nord` or `solarized/light`.

- **Default:** `system`
- **Values:**
  - `system`: Follows your computer's dark or light mode as it changes, showing the Preferred dark theme or the Preferred light theme.
  - `dark`: The built-in dark theme.
  - `light`: The built-in light theme.
- **Scope:** global only
- **Since:** 0.17.0

An id with no installed theme behind it shows `dark`. The Color Theme picker (Themes in the app menu, or the command palette) previews each installed theme as you move through the list.

### Preferred dark theme {#theme-preferreddark}

`theme.preferredDark`

The theme `system` shows while the system is dark: `dark` or the id of an installed dark theme (VS Code's workbench.preferredDarkColorTheme).

- **Default:** `dark`
- **Scope:** global only
- **Since:** 0.22.0

### Preferred light theme {#theme-preferredlight}

`theme.preferredLight`

The theme `system` shows while the system is light: `light` or the id of an installed light theme (VS Code's workbench.preferredLightColorTheme).

- **Default:** `light`
- **Scope:** global only
- **Since:** 0.22.0

### File icon theme {#files-icontheme}

`files.iconTheme`

The icons for files and folders in the Explorer, the editor tabs and Search. Empty keeps PlumeSQL's own letter marks (SQL, JSON, ENV); `ext:` and an id is an icon theme extension you installed that draws files, any other value the id of a file icon theme you imported.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.22.0

The File Icon Theme picker (Themes in the app menu, or the command palette) lists your imported themes, previews each one in the Explorer and imports new ones from VS Code or a `.vsix` file.

### Product icon theme {#window-producticontheme}

`window.productIconTheme`

The icons of the object kinds (tables, views, functions ...) in the Objects tab, the Object filter window, the Outline and a DDL viewer's header, drawn by an icon theme from the Marketplace or a VS Code product icon theme. Empty keeps PlumeSQL's own; `ext:` and an id is an icon theme extension you installed, any other value the id of a product icon theme you imported. A kind the theme draws no icon for keeps PlumeSQL's.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.35.0

The Product Icon Theme picker (Themes in the app menu, or the command palette) lists your installed themes, previews each one in the Objects tab, browses the icon themes of the Marketplace and imports new ones from Open VSX or a `.vsix` file.

### Window color {#window-color}

`window.color`

One color for the bars that frame the window: the title bar with the extensions toolbar under it, the strip of side tabs and the status bar. Set for a workspace, it tells that window apart from the others; set globally, it colors every window that has no color of its own.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.35.0

The color lies over the theme you use and stays when you change it; the words on the bars turn light or dark to read on it. Empty is no color: the bars are the theme's.

### Window logo {#window-logo}

`window.logo`

A picture at the left end of the title bar. Set for a workspace, it marks that window; set globally, every window that has no logo of its own.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.35.0

Chosen from the icon gallery, the one a connection's icon comes from, or taken from a file there: an application icon (`.ico`, `.icns`) or an image. A file's picture is copied into the setting, so the file itself is not needed afterwards. Empty is no logo.

### Title bar buttons {#window-titlebuttons}

`window.titleButtons`

Which buttons stand in the title bar. Easiest to change on the title bar itself: right-click it and check or uncheck a button. Written as a semicolon-separated list of these ids:

- **Default:** `environment;discord;highlighter;properties;sidebar-left;sidebar-right;layout;zenmode;zen;terminal;log;ai;mcp;activity`
- **Values:**
  - `environment`: At the title bar's left end, the active tab's connection: its icon and name, the group it is in ("shop in Production"), its color when it has one (its own or its group's) and its transaction state. A click switches the tab's connection.
  - `discord`: Join Us on Discord: PlumeSQL's community, opened in your browser (plumesql.com/discord). Help and the command palette have it too.
  - `highlighter`: Open or close the Highlighter window: five pens and an eraser. A pen pressed is taken in hand, and what you select next (in a documentation page, a Markdown document or a file's code) is marked. The eraser removes the highlight you click. The Explorer's Highlights lists what was marked.
  - `zoom`: Zoom Out and Zoom In, in the desktop app. Not in the title bar by default: the shortcuts and the app menu have them. While the window is not at 100%, the percentage stands here either way, and a click on it resets the zoom.
  - `properties`: Open or close the Properties side tab.
  - `sidebar-left`: Show or hide the left sidebar, as in VS Code.
  - `panel`: Show or hide the bottom panel, as in VS Code, whatever it holds, as it was. Not in the title bar by default: it stands at the status bar's right end until the title bar takes it.
  - `sidebar-right`: Show or hide the right sidebar, as in VS Code.
  - `layout`: The Layout menu, VS Code's Customize Layout: the arrangements of the side tabs, the postures and the reset.
  - `zen`: Hide Sidebars and Panel: both sidebars and the bottom panel hidden in one click, and back as they were in the next.
  - `zenmode`: Zen Mode, VS Code's: the file alone, without the bars, the tabs and the panels. Escape twice or the shortcut again leaves it.
  - `terminal`: Open or close the Terminal in the bottom panel, as the status bar's button does.
  - `log`: Open or close the Console, with the status bar button's error count and its dot for anything new.
  - `ai`: AI Tool: shows and hides the view of the AI tool you set up, such as Claude Code; with none set up, opens the AI page to set one up.
  - `mcp`: The MCP server, standing only while it runs: a ring for each tool call an AI tool makes, its address and what it offers in the tooltip, the AI page on a click.
  - `activity`: The activity dot, beating while anything runs in the background, as the status bar's does.
- **Scope:** global only
- **Since:** 0.31.0

Every button but the bottom panel's stands by default. The Connection Environment stands at the title bar's left end while the active tab has a connection. The others stand together at the title bar's right end, as VS Code's layout controls do, in the title bar's order whatever the order of the list: Join Us on Discord with a thin line after it, Properties, the left sidebar, the bottom panel, the right sidebar and the Layout menu, then Zen Mode with a thin line after it, Hide Sidebars and Panel, Terminal, Console, AI Tool, then after a thin line the MCP server (only while it runs) and the activity dot last, as the status bar ends. They stay in Zen Mode, the mouse's way to the sidebars there. A sidebar's button shows only while that sidebar holds tabs, the bottom panel's only while it holds a view, the Terminal's only where PlumeSQL has a terminal. Left out of the title bar, the bottom panel's, the Terminal's, the Console's, the MCP server's and the activity dot stand at the status bar's right end instead, so each is in exactly one place. Each of them also has a shortcut or a command palette entry; Join Us on Discord, a link and no toggle, stands nowhere else when left out, and stays in Help and the command palette. AI Tool, left out, stays in the command palette; it stands only where PlumeSQL has a terminal and while AI features are on. An empty list leaves the title bar to the workspace's name.

### Connection in the title {#window-titleconnection}

`window.titleConnection`

Whether the title bar's centre, the workspace's name, also names the active tab's connection: `webshop @ shop`, or with its group `webshop @ shop in Production`.

- **Default:** `off`
- **Values:**
  - `off`: The workspace's name alone.
  - `connection`: The workspace, then the active tab's connection: webshop @ shop.
  - `group`: The workspace, the connection and its group when it has one: webshop @ shop in Production.
- **Scope:** global only
- **Since:** 0.35.0

The title bar's left end names the same connection, in its color and with its transaction state (Connection Environment in the title bar's right-click menu); with the connection in the centre, that one can be hidden there.

### Extensions toolbar {#window-extensionstoolbar}

`window.extensionsToolbar`

A row under the title bar holding the extensions' buttons: every query and command extension whose `@toolbar` line puts it anywhere but the editor toolbar or a result's header, and the active object's own extensions. It shows only while it has a button.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.31.0

Also View, Toggle Extensions Toolbar, and the command palette. Drag a button along it to move it; its right-click menu has Move Left and Right, separators on either hand, Align Left and Right, Pin to (the editor toolbar, a result's header) and Unpin. A right-click on the toolbar itself lists its buttons, each to hide, and Show Labels.

### Extensions toolbar labels {#window-extensionstoolbarlabels}

`window.extensionsToolbarLabels`

Whether the extensions toolbar's buttons show their names beside their icons. When off, each is its icon alone, its name in the tooltip.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.31.0

Also Show Labels in the toolbar's right-click menu.

### Extensions toolbar layout {#window-extensionstoolbarlayout}

`window.extensionsToolbarLayout`

How the extensions toolbar's buttons stand: their files in order, separated by semicolons, `|` a separator between two buttons and `>` where the right side begins, aligned to the toolbar's right end. A button not in the list joins the left side's end. Easiest to change on the toolbar: drag a button, or right-click it for Move Left and Right, Align Left and Right and the separators.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.31.0

### Description length in trees {#tree-descriptionlength}

`tree.descriptionLength`

How many characters of a description show under a tree row before it is cut off with an ellipsis. It applies to connection descriptions in Connections, object comments in the Objects tree and file descriptions in the Explorer.

- **Default:** `160`
- **Scope:** global or workspace
- **Since:** 0.21.0

Between 40 and 1000. The text wraps and keeps its own line breaks, and the row's tooltip shows all of it.

### Tooltip delay (ms) {#ui-tooltipdelay}

`ui.tooltipDelay`

How long the pointer rests on a control before its tooltip appears, in milliseconds.

- **Default:** `180`
- **Scope:** global only
- **Since:** 0.20.0

## Sidebar

### Sidebar position {#sidebar-position}

`sidebar.position`

The side where sidebar tabs go unless their own side setting picks one. With the default side settings this places the Explorer, Search, Extensions and Documentation tabs; Connections, Objects and Properties stay on the right.

- **Default:** `left`
- **Values:** `left`, `right`
- **Scope:** global or workspace
- **Since:** 0.21.0

To move a single tab, right-click it and choose Move to Right Sidebar (or Left). The Layout menu's arrangements (Everything Left, Everything Right, Split) also set this, for the workspace.

### Connections tab location {#sidebar-sideconnections}

`sidebar.sideConnections`

Which sidebar holds the Connections tab, or the bottom panel. Out of the box Connections, Objects and Properties share the right sidebar, and the other tabs follow Sidebar position.

- **Default:** `right`
- **Values:**
  - `default`: The side set in Sidebar position.
  - `left`: The left sidebar.
  - `right`: The right sidebar.
  - `panel`: The bottom panel, a tab beside the Terminal and the Console.
- **Scope:** global or workspace
- **Since:** 0.21.0

Right-click the tab and choose Move to Left Sidebar, Move to Right Sidebar or Move to Panel to change it for the workspace. Reset Layout puts it back.

### Objects tab location {#sidebar-sideschema}

`sidebar.sideSchema`

Which sidebar holds the Objects tab, or the bottom panel. Out of the box Connections, Objects and Properties share the right sidebar, and the other tabs follow Sidebar position.

- **Default:** `right`
- **Values:**
  - `default`: The side set in Sidebar position.
  - `left`: The left sidebar.
  - `right`: The right sidebar.
  - `panel`: The bottom panel, a tab beside the Terminal and the Console.
- **Scope:** global or workspace
- **Since:** 0.21.0

Right-click the tab and choose Move to Left Sidebar, Move to Right Sidebar or Move to Panel to change it for the workspace. Reset Layout puts it back.

### Explorer tab location {#sidebar-sidefiles}

`sidebar.sideFiles`

Which sidebar holds the Explorer tab, or the bottom panel.

- **Default:** `default`
- **Values:**
  - `default`: The side set in Sidebar position.
  - `left`: The left sidebar.
  - `right`: The right sidebar.
  - `panel`: The bottom panel, a tab beside the Terminal and the Console.
- **Scope:** global or workspace
- **Since:** 0.21.0

Right-click the tab and choose Move to Left Sidebar, Move to Right Sidebar or Move to Panel to change it for the workspace. Reset Layout puts it back.

### Documentation tab location {#sidebar-sidedocs}

`sidebar.sideDocs`

Which sidebar holds the Documentation tab, or the bottom panel.

- **Default:** `default`
- **Values:**
  - `default`: The side set in Sidebar position.
  - `left`: The left sidebar.
  - `right`: The right sidebar.
  - `panel`: The bottom panel, a tab beside the Terminal and the Console.
- **Scope:** global or workspace
- **Since:** 0.36.0

Right-click the tab and choose Move to Left Sidebar, Move to Right Sidebar or Move to Panel to change it for the workspace. Reset Layout puts it back.

### Search tab location {#sidebar-sidesearch}

`sidebar.sideSearch`

Which sidebar holds the Search tab, or the bottom panel.

- **Default:** `default`
- **Values:**
  - `default`: The side set in Sidebar position.
  - `left`: The left sidebar.
  - `right`: The right sidebar.
  - `panel`: The bottom panel, a tab beside the Terminal and the Console.
- **Scope:** global or workspace
- **Since:** 0.21.0

Right-click the tab and choose Move to Left Sidebar, Move to Right Sidebar or Move to Panel to change it for the workspace. Reset Layout puts it back.

### Properties tab location {#sidebar-sideoutline}

`sidebar.sideOutline`

Which sidebar holds the Properties tab, or the bottom panel. Out of the box Connections, Objects and Properties share the right sidebar, and the other tabs follow Sidebar position.

- **Default:** `right`
- **Values:**
  - `default`: The side set in Sidebar position.
  - `left`: The left sidebar.
  - `right`: The right sidebar.
  - `panel`: The bottom panel, a tab beside the Terminal and the Console.
- **Scope:** global or workspace
- **Since:** 0.21.0

Right-click the tab and choose Move to Left Sidebar, Move to Right Sidebar or Move to Panel to change it for the workspace. Reset Layout puts it back.

### Extensions tab location {#sidebar-sideextensions}

`sidebar.sideExtensions`

Which sidebar holds the Extensions tab, or the bottom panel.

- **Default:** `default`
- **Values:**
  - `default`: The side set in Sidebar position.
  - `left`: The left sidebar.
  - `right`: The right sidebar.
  - `panel`: The bottom panel, a tab beside the Terminal and the Console.
- **Scope:** global or workspace
- **Since:** 0.22.0

Right-click the tab and choose Move to Left Sidebar, Move to Right Sidebar or Move to Panel to change it for the workspace. Reset Layout puts it back.

### AI tool location {#sidebar-sideai}

`sidebar.sideAi`

Where the view of the AI tool you set up, such as Claude Code, stands: a sidebar, the bottom panel, or a tab of the editor.

- **Default:** `right`
- **Values:**
  - `right`: The right sidebar.
  - `left`: The left sidebar.
  - `panel`: The bottom panel, a tab beside the Terminal and the Console.
  - `editor`: A tab of the editor.
- **Scope:** global or workspace
- **Since:** 0.37.0

It stands once a tool is set up on the AI page. A sidebar narrower than the tool needs is widened while it runs there.

### Terminal location {#sidebar-sideterminal}

`sidebar.sideTerminal`

Where the Terminal shows: the bottom panel, or a sidebar.

- **Default:** `panel`
- **Values:**
  - `panel`: The bottom panel.
  - `left`: The left sidebar.
  - `right`: The right sidebar.
- **Scope:** global or workspace
- **Since:** 0.34.0

Right-click its tab and choose Move to Left Sidebar, Move to Right Sidebar or Move to Panel to change it for the workspace. One terminal goes to the editor with Move to Editor Area. Reset Layout puts it back.

### Console location {#sidebar-sidelog}

`sidebar.sideLog`

Where the Console shows: the bottom panel, or a sidebar.

- **Default:** `panel`
- **Values:**
  - `panel`: The bottom panel.
  - `left`: The left sidebar.
  - `right`: The right sidebar.
- **Scope:** global or workspace
- **Since:** 0.34.0

Right-click its tab and choose Move to Left Sidebar, Move to Right Sidebar, Move to Panel or Move to Editor Area. As a tab of the editor it never opens itself: an error shows a corner card or pulses the Console button, as Console on error says. Reset Layout puts it back.

### View locations {#sidebar-sideviews}

`sidebar.sideViews`

Where each of your own views (extension, file and object views) is: the left sidebar, the right sidebar or the bottom panel. A view not listed stands beside the view of its kind: Extensions, the Explorer or Objects.

- **Default:** `{}`
- **Scope:** global or workspace
- **Since:** 0.34.0

Keyed by each view's id, which never changes when the view is renamed. Right-click a view's tab and choose Move to Left Sidebar, Move to Right Sidebar or Move to Panel to change it for the workspace. Reset Layout clears it.

### Reveal the active tab in the sidebar {#sidebar-revealactivetab}

`sidebar.revealActiveTab`

When you switch editor tabs, the sidebar scrolls to that tab's row and highlights it, expanding folders and groups on the way. Off leaves the trees as you arranged them.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

The row is the tab's file or script in the Explorer, its object in the Objects tab, the connection the tab uses or edits, or its extension in Extensions. An extension's tab reveals its source file only while it shows the source. While it shows a result, use Reveal in Explorer in the result's header. Picking a discovered connection also highlights the file it comes from, when the Explorer is showing. Also in the sidebar tabs' right-click menu.

### Show Objects when a tab connects {#sidebar-objectsonconnect}

`sidebar.objectsOnConnect`

After you pick a connection for a tab, the sidebar showing Connections switches to Objects, so you see what you just connected to.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Only when Objects is in that same sidebar. Focus does not move and a collapsed sidebar stays collapsed. Also in the sidebar tabs' right-click menu.

### Connections tab {#sidebar-connections}

`sidebar.connections`

Show the Connections tab in the sidebar. You can also toggle it for the workspace by right-clicking the sidebar tabs.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.20.0

### Properties tab {#sidebar-outline}

`sidebar.outline`

Shows the Properties tab in the sidebar: what the active tab is about, what is selected on the Appearance tab, and on a script its Outline, the statements and comment headers one row each to jump between them.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Also switched in the sidebar tabs' right-click menu, for the workspace.

### Extensions tab {#sidebar-extensions}

`sidebar.extensions`

Shows the Extensions tab in the sidebar: the Extensions Marketplace, with your installed extensions, the ones suggested for your databases and the rest of the catalog.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.22.0

Also switched in the sidebar tabs' right-click menu, for the workspace.

### Objects tab {#sidebar-schema}

`sidebar.schema`

Shows the Objects tab in the sidebar.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Also switched in the sidebar tabs' right-click menu, for the workspace. With every tab turned off, Objects shows anyway, so the sidebar is never empty.

### Search tab {#sidebar-search}

`sidebar.search`

Shows the Search tab in the sidebar: search and replace across workspace files, scripts and a connection's DDL snapshot.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Also switched in the sidebar tabs' right-click menu, for the workspace.

### Documentation tab {#sidebar-docs}

`sidebar.docs`

Shows the Documentation tab in the sidebar: PostgreSQL's documentation, its contents, search, pinned pages and the pages read.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.36.0

Also switched in the sidebar tabs' right-click menu, for the workspace.

### Explorer tab {#sidebar-files}

`sidebar.files`

Show the Explorer tab in the sidebar (it needs an open workspace). You can also toggle it for the workspace by right-clicking the sidebar tabs.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.20.0

### Sidebar tab labels {#sidebar-tablabels}

`sidebar.tabLabels`

Shows each sidebar tab's name next to its icon. Off leaves a narrow strip of icons, and each tab's tooltip still gives its name and shortcut.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

Also in the sidebar tabs' right-click menu (Tab labels), for the workspace. One tab can differ: `sidebar.tabLooks`.

### Looks of single tabs {#sidebar-tablooks}

`sidebar.tabLooks`

How a single tab of a sidebar or of the bottom panel looks: its name shown or its icon alone, and its icon and the icon's color. A tab not listed looks as it does out of the box, its name following Sidebar tab labels.

- **Default:** `{}`
- **Scope:** global or workspace
- **Since:** 0.37.0

Right-click a tab and open the entry with its name (Explorer Tab) to choose them. In settings.json an entry reads `{"files": {"label": "off", "icon": "l:folder-open", "color": "blue"}}`. The tabs are `connections`, `schema` (Objects), `files` (Explorer), `extensions`, `search`, `docs`, `outline` (Properties), `terminal`, `log` (Console) and `ai`. `label` is `on` or `off`; an icon is a name of the gallery (`rocket`, `l:cat`) or `e:` and an emoji; a color is one of yellow, green, blue, red, violet and gray, each a color of the theme. The workspace's label, icon and color are each nearer than the global ones.

### Sidebar tab size {#sidebar-tabsize}

`sidebar.tabSize`

The size of the tabs in the sidebar strip.

- **Default:** `small`
- **Values:**
  - `small`: Compact tabs.
  - `large`: Bigger icons and more padding, for high resolution screens.
- **Scope:** global or workspace
- **Since:** 0.21.0

Only the strip changes; the icons in the panel headers keep their size. Also in the sidebar tabs' right-click menu (Large tabs), for the workspace.

## Tabs

### Editor tab layout {#tabs-layout}

`tabs.layout`

How the editor tabs are arranged around the editor.

- **Default:** `wrap`
- **Values:**
  - `scroll`: One row. When the tabs do not fit, it scrolls, with arrow buttons.
  - `wrap`: As many rows as the tabs need, as in Visual Studio.
  - `vertical-left`: A column of tabs on the left of the editor.
  - `vertical-right`: A column of tabs on the right of the editor.
- **Scope:** global or workspace
- **Since:** 0.21.0

Also in the menu of the ⋯ button at the end of the editor tabs (the same one a right click on the empty space beside them opens), and in the command palette (Tab layout), for the workspace.

### Preview tabs {#tabs-preview}

`tabs.preview`

Opens items in a preview tab first, as in VS Code: an italic tab that the next item you open replaces, so browsing does not pile up tabs. Off opens everything in a regular tab.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.21.0

A preview tab becomes a regular one when you edit it, run it, double-click it or open it again, and once it connects to a database. Also in the menu of the ⋯ button at the end of the editor tabs (Preview Tabs), for the workspace.

### Editor tab size {#tabs-size}

`tabs.size`

The size of the editor tabs, in every layout.

- **Default:** `large`
- **Values:**
  - `large`: The regular tabs.
  - `small`: Compact tabs, with smaller rows and text.
- **Scope:** global or workspace
- **Since:** 0.21.0

Also in the menu of the ⋯ button at the end of the editor tabs, or a right click on the empty space beside them (Small Tabs), and in the command palette (Tab size), for the workspace.
