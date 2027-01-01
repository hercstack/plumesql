---
title: Settings reference
description: "Every setting of PlumeSQL: key, default, values and what it does."
---

# Settings reference

Every setting of PlumeSQL, in the words of the app's own Settings page. Open it with `Ctrl+,` (`Cmd+,` on macOS), or write the keys into a `settings.json`:

```json
{
  "editor.wordWrap": "on",
  "connection.confirmCommit": "on"
}
```

Scopes, files and which one wins are in [Settings and keyboard](/guide/settings-and-keyboard). Shortcuts are settings too and have [a page of their own](/reference/shortcuts).

## Scripts

### [Editor](/reference/settings/editor)

| Setting | What it is |
|---|---|
| [`run.keybinding`](/reference/settings/editor#run-keybinding) | Run keybinding |
| [`run.wholeScript`](/reference/settings/editor#run-wholescript) | Run without a selection |
| [`run.parameters`](/reference/settings/editor#run-parameters) | Run parameters |
| [`run.markers`](/reference/settings/editor#run-markers) | Run messages in the editor |
| [`editor.jsonIndent`](/reference/settings/editor#editor-jsonindent) | JSON format indent |
| [`editor.fontSize`](/reference/settings/editor#editor-fontsize) | Editor font size |
| [`editor.fontFamily`](/reference/settings/editor#editor-fontfamily) | Editor font family |
| [`editor.fontLigatures`](/reference/settings/editor#editor-fontligatures) | Editor font ligatures |
| [`editor.lineHeight`](/reference/settings/editor#editor-lineheight) | Editor line height |
| [`editor.tabSize`](/reference/settings/editor#editor-tabsize) | Editor tab size |
| [`editor.indentUsing`](/reference/settings/editor#editor-indentusing) | Editor indentation |
| [`editor.renderWhitespace`](/reference/settings/editor#editor-renderwhitespace) | Editor whitespace rendering |
| [`editor.wordWrap`](/reference/settings/editor#editor-wordwrap) | Editor word wrap |
| [`editor.lineNumbers`](/reference/settings/editor#editor-linenumbers) | Editor line numbers |
| [`editor.minimap`](/reference/settings/editor#editor-minimap) | Editor minimap |
| [`editor.smoothScrolling`](/reference/settings/editor#editor-smoothscrolling) | Editor smooth scrolling |
| [`editor.stickyScroll`](/reference/settings/editor#editor-stickyscroll) | Editor sticky scroll |
| [`editor.renderLineHighlight`](/reference/settings/editor#editor-renderlinehighlight) | Editor current line highlight |
| [`editor.occurrencesHighlight`](/reference/settings/editor#editor-occurrenceshighlight) | Editor occurrences highlight |
| [`editor.bracketPairColorization`](/reference/settings/editor#editor-bracketpaircolorization) | Editor bracket pair colors |
| [`editor.indentGuides`](/reference/settings/editor#editor-indentguides) | Editor indent guides |
| [`editor.cursorStyle`](/reference/settings/editor#editor-cursorstyle) | Editor cursor style |
| [`editor.cursorBlinking`](/reference/settings/editor#editor-cursorblinking) | Editor cursor blinking |
| [`editor.largeScriptSize`](/reference/settings/editor#editor-largescriptsize) | Large script threshold |
| [`editor.largeScriptPauses`](/reference/settings/editor#editor-largescriptpauses) | Paused services |
| [`compare.layout`](/reference/settings/editor#compare-layout) | Comparison layout |
| [`compare.collapseUnchanged`](/reference/settings/editor#compare-collapseunchanged) | Collapse unchanged lines |
| [`compare.ignoreWhitespace`](/reference/settings/editor#compare-ignorewhitespace) | Ignore whitespace at line ends |

### [Assistance](/reference/settings/assistance)

| Setting | What it is |
|---|---|
| [`editor.typeOperators`](/reference/settings/assistance#editor-typeoperators) | Editor JSON, array and range operators |
| [`editor.jsonStrings`](/reference/settings/assistance#editor-jsonstrings) | Editor JSON in strings |
| [`editor.datePicker`](/reference/settings/assistance#editor-datepicker) | Editor date picker |
| [`editor.enumValues`](/reference/settings/assistance#editor-enumvalues) | Editor enum values |
| [`editor.keyPicker`](/reference/settings/assistance#editor-keypicker) | Editor pick from a key's table |
| [`editor.fromFirst`](/reference/settings/assistance#editor-fromfirst) | FROM-first queries |
| [`editor.snippets`](/reference/settings/assistance#editor-snippets) | Snippets |
| [`editor.snippetSuggestions`](/reference/settings/assistance#editor-snippetsuggestions) | Snippets in the completion list |
| [`editor.hover`](/reference/settings/assistance#editor-hover) | Editor hovers (all kinds) |
| [`editor.hoverDelay`](/reference/settings/assistance#editor-hoverdelay) | Editor hover delay |
| [`editor.hoverObject`](/reference/settings/assistance#editor-hoverobject) | Object hover (from the dictionary) |
| [`editor.hoverReference`](/reference/settings/assistance#editor-hoverreference) | Keyword and operator hover (PostgreSQL docs) |
| [`editor.hoverHiddenCommands`](/reference/settings/assistance#editor-hoverhiddencommands) | Keyword and operator hovers left out |
| [`editor.hoverHiddenObjectKinds`](/reference/settings/assistance#editor-hoverhiddenobjectkinds) | Object hovers left out by kind |
| [`window.linkPreview`](/reference/settings/assistance#window-linkpreview) | Link preview in the documentation |
| [`editor.inlayHints`](/reference/settings/assistance#editor-inlayhints) | Inlay hints |
| [`editor.inlayMaximumLength`](/reference/settings/assistance#editor-inlaymaximumlength) | Inlay hints maximum length |
| [`editor.inlayParameterNames`](/reference/settings/assistance#editor-inlayparameternames) | Parameter name hints |
| [`editor.inlayColumnTypes`](/reference/settings/assistance#editor-inlaycolumntypes) | Column type hints |
| [`editor.inlayFormulaParameters`](/reference/settings/assistance#editor-inlayformulaparameters) | Formula parameter hints |
| [`editor.inlayReturnTypes`](/reference/settings/assistance#editor-inlayreturntypes) | Return type hints |

### [Toolbar and Lenses](/reference/settings/toolbar-and-lenses)

| Setting | What it is |
|---|---|
| [`editor.statementMarks`](/reference/settings/toolbar-and-lenses#editor-statementmarks) | Statement marks (what a command changes) |
| [`editor.statementLensShow`](/reference/settings/toolbar-and-lenses#editor-statementlensshow) | Statement lens |
| [`editor.fileLensShow`](/reference/settings/toolbar-and-lenses#editor-filelensshow) | File lens |
| [`editor.statementLens`](/reference/settings/toolbar-and-lenses#editor-statementlens) | Statement lens commands |
| [`editor.selectionLens`](/reference/settings/toolbar-and-lenses#editor-selectionlens) | Selection lens commands |
| [`editor.lensHiddenExtensions`](/reference/settings/toolbar-and-lenses#editor-lenshiddenextensions) | Extensions left out of the lens |
| [`editor.statementGutter`](/reference/settings/toolbar-and-lenses#editor-statementgutter) | Gutter buttons |
| [`editor.statementGutterShow`](/reference/settings/toolbar-and-lenses#editor-statementguttershow) | Gutter buttons show |
| [`editor.lightbulb`](/reference/settings/toolbar-and-lenses#editor-lightbulb) | Editor lightbulb |
| [`editor.toolbarButtons`](/reference/settings/toolbar-and-lenses#editor-toolbarbuttons) | Toolbar buttons |
| [`editor.toolbarLayout`](/reference/settings/toolbar-and-lenses#editor-toolbarlayout) | Toolbar group sides |
| [`editor.toolbarLargeButtons`](/reference/settings/toolbar-and-lenses#editor-toolbarlargebuttons) | Large toolbar buttons |
| [`editor.toolbarFloats`](/reference/settings/toolbar-and-lenses#editor-toolbarfloats) | Floating toolbar groups |
| [`editor.toolbarWrap`](/reference/settings/toolbar-and-lenses#editor-toolbarwrap) | Wrap toolbar on narrow widths |

### [Checks](/reference/settings/checks)

| Setting | What it is |
|---|---|
| [`editor.liveParse`](/reference/settings/checks#editor-liveparse) | Dynamic parser |
| [`parser.showIn`](/reference/settings/checks#parser-showin) | Dynamic parser findings show in |
| [`parser.debounce`](/reference/settings/checks#parser-debounce) | Check after a pause of (ms) |
| [`parser.checkUnconnected`](/reference/settings/checks#parser-checkunconnected) | Check tabs that have not connected |
| [`parser.notes`](/reference/settings/checks#parser-notes) | Notes for objects this script creates |
| [`parser.warnings`](/reference/settings/checks#parser-warnings) | Show parser warnings |
| [`parser.suggestions`](/reference/settings/checks#parser-suggestions) | Suggest existing names (Did You Mean) |
| [`parser.staticAnalysis`](/reference/settings/checks#parser-staticanalysis) | Static analysis |
| [`editor.flagMissingSemicolons`](/reference/settings/checks#editor-flagmissingsemicolons) | Flag missing semicolons |
| [`editor.flagSettings`](/reference/settings/checks#editor-flagsettings) | Flag configuration parameters |
| [`editor.flagUnintendedAliases`](/reference/settings/checks#editor-flagunintendedaliases) | Flag aliases that read like a missing comma |
| [`editor.flagNullTraps`](/reference/settings/checks#editor-flagnulltraps) | Comparisons NULL defeats |
| [`editor.flagJsonUpdates`](/reference/settings/checks#editor-flagjsonupdates) | JSON documents updated a key at a time |
| [`editor.flagSecurityDefiner`](/reference/settings/checks#editor-flagsecuritydefiner) | SECURITY DEFINER routines |
| [`editor.flagVolatility`](/reference/settings/checks#editor-flagvolatility) | Function volatility |
| [`editor.flagOuterColumns`](/reference/settings/checks#editor-flagoutercolumns) | Flag subquery columns that read the outer query |
| [`editor.flagLeftJoinUndone`](/reference/settings/checks#editor-flagleftjoinundone) | Flag LEFT JOINs the WHERE undoes |
| [`editor.flagJoinConditions`](/reference/settings/checks#editor-flagjoinconditions) | Flag tables nothing joins |
| [`editor.flagInsertOrder`](/reference/settings/checks#editor-flaginsertorder) | Flag INSERT columns matched by position |
| [`editor.flagDdlLocks`](/reference/settings/checks#editor-flagddllocks) | Hint at structure changes that lock a table |
| [`editor.flagNullConcat`](/reference/settings/checks#editor-flagnullconcat) | Hint at concatenations a NULL empties |
| [`editor.flagSearchPath`](/reference/settings/checks#editor-flagsearchpath) | Hint at names the search path chooses between |
| [`editor.flagWindowFrames`](/reference/settings/checks#editor-flagwindowframes) | Flag windows that stop at the current row |
| [`editor.flagWindowOrder`](/reference/settings/checks#editor-flagwindoworder) | Flag windows without a settled order |
| [`editor.flagAtomicBody`](/reference/settings/checks#editor-flagatomicbody) | Hint at string bodies that could be BEGIN ATOMIC |
| [`editor.flagAnnotationTypos`](/reference/settings/checks#editor-flagannotationtypos) | Flag misspelled annotations |
| [`editor.joinFanOut`](/reference/settings/checks#editor-joinfanout) | Joins that may repeat rows |
| [`editor.checksOff`](/reference/settings/checks#editor-checksoff) | Extensions' checks |

### [Refactors](/reference/settings/refactors)

| Setting | What it is |
|---|---|
| [`editor.refactorsOff`](/reference/settings/refactors#editor-refactorsoff) | Refactors offered |
| [`editor.extensionSuggestionsOff`](/reference/settings/refactors#editor-extensionsuggestionsoff) | Extensions not suggested |
| [`editor.refactorGroupExtensions`](/reference/settings/refactors#editor-refactorgroupextensions) | Group an extension's offers |
| [`editor.refactorOptions`](/reference/settings/refactors#editor-refactoroptions) | Extensions' options |
| [`editor.refactorLimit`](/reference/settings/refactors#editor-refactorlimit) | LIMIT the refactor adds |
| [`editor.refactorJoinAlias`](/reference/settings/refactors#editor-refactorjoinalias) | Alias of a joined table |
| [`editor.refactorQueryPlace`](/reference/settings/refactors#editor-refactorqueryplace) | Where a written query goes |
| [`editor.refactorParamStyle`](/reference/settings/refactors#editor-refactorparamstyle) | Parameter style |

### [Formatting](/reference/settings/formatting)

| Setting | What it is |
|---|---|
| [`format.keywordCase`](/reference/settings/formatting#format-keywordcase) | Formatter keyword case |
| [`format.commaStyle`](/reference/settings/formatting#format-commastyle) | Formatter comma style |
| [`format.indent`](/reference/settings/formatting#format-indent) | Formatter indent width |
| [`format.maxWidth`](/reference/settings/formatting#format-maxwidth) | Formatter line width |
| [`format.ask`](/reference/settings/formatting#format-ask) | Ask how to format |
| [`format.variants`](/reference/settings/formatting#format-variants) | Your format variants |

### [Naming](/reference/settings/naming)

| Setting | What it is |
|---|---|
| [`naming.case`](/reference/settings/naming#naming-case) | Case |
| [`naming.letters`](/reference/settings/naming#naming-letters) | Letters |
| [`naming.tables`](/reference/settings/naming#naming-tables) | Table names |
| [`naming.prefix`](/reference/settings/naming#naming-prefix) | Table prefix |
| [`naming.objectNames`](/reference/settings/naming#naming-objectnames) | Key and index names |
| [`naming.template`](/reference/settings/naming#naming-template) | Key and index name template |
| [`naming.maxLength`](/reference/settings/naming#naming-maxlength) | Longest name |

### [Outline](/reference/settings/outline)

| Setting | What it is |
|---|---|
| [`outline.click`](/reference/settings/outline#outline-click) | Click on an object |
| [`outline.dblclick`](/reference/settings/outline#outline-dblclick) | Double click on an object |
| [`outline.refactors`](/reference/settings/outline#outline-refactors) | Refactors in the Outline |
| [`outline.format`](/reference/settings/outline#outline-format) | Format in the Outline |
| [`outline.autoExpand`](/reference/settings/outline#outline-autoexpand) | Automatic expand |
| [`outline.tags`](/reference/settings/outline#outline-tags) | Tags |
| [`outline.descriptions`](/reference/settings/outline#outline-descriptions) | Descriptions |

### [Results](/reference/settings/results)

| Setting | What it is |
|---|---|
| [`results.fontSize`](/reference/settings/results#results-fontsize) | Results text size |
| [`results.fontFamily`](/reference/settings/results#results-fontfamily) | Results font |
| [`results.copyFormat`](/reference/settings/results#results-copyformat) | Copy format |
| [`results.copyHeaders`](/reference/settings/results#results-copyheaders) | Copy with headers |
| [`results.copyMaxRows`](/reference/settings/results#results-copymaxrows) | Copy row cap |
| [`results.saveFormat`](/reference/settings/results#results-saveformat) | Save format |
| [`results.saveHeaders`](/reference/settings/results#results-saveheaders) | Save with headers |
| [`results.pasteFormat`](/reference/settings/results#results-pasteformat) | Paste format |
| [`results.pasteHeaders`](/reference/settings/results#results-pasteheaders) | Paste column names |
| [`results.pasteEmpty`](/reference/settings/results#results-pasteempty) | Paste empty fields |
| [`results.pasteDecimal`](/reference/settings/results#results-pastedecimal) | Paste decimal mark |
| [`results.pasteDates`](/reference/settings/results#results-pastedates) | Paste date order |
| [`results.pasteMaxRows`](/reference/settings/results#results-pastemaxrows) | Paste row cap |
| [`results.windowRows`](/reference/settings/results#results-windowrows) | Mark the rows a window function read |
| [`results.browseRows`](/reference/settings/results#results-browserows) | Browse row limit |
| [`results.editMode`](/reference/settings/results#results-editmode) | Editing a result |
| [`results.inlineSave`](/reference/settings/results#results-inlinesave) | Saving inline changes |
| [`results.inlineEditLimit`](/reference/settings/results#results-inlineeditlimit) | Inline edit limit (kB) |
| [`results.spoolMemory`](/reference/settings/results#results-spoolmemory) | Result kept in memory before spilling |
| [`results.spoolReserve`](/reference/settings/results#results-spoolreserve) | Free disk space to keep (bytes) |
| [`results.spoolDir`](/reference/settings/results#results-spooldir) | Result spill folder |
| [`messages.columns`](/reference/settings/results#messages-columns) | Message grid columns |
| [`problems.columns`](/reference/settings/results#problems-columns) | Problems grid columns |
| [`messages.showCommandTags`](/reference/settings/results#messages-showcommandtags) | Show command tags in Messages |

## Database

### [Connections](/reference/settings/connections)

| Setting | What it is |
|---|---|
| [`connections.click`](/reference/settings/connections#connections-click) | Click on a connection |
| [`connections.otherScript`](/reference/settings/connections#connections-otherscript) | With a script on another connection |
| [`connections.dblclick`](/reference/settings/connections#connections-dblclick) | Double click on a connection |
| [`discover.depth`](/reference/settings/connections#discover-depth) | Discovery depth |
| [`connection.guardSchema`](/reference/settings/connections#connection-guardschema) | Production guard: structure changes |
| [`connection.guardData`](/reference/settings/connections#connection-guarddata) | Production guard: data changes |
| [`connection.logChanges`](/reference/settings/connections#connection-logchanges) | Log structure and data changes |
| [`connection.confirmCommit`](/reference/settings/connections#connection-confirmcommit) | Confirm commit |
| [`connection.checkAutomatically`](/reference/settings/connections#connection-checkautomatically) | Check connections automatically |
| [`connection.checkTimeout`](/reference/settings/connections#connection-checktimeout) | Connection check timeout (ms) |
| [`connection.checkInterval`](/reference/settings/connections#connection-checkinterval) | Connection check interval (s) |
| [`connection.treeDescriptions`](/reference/settings/connections#connection-treedescriptions) | Descriptions in the connections tree |
| [`connection.display`](/reference/settings/connections#connection-display) | Connection display |
| [`connection.showUnavailable`](/reference/settings/connections#connection-showunavailable) | Show not available connections |
| [`connection.showOtherWorkspaces`](/reference/settings/connections#connection-showotherworkspaces) | Show connections of other workspaces |
| [`connection.applicationName`](/reference/settings/connections#connection-applicationname) | Session application\_name |
| [`connection.connectTimeout`](/reference/settings/connections#connection-connecttimeout) | Connect timeout (s) |
| [`connection.searchPath`](/reference/settings/connections#connection-searchpath) | Session search\_path |
| [`connection.timeZone`](/reference/settings/connections#connection-timezone) | Session time zone |
| [`connection.statementTimeout`](/reference/settings/connections#connection-statementtimeout) | Session statement\_timeout |
| [`connection.idleTransactionTimeout`](/reference/settings/connections#connection-idletransactiontimeout) | Session idle\_in\_transaction\_session\_timeout |
| [`connection.sessionParameters`](/reference/settings/connections#connection-sessionparameters) | Additional session parameters |
| [`connection.onConnect`](/reference/settings/connections#connection-onconnect) | Run on connect |
| [`connection.onConnectAnswer`](/reference/settings/connections#connection-onconnectanswer) | Run on connect: where the answer goes |
| [`connection.onConnectMessages`](/reference/settings/connections#connection-onconnectmessages) | Run on connect: the server's messages |
| [`connection.onConnectRows`](/reference/settings/connections#connection-onconnectrows) | Run on connect: rows shown |

### [Snapshot](/reference/settings/snapshot)

| Setting | What it is |
|---|---|
| [`schema.autoRefresh`](/reference/settings/snapshot#schema-autorefresh) | Snapshot auto refresh |
| [`schema.refreshOnChange`](/reference/settings/snapshot#schema-refreshonchange) | Refresh after structure changes |
| [`schema.refreshInTx`](/reference/settings/snapshot#schema-refreshintx) | Refresh through open transactions |
| [`schema.staleAfter`](/reference/settings/snapshot#schema-staleafter) | Recheck when older than |
| [`schema.systemSchemas`](/reference/settings/snapshot#schema-systemschemas) | Exclude system schemas |
| [`schema.includeRoles`](/reference/settings/snapshot#schema-includeroles) | Include roles |
| [`schema.includePrivileges`](/reference/settings/snapshot#schema-includeprivileges) | Include privileges |
| [`schema.includeOwner`](/reference/settings/snapshot#schema-includeowner) | Include owner |
| [`schema.wrapLongLines`](/reference/settings/snapshot#schema-wraplonglines) | Wrap long DDL lines |
| [`schema.keywordCase`](/reference/settings/snapshot#schema-keywordcase) | DDL keyword case |
| [`schema.listLayout`](/reference/settings/snapshot#schema-listlayout) | DDL lists |
| [`schema.routineClauses`](/reference/settings/snapshot#schema-routineclauses) | Routine clauses |
| [`schema.shortForm`](/reference/settings/snapshot#schema-shortform) | Short form |
| [`schema.alignColumns`](/reference/settings/snapshot#schema-aligncolumns) | Align columns |
| [`schema.foreignKeys`](/reference/settings/snapshot#schema-foreignkeys) | Foreign keys |
| [`schema.createOrReplace`](/reference/settings/snapshot#schema-createorreplace) | CREATE OR REPLACE |
| [`schema.indent`](/reference/settings/snapshot#schema-indent) | DDL indent |

### [Objects](/reference/settings/objects)

| Setting | What it is |
|---|---|
| [`schema.click`](/reference/settings/objects#schema-click) | Click on a table or view |
| [`schema.clickOther`](/reference/settings/objects#schema-clickother) | Click on another object |
| [`schema.dblclick`](/reference/settings/objects#schema-dblclick) | Double click on a table or view |
| [`schema.dblclickOther`](/reference/settings/objects#schema-dblclickother) | Double click on another object |
| [`schema.browseViews`](/reference/settings/objects#schema-browseviews) | Browse views on click |
| [`schema.newGroup`](/reference/settings/objects#schema-newgroup) | New in this session group |
| [`schema.followCursor`](/reference/settings/objects#schema-followcursor) | Follow the cursor |
| [`schema.objectComments`](/reference/settings/objects#schema-objectcomments) | Object comments in the tree |
| [`schema.sortObjects`](/reference/settings/objects#schema-sortobjects) | Order objects by |
| [`schema.routineLanguage`](/reference/settings/objects#schema-routinelanguage) | Show a routine's language |
| [`schema.groupRoutines`](/reference/settings/objects#schema-grouproutines) | Group functions and procedures by |
| [`schema.hiddenLanguages`](/reference/settings/objects#schema-hiddenlanguages) | Languages left out of the object tree |
| [`schema.showExtensionObjects`](/reference/settings/objects#schema-showextensionobjects) | Show extension objects |
| [`schema.frequentGroup`](/reference/settings/objects#schema-frequentgroup) | Frequent group in the object tree |
| [`schema.frequentLimit`](/reference/settings/objects#schema-frequentlimit) | Frequent objects history |
| [`schema.lensMarks`](/reference/settings/objects#schema-lensmarks) | Lens marks in the object tree |
| [`schema.sectionAutoOpen`](/reference/settings/objects#schema-sectionautoopen) | Open a row's sections up to |
| [`dictionary.folder`](/reference/settings/objects#dictionary-folder) | Database Dictionary folder |
| [`dictionary.statistics`](/reference/settings/objects#dictionary-statistics) | A new Database Dictionary's statistics |
| [`dictionary.relationships`](/reference/settings/objects#dictionary-relationships) | A new Database Dictionary's relationship diagram |
| [`dictionary.lensMarks`](/reference/settings/objects#dictionary-lensmarks) | Lens marks in a dictionary |
| [`objects.iconColors`](/reference/settings/objects#objects-iconcolors) | Color the object kinds |
| [`objects.icons`](/reference/settings/objects#objects-icons) | Icons of rows and kinds |
| [`tags.keys`](/reference/settings/objects#tags-keys) | Tag colors |
| [`stats.show`](/reference/settings/objects#stats-show) | Object statistics |
| [`stats.treeMetrics`](/reference/settings/objects#stats-treemetrics) | Statistics in the tree |
| [`stats.ddlMetrics`](/reference/settings/objects#stats-ddlmetrics) | Statistics in an object's Properties |
| [`stats.staleAfter`](/reference/settings/objects#stats-staleafter) | Recollect statistics when older than |
| [`tableEdit.lockTimeout`](/reference/settings/objects#tableedit-locktimeout) | Lock timeout for table changes |
| [`tableEdit.newTableColumn`](/reference/settings/objects#tableedit-newtablecolumn) | A new table's first column |
| [`tableEdit.keyName`](/reference/settings/objects#tableedit-keyname) | A new table's key name |
| [`tableEdit.keyType`](/reference/settings/objects#tableedit-keytype) | An identity key's type |
| [`tableEdit.identity`](/reference/settings/objects#tableedit-identity) | Identity |
| [`tableEdit.referenceName`](/reference/settings/objects#tableedit-referencename) | A reference column's name |
| [`tableEdit.onDelete`](/reference/settings/objects#tableedit-ondelete) | A new foreign key's ON DELETE |
| [`tableEdit.untypedColumn`](/reference/settings/objects#tableedit-untypedcolumn) | A column of no type |

### [Diagrams](/reference/settings/diagrams)

| Setting | What it is |
|---|---|
| [`diagrams.style`](/reference/settings/diagrams#diagrams-style) | Default style |
| [`diagrams.wheel`](/reference/settings/diagrams#diagrams-wheel) | Mouse wheel on a diagram |
| [`diagrams.kindColors`](/reference/settings/diagrams#diagrams-kindcolors) | Kind colors |
| [`diagrams.guides`](/reference/settings/diagrams#diagrams-guides) | Guides |
| [`diagrams.snapGrid`](/reference/settings/diagrams#diagrams-snapgrid) | Snap grid |
| [`diagrams.minimap`](/reference/settings/diagrams#diagrams-minimap) | Minimap |
| [`diagrams.toolbarButtons`](/reference/settings/diagrams#diagrams-toolbarbuttons) | Diagram toolbar buttons |
| [`diagrams.copyFormat`](/reference/settings/diagrams#diagrams-copyformat) | Copy format |
| [`diagrams.saveFormat`](/reference/settings/diagrams#diagrams-saveformat) | Save format |
| [`diagrams.imageScale`](/reference/settings/diagrams#diagrams-imagescale) | Picture scale |
| [`diagrams.imageBackground`](/reference/settings/diagrams#diagrams-imagebackground) | Picture background |
| [`diagrams.traceFollows`](/reference/settings/diagrams#diagrams-tracefollows) | Trace follows |
| [`diagrams.traceDepth`](/reference/settings/diagrams#diagrams-tracedepth) | Trace depth |
| [`diagrams.traceFade`](/reference/settings/diagrams#diagrams-tracefade) | Trace fade |
| [`diagrams.addLimit`](/reference/settings/diagrams#diagrams-addlimit) | Most objects to add at once |
| [`diagrams.joinTableName`](/reference/settings/diagrams#diagrams-jointablename) | A join table's name |
| [`diagrams.logicalTypes`](/reference/settings/diagrams#diagrams-logicaltypes) | Logical types |
| [`diagrams.queryTimeout`](/reference/settings/diagrams#diagrams-querytimeout) | Query timeout |
| [`diagrams.notation`](/reference/settings/diagrams#diagrams-notation) | Notation |
| [`diagrams.lines`](/reference/settings/diagrams#diagrams-lines) | Line style |
| [`diagrams.lineJumps`](/reference/settings/diagrams#diagrams-linejumps) | Line jumps |
| [`diagrams.layout`](/reference/settings/diagrams#diagrams-layout) | Layout method |
| [`diagrams.direction`](/reference/settings/diagrams#diagrams-direction) | Layout direction |
| [`diagrams.layoutSpacing`](/reference/settings/diagrams#diagrams-layoutspacing) | Layout spacing |
| [`diagrams.groupSchemas`](/reference/settings/diagrams#diagrams-groupschemas) | Schemas as frames |
| [`diagrams.background`](/reference/settings/diagrams#diagrams-background) | Background |
| [`diagrams.dependencies`](/reference/settings/diagrams#diagrams-dependencies) | Dependency lines |
| [`diagrams.tableColumns`](/reference/settings/diagrams#diagrams-tablecolumns) | Table columns |
| [`diagrams.routineSignature`](/reference/settings/diagrams#diagrams-routinesignature) | Routine signature |
| [`diagrams.typeValues`](/reference/settings/diagrams#diagrams-typevalues) | Type values |

## Workspace

### [Files](/reference/settings/files)

| Setting | What it is |
|---|---|
| [`files.click`](/reference/settings/files#files-click) | Click on a file |
| [`files.dblclick`](/reference/settings/files#files-dblclick) | Double click on a file |
| [`files.showFrequent`](/reference/settings/files#files-showfrequent) | Frequent root |
| [`files.showDiagrams`](/reference/settings/files#files-showdiagrams) | Diagrams root |
| [`files.showReports`](/reference/settings/files#files-showreports) | Reports root |
| [`files.showDictionaries`](/reference/settings/files#files-showdictionaries) | Database Dictionaries root |
| [`files.showDataFiles`](/reference/settings/files#files-showdatafiles) | Data Files root |
| [`files.showHighlights`](/reference/settings/files#files-showhighlights) | Highlights root |
| [`files.showGlobalScripts`](/reference/settings/files#files-showglobalscripts) | Global Files: in all workspaces |
| [`files.showScripts`](/reference/settings/files#files-showscripts) | Global Files: only in this workspace |
| [`files.showWorkspace`](/reference/settings/files#files-showworkspace) | Workspace files root |
| [`files.frequentLimit`](/reference/settings/files#files-frequentlimit) | Frequent files history |
| [`files.hideKinds`](/reference/settings/files#files-hidekinds) | Hidden file kinds |
| [`files.glob`](/reference/settings/files#files-glob) | Include file patterns |
| [`files.exclude`](/reference/settings/files#files-exclude) | Exclude file patterns |
| [`files.emptyDirs`](/reference/settings/files#files-emptydirs) | Empty folders |
| [`files.compactFolders`](/reference/settings/files#files-compactfolders) | Compact folders |
| [`files.sortOrder`](/reference/settings/files#files-sortorder) | Order files by |
| [`files.treeConnections`](/reference/settings/files#files-treeconnections) | Connections in the Explorer |
| [`files.treeDescriptions`](/reference/settings/files#files-treedescriptions) | File descriptions in the Explorer |
| [`files.treeStatements`](/reference/settings/files#files-treestatements) | Statements in the Explorer |
| [`files.treeHistory`](/reference/settings/files#files-treehistory) | History in the Explorer |
| [`history.enabled`](/reference/settings/files#history-enabled) | Keep versions of files |
| [`history.maxVersions`](/reference/settings/files#history-maxversions) | Versions of a file |
| [`history.maxDays`](/reference/settings/files#history-maxdays) | Days a version is kept |
| [`history.maxFileSize`](/reference/settings/files#history-maxfilesize) | Largest file with a history (KB) |
| [`history.exclude`](/reference/settings/files#history-exclude) | Files without a history |
| [`files.icons`](/reference/settings/files#files-icons) | Icons of rows |
| [`files.treeMetrics`](/reference/settings/files#files-treemetrics) | Statistics in the Explorer |
| [`files.bigSize`](/reference/settings/files#files-bigsize) | Mark a file as big above |
| [`files.hugeSize`](/reference/settings/files#files-hugesize) | Mark a file as slow to open above |
| [`markdown.openAs`](/reference/settings/files#markdown-openas) | Markdown files open as |
| [`files.autoSave`](/reference/settings/files#files-autosave) | Auto save |
| [`files.autoRefresh`](/reference/settings/files#files-autorefresh) | Auto refresh open files (seconds) |
| [`search.maxResults`](/reference/settings/files#search-maxresults) | Search results cap |

### [Reports](/reference/settings/reports)

| Setting | What it is |
|---|---|
| [`reports.sqlBlocks`](/reference/settings/reports#reports-sqlblocks) | A report's SQL blocks |
| [`reports.statementRefresh`](/reference/settings/reports#reports-statementrefresh) | A statement's refresh button |
| [`reports.statementSource`](/reference/settings/reports#reports-statementsource) | A statement's button to the script |
| [`reports.scriptAnnotations`](/reference/settings/reports#reports-scriptannotations) | The script's annotations in a report |
| [`reports.maxCellChars`](/reference/settings/reports#reports-maxcellchars) | Characters in a cell of a report's table |
| [`reports.updateOnSave`](/reference/settings/reports#reports-updateonsave) | Update a report when its script is saved |
| [`reports.refreshOnShow`](/reference/settings/reports#reports-refreshonshow) | Refresh a report's results when it is shown |
| [`reports.maxRows`](/reference/settings/reports#reports-maxrows) | Rows in a report's table |

### [Terminal](/reference/settings/terminal)

| Setting | What it is |
|---|---|
| [`terminal.enabled`](/reference/settings/terminal#terminal-enabled) | Terminal |
| [`tools.preferred`](/reference/settings/terminal#tools-preferred) | Client tools per server version |
| [`terminal.shell`](/reference/settings/terminal#terminal-shell) | Terminal shell |
| [`terminal.keybinding`](/reference/settings/terminal#terminal-keybinding) | Terminal keybinding |
| [`terminal.confirmStop`](/reference/settings/terminal#terminal-confirmstop) | Ask before stopping a running program |
| [`terminal.confirmStopAiTool`](/reference/settings/terminal#terminal-confirmstopaitool) | Ask before stopping an AI tool |
| [`terminal.shellIntegration`](/reference/settings/terminal#terminal-shellintegration) | Commands of PlumeSQL in the terminal |
| [`terminal.shellIntegrationHint`](/reference/settings/terminal#terminal-shellintegrationhint) | Say that pl is there |
| [`terminal.copyOnSelection`](/reference/settings/terminal#terminal-copyonselection) | Copy what you select in the terminal |
| [`terminal.programCopy`](/reference/settings/terminal#terminal-programcopy) | Programs in the terminal can copy |
| [`terminal.promptBox`](/reference/settings/terminal#terminal-promptbox) | Prompt box under the AI tool |
| [`terminal.closeOnExit`](/reference/settings/terminal#terminal-closeonexit) | Close a terminal when you exit |

### [Extensions](/reference/settings/extensions)

| Setting | What it is |
|---|---|
| [`marketplace.openVsx`](/reference/settings/extensions#marketplace-openvsx) | Open VSX |
| [`marketplace.suggest`](/reference/settings/extensions#marketplace-suggest) | Suggest extensions and languages |
| [`marketplace.readAhead`](/reference/settings/extensions#marketplace-readahead) | Read ahead |
| [`marketplace.autoUpdate`](/reference/settings/extensions#marketplace-autoupdate) | Update extensions automatically |
| [`marketplace.groupBy`](/reference/settings/extensions#marketplace-groupby) | Group the Extensions list by |
| [`marketplace.review`](/reference/settings/extensions#marketplace-review) | Ask before installing |
| [`marketplace.reviewSkipKinds`](/reference/settings/extensions#marketplace-reviewskipkinds) | Don't ask for these kinds |
| [`marketplace.reviewSkipCategories`](/reference/settings/extensions#marketplace-reviewskipcategories) | Don't ask for these categories |
| [`marketplace.reviewSkipAuthors`](/reference/settings/extensions#marketplace-reviewskipauthors) | Don't ask for these authors |
| [`extensions.enabled`](/reference/settings/extensions#extensions-enabled) | Enable extensions |
| [`extensions.commandOpensIn`](/reference/settings/extensions#extensions-commandopensin) | Command extensions open in |
| [`extensions.commandRememberPosition`](/reference/settings/extensions#extensions-commandrememberposition) | Command extensions remember their position |
| [`extensions.commandPlaces`](/reference/settings/extensions#extensions-commandplaces) | Where each command extension opens |
| [`extensions.viewRowCap`](/reference/settings/extensions#extensions-viewrowcap) | View row window |
| [`extensions.viewResize`](/reference/settings/extensions#extensions-viewresize) | View on resize |
| [`extensions.runTimeoutMs`](/reference/settings/extensions#extensions-runtimeoutms) | Extension run timeout (ms) |
| [`lenses.disabled`](/reference/settings/extensions#lenses-disabled) | Lenses shown |
| [`extensions.slowMs`](/reference/settings/extensions#extensions-slowms) | Slow extension notice (ms) |
| [`extensions.remoteScriptHosts`](/reference/settings/extensions#extensions-remotescripthosts) | Allowed remote script hosts |
| [`actions.logQuery`](/reference/settings/extensions#actions-logquery) | Log what query extensions run |
| [`actions.logCommand`](/reference/settings/extensions#actions-logcommand) | Log what command extensions run |
| [`extensions.mapTileHosts`](/reference/settings/extensions#extensions-maptilehosts) | Allowed map tile hosts |
| [`extensions.mapStyle`](/reference/settings/extensions#extensions-mapstyle) | Map basemap style |

### [AI](/reference/settings/ai)

| Setting | What it is |
|---|---|
| [`ai.enabled`](/reference/settings/ai#ai-enabled) | AI features |
| [`ai.tools`](/reference/settings/ai#ai-tools) | AI tools |
| [`ai.tool`](/reference/settings/ai#ai-tool) | AI tool in use |
| [`ai.sendAtOnce`](/reference/settings/ai#ai-sendatonce) | Send questions at once |
| [`ai.screen`](/reference/settings/ai#ai-screen) | Tell the tool what is on screen |
| [`ai.buttons.comments`](/reference/settings/ai#ai-buttons-comments) | AI button at a comment |
| [`ai.buttons.results`](/reference/settings/ai#ai-buttons-results) | AI buttons in results |
| [`ai.buttons.messages`](/reference/settings/ai#ai-buttons-messages) | AI buttons in Messages and Problems |
| [`ai.buttons.console`](/reference/settings/ai#ai-buttons-console) | AI buttons in the Console |
| [`ai.mcp`](/reference/settings/ai#ai-mcp) | MCP server |
| [`ai.mcp.port`](/reference/settings/ai#ai-mcp-port) | MCP server port |
| [`ai.mcp.window`](/reference/settings/ai#ai-mcp-window) | Window |
| [`ai.mcp.rows`](/reference/settings/ai#ai-mcp-rows) | Result rows |
| [`ai.mcp.run`](/reference/settings/ai#ai-mcp-run) | Run |
| [`ai.mcp.query`](/reference/settings/ai#ai-mcp-query) | Run read-only statements |

## PlumeSQL

### [Appearance](/reference/settings/appearance)

| Setting | What it is |
|---|---|
| [`theme`](/reference/settings/appearance#theme) | Theme |
| [`theme.preferredDark`](/reference/settings/appearance#theme-preferreddark) | Preferred dark theme |
| [`theme.preferredLight`](/reference/settings/appearance#theme-preferredlight) | Preferred light theme |
| [`files.iconTheme`](/reference/settings/appearance#files-icontheme) | File icon theme |
| [`window.productIconTheme`](/reference/settings/appearance#window-producticontheme) | Product icon theme |
| [`window.color`](/reference/settings/appearance#window-color) | Window color |
| [`window.logo`](/reference/settings/appearance#window-logo) | Window logo |
| [`window.titleButtons`](/reference/settings/appearance#window-titlebuttons) | Title bar buttons |
| [`window.titleConnection`](/reference/settings/appearance#window-titleconnection) | Connection in the title |
| [`window.extensionsToolbar`](/reference/settings/appearance#window-extensionstoolbar) | Extensions toolbar |
| [`window.extensionsToolbarLabels`](/reference/settings/appearance#window-extensionstoolbarlabels) | Extensions toolbar labels |
| [`window.extensionsToolbarLayout`](/reference/settings/appearance#window-extensionstoolbarlayout) | Extensions toolbar layout |
| [`tree.descriptionLength`](/reference/settings/appearance#tree-descriptionlength) | Description length in trees |
| [`ui.tooltipDelay`](/reference/settings/appearance#ui-tooltipdelay) | Tooltip delay (ms) |
| [`sidebar.position`](/reference/settings/appearance#sidebar-position) | Sidebar position |
| [`sidebar.sideConnections`](/reference/settings/appearance#sidebar-sideconnections) | Connections tab location |
| [`sidebar.sideSchema`](/reference/settings/appearance#sidebar-sideschema) | Objects tab location |
| [`sidebar.sideFiles`](/reference/settings/appearance#sidebar-sidefiles) | Explorer tab location |
| [`sidebar.sideDocs`](/reference/settings/appearance#sidebar-sidedocs) | Documentation tab location |
| [`sidebar.sideSearch`](/reference/settings/appearance#sidebar-sidesearch) | Search tab location |
| [`sidebar.sideOutline`](/reference/settings/appearance#sidebar-sideoutline) | Properties tab location |
| [`sidebar.sideExtensions`](/reference/settings/appearance#sidebar-sideextensions) | Extensions tab location |
| [`sidebar.sideAi`](/reference/settings/appearance#sidebar-sideai) | AI tool location |
| [`sidebar.sideTerminal`](/reference/settings/appearance#sidebar-sideterminal) | Terminal location |
| [`sidebar.sideLog`](/reference/settings/appearance#sidebar-sidelog) | Console location |
| [`sidebar.sideViews`](/reference/settings/appearance#sidebar-sideviews) | View locations |
| [`sidebar.revealActiveTab`](/reference/settings/appearance#sidebar-revealactivetab) | Reveal the active tab in the sidebar |
| [`sidebar.objectsOnConnect`](/reference/settings/appearance#sidebar-objectsonconnect) | Show Objects when a tab connects |
| [`sidebar.connections`](/reference/settings/appearance#sidebar-connections) | Connections tab |
| [`sidebar.outline`](/reference/settings/appearance#sidebar-outline) | Properties tab |
| [`sidebar.extensions`](/reference/settings/appearance#sidebar-extensions) | Extensions tab |
| [`sidebar.schema`](/reference/settings/appearance#sidebar-schema) | Objects tab |
| [`sidebar.search`](/reference/settings/appearance#sidebar-search) | Search tab |
| [`sidebar.docs`](/reference/settings/appearance#sidebar-docs) | Documentation tab |
| [`sidebar.files`](/reference/settings/appearance#sidebar-files) | Explorer tab |
| [`sidebar.tabLabels`](/reference/settings/appearance#sidebar-tablabels) | Sidebar tab labels |
| [`sidebar.tabLooks`](/reference/settings/appearance#sidebar-tablooks) | Looks of single tabs |
| [`sidebar.tabSize`](/reference/settings/appearance#sidebar-tabsize) | Sidebar tab size |
| [`tabs.layout`](/reference/settings/appearance#tabs-layout) | Editor tab layout |
| [`tabs.preview`](/reference/settings/appearance#tabs-preview) | Preview tabs |
| [`tabs.size`](/reference/settings/appearance#tabs-size) | Editor tab size |

### [Console](/reference/settings/console)

| Setting | What it is |
|---|---|
| [`log.flash`](/reference/settings/console#log-flash) | Notification duration |
| [`log.onInfo`](/reference/settings/console#log-oninfo) | New information |
| [`log.onAsk`](/reference/settings/console#log-onask) | New decision |
| [`log.onError`](/reference/settings/console#log-onerror) | New error |
| [`log.flashPosition`](/reference/settings/console#log-flashposition) | Notification corner |
| [`log.tableRows`](/reference/settings/console#log-tablerows) | Table rows shown at first |
| [`log.rotateSize`](/reference/settings/console#log-rotatesize) | Log file size cap |

### [Application](/reference/settings/application)

| Setting | What it is |
|---|---|
| [`window.zoom`](/reference/settings/application#window-zoom) | Zoom |
| [`fonts.favorites`](/reference/settings/application#fonts-favorites) | Favorite fonts |
| [`window.pageTextSize`](/reference/settings/application#window-pagetextsize) | Page text size |
| [`window.pageWidth`](/reference/settings/application#window-pagewidth) | Page width |
| [`window.pageFontFamily`](/reference/settings/application#window-pagefontfamily) | Page font |
| [`window.uiTextSize`](/reference/settings/application#window-uitextsize) | Interface text size |
| [`window.uiFontFamily`](/reference/settings/application#window-uifontfamily) | Interface font |
| [`update.checkOnStartup`](/reference/settings/application#update-checkonstartup) | Check for updates on startup |
| [`update.showReleaseNotes`](/reference/settings/application#update-showreleasenotes) | Show release notes after an update |
| [`docs.download`](/reference/settings/application#docs-download) | Download PostgreSQL's documentation |
| [`docs.onlineVersions`](/reference/settings/application#docs-onlineversions) | Documentation read online |
| [`docs.wiki`](/reference/settings/application#docs-wiki) | The PostgreSQL Wiki |
| [`docs.extensions`](/reference/settings/application#docs-extensions) | Download your extensions' documentation |
| [`docs.showFrequent`](/reference/settings/application#docs-showfrequent) | Frequent in the Documentation tab |
| [`docs.revealSide`](/reference/settings/application#docs-revealside) | Show the Documentation tab when a page opens |
| [`docs.extensionIcons`](/reference/settings/application#docs-extensionicons) | Icons of the extensions' documentation |
| [`docs.outlineCode`](/reference/settings/application#docs-outlinecode) | SQL examples in the Outline |
| [`docs.outlineTerms`](/reference/settings/application#docs-outlineterms) | Terms in the Outline |
| [`docs.outlineTables`](/reference/settings/application#docs-outlinetables) | Tables and examples in the Outline |
| [`docs.outlineNotes`](/reference/settings/application#docs-outlinenotes) | Notes in the Outline |
| [`settings.workspaceStorage`](/reference/settings/application#settings-workspacestorage) | Workspace settings storage |
