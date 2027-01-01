# The `.plumesql.js` grid extension format, version 1

The `.plumesql.js` format: the shape a file exports and exactly how PlumeSQL
interprets it. The engine and the product documentation both answer to it.

A `.plumesql.js` file is a JavaScript module whose default export declares
rules (section 1), optionally views (a tab that draws the result with
`render`, or one that computes a TABLE of it with `table`, shown in the host's
own grid; their shape is declared in the published types), and optionally
inspectors (readers of one value, section 11). A rule either
reformats the columns a match selects or adds a computed column, through a
formula, `fn`, run once per row.

The format is **versioned** and **forward compatible**: this is version 1. A
later revision may add fields; a reader ignores object fields it does not know,
and a `version` greater than it understands is read on a best effort basis, not
rejected. Author for version 1 and unknown future fields cost nothing.

The `.plumesql.js` NAME is what makes the file an extension (section 9); beyond the
export it carries leading `//` comment MARKERS the host reads (not part of the
export). `@for` / `@query` SCOPE it to results (a script name, a **glob**, a store
qualifier, a table, or a union, each repeatable), and with
no scope marker the extension is recognized but applies nowhere. An extension
published in the marketplace carries NO scope marker: where it applies is the
user's choice in the application (the extension's page, a script's `@extension`
line), never the file's. The optional
presentation pair `@description` / `@color` describe the file in the UI (its tree
row and tab mark), exactly as an action or a plain script does. These are the
host's, not this format's; this document specifies the export.

## Type specification

These are the exact types a file is written against. They are kept identical to
the engine's own types; a test in the reference implementation fails if the two
drift. The same types, as the ambient declarations the application's editors
type-check against, are published beside this document as
`plumesql-extension.d.ts`; a result VIEW's shape is declared there.

<!-- spec:gridscript.ts -->
```ts
export type GridExtension = GridRule[] | GridExtensionFile | GridRule

// spec: a file of rules. The export carries NO scoping: leading comment
// markers decide where its rules apply, and a file without one applies
// nowhere. `// @for <script>` narrows to
// one script's results, `// @query <query>` to one query; several files may
// target the same script, since the scope is a marker, not the file's name.
export interface GridExtensionFile {
  // Reserved for a future breaking revision; absent means version 1.
  version?: number
  // The rules' INPUTS (a threshold, a colour, the column to watch), asked
  // once per result like a view's and answered by a script's `-- @inputs`.
  // Their shape is a view input's (ViewInput, in plumesql-extension.d.ts): a match may
  // name a column input (`match: { input }`), every formula reads the answers
  // as ctx.inputs. A view declares inputs of its own.
  inputs?: unknown[]
  rules?: GridRule[]
  // Result VIEWS, tabs that DRAW a matching result instead of listing it, or
  // compute a TABLE of it the host lists in its own grid. Their shape (tab,
  // render or table, inputs, when, actions, scripts, and column, an entry
  // in a column's menu that opens the view on that column) is the editor's
  // PlumeSQLView, declared in plumesql-extension.d.ts; this spec is the rules'.
  views?: unknown[]
  // INSPECTORS: readers of ONE value of a matched column, answering what it
  // is (a reading line, facts, a sketch, a decoded face) on the grid's hover
  // card, the peek, the value tab and the row editor's field. The host owns
  // those surfaces; an inspector only answers. See GridInspector below and
  // docs/GRIDJSSPEC.md, Inspectors.
  inspectors?: GridInspector[]
  // FORMATS: more shapes for the result grid's Copy and Save, beside the
  // built-in tab and comma separated, JSON and Markdown. See GridFormat
  // below and docs/GRIDJSSPEC.md, Formats.
  formats?: GridFormat[]
  // REFACTORS: rewrites the SQL editor offers on a statement, beside its
  // own (the lightbulb, Ctrl+. or Cmd+.). A module with refactors declares
  // nothing else: the editor's rewrites and a result's dressing are
  // attached apart. See GridRefactor below and docs/GRIDJSSPEC.md,
  // Refactors.
  refactors?: GridRefactor[]
  // CHECKS: marks the SQL editor lays on every statement they find
  // something in, each with a message, a level (hint or warning) and fixes
  // (docs/GRIDJSSPEC.md, Checks). A refactor module's other part: a module
  // with checks declares refactors and options beside them, nothing else.
  checks?: GridCheck[]
  // OPTIONS of a refactor module: settings its refactors read as
  // ctx.options, set by the user in the Refactors settings or on the
  // extension's page. See RefactorOption below and docs/GRIDJSSPEC.md,
  // Refactors.
  options?: RefactorOption[]
  // FOLLOWS: the PlumeSQL settings the module's parts read besides its own
  // options, by name, so its page shows them beside its options and sets
  // them there: 'naming', the naming convention (ctx.naming,
  // NamingConvention). An unknown word is dropped with a warning. Every
  // part is handed ctx.naming whether or not the module says so.
  follows?: 'naming'[]
  // TESTS: the module's own, run by the host on the editor's check, Run
  // Extension Tests and an update, never on an ordinary load. See GridTest
  // below and docs/GRIDJSSPEC.md, Tests.
  tests?: GridTest[]
  // LENSES and EXPORTS of a model extension: marks laid over the database's
  // model, and the model written as another tool's text. A module with
  // either declares nothing else (rules, views, inspectors, formats,
  // refactors). See GridLens and GridExport below and docs/GRIDJSSPEC.md,
  // Lenses and exports.
  lenses?: GridLens[]
  exports?: GridExport[]
}

// spec: one option of a refactor module. `key` names it (letters, digits
// and underscores, a letter first), `kind` is choice, number or text,
// `label` what the settings say, `default` the value it has until the user
// sets one (REQUIRED: a refactor never stops to ask), `options` a choice's
// constants, `description` one sentence on what it does, `refactor` the
// id of the refactor it shapes (the settings show it under that one;
// absent, under the extension). A refactor reads it as ctx.options[key]:
// a number for a number option, a string otherwise.
export interface RefactorOption {
  key: string
  kind: 'choice' | 'number' | 'text'
  label: string
  default: string | number
  options?: string[]
  description?: string
  refactor?: string
}

// spec: a refactor. `id` names it within its extension (lowercase letters,
// digits and hyphens). `refactor` reads ONE statement of the SQL editor
// and answers the rewrites it offers there, or nothing, in the sandboxed
// worker (no DOM, no network, bounded by extensions.runTimeoutMs). It is
// asked whenever the editor asks its own refactors (the caret settling on
// a statement, Ctrl+. or Cmd+.), so it must be quick and must answer from
// what it is given. A throw or a timeout offers nothing, logged once per
// module version.
export interface GridRefactor {
  id: string
  // spec: what the Refactors settings call it ("Rows near the first row"),
  // one sentence on what it offers and a short piece of what it writes;
  // absent, the settings show its id.
  label?: string
  description?: string
  example?: string
  refactor: (
    statement: RefactorStatement,
    ctx: RefactorContext
  ) => RefactorOffer[] | RefactorOffer | null | undefined | Promise<RefactorOffer[] | RefactorOffer | null | undefined>
}

// spec: the statement a refactor reads. `text` runs from its first code
// token to its end, the ';' included; every offset (caret, an edit's from
// and to) is an index into it. `keyword` is its leading keyword in lower
// case ('select', 'with', 'insert', ...). `tables` are the relations it
// reads or writes at its own level (its FROM and JOINs, an UPDATE's or a
// DELETE's target, an INSERT's table), resolved in the connection's
// dictionary; a name the dictionary does not know is left out.
export interface RefactorStatement {
  text: string
  caret: number
  // What is selected in text, when something is (PlumeSQL 0.30.0 and later).
  selection?: { from: number; to: number }
  keyword: string
  tables: RefactorTable[]
  // A query's main SELECT, absent for anything else and for a set operation.
  query?: RefactorQuery
  // An UPDATE's or a DELETE's WHERE as PostgreSQL's parser reads it
  // (PlumeSQL 0.29.0 and later); a SELECT's is query.where.
  where?: RefactorExpr
  routine?: RefactorRoutine
  // spec: the columns the statement defines or changes, the names it makes
  // and every SELECT it holds, read by PostgreSQL's parser
  // (statementfacts.ts); absent until the parser has loaded and for a
  // statement that does not parse (PlumeSQL 0.36.0 and later).
  definitions?: RefactorDefinition[]
  names?: RefactorName[]
  selects?: RefactorSelect[]
}

// spec: a column a statement defines or changes (statement.definitions):
// CREATE TABLE's columns, ADD COLUMN, ALTER COLUMN ... TYPE and ALTER
// COLUMN ... SET DEFAULT. `table` and `name` as PostgreSQL stores them;
// `written` where the column's name stands (absent for an ALTER COLUMN);
// `type` its name as the parser reads it ('int4', 'timestamp',
// 'timestamptz', 'bpchar' for char(n), 'serial', 'money'), its modifiers
// (varchar(40)'s 40) and the words that write it; `default` the DEFAULT's
// expression as written. Offsets index the statement's text.
export interface RefactorDefinition {
  how: 'create table' | 'add column' | 'alter type' | 'set default'
  table: string
  name: string
  written?: { from: number; to: number }
  type?: { from: number; to: number; name: string; text: string; modifiers?: number[]; array?: boolean }
  default?: { from: number; to: number; text: string }
  notNull?: boolean
  primaryKey?: boolean
  unique?: boolean
  references?: { table: string; column?: string }
  identity?: boolean
  generated?: boolean
}

// spec: a name a statement MAKES (statement.names): a CREATE's, an ADD
// COLUMN's or ADD CONSTRAINT's, a RENAME's new one, never a name it only
// reads. `name` as PostgreSQL stores it (a bare name in lower case, a quoted
// one as written; '' for a constraint or an index left unnamed); `written`
// where it stands; `at` where an unnamed one's name goes ('constraint
// <name> ' for a constraint, '<name> ' for an index); `uses` how many more
// times the script writes that name, the making spot not counted (0 is the
// sure answer: nothing else in the script names it).
export interface RefactorName {
  kind: 'table' | 'column' | 'constraint' | 'index' | 'view' | 'materialized view' | 'sequence' | 'schema' | 'function' | 'procedure' | 'type' | 'domain' | 'trigger'
  name: string
  written?: { from: number; to: number }
  quoted?: boolean
  at?: number
  table?: string
  constraint?: 'primary key' | 'unique' | 'foreign key' | 'check' | 'exclusion'
  columns?: string[]
  references?: string
  unique?: boolean
  renamed?: boolean
  uses?: number
}

// spec: one SELECT of the statement at any level (statement.selects):
// `place` where it stands (the statement's own query, a WITH query, a
// subquery, an EXISTS, an INSERT's rows, a view's query, CREATE TABLE AS
// as 'table', a side of a set operation as 'branch'); `limit` and `offset`
// where its LIMIT (or FETCH) and OFFSET keywords stand (LIMIT ALL is none);
// `stars` every * and t.* of its select list.
export interface RefactorSelect {
  place: 'statement' | 'with' | 'subquery' | 'exists' | 'insert' | 'view' | 'table' | 'branch'
  orderBy: boolean
  limit?: { from: number; to: number }
  offset?: { from: number; to: number }
  stars: { from: number; to: number }[]
}

export interface RefactorRoutine {
  kind: 'function' | 'procedure'
  language: string
  volatility?: 'immutable' | 'stable' | 'volatile'
  returns?: string
  languageClause?: { from: number; to: number }
  body?: RefactorRoutineBody
}

export interface RefactorRoutineBody {
  writes: boolean
  dynamic: boolean
  transaction: boolean
  locks: boolean
  calls: { name: string; volatility?: 'immutable' | 'stable' | 'volatile' }[]
  // The tables, views and sequences the body names, each once in order, as
  // written (PlumeSQL 0.29.1 and later, whose own volatility check offers
  // Declare STABLE and IMMUTABLE for a function that names none).
  reads?: string[]
}

// The main SELECT of a query, at the statement's own level (a CTE's body
// and a subquery are not it).
export interface RefactorQuery {
  select: { from: number; to: number }
  items: RefactorQueryItem[]
  clauses: Partial<Record<'into' | 'from' | 'where' | 'groupBy' | 'having' | 'window' | 'orderBy' | 'limit' | 'offset' | 'fetch' | 'for', { from: number; to: number }>>
  distinct?: boolean
  end: number
  // What PostgreSQL's parser reads (PlumeSQL 0.26.2 and later): the
  // FROM's joins in the order written, and the WHERE as an expression.
  joins?: RefactorJoin[]
  where?: RefactorExpr
}

// One item of the select list.
export interface RefactorQueryItem {
  text: string
  from: number
  to: number
  name: string
  alias?: string
  star?: boolean
  aggregate?: boolean
  column?: string[]
  type?: string
  // Its expression as the parser reads it, the alias left out.
  expr?: RefactorExpr
}

// One join of the FROM: what is joined, the words that join it, and ON.
export interface RefactorJoin {
  kind: 'inner' | 'left' | 'right' | 'full' | 'cross'
  natural?: boolean
  table?: string
  schema?: string
  alias?: string
  lateral?: boolean
  keyword?: { from: number; to: number }
  on?: RefactorExpr
  using?: string[]
}

// An expression as PostgreSQL's parser reads it, where it is written.
export interface RefactorExpr {
  kind:
    | 'and' | 'or' | 'not' | 'operator'
    | 'between' | 'not between' | 'in' | 'not in'
    | 'like' | 'not like' | 'ilike' | 'not ilike'
    | 'distinct' | 'not distinct' | 'is null' | 'is not null'
    | 'column' | 'constant' | 'cast' | 'function' | 'subquery' | 'case' | 'other'
  from: number
  to: number
  parenthesized?: boolean
  op?: string
  args?: RefactorExpr[]
  column?: string[]
  value?: string
  type?: 'string' | 'number' | 'boolean' | 'null'
  name?: string
  star?: { from: number; to: number }
  over?: boolean
}

// spec: one relation of the statement. `ref` is how the statement names it
// (as written, maybe qualified), `alias` its alias when it has one;
// `schema` and `name` are the catalog's exact names.
export interface RefactorTable {
  ref: string
  alias?: string
  schema: string
  name: string
  // What the relation is, as the dictionary names it ('table', 'view',
  // 'materialized view', 'foreign table' ...; PlumeSQL 0.29.0 and later).
  kind?: string
  columns: RefactorColumn[]
  // TimescaleDB's hypertable facts, when the table is one.
  timescale?: { timeColumn?: string }
  // spec: its indexes, when the dictionary knows their keys (absent
  // otherwise: a snapshot built before PlumeSQL 0.24.0).
  indexes?: RefactorIndex[]
  // spec: the statistics' row estimate (pg_class.reltuples), once the host
  // has read the statistics (PlumeSQL: when the lightbulb's list is
  // opened); absent before, and for a table never analyzed.
  rows?: number
  constraints?: string[]
  // spec: where the statement names it (`written`: the relation's name as
  // the text spells it, schema included) and every qualifier that reads as
  // it (`qualifiers`: its alias's, or for a table without one its name's,
  // `customer.` or `public.customer.`), resolved through the statement's
  // scopes, never an inner query's own same-named relation, a string or a
  // comment; absent until PostgreSQL's parser has loaded and for a
  // statement that does not parse (PlumeSQL 0.29.0 and later).
  written?: { from: number; to: number }
  qualifiers?: { from: number; to: number }[]
}

// spec: one index. `method` the access method ('btree', 'gin', 'hnsw');
// `keys` the key columns in order, '' for an expression key; `ops` each
// key's operator class ('vector_cosine_ops'), in the same order.
export interface RefactorIndex {
  name: string
  method: string
  unique: boolean
  keys: string[]
  ops: string[]
}

// spec: one column. `type` is the declared type as PostgreSQL prints it
// ('integer', 'vector(3)', 'geometry(Point,4326)'); `pk` its place in the
// primary key (1 for the first column), absent when it is in none; `ref`
// the column a foreign key makes it reference; `identity` how an identity
// column takes its values; `generated` a column computed from the others;
// `default` the DEFAULT expression as PostgreSQL prints it.
export interface RefactorColumn {
  name: string
  type: string
  pk?: number
  notNull?: boolean
  identity?: 'always' | 'by default'
  generated?: 'stored' | 'virtual'
  default?: string
  ref?: { schema: string; table: string; column: string }
}

// spec: the user's NAMING CONVENTION (the Naming settings, workspace over
// global), the same for every extension: `case` the case of a name
// (snake_case, camelCase, PascalCase, or any), `letters` with snake_case
// the letters a name is written in without quotes (lower, upper, or any:
// PostgreSQL keeps both as lower case), `tables` table names plural or
// singular (or any), `prefix` the prefix every table name carries (empty
// for none, in lower case), `objectNames` how keys, constraints and
// indexes are named (postgresql: the names PostgreSQL gives itself,
// orders_pkey; template: `template`; any: not checked), `template` such a
// name's template ({table}, {columns} joined by _, {kind}: pk fk uq ck ex
// ix, {suffix}: pkey fkey key check excl idx), and `maxLength` the longest
// name in bytes (PostgreSQL keeps 63). Facts: what breaks it is the
// extension's to say.
export interface NamingConvention {
  case: 'snake_case' | 'camelCase' | 'PascalCase' | 'any'
  letters: 'lower' | 'upper' | 'any'
  tables: 'any' | 'plural' | 'singular'
  prefix: string
  objectNames: 'postgresql' | 'template' | 'any'
  template: string
  maxLength: number
}

// spec: the context of one refactor call.
export interface RefactorContext {
  // The connected server's major version (17, 18), when PlumeSQL knows it.
  serverVersion?: number
  // spec: the module's options (RefactorOption), each the user's value or
  // its default: a number for a number option, a string otherwise.
  options: Record<string, string | number>
  // spec: the user's naming convention (NamingConvention). Absent before
  // PlumeSQL 0.36.0.
  naming?: NamingConvention
  // spec: where the user wants a NEW statement a refactor writes: 'above'
  // the statement in the same script, or in a new 'tab' (an offer's tab).
  queryPlace: 'above' | 'tab'
  paramStyle: '$name' | ':name'
  // spec: what the statement returned the last time it ran AS WRITTEN (its
  // text unchanged since), when it did: the columns with their declared
  // types and the first 50 rows, each value the server's text (null for
  // NULL), cut at 4096 characters. Absent before a run, after an edit, or
  // when the statement returned no rows' shape.
  result?: RefactorResult
  // spec: the server's configuration parameters the statement would run
  // under, by name (ServerSetting below); absent before PlumeSQL 0.29.0.
  settings?: (names: string[]) => Record<string, ServerSetting>
  log: (...args: unknown[]) => void
}

// spec: one configuration parameter as an extension reads it
// (RefactorContext.settings, GridContext.settings, a result view's
// ctx.settings): facts, never a verdict.
export interface ServerSetting {
  name: string
  // PostgreSQL's own text in the parameter's base unit (pg_settings.setting).
  value: string
  // 'session': the session's own value; 'default': what a new session
  // starts with (RESET's value).
  from: 'session' | 'default'
  // Where the session's value came from (pg_settings.source) when it was
  // read: 'session' is a SET of the session's own; absent otherwise.
  source?: string
  shown: string // as SHOW writes it: '4MB', '30s'
  unit?: string
  bytes?: number // a memory parameter's value in bytes
  ms?: number // a time parameter's value in milliseconds
  type: string // 'bool', 'integer', 'real', 'string', 'enum'; '' for a library's the kept list lacks
  reset?: string
  boot?: string
  resetShown?: string // RESET's value as SHOW writes it
  bootShown?: string // the built-in one, likewise
  min?: string
  max?: string
  enum?: string[]
  context: string // 'user', 'superuser', 'sighup', 'postmaster' ...
}

// spec: the sample a refactor is handed (RefactorContext.result).
export interface RefactorResult {
  columns: { name: string; type: string }[]
  rows: (string | null)[][]
}

// spec: a check (docs/GRIDJSSPEC.md, Checks). `id` names it within its
// extension (lowercase letters, digits and hyphens). `check` reads ONE
// statement of the SQL editor, the same statement a refactor reads, and
// answers the marks it lays there, or nothing, in the sandboxed worker. It
// is asked for EVERY statement of a script after a pause in typing, so it
// must be quick and must answer from what it is given. `level` is its marks'
// level unless a mark says its own: a 'hint' (dotted, listed in Problems,
// never counted) or a 'warning' (a squiggle, counted). `label` and
// `description` are what the Checks settings say of it.
export interface GridCheck {
  id: string
  label?: string
  description?: string
  level?: 'hint' | 'warning'
  check: (statement: RefactorStatement, ctx: CheckContext) => CheckMark[] | CheckMark | null | undefined | Promise<CheckMark[] | CheckMark | null | undefined>
}

// spec: what a check is handed beside the statement: a refactor's context
// without what only a rewrite needs (where a new statement goes, the
// parameter style, the last result).
export type CheckContext = Omit<RefactorContext, 'queryPlace' | 'paramStyle' | 'result'>

// spec: one mark a check lays: `from` and `to` index the statement's text
// (a mark covers at least one character), `message` is what its hover and
// its Problems row say, `level` overrides the check's own, `fixes` are
// the Quick Fixes on it, each an offer's `title` and `edits` (never a tab),
// and `link` is an https address with more on what it says (a section of the
// PostgreSQL Wiki, a page of the documentation), at most 400 characters.
export interface CheckMark {
  from: number
  to: number
  message: string
  level?: 'hint' | 'warning'
  link?: string
  fixes?: { title: string; edits: { from: number; to: number; text: string }[] }[]
}

// spec: one rewrite offered. `title` is what the lightbulb's list says;
// `edits` replace text[from, to) with `text`, all of them at once as ONE
// undo step. Edits must not overlap and must stay inside the statement;
// an offer that breaks either is dropped.
export interface RefactorOffer {
  title: string
  edits: { from: number; to: number; text: string }[]
  // spec: a new statement to open in a NEW TAB instead of editing this
  // one; the edits are then ignored and may be empty.
  tab?: string
}

// spec: a copy and save format. `id` names it within its extension
// (lowercase letters, digits and hyphens); `label` is what the Copy Format
// and Save Format menus say ("SQL INSERT"); `extension` is the file
// extension a save in it takes (default "txt"). `format` turns the rows
// being copied or saved into ONE text, in the sandboxed worker (no DOM,
// bounded by extensions.runTimeoutMs). A throw or a timeout fails the copy
// or the save, which the Console says, and nothing reaches the clipboard or
// the file.
export interface GridFormat {
  id: string
  label: string
  extension?: string
  format: (data: FormatData, ctx: FormatContext) => string | Promise<string>
}

// spec: what a format is given: the columns being copied, in the order the
// grid shows them, and their rows, every value the server's TEXT or null.
export interface FormatData {
  columns: { name: string; type: string }[]
  rows: (string | null)[][]
}

// spec: the context of one format call. `source` is the table the result
// was read from, when PlumeSQL knows it (a query on one table) and every
// copied column is one of its columns: its
// schema, its name and the columns that identify a row (the primary key,
// or a unique index standing in for one; empty when there is none).
// `purpose` says whether the text goes to the clipboard or to a file.
export interface FormatContext {
  source?: { schema: string; table: string; key: string[] }
  purpose: 'copy' | 'save'
  log: (...args: unknown[]) => void
}

// spec: an inspector. `match` selects the columns whose values it reads
// (a ColumnMatch, usually by type); `label` names what it decodes to in
// the value tab's face toggle ("Decode <label>"), defaulting to the
// column's type. `inspect` is called with one NON-NULL value as the
// server's text and the surface asking, in the sandboxed worker (no DOM,
// bounded by extensions.runTimeoutMs). It answers an Inspection, or
// null / undefined to DECLINE (not this inspector's value), which lets
// the next matching inspector, or the value's plain face, have it. A
// throw or a timeout is a decline too, logged once per module version.
export interface GridInspector {
  match: ColumnMatch
  label?: string
  inspect: (value: string, ctx: InspectContext) => Inspection | null | undefined | Promise<Inspection | null | undefined>
}

// spec: the surfaces an inspection is shown on, each with its own room:
// 'hover' the grid's hover card, 'peek' the strip above the peeked value
// (Space), 'value' the value tab's panel and subtitle, 'field' the
// preview under a row editor's field (called with what is typed, which
// need not be a stored value: a literal being written).
export type InspectSurface = 'hover' | 'peek' | 'value' | 'field'

// spec: the context of one inspect call.
export interface InspectContext {
  column: { name: string; type: string; index: number }
  surface: InspectSurface
  // The sketch box the surface has room for, in CSS pixels: html wider or
  // taller than this is clipped.
  width: number
  height: number
  // The app theme's base, and the active theme's colours by role (the
  // palette a result view's ctx.palette carries), for a sketch painted in
  // concrete colours; the host's sketch classes follow the theme alone.
  theme: 'dark' | 'light'
  palette?: Record<string, string>
  log: (...args: unknown[]) => void
}

// spec: what an inspector answers. Every field is optional and a STRING
// (facts an array of strings); anything else is dropped, so an inspector
// can never hand a live object to the page.
export interface Inspection {
  // One line reading the value ("3 dims · min 0.5 · max 2.25"): the card's
  // text, the peek's strip, and on the 'value' surface the subtitle.
  line?: string
  // A small sketch as MARKUP (SVG, text formatting), rebuilt by the host
  // from the elements it knows (cleanCellHtml), within width x height.
  html?: string
  // The value tab's facts, one short span each, the first one the
  // headline ("Polygon", "SRID 4326", "10 points").
  facts?: string[]
  // A sentence under the facts (what the sketch is and is not).
  note?: string
  // The value in another SPELLING (EWKB hex decoded to EWKT): the value
  // tab shows it in its editor by default, a "Decode <label>" toggle flips
  // back to the value as stored, and Copy copies the face shown. On the
  // card and the peek the text is shown clipped. label names the spelling
  // in the toggle's tooltip ("EWKT"), title replaces that tooltip whole.
  face?: { label?: string; title?: string; text: string }
}

// spec: a rule reformats matched columns, adds a computed column, adds a
// companion column beside each matched column, or spreads each matched column
// into as many columns as its values call for.
export type GridRule = FormatRule | AddRule | CompanionRule | SpreadRule

// spec: a rule's optional data guard. `when(columns)` is a self contained
// predicate over the result's columns ({ name, type } each); the rule applies
// only where it returns true, and does NOTHING elsewhere (a computed column it
// adds is not added, a formatter it declares does not run). Like a view's
// `when`, it is compiled in isolation (no module closure), so it must not
// reference anything outside itself. A guard that throws or will not compile is
// treated as false. Absent means the rule applies wherever its scope allows.
export type RuleWhen = (columns: { name: string; type: string }[]) => boolean

// spec: reformat the columns a match selects.
export interface FormatRule {
  match: ColumnMatch
  // Higher wins when several rules format one column; equal keeps the later.
  // Omitted, it derives from the match's specificity.
  priority?: number
  when?: RuleWhen
  fn: GridFn
}

// spec: add a computed column with the given header.
export interface AddRule {
  add: string
  at?: ColumnPlacement // default 'end'
  when?: RuleWhen
  fn: GridFn
}

// spec: add a computed column BESIDE each column the match selects (not in place
// of it), reading that column's value. One rule fans out to one column per
// matched column, so "a `… ago` after every timestamptz" is a single rule. A
// rule with BOTH `match` and `add` is a CompanionRule.
export interface CompanionRule {
  match: ColumnMatch // the source columns to attach a companion to
  add: string // the companion's header; `{col}` becomes the matched column's name
  at?: 'after' | 'before' // which side of the matched column; default 'after'
  when?: RuleWhen
  fn: GridFn // `value` is the matched column's cell, as for a FormatRule
}

// spec: add SEVERAL computed columns beside each column the match selects, how
// many and which decided at run time from that column's values. `spread` reads
// a sample of the matched column's values (the first SPREAD_SAMPLE rows of the
// result) and answers the KEYS of the columns to add, in order; `fn` then fills
// each of them row by row, reading the matched column's cell as `value` and the
// column's key as `ctx.key`. "Every key of a json column as a column of its
// own" is one rule. A rule with `match` and `spread` is a SpreadRule.
export interface SpreadRule {
  match: ColumnMatch // the source columns to spread
  spread: (values: unknown[], ctx: SpreadContext) => string[] | Promise<string[]>
  // The added columns' header: `{key}` becomes the key, `{col}` the matched
  // column's name. Default '{key}'.
  add?: string
  at?: 'after' | 'before' // which side of the matched column; default 'after'
  when?: RuleWhen
  fn: GridFn // `value` is the matched column's cell, `ctx.key` the column's key
}

// spec: the context of a spread call.
export interface SpreadContext {
  column: { name: string; type: string; index: number }
  // Every column of the result, so a key that would repeat one's name can be
  // given another header.
  columns: { name: string; type: string }[]
  inputs: Record<string, string>
  log: (...args: unknown[]) => void
}

// spec: selects columns. Every field given must hold (AND); at least one.
export interface ColumnMatch {
  name?: string | RegExp // string = exact name; RegExp = tests the name
  // The PostgreSQL type as the header shows it. A STRING matches by the BASE
  // type, ignoring any precision / length modifier: 'numeric' matches 'numeric',
  // 'numeric(8,2)', 'numeric(12,4)', and 'character varying' matches
  // 'character varying(255)'. A RegExp tests the full type text, for a prefix or
  // family match (/^numeric/, /timestamp/).
  type?: string | RegExp
  index?: number | 'first' | 'last' // 0-based position, or the first / last
  // The column(s) the user named for the module's INPUT of this key (a
  // `column` or `multi-column` input, docs/GRIDJSSPEC.md): the rule formats
  // whatever the user picked, and nothing while the input has no answer.
  input?: string
}

// spec: where an added column goes.
export type ColumnPlacement = 'end' | 'start' | { before: ColumnMatch } | { after: ColumnMatch }

// spec: a rule's formula, called once per row in result order. Runs in a
// Worker (no DOM, bounded by a timeout); the module's own scope is in scope,
// per-call state that outlives the call is not.
export type GridFn = (value: unknown, row: GridRow, prevRow: GridRow | null, ctx: GridContext) => GridResult

// spec: a row's values, addressable by column NAME (row.amount) or POSITION
// (row[0]). Duplicate names resolve to the last; positions are unambiguous.
export type GridRow = { readonly [name: string]: unknown; readonly [index: number]: unknown }

// spec: the row and column context of a call.
export interface GridContext {
  i: number // this row's index in the whole result, from 0
  count: number // the result's total row count
  column: { name: string; type: string; index: number }
  prev: unknown // this column's own previous returned value, undefined on the first row
  // The answers to the module's inputs (a threshold, a colour, a column
  // name), every one a string, empty when the module declares none.
  inputs: Record<string, string>
  // A deliberate log line to PlumeSQL's Console, the same channel this formula's
  // console.log / warn / error is captured onto. A no-op when the run does not
  // collect logs (a copy, say). ctx.log(...) reads like console.log(...).
  log: (...args: unknown[]) => void
  // For a SpreadRule's column: the key its spread answered for it. Absent
  // for every other rule.
  key?: string
  // The formatting helpers (gridfmt.ts): ctx.fmt.number(value) and the rest,
  // the same object a formula written as text reaches as plain `fmt`.
  fmt: GridFmt
  // The server's configuration parameters the result's statement ran under,
  // by name, at once (ServerSetting, beside RefactorContext): the session's
  // own values when PlumeSQL read them, else what a new session starts
  // with. What shapes the server's text a formula reads (DateStyle,
  // IntervalStyle, bytea_output, lc_monetary) is here. Absent before
  // PlumeSQL 0.29.0: a formula that reads it MUST check that it is there.
  settings?: (names: string[]) => Record<string, ServerSetting>
  // spec: the values the result's statement ran with, by parameter name
  // ($words and {words} are 'words', $1 is '$1'), null for NULL; empty when
  // it has none. Absent before PlumeSQL 0.38.0.
  params?: Record<string, string | null>
}

// spec: what a formula returns. A plain value shows as text; a descriptor also
// decorates the cell. Any other value shows as its string. It must be
// SERIALIZABLE (the formula runs in a Worker and the result is posted back), so
// never an HTMLElement or other live object: custom markup is the descriptor's
// `html` string, and hand-built DOM belongs in a result view's render(root, ...).
export type GridResult = GridCellDescriptor | string | number | boolean | bigint | Date | null | undefined

// spec: only these fields are honoured, and only strings for the string ones,
// so a formula can never return a live object into the page.
export interface GridCellDescriptor {
  value?: unknown
  // A formatter class: the five built-ins (GridClass) are the ones PlumeSQL ships
  // CSS for. Any other class name is applied too, but an extension cannot add
  // the CSS to style it, so use `style` (inline CSS) for a custom look.
  class?: GridClass | (string & {})
  style?: string
  html?: string // MARKUP as a string, not an element; escape any data in it
  title?: string
  align?: 'left' | 'right' | 'center'
}

export type GridClass = 'fmt-ok' | 'fmt-bad' | 'fmt-warn' | 'fmt-muted' | 'fmt-strong'

// spec: one test of the module's own (docs/GRIDJSSPEC.md, Tests). `part` names
// what it calls: `rules:<n>` or `inspectors:<n>` by place from 1 (a rule
// that adds a column also `rules:<its column>`), `formats:<id>`,
// `refactors:<id>`. `input` is what the host would hand that part (a rule's
// value and row, an inspector's value, a format's columns and rows, a
// refactor's statement), `options` a refactor module's option values for
// this test, and `expect` what it should answer, compared structurally: the
// keys it names must match, others are free, a RegExp matches a string it
// finds in. Without `expect`, the part must answer without throwing.
export interface GridTest {
  name: string
  part: string
  input?: unknown
  options?: Record<string, string | number>
  naming?: Partial<NamingConvention>
  expect?: unknown
}

// spec: one object of the MODEL a lens or an export is handed (docs/GRIDJSSPEC.md,
// Lenses and exports): the database's relations, routines and types as facts,
// from the connection's dictionary, its statistics when they were read, and
// each comment as it will be (a pending one over the database's). `ref` names
// it (schema.name; a routine with its argument types); a fact the host does
// not have is absent, never guessed.
export interface ModelObject {
  ref: string
  oid: number
  schema: string
  name: string
  kind: string
  comment: string | null
  // The comment's tags (its trailing `@key: value` lines), by key.
  tags: Record<string, string>
  columns?: ModelColumn[]
  primaryKey?: string[]
  // One per table it references; `name` only when the host can pair it.
  foreignKeys?: { name?: string; columns: string[]; references: { schema: string; table: string; columns: string[] } }[]
  referencedBy?: { schema: string; table: string; columns: string[] }[]
  indexes?: { name: string; keys: string[]; unique: boolean; method: string }[]
  // Its CHECK constraints, each with its text as PostgreSQL renders it (`CHECK (price > 0)`,
  // NOT VALID or NOT ENFORCED included). Absent on a table with none.
  checks?: { name: string; definition: string }[]
  // The statistics when read (rows estimated, bytes, scans, the last read).
  stats?: { rows?: number; bytes?: number; seqScans?: number; idxScans?: number; lastRead?: string }
  routine?: { signature: string; returns: string; language: string; volatility: string; securityDefiner: boolean }
  // An enum's labels in order.
  values?: string[]
}

// spec: one column of a model object.
export interface ModelColumn {
  name: string
  type: string
  notNull: boolean
  default: string | null
  comment: string | null
  tags: Record<string, string>
}

// spec: what a lens or an export is told besides the model: the module's
// options, the app's version, the theme's base, what it is called for and,
// for an export, the refs the gesture covers.
export interface ModelContext {
  options: Record<string, string | number>
  // spec: the user's naming convention (NamingConvention), as a refactor's
  // ctx.naming. Absent before PlumeSQL 0.36.0.
  naming?: NamingConvention
  appVersion: string
  theme: 'dark' | 'light'
  purpose: 'lens' | 'export'
  selection?: string[]
  log: (...args: unknown[]) => void
}

// spec: a LENS: marks it lays over the model where the host draws it (a
// diagram's cards, a dictionary's preview, the object tree, Properties).
export interface GridLens {
  id: string
  label?: string
  description?: string
  annotate: (objects: ModelObject[], ctx: ModelContext) => LensMark[] | null | undefined | Promise<LensMark[] | null | undefined>
}

// spec: one mark of a lens: on an object (`object`, its ref) or one of its
// columns, a short `badge`, a `color` of the palette's names, a `severity`, a
// `text` for its tooltip and Properties, a `tint` (0 to 1, a card's heat) and
// a `group` (a legend entry). Read leniently: a mark naming no object of the
// model, an unknown color, a long string are cut or dropped, never an error.
export interface LensMark {
  object: string
  column?: string
  badge?: string
  color?: LensColor
  severity?: 'info' | 'warning' | 'problem'
  text?: string
  tint?: number
  group?: string
}

export type LensColor = 'accent' | 'muted' | 'text' | 'red' | 'amber' | 'green' | 'violet'

// spec: an EXPORT: the model written as a text another tool reads (DBML,
// PlantUML, dbt's sources), opened by the host as a new unsaved tab.
export interface GridExport {
  id: string
  label?: string
  description?: string
  // The file name's extension of what it writes (`dbml`, `puml`, `yml`).
  extension: string
  // The editor language to open it in, when the extension does not say it.
  language?: string
  export: (objects: ModelObject[], ctx: ModelContext) => string | { text: string; name?: string } | Promise<string | { text: string; name?: string }>
}
```

## Semantics

The rules below are normative. Where a rule is stated as MUST or NEVER, a file
that violates it is malformed and the offending rule is dropped, never applied
as guessed.

### 1. The default export

The default export is one of: an array of `GridRule`; an object with a `rules`
array (`{ version?, inputs?, rules, views?, inspectors?, formats?, refactors? }`, section 10 for `inputs`, section 11 for `inspectors`, section 13 for `formats`, section 14 for `refactors`); or a single `GridRule` on its own (an object that
carries an `fn`), a convenience so a one-rule file needs no array. An object
that carries only `views`, only `inspectors`, only `formats` or only `refactors` is valid too. A file may
hold as many rules as it likes, formatters and computed columns mixed. A default
export that is none of these (a bare object with neither `rules` nor `fn`, a
number, nothing) yields no rules. An empty array or `{ rules: [] }` is valid and
contributes nothing.

### 2. What makes a rule

A rule MUST carry an `fn` function. Then:

- a `spread` function with a `match` object is a **SpreadRule**: it adds
  several computed columns beside each matched column, decided from its
  values (section 12). Its `add`, when given, is the header template.
- `add` (a string) with a `match` object is a **CompanionRule**: it adds a
  computed column beside each matched column.
- `add` (a string) with no `match` is an **AddRule**: one computed column.
- a `match` object with no `add` is a **FormatRule**: it reformats matched
  columns in place.

A rule with neither `add` nor a usable `match`, or with no `fn`, is dropped.

Any rule MAY also carry a `when(columns)` **data guard**: a self contained
predicate over the result's columns (`{ name, type }` each). The rule applies
only where it returns true and does **nothing** elsewhere: an AddRule's,
CompanionRule's or SpreadRule's computed columns are not added, a FormatRule
does not run. The
guard is compiled in isolation (no module closure), exactly like a view's
`when`, so it MUST NOT reference anything outside itself; a guard that throws or
will not compile is treated as false. PlumeSQL runs it where the formulas
run (section 6: no network, no host interface), asynchronously and bounded
in time, once per guard and column set; until its answer arrives the rule
does not apply. It is the way to express "add a `name`
column only when both `first_name` and `last_name` are present" that a `match`
(which selects existing columns) cannot. Absent, the rule applies wherever its
scope (section 9) allows.

### 3. Matching (`ColumnMatch`)

A match selects a column when **every field it sets holds** (logical AND). An
empty match (`{}`) sets no field and therefore selects nothing.

- `name` as a string matches the column name **exactly**.
- `name` as a `RegExp` matches when the expression **tests true** against the
  column name. A `RegExp` that cannot be constructed matches nothing (it never
  throws).
- `type` as a **string** matches the column's PostgreSQL type by its **base
  name**, ignoring any precision or length modifier: `'numeric'` matches
  `numeric`, `numeric(8,2)` and `numeric(12,4)`; `'character varying'` matches
  `character varying(255)`. The base is the type text with its first
  parenthesized group removed, so a suffix like `without time zone` is kept
  (`'timestamp without time zone'` still matches its `(3)` form). A **schema
  qualification** is ignored the same way: PostgreSQL's `format_type` names a
  type `public.geometry` when its schema is off the `search_path`, and
  `'geometry'` still matches it (a string that names the schema,
  `'public.geometry'`, matches only the qualified form). An exact full
  string (`'numeric(8,2)'`) matches only that. A column whose type is unknown
  matches only `type: ''`.
- `type` as a **RegExp** tests the **full type text** (modifier included), for a
  prefix or family match: `/^numeric/`, or `/^(smallint|integer|bigint|numeric|real|double)/`
  for every number type. A `RegExp` that cannot be constructed matches nothing.
- `index` matches the column's 0 based position. `'first'` is position 0;
  `'last'` is the final column (position `count - 1`).
- `input` names one of the module's `column` or `multi-column` inputs (section
  10) and matches the column, or each of the columns, its answer names. An input
  with no answer matches nothing, so the rule formats no column until the user
  picks one; a key that is not a column input of the module matches nothing
  either, and a host SHOULD warn about it.

### 4. Precedence when several formatters match one column

A column wears at most one formatter. When more than one FormatRule matches it,
the winner is the one with the highest **priority**. A rule's priority is its
explicit `priority`, or, when omitted, its match **specificity**:

- an exact `name` (string), or an `input`, is the most specific,
- then `index`,
- then a `name` `RegExp`,
- then `type`;
- a match that sets more fields is more specific than one that sets fewer.

On an exact tie, the rule listed **later** in the file wins. An AddRule and a
CompanionRule never compete for a column; they contribute their own new columns.

A computed column (an AddRule's, or each of a CompanionRule's) MAY wear a
formatter too, by the same precedence, chosen among the FormatRules in scope
from every module, its own included. It has no PostgreSQL type and no
position among the result's columns, so only a match by its **header** selects
it: `name` (a string or a `RegExp`) or an `input` whose answer names the header;
a match that also sets `type` or `index` never selects a computed column. The
formatter runs right after the computed value on the same row, with that value
as its `value` and its own `ctx.prev` and `ctx.inputs`; the cell shows the
formatter's return, while the ROW keeps the raw computed value (later rules, the
next row's `prevRow` and the computed column's own `ctx.prev` see the number,
not the formatted text). A formatter that throws on a row leaves that computed
cell undressed. A host SHOULD count computed columns as columns wherever a
column input is answered or checked.

A host MAY let the file that produces a result shape it with formulas of
its own, beside the modules' rules (PlumeSQL: a script's `-- @format` and
`-- @computed` lines, docs/ACTIONSPEC.md 8.35 and 8.36). Such a format is
the consuming file's word and SHOULD win over every module's formatter of
the same column, whatever their priorities; among its own, the same
specificity applies, and on a tie the line nearer the query.

### 5. Placement (`at`)

An AddRule's `at` places its computed column in the grid: `'end'` (the default)
appends it, `'start'` puts it first, and `{ before: ColumnMatch }` /
`{ after: ColumnMatch }` put it next to the first real column the match selects.
Several computed columns keep their definition order within the same placement. A
`before` / `after` whose match selects no visible column, or a frozen one (a
computed column never freezes), falls back to the end.

A CompanionRule's `at` is simpler, since it is relative to the column it attaches
to: `'after'` (the default) places the companion just after each matched column,
`'before'` just before it. The header is a template in which `{col}` is replaced
by the matched column's name, so one rule adds distinct headers across several
matches (`{col} ago` becomes `created_at ago`, `updated_at ago`).

### 6. The formula call (`GridFn`)

`fn` is called once per row, **in result order**, with `(value, row, prevRow,
ctx)`:

- `value` is the matched column's cell for a FormatRule, and the SOURCE
  column's cell for a CompanionRule (the column it sits beside); `undefined` for
  an AddRule (a plain computed column has no source cell).
- `row` is the current row, addressable by column **name** (`row.amount`) and by
  **position** (`row[0]`). Duplicate column names resolve to the **last**;
  positions are unambiguous. The backing object has a null prototype, so a
  column named like an `Object` member (`constructor`) does not collide.
- `prevRow` is the row above in result order, or `null` on the first row. It
  **includes the computed columns' values** for that row (a computed column
  writes its value back onto its row, so both later rules on the same row and the
  next row's `prevRow` see it).
- `ctx` carries `i` (this row's **absolute** index in the whole result, not the
  visible window), `count` (the result's total rows), `column` (`{ name, type,
  index }` of the column the rule runs for), `prev` (this column's **own**
  previous returned value; this is what makes a running total possible),
  `inputs` (the answers to the module's inputs, section 10, every one a string;
  an empty object when the module declares none), and
  `log` (a function that writes a line to the host's log, like `console.log`),
  `fmt`, the formatting helpers (below), and `settings(names)`, the server's
  configuration parameters the result's statement ran under, by name (each a
  `ServerSetting`, the same facts and the same rules as a refactor's
  `ctx.settings`, section 14): what shapes the server's text a formula reads
  (`DateStyle` the order of a date's day and month, `IntervalStyle` an
  interval's form, `bytea_output` hex or escape, `lc_monetary` a money
  value's symbol and separators). A host computes them only when a rule's
  code asks. `settings` is absent before PlumeSQL 0.29.0. `params` holds the values
  the result's statement ran with, by parameter name (`words` for `$words`,
  `{words}` and `:words`, `$1` for `$1`), `null` for NULL and an empty object
  when it has none: those of the run that gave the rows, not what a form shows
  since. It is absent before PlumeSQL 0.38.0.
  - `prev` threads over the rows the host computes together. When the result is
    small enough to compute at once, that is the WHOLE result, so a value that
    accumulates down the rows (a running total) is correct end to end. On a large
    result the host computes a block at a time, so `prev` is `undefined` at each
    block's first row and a running total **resets at block boundaries**. A value
    that must accumulate over an arbitrarily large result belongs in SQL (a window
    function), since the host cannot hold every row of a large result at once.

A formula (and the module's top level when its rules are read) runs where it
can reach neither the network nor the host's own interface: PlumeSQL starts
the worker from a blob inside a sandboxed, opaque-origin frame whose policy
allows no connection at all, so `fetch`, `XMLHttpRequest`, `WebSocket` and a
dynamic `import()` of a URL all fail. A remote library the file imports
statically is fetched by the host, on its allowlist, and handed over as a
module, and only from a host on the user's allowlist.

A formula runs as the **live function the module exported**, so it MAY call
helper functions and read top-level bindings (constants, lookup tables) declared
in the same file: the module's own scope is in scope. What it MUST NOT depend on
is per-call mutable state that outlives the call, since the host may run rows in
separate passes and in a fresh Worker each time; a helper and a frozen lookup are
fine, an accumulator at module scope is not (use `prev` / `prevRow` for that).

A rule file MAY `import` from other files, so shared helpers live in one place.
A conforming host resolves a static import specifier to a file it can read and
runs the imported module in the same graph, so an imported binding is in scope
like a local one. PlumeSQL resolves two specifier forms and leaves the rest for the
engine to reject:

- **the extension alias** `$ext/<id>/<path>` (the SvelteKit `$lib`
  convention): a file of the extension with that id, installed or the
  user's own, read from that extension's directory; and
- **relative** `./x.js`, `../lib/x.js`, read from the importing file's own
  extension and folder.

A specifier that names a package (`lodash`), a URL, an unknown `$name`, or a path
that climbs above a store root does not resolve (there is no package tree behind
a grid extension). Imports SHOULD form an acyclic graph; a host MAY refuse a
cycle. Dynamic `import()` is not resolved.

An inline rule authored in the host UI (a formula typed as a string, not a file)
is compiled from its source and is self contained by nature; there, a body with
no `return` is treated as a single returned expression, and the formatting
helpers are in scope as plain `fmt` as well as `ctx.fmt`.

**The formatting helpers.** `ctx.fmt` holds the shapes a format most often
wants, each one call, so a formula stays short. Each leaves a value it cannot
read UNCHANGED, and NULL above all, so a NULL cell keeps showing NULL:

| Helper | What it returns |
|---|---|
| `fmt.number(value, options?)` | the number with the locale's group separators, right aligned; `options` are `Intl.NumberFormat`'s |
| `fmt.currency(value, currency = 'USD', options?)` | the number as an amount of money in the currency named by its ISO code, right aligned |
| `fmt.percent(value, digits = 0)` | a fraction as a percentage: 0.25 reads 25% |
| `fmt.date(value)` | the day of a date or timestamp, `YYYY-MM-DD` |
| `fmt.ago(value)` | how long ago (or ahead) a timestamp is, with the exact value as the cell's title |
| `fmt.yesNo(value, yes = 'Yes', no = 'No')` | a boolean in words, `fmt-ok` for true and `fmt-bad` for false |
| `fmt.upper(value)`, `fmt.lower(value)` | the text in capitals, in small letters |
| `fmt.tag(value)` | the value in a rounded tag, its text escaped |
| `fmt.mark(value, words)` | the value with every place `words` (one text or a list of them) stands in it marked, in any case; the words are plain text, never a pattern, and the cell's value stays as it was. Since PlumeSQL 0.38.0 |
| `fmt.dimNull(value, text = '(null)')` | NULL as a dimmed word |
| `fmt.escape(text)` | the text made safe to put into a descriptor's `html` |

A numeric value that arrives as decimal text keeps its exact digits on its way
to the separators where the engine's `Intl.NumberFormat` reads decimal strings.

A formula MAY write to the host's log through `ctx.log(...)` or the standard
`console` (`log`, `info`, `debug`, `warn`, `error`, and `dir`, `trace`, `group`,
`assert`, `table`), which the host captures while it computes the on-screen
window. A conforming host SHOULD surface that output where it shows its own
messages, fold consecutive identical lines with a count (as a browser console
does), and MAY cap the volume, since a formula runs once per row. Output is
advisory: it never changes a cell, and a host that does not collect it runs the
formula unchanged (`ctx.log` is then a no-op).

### 7. The return value (`GridResult`)

- A plain value (string, number, boolean, bigint, Date, null, undefined) becomes
  the cell's text, and is also what a copy or export writes.
- A **descriptor** object decorates the cell. Only the fields in
  `GridCellDescriptor` are honoured, and only strings are accepted for the string
  fields (`class`, `style`, `html`, `title`), so a formula can **never** return a
  live object or element into the page. An object that sets none of those fields
  is treated as a plain value, not a descriptor.
  - `class` is one of the theme aware formatter classes: `fmt-ok`, `fmt-bad`,
    `fmt-warn`, `fmt-muted`, `fmt-strong`.
  - `style` is inline CSS. A host MUST drop a style that could make the
    browser fetch or run something (`url(`, `image-set(`, `@import`,
    `expression(`, a `javascript:` or `data:` value, a backslash escape).
    PlumeSQL drops the whole style.
  - `align` is `'left' | 'right' | 'center'`; any other value is ignored.
  - `title` is the cell's hover text.
  - `html` is markup **as a string** (not an element), rendered in place of the
    text. A host MUST NOT insert it as received: the file is extension code and
    the values it wraps come from the database. PlumeSQL READS the markup and
    REBUILDS the cell from what it recognises, text formatting (`span`, `div`,
    `b`, `strong`, `i`, `em`, `u`, `s`, `small`, `sub`, `sup`, `mark`, `code`,
    `br`) and drawing (`svg`, `g`, `path`, `circle`, `ellipse`, `rect`, `line`,
    `polyline`, `polygon`, `text`, `tspan`, `title`), each with its
    presentational attributes (`class`, `style`, `title`, the SVG geometry and
    paint attributes). Everything else is gone: scripts and their content, event
    handlers, links, images, frames, any value that could fetch. An unknown
    element's text stays as text. The author SHOULD still escape interpolated
    values, so a value that happens to look like markup reads as itself.
- Unknown descriptor fields are **ignored** (forward compatibility); a `value`
  alongside them is still honoured.

### 8. Failure

A formula is the author's own code and a broken one never breaks the grid. If a
formula throws, or will not compile, a **computed** column shows `ERR` and a
**formatter** falls back to the raw value. Either failure is reported **once**
to the Console (not per row, not per window).

### 9. Identity and scope (the `.plumesql.js` name is identity; `@for` / `@query` scope)

Identity and scope are SEPARATE. What makes a file an extension is its NAME; where
it applies is decided by leading `//` comment markers, which the export does not
carry:

```js
// @for <target>
// @query <query>
```

**Identity.** The `.plumesql.js` name is what makes the file an extension. Its name
is a claim no other tool makes, so the host loads, parses and shows it as an
extension whether or not it carries any marker. (The older `.plume.js` spelling
is the same extension under the product's previous name; the older still
`.grid.js` spelling is generic JavaScript a project might hold for its own
reasons, so a `.grid.js` is an extension ONLY when it also carries a `// @for`
marker, the way a query extension (`.plumesql.sql`) is known by its annotations;
this transitional rule is the one place a marker still decides identity.) The
host searches the same three places query and command extensions come from
(the opened workspace, the workspace's own scripts store, the shared scripts
store), skipping `node_modules`, `vendor` and hidden directories.

**Unscoped means nowhere.** A recognized `.plumesql.js` with NO scope marker (no
`@for` and no `@query`) applies to no result: it is a known extension waiting to be
attached. (PlumeSQL's per grid "apply extension" gesture is
what writes a marker to attach an unscoped, or otherwise out of scope, extension.)

**`@for` `<target>`** scopes to a result's SOURCE. It is one of:

- **`global`**: every result, in every workspace. A reserved word, not a script
  name. Keep the file in the global scripts store so it loads everywhere.
- **`workspace`**: every result in the workspace. A reserved word. Keep the file
  in the workspace (its own files, so a team keeps it in source control beside
  its `.plumesql.sql` files, or the workspace scripts store). A workspace rule wins
  a formatter tie over a global one.
- **A script**: the file's rules apply only to results of that script. A bare
  target matches the result's source file by base name (extension
  insensitive), so `// @for report.sql` and `// @for report` both match
  a result run from `report.sql` in any store. A store qualified target,
  `// @for <store>:<name>`, matches only when the result's file lives in that
  store too, telling apart same-named scripts across the stores. The store word
  mirrors the breadth words: `global:` is Global Files, shared by every workspace (reads the same as the
  breadth `global`), `workspace:` the workspace files, and `scripts:`
  Global Files that are only in this workspace (the one realm with no breadth word). The
  spelling `globalscripts:` is also accepted. Because the scope is a marker
  and not the file's name, **several files may target the same script**. (A script
  literally named `global` or `workspace` is reached store qualified, e.g.
  `// @for scripts:workspace`, which is never a bare reserved word.)
- **A store**: a store word with an EMPTY name, `// @for <store>:`, is a store
  wildcard: every result from that store, whatever the script name (`scripts:`,
  `workspace:`, `global:`). A BARE `scripts` (and the `globalscripts` alias) reads
  the same as `scripts:`, not a script named `scripts`; `global` and `workspace`
  are the exception (bare they are the breadth words, so their store forms take
  the colon). It matches a result that came from a file in that store; an ad hoc
  query (no file) is reached only by a breadth word.
- **A union**: several targets apply if ANY of them does, whether comma-separated
  on one line (`// @for scripts:, workspace:` is every result from either local
  store, leaving the shared store out) or written as several `// @for` lines,
  which combine the same way. A breadth word among the targets still widens to
  every result. The per grid "apply extension" gesture attaches an extension to a
  new file or directory by APPENDING another `@for` line, so a union accretes.

The reserved words `global` and `workspace` narrow nothing (every result); the
global/workspace difference is realized by WHERE the file is kept, which decides
when it is loaded at all. Location governs only availability.

**`// @query <query>`** optionally narrows further to one query, matched by its
full text normalized (comments stripped, whitespace collapsed, a trailing
semicolon dropped) on both sides; the query is written in full (not a hash), so
the marker reads plainly, and an inline `--` comment cannot corrupt the one-line
marker. A `@query` whose value is a single identifier (bare or `schema.table`) is
a TABLE scope instead: it matches by the result's own source relation (the
single editable relation the server resolved), so
every form of the table's result matches (`select *`, `select * where …`, a
browse, an FK step), not one query text. A single word is read as a relation
name, not as a query text (a one-word statement has no result to match), so
this does NOT depend on the DDL snapshot being loaded; the dictionary is consulted
only to REJECT a name it positively knows is not a relation (a table, view,
materialized view or foreign table), which then matches as an exact query.
Like `@for`, `@query` may be written several times (a union: any of the queries or
tables matches), and the per grid "apply extension" gesture appends another
`@query` line to bind an extension to the current result's query. `@query` may be
the ONLY scope marker (bind by query alone); when both are present a result must
match `@for` AND one of the `@query` values. Scope is not a security boundary; it
only decides where formatting shows.

### 10. Inputs

A module MAY declare `inputs` beside its rules, in the object export
(`{ inputs, rules }`). An input has the shape of a view's input
(`ViewInput`, declared in plumesql-extension.d.ts): a `key`, a `kind` (`column`, `multi-column`,
`choice`, `number`, `text` or `color`), a `label`, and optionally `options` (a choice's
constants), `types` (the type families a column input offers), `default` and
`description`. A malformed entry is dropped, as a view's is. The list belongs to
the module's rules together, not to one rule, and it is separate from any
view's inputs in the same file.

The host resolves one answer per input for each result the module applies to,
in this order: the user's own pick for that result's query, then a script's
`-- @inputs` line above the query or in the file's header (docs/ACTIONSPEC.md
8.30; a prefix `-- @inputs <id>: ...` answers this module alone), then the
input's `default`, then nothing (an empty string). A host MUST NOT guess a
column for a column input that has no answer: an unanswered `match: { input }`
selects no column, so a rule is never pointed at a column the user did not name.

An input without a `default` is REQUIRED. When the module is applied to a fresh
result and a required input has no answer, a conforming host SHOULD ask for it
once, in the form it uses for a view's inputs; it MUST NOT ask on its own for a
result it restored (startup opens nothing), and it SHOULD keep a way to change
the answers at any time. Every formula receives the answers as `ctx.inputs`,
and a new answer recomputes the module's cells like an edited formula does.

### 11. Inspectors

A module MAY declare `inspectors` beside its rules and views, in the object
export (`{ rules?, views?, inspectors }`). An inspector READS ONE VALUE of a
column it matches and answers what the value is: a reading line, a few facts,
a small sketch, the value decoded into another spelling. It never shapes the
grid; the host owns every surface its answer shows on and draws them the same
way for every inspector (the grid's hover card, the peek strip, the value
tab's panel, subtitle and face toggle, the row editor's field preview). It is
the extension point for types whose text a person cannot read at a glance:
the types a PostgreSQL extension brings (PostGIS geometry, pgvector), which
the host never reads itself, and core types alike (hstore, ranges, ltree,
inet, tsvector, an image in a bytea).

An inspector is `{ match, label?, inspect }` (`GridInspector` in the type
block):

- `match` is a `ColumnMatch` (section 3) and MUST name a column by `name`,
  `type` or `index`; a match on an `input` is refused (an inspector reads
  single values where no input form is asked) and the entry dropped, like an
  entry with no `inspect` function. A type match is the usual one.
- `label` names what the value decodes to on the value tab's face toggle,
  "Decode <label>"; absent, the column's type (without schema and modifier)
  names it.
- `inspect(value, ctx)` is called with ONE non-NULL value, as the server's
  text, and the `InspectContext`: the column, the `surface` asking, the sketch
  box that surface has room for (`width` x `height`, CSS pixels), the theme's
  base and colours, and `log`. It runs where the formulas run (section 6: a
  sandboxed worker, no DOM, no network, bounded by the host's timeout), in a
  worker the host keeps WARM for the module's current version, so the module
  is imported once, not per value; module-level state MAY persist between
  calls of one version and MUST NOT be relied on across versions. It MAY
  return a Promise.

What `inspect` returns (`Inspection`), every field optional and a string
(`facts` an array of strings; anything else is dropped, and each field is cut
to the host's limits):

- `line`: one line reading the value. The hover card's text, the peek's
  strip, and on the `value` surface the part of the subtitle after the type.
- `html`: a small sketch as markup, within the surface's box. The host
  rebuilds it from the elements it knows (text formatting, and SVG: `svg`,
  `g`, `path`, `polyline`, `polygon`, `circle`, `ellipse`, `rect`, `line`,
  `text`) with their drawing attributes only, exactly as it does a cell
  descriptor's `html` (section 7): no script, handler, link or image survives.
  The host paints SVG in the theme's colours BY CLASS wherever the markup
  names no colour of its own: shapes stroke in the accent, a `path.closed` or
  a `polygon` fills faintly, a `circle` fills, a `line.axis` is a quiet zero
  line. An explicit `fill` / `stroke` attribute or inline style wins.
- `facts`: the value tab's facts, one short span each; the first is the
  headline (the kind of thing the value is).
- `note`: one sentence under the facts (what the sketch is and is not).
- `face`: `{ text, label?, title? }`, the value in another SPELLING (EWKB hex
  decoded to EWKT). The value tab shows the face by default in its editor,
  with a "Decode <label>" toggle back to the value as stored; its Copy copies
  the face shown. The card and the peek show the face text clipped. `label`
  names the spelling in the toggle's tooltip, `title` replaces the tooltip.

Returning `null` or `undefined` (or an object carrying none of the fields)
DECLINES: the value is not this inspector's to read. A throw, a timeout and a
module that will not load are declines too, and the host logs the failure once
per module version (not once per value). The `surface` lets one inspector
answer each surface in its own room: `'hover'` (a card of about 430 x 120),
`'peek'`, `'value'` (the full reading: facts, note and face) and `'field'` (a
row editor's input, called with what is TYPED, which may be a literal being
written rather than a stored value; debounced by the host, so typing asks
once per pause). Answering only the fields a surface shows is the norm.

**Order.** For a column, the candidates are every in-scope inspector whose
match selects it (scope as a rule's, section 9), the more specific match
first (section 4's specificity) and the later declared first on a tie, and
after them the host's own readings of core types. The first that answers
wins; a decline hands the value to the next. So an extension's inspector for a
type always wins over the host's own reading of that type. A host MUST gate
its own readings on the column's DECLARED type, never on what a value looks
like (a text column holding hex is text); the one heuristic it MAY keep is
reading a text value that parses as JSON as JSON in its value tab, and only
after every inspector that claims the column declined.

**Tooltips.** A column some inspector reads (on the hover surface) carries no
native tooltip: the raw dump is the noise the card replaces.

### 12. Spread rules

A SpreadRule (`match` and a `spread` function) adds several computed
columns beside each column its match selects, as many and with the keys
its `spread` answers for that column. It is a CompanionRule whose number
of columns is decided at run time: "every key of a json column as a
column of its own" is one rule.

**The spread call.** For each matched column, PlumeSQL calls
`spread(values, ctx)` once with that column's values in the first 500
rows of the result (fewer when the result is shorter), as the server's
text, NULL as `null`. `ctx` carries the matched `column` (`name`, `type`,
`index`), every `columns` of the result (so a key that would repeat a
column's name can be given another header), the module's `inputs` and
`log`. It runs where the formulas run (section 6: in the sandbox, no
network, no host interface), with the module's closure, bounded by the
same time limit; it MAY return a promise. It answers the KEYS of the
columns to add, in order: an array of strings. Only non-empty strings of
at most 200 characters count, a repeated key counts once, and at most 50
keys become columns beside one matched column; the rest are left out and
the Console says how many.

**When it runs.** The spread runs once those rows are in: when the
result's first 500 rows have arrived, or when a shorter result is
complete. Until then, and until its answer arrives, the matched column
gets no spread columns (a spread, like a guard, grants nothing by
default). The answer holds for that result: keys that first appear past
row 500 add no column. Running the query again, changing the module's
input answers or editing the module asks again.

**The columns.** Each key becomes one computed column on the rule's side
of the matched column (`at`: `'after'`, the default, or `'before'`), in
the answered order, under the header the `add` template makes: `{key}`
becomes the key and `{col}` the matched column's name; without `add`
the header is the key itself. Like a companion's, each column's `fn` is
called per row with the matched column's cell as `value`, and its key as
`ctx.key`. The columns are computed columns like any other: a formatter
may dress them by header, a column input may name them, and they copy and
export with the rest.

**Failure.** A spread that throws, rejects, runs out of time or answers
something other than an array adds no columns for that column; the
reason goes to the Console once per rule. A `fn` that throws marks its cell
as for any computed column (section 8).


### 13. Formats

A file's `formats` (an array of `GridFormat`) adds shapes to the result
grid's Copy and Save, beside the host's built-in ones (tab and comma
separated, a JSON array, JSON objects, a Markdown table). An entry is
dropped, and the editor's inline check says why, when it has no `format`
function, when its `id` is not 1 to 48 lowercase letters, digits and
hyphens starting with a letter or a digit, when its `id` repeats an earlier
entry's in the same file, when its `label` is not a non-empty string, or
when `extension` is given and is not a short file extension (1 to 10
letters and digits, a leading dot allowed and ignored). `extension`
defaults to `txt`.

**Which shapes are built in.** The host keeps the formats for exchanging
data built in, because they must work at any size: tab and comma
separated text and the two JSON shapes are written by the host itself,
and a Save or a table's Export Data in one of them streams every row,
millions included, with no row limit. The Markdown table is built in too,
since the host's own surfaces (the Console's line) print one. A
format an extension adds is made on the page, in its sandbox, from at
most the copy row limit; it suits the shapes that generate code or serve
one purpose (SQL statements, an HTML or a LaTeX table, a shape a team
agreed on), which is where extensions belong.

**Identity.** A format is named `<extension id>/<format id>` (the
extension's marketplace id, the directory its file lives in). That name is
what the host's copy and save format settings hold, so a choice survives a
restart and, while the extension is not installed, still names it: the host
then copies and saves in its default shape and shows the stored name as
chosen but absent, and never rewrites the setting.

**Where it is offered.** On EVERY result, once the extension is installed
and extensions are on: in the menus that copy or save once in a shape of
the user's choosing, and in the ones that choose the shape the copy
shortcut and the save use. Unlike a rule, a view or an inspector, a format
has no scope (section 9): a copy and a save are gestures the user makes
on purpose and in a shape they picked by name, so a scope could only hide
a choice they already made. Two extensions never collide, since the name
carries the extension id. The host MAY also offer them where it reads a
relation's rows directly rather than a result's (a table's or a view's
copy or export of its data); there `ctx.source` names that relation
exactly (below) and the rows are its first rows up to the copy row limit.

**The call.** `format(data, ctx)` runs in a sandboxed worker (no DOM, no
network, no host interface), once per copy or save, with:

- `data.columns`: the columns being copied, `{ name, type }` each, in the
  order the grid shows them, hidden ones left out;
- `data.rows`: their rows, each value the server's text or `null`; a
  column a rule formats or computes carries what the grid SHOWS, as a copy
  in a built-in shape does;
- `ctx.source`: `{ schema, table, key }` when the host knows the table the
  result was read from (a query on one table) AND every copied column is a
  column of that table (none an expression, none computed by a rule),
  `key` the columns that identify a row (the primary key, or a NOT NULL
  unique index standing in for one; empty when there is none); absent
  otherwise. When the rows are a relation's own, read directly, it is
  always present: `table` names the relation (a view included) and `key`
  is its primary key, empty for a relation without one;
- `ctx.purpose`: `'copy'` or `'save'`;
- `ctx.log`: a line to the host's Console, like a formula's.

It returns ONE string, or a promise of one: the clipboard's text or the
file's content. The rows are what a copy takes: the selection, or every row
when nothing is selected or the gesture was Copy All / Save All, at most the
host's copy row limit. A save in an extension's format is made on the page
from those rows, so the copy row limit applies to it too; the host says so
in its Console when it cut the rows. The host's header switch (column names on
a first line) means nothing to a format and is not offered with one.

**Failure.** A format that throws, rejects, returns anything but a string,
cannot load or runs longer than the host's limit (at least ten seconds, more
when the host's extension time limit is larger) fails the copy or the save
as a whole: nothing reaches the clipboard or the file, and the reason goes
to the host's Console.

### 14. Refactors

A module MAY declare `refactors`: rewrites the SQL editor offers on a
statement beside its own (the lightbulb, Ctrl+. or Cmd+.). A refactor is an
object with an `id` (lowercase letters, digits and hyphens, unique within the
module; a repeated id keeps the first) and a `refactor(statement, ctx)`
function. An entry without either is dropped and the editor's check of the
file says why. The host keys a refactor `<extension id>/<id>`. A refactor MAY
carry a `label`, what a host's settings call it (PlumeSQL: the Refactors
checklist, where it is turned off; at most 80 characters, the id when
absent), a `description`, one sentence on what it offers (at most 300
characters), and an `example`, a short piece of the SQL it writes
(`limit 100`, at most 200 characters), which a host shows with it.

**Alone in its module.** A module that declares refactors MUST declare
nothing else beside them but its checks (below) and its options: no rules,
views, inspectors or formats (empty lists are nothing). In the Marketplace such a module is a REFACTOR extension
(`"kind": "refactor"` in its manifest, the same `.plumesql.js` file), and
a grid extension's module declares no refactors (the Marketplace's kinds). The editor's rewrites and a result's dressing are wanted in
different places (a refactor everywhere, a sketch only where a script asks
for it), and the scope belongs to the whole extension, so they live in
extensions of their own. A module that mixes them keeps its rules, views,
inspectors and formats and its refactors are not read; the editor's check of
the file says so.

**Where.** A refactor is scoped like a rule (section 9), read against the
EDITOR: `@for` against the script the statement is in, `@query` against the
statement's text and, for a table target, the statement's one table. A
`-- @extension` naming the extension in the script's header or above the
statement applies it there whatever its scope, as it does a rule to a result;
unscoped, it applies nowhere. Within its scope a refactor decides for itself
whether it has anything to offer, from what it is given, and answers nothing
otherwise. Turning extensions off (`extensions.enabled`) turns them off.

**The call.** The host calls `refactor(statement, ctx)` whenever it asks its
own refactors for a statement: when the caret settles in one, and on Ctrl+. or
Cmd+.. It runs in the same sandbox as an inspector (no DOM, no network, no host
interface), with the module's closure, bounded by `extensions.runTimeoutMs`,
and MAY return a promise. Being asked on every caret move, a refactor MUST be
quick and MUST answer from what it is given; it cannot ask the server.

`statement` carries:

- `text`: the statement from its first code token to its end, the `;`
  included. Every offset (`caret`, an edit's `from` and `to`) indexes it.
- `caret`: where the caret stands in `text`. A host offers the same
  refactors wherever the caret stands in one statement, so a refactor SHOULD
  read the caret only to choose among several candidates of one kind (two
  `*`, two subqueries), and offer a single candidate from anywhere.
- `selection`: what is selected in `text`, `from` and `to`, when something is;
  absent for a bare caret, and before PlumeSQL 0.30.0. A refactor MAY offer
  something only for a selection, the user's way of naming the columns they
  mean. An offer a selection brings lights the lightbulb's dot, so it SHOULD be
  worth noticing.
- `keyword`: the leading keyword in lower case (`select`, `with`, `insert`,
  `update`, `delete`, ...).
- `tables`: the relations the statement reads or writes at its own level (its
  FROM and JOINs, an UPDATE's or a DELETE's target, an INSERT's table, an
  ALTER TABLE's table),
  resolved in the connection's dictionary; one the dictionary does not know
  is left out, a subquery's own tables are not listed. Each carries `ref`
  (how the statement names it), `alias`, the exact `schema` and `name`,
  `kind`, what the relation is as the dictionary names it (`table`, `view`,
  `materialized view`, `foreign table`, `hypertable` and the like; from
  PlumeSQL 0.29.0), its
  `columns` (`name`, the declared `type` as PostgreSQL prints it, `pk` its
  place in the primary key, `notNull` true when it can hold no NULL (NOT
  NULL, or in the primary key), `identity` (`always` or `by default`) for
  an identity column, `generated` (`stored` or `virtual`) for a column
  computed from the others, which an INSERT cannot set, `default` its
  DEFAULT expression as PostgreSQL prints it (`now()`,
  `nextval('orders_id_seq'::regclass)`), absent when it has none, `ref`
  the column a foreign key makes it reference), `timescale.timeColumn` when it is a TimescaleDB hypertable,
  `indexes` (each index's `name`, `method`, `unique`, key columns `keys` and
  operator classes `ops`) when the dictionary knows them, and `rows`, the
  statistics' row estimate, once the host has read the statistics (PlumeSQL
  reads them when the lightbulb's list is opened, so a refactor asked on a
  caret move before that sees no `rows`); a table never analyzed has none;
  and `constraints`, the names of its constraints (keys, foreign keys,
  checks, exclusions) when it has any.
- `query`: a query's MAIN SELECT, read by the host so a refactor carries no
  SQL parser of its own; absent for anything but a SELECT (or a WITH whose
  main statement is one) and for a set operation (UNION, INTERSECT,
  EXCEPT), whose branches no one list describes. Read at the statement's
  own level: a CTE's body and a subquery are not it. It carries `select`
  (`from` and `to` of the select list: an item appended goes at `to`, after
  a comma), `items`, `clauses`, `distinct` (true for SELECT DISTINCT and
  DISTINCT ON) and `end` (where the body ends, before its `;` and any
  trailing comment, so the query as a CTE is `text.slice(0, end)`). Each of
  `items` carries `text`, `from` and `to`, `name` (the column it gives the
  result: its alias, else the column it names, else the function it calls,
  else `?column?`), `alias`, `star` (`*` or `t.*`), `aggregate` (it is, or
  holds, an aggregate call that no OVER makes a window one), `column` (a
  bare column reference's parts, unquoted: `o.amount` is `["o", "amount"]`;
  a cast of one still names it) and `type`, the declared type when it is
  known: the result's, when the statement has run as written and its items
  line up with the result's columns one for one (no star), else the
  dictionary's for a column of its `tables`. `clauses` holds each clause
  after the list that the query writes, from its keyword to its last token:
  `into`, `from`, `where`, `groupBy`, `having`, `window`, `orderBy`,
  `limit`, `offset`, `fetch`, `for` (the locking clause).
  From PlumeSQL 0.26.2, once PostgreSQL's parser has loaded and when the
  statement parses, `query` also carries what that parser reads, facts and
  never a verdict, so a refactor that asks what a condition does carries
  no parser either: `joins`, the FROM's joins in the order written, each
  with its `kind` (`inner`, `left`, `right`, `full`, `cross` for a join
  with no condition), `natural`, the `table` (and `schema`) joined as the
  parser reads the name, or a subquery's or function's `lateral`, its
  `alias`, `keyword` (the join's words from LEFT, INNER, NATURAL or CROSS to
  JOIN: replacing them turns a LEFT JOIN into a JOIN; absent for a join
  inside parentheses), `on` (ON's condition) or `using`; `where`, the
  WHERE as an expression; and each item's `expr`, its expression without
  its alias. An expression (`RefactorExpr`) carries its `kind` (`and`,
  `or`, `not`, `operator`, `between`, `not between`, `in`, `not in`,
  `like`, `not like`, `ilike`, `not ilike`, `distinct` and `not distinct`
  for IS [NOT] DISTINCT FROM, `is null`, `is not null`, `column`,
  `constant`, `cast`, `function`, `subquery`, `case`, `other`), where it is
  written (`from`, `to`, its own parentheses outside, and
  `parenthesized` when it has some: an AND written inside an OR without
  them is one PostgreSQL grouped by precedence), and by kind: `op` (the
  operator as PostgreSQL names it: `<>` for both `<>` and `!=`), `args`
  (the operands in order: an operator's, a BETWEEN's value and bounds, an
  IN's value then its list, a LIKE's value and pattern, a null test's
  value, AND's and OR's terms, NOT's term, a cast's value, a function's
  arguments), `column` (a column's parts, unquoted), a constant's `value`
  (a string without its quotes; absent for NULL) and `type` (`string`,
  `number`, `boolean`, `null`), `name` (a function's, unqualified; a
  cast's type as the parser names it: `date`, `timestamptz`), `star` (the
  `*` of `count(*)`) and `over` (a window call). Where the text cannot be
  taken apart the way the parser reads it, an expression keeps its kind
  and place and has no `args`: offer nothing about it. On an older
  PlumeSQL these are absent; an extension that reads them offers the rest
  and keeps installing there.
- `where`: an UPDATE's or a DELETE's WHERE, read by PostgreSQL's own
  parser once it has loaded and when the statement parses, as an
  expression of the shape `query.where` has (`RefactorExpr`, above), from
  after the keyword to RETURNING or the statement's end; absent for any
  other statement (a SELECT's is `query.where`), for one without a WHERE
  and for WHERE CURRENT OF. From PlumeSQL 0.29.0; on an older one it is
  absent, and an extension that reads it offers the rest.
- `routine`: a CREATE FUNCTION's or CREATE PROCEDURE's facts, read by
  PostgreSQL's own parser, so a refactor that rewrites a routine carries
  no parser either; absent for any other statement and until the parser
  has loaded. It carries `kind` (`function` or `procedure`), `language` in
  lower case, `volatility` as declared (`immutable`, `stable`,
  `volatile`; absent when the statement declares none, which PostgreSQL
  reads as VOLATILE), `returns` (the return type as the parser names it:
  `int4`, `text`, `void`, `trigger`, with `setof ` before a set; absent
  for a procedure), `languageClause` (`from` and `to` of the LANGUAGE
  clause: a word added after it goes at `to`) and `body`, what the body
  does, absent when it does not parse and for a C or internal function:
  `writes` (a statement that is not a query, or a query with a
  data-modifying WITH), `dynamic` (SQL built at run time: EXECUTE, FOR ...
  IN EXECUTE, OPEN ... FOR EXECUTE, RETURN QUERY EXECUTE), `transaction`
  (COMMIT or ROLLBACK), `locks` (a query with FOR UPDATE or FOR SHARE) and
  `calls`, every function and procedure it calls, each name once in
  order, with its `volatility` from the connection's dictionary (absent
  for a name the dictionary does not know). These are facts, never a
  verdict: whether a body may be declared STABLE, for one, is the
  refactor's to decide.
- `definitions`, `names` and `selects` (PlumeSQL 0.36.0 and later), read by
  PostgreSQL's own parser: what a statement defines, what it names and what
  it selects, every offset inside `text`. Each is an array, empty when the
  statement has none, and absent until the parser has loaded and for a
  statement it refuses.
  `definitions` are the columns the statement defines or changes, each with
  `how` (`create table`, `add column`, `alter type`, `set default`), the
  `table` and the column's `name` as PostgreSQL stores them, `written`
  (where the name stands; absent for an ALTER COLUMN), `type` (`name` as
  the parser reads it, `int4`, `timestamp`, `timestamptz`, `bpchar` for
  `char(n)`, `serial`, `money`, with its `modifiers`, `array` when it is one,
  and the `text` that writes it, `from` and `to`; absent for SET DEFAULT),
  `default` (the expression's `text`, `from` and `to`) and `notNull`,
  `primaryKey`, `unique`, `references` (`table`, `column`), `identity` and
  `generated` when the definition says so.
  `names` are the names the statement MAKES, never one it only reads: a
  CREATE's (a table, a view, a materialized view, a sequence, a schema, a
  function, a procedure, a type, a domain, a trigger, an index), a
  column's in a CREATE TABLE or an ADD COLUMN, a constraint's, and a
  RENAME's new one (`renamed`). Each carries `kind`, `name` as stored (a
  bare name in lower case, a quoted one as written; `''` for a constraint
  or an index left unnamed, whose name PostgreSQL makes), `written` and
  `quoted`, `at` for an unnamed constraint or index (where `constraint
  <name> ` goes, or an index's `<name> `), `table` for what belongs to one,
  a constraint's kind as `constraint` (`primary key`, `unique`, `foreign
  key`, `check`, `exclusion`), `columns` for a key and an index on columns,
  `references` for a foreign key, `unique` for a unique index, and `uses`:
  how many more times the script writes that name, the making spot not
  counted, read by the words alone (comments and strings left out, a
  function's body read as text). A name another object shares counts too,
  so only `0` is sure: nothing else in the script names it.
  `selects` are every SELECT the statement holds, at every level, each with
  its `place` (`statement`, `with`, `subquery`, `exists`, `insert`, `view`,
  `table` for CREATE TABLE AS, `branch` for a side of UNION, INTERSECT or
  EXCEPT), `orderBy`, `limit` (where its LIMIT or FETCH keyword stands;
  LIMIT ALL is none), `offset` (its OFFSET keyword) and `stars` (every `*`
  and `t.*` of its select list).
  These are facts, never a verdict: whether a `timestamp` column is wrong
  for a table, or a LIMIT without ORDER BY in a subquery, is the
  extension's to judge.

`ctx` carries `serverVersion` (the connected server's major version, when
known), `options` (below), `queryPlace`, `paramStyle`, `result`, `settings`
and `log` (a line to PlumeSQL's Console, as for a formula). `paramStyle` is how the user
writes a run parameter, `$name` or `:name` (the Refactors settings): a
refactor that writes one follows it. `queryPlace` is where the user wants a
NEW statement a refactor writes (a count over the query, a preview of the
rows a change touches): `above` the statement, in the same script, or in a
new `tab`. A refactor that writes one SHOULD follow it: an edit at offset 0
for `above`, an offer with `tab` for `tab`.

`result` is what the statement returned the last time it ran AS WRITTEN,
its text unchanged since (compared without its comments and spacing), and
is absent before a run, after an edit, and for a statement that returned
no columns. It carries `columns` (`name`, the declared `type` as PostgreSQL
prints it) and `rows`, the first 50 rows at most, each an array of values
in column order: the server's text (what the grid shows), `null` for NULL,
a value longer than 4096 characters cut there. A refactor that depends on
the data (a key the JSON holds, the reference system a geometry is in, the
span of a time column) SHOULD offer it only when `result` is there, and
MUST NOT take the sample for the whole result: it is the start of it.

`settings(names)` answers, at once, the server's configuration parameters
the statement would run under, by name: the tab session's own values when
it has a session on the statement's connection (a SET it ran counts), else
what a new session starts with, each a `ServerSetting` (above). A name the
server does not have is absent, and so is every parameter that can hold a
secret or names the server's files (a standby's `primary_conninfo`, the
archive and restore commands, the SSL key and certificate files, the data
directory); a library's parameter the session loaded (pgvector's
`hnsw.ef_search`) carries its value alone, `type` and `context` empty.
It answers `{}` when PlumeSQL knows no parameters for the connection.
`settings` is absent before PlumeSQL 0.29.0: a refactor that reads it
MUST check that it is there and offer the rest without it (the extension
keeps installing on an older app). The parameters are facts: what they
mean for the statement (a LIMIT above `hnsw.ef_search`, a literal date
under a `DateStyle` that reads it day first) is the refactor's to judge.

**Options.** A module MAY declare `options` beside its `refactors`: the
settings its refactors read, which the user sets and the module never asks
for (a refactor runs on every caret move; it cannot stop to ask). An option
is an object with:

- `key`: its name, letters, digits and underscores with a letter first,
  unique within the module;
- `kind`: `choice`, `number` or `text`;
- `label`: what the settings say;
- `default`: REQUIRED, its value until the user sets one: a number for a
  `number` option, one of `options` for a `choice`, a string for `text`;
- `options`: a `choice`'s constants;
- `description` (optional): one sentence on what it does;
- `refactor` (optional): the id of the module's refactor it shapes. A host
  shows the option with that refactor; without it, with the extension.

An entry that breaks any of this is dropped and the editor's check of the
file says why. Each call's `ctx.options` holds every option the module
declares, by `key`: the user's value or the default, a number for a
`number` option and a string otherwise. A host keeps the values per user
(PlumeSQL: the `editor.refactorOptions` setting, keyed
`<extension id>/<option key>`, a workspace's value over the global one, set
in the Refactors settings and on the extension's page), never in the
module's file, and hands a refactor only values of the option's kind: a
stored value that is not one falls back to the default. Options belong to
refactor modules and model modules (section 16); a grid module's `options`
are not read (its rules have `inputs`, section 10).

**The naming convention.** Each call's `ctx.naming` (PlumeSQL 0.36.0 and
later; absent before) is the user's naming convention, one for every
extension, so a convention is set once wherever it is read: `case`
(`snake_case`, `camelCase`, `PascalCase` or `any`), `letters` (with
snake_case, the letters a name is written in without quotes: `lower`,
`upper` or `any`), `tables` (`any`, `plural` or `singular`), `prefix` (the
prefix every table name carries, empty for none), `objectNames` (keys,
constraints and indexes named `postgresql`'s way, by the `template`, or
`any`), `template` and `maxLength` (the longest name in bytes, at most 63).
They are facts: what breaks the convention is the extension's to say, and a
module that reads them declares no options of its own for them. (PlumeSQL:
the Naming settings, `naming.*`, a workspace's value over the global one.)
A module that reads them SHOULD say so with `follows: ['naming']` in its
default export; its page then shows the convention beside its own options,
and sets it there. `follows` names the PlumeSQL settings a module reads
besides its options, `naming` alone today; an unknown word is dropped and
the editor's check of the file says so. A module that does not say it still
gets `ctx.naming`.

**The answer.** A refactor answers an offer (`{ title, edits }`), an array of
them, or `null` / `undefined` for nothing. `title` is what the lightbulb's
list says (trimmed, at most 120 characters). `edits` replace
`text[from, to)` with `text`, all at once, as ONE undo step; offsets are
integers inside the statement and edits MUST NOT overlap. An offer that
breaks any of this is dropped whole, and at most 20 offers of one call are
read. The host lists the offers after its own refactors, every extension's in
the order the extensions load, and names on each offer the extension it
came from, as a way to its page (PlumeSQL: the extension's cube at the
end of the lightbulb's row); the extension says nothing about it. An offer MAY carry `tab` instead, the text of a NEW
statement (at most 1,000,000 characters): choosing it opens that statement
in a new tab and leaves the script as it is; its `edits` are then ignored
and may be empty. (PlumeSQL: the tab is an unsaved script named after the
offer's title, without a trailing "(new tab)"; Save asks where and under
which name.) A host may tell an offer that writes a new statement (a
`tab`, or edits that only insert whole statements before or after this one)
from one that rewrites this statement (PlumeSQL: every offer of an
extension stands in the lightbulb's Extensions group, its rewrites before
the statements it writes, and two or more fold into one row under the
extension's name whose submenu heads them Rewrite and Write a Statement). An insertion at offset 0 that
writes whole statements is placed ABOVE the comment lines right over the
statement's code (its docstring and its annotations, up to a blank line),
so they stay with the statement they describe; the offer writes it at 0
all the same.

**Failure.** A refactor that throws, rejects or runs out of time offers
nothing, and the host logs the failure once per module version, with the
module one click away. Its `ctx.log` lines go to the Console as a formula's do.

#### Checks

A refactor module MAY declare `checks` (PlumeSQL 0.36.0 and later): marks the
SQL editor lays on a statement that has something to say about it, as its own
checks do. A refactor is offered where the caret stands and changes the
statement when chosen; a check reads EVERY statement of a script and says
what it finds, with its fixes for the user to apply. A module MAY declare
checks alone, or checks beside refactors; it declares options for both
alike, and nothing else (Alone in its module, above). A module of checks
alone is a refactor extension too.

A check is an object with an `id` (lowercase letters, digits and hyphens,
unique among the module's checks; a repeated id keeps the first) and a
`check(statement, ctx)` function, and MAY carry a `label` (what a host's
settings call it, at most 80 characters, the id when absent), a
`description` (one sentence on what it marks, at most 300 characters) and a
`level`, `hint` (the default) or `warning`. An entry that breaks any of this
is dropped and the editor's check of the file says why. The host keys a
check `<extension id>/<id>`.

**Where and when.** A check is scoped as a refactor is (Where, above) and
turned off with the extensions. The host asks it about every statement of a
script in its scope after a pause in typing, never on a keystroke, with the
statement as a refactor reads it, without `caret`'s meaning (it stands at
the statement's start) and without `selection`. A host MAY leave a large
script unchecked, as it does with its own checks. `ctx` carries
`serverVersion`, `options`, `naming`, `settings` and `log` as a refactor's
does, and nothing of a rewrite (`queryPlace`, `paramStyle`, `result`). Being asked
about every statement, a check MUST be quick, MUST answer from what it is
given, and SHOULD answer nothing for a statement it has nothing to say
about. A host MAY remember an answer and not ask again while nothing the
check reads has changed (the statement, its context, the module).

**The answer.** A check answers a mark, an array of them, or `null` /
`undefined` for none. A mark is `{ from, to, message }`: integer offsets
inside `text` covering at least one character (what the mark underlines),
and what its hover and its row in Problems say (trimmed, at most 500
characters). A mark MAY carry its own `level`, which overrides the check's,
`fixes`: each `{ title, edits }` as a refactor's offer (a title of at
most 120 characters, non-overlapping edits inside `text`, one undo step), and
never a `tab`, and a `link`: an `https:` address with more on what the mark
says (a section of the PostgreSQL Wiki, a page of the documentation), at most
400 characters. A mark or a fix that breaks any of this is dropped, a link
that breaks it is left out and the mark kept; at most 50 marks of one call
are read, and 20 fixes of one mark.

**How a host shows them.** PlumeSQL draws a `hint` as a dotted underline and
a HINT row in Problems, never counted, and a `warning` as a squiggle and a
counted WARNING row, each naming its check (`<extension id>/<id>`) and the
extension, its hover saying the `message` and naming the check as a link to
its `link` (a page of PostgreSQL's documentation, the wiki or a PostGIS
manual on disk opens in the docs tab, any other address in the browser). The
fixes stand in the
lightbulb's Quick Fix group and on the Problems row. The user quiets a check
in one query or one file with `-- @allow <extension id>/<id>` (ACTIONSPEC,
`@allow`), as one of the editor's own, and turns it off in the Checks
settings (`editor.checksOff`, where a module of checks alone also shows its
options). A check that throws, rejects or runs out of time marks nothing, and
the host logs the failure once per module version, as a refactor's.

### 15. Tests

A module MAY declare `tests` (an array of `GridTest`, at most 200 read): its
own checks of its parts, which a host runs where it reads the module, when
asked, and never on an ordinary load, so a test that hangs never holds the
extension back from working. PlumeSQL runs them on the editor's check of the
file (a failing test is marked on its own line, its `name:`), on **Run
Extension Tests** (the file in front, or every loaded extension that declares
tests; the answer is one Console entry) and before an UPDATE switches to a newer
version: a newer version whose test fails is not installed, the installed one
stays, and the Console names the test and why. A test entry carries:

- `name`: what it checks, REQUIRED; an entry without one fails as such.
- `part`: what it calls. `rules:<n>` and `inspectors:<n>` name an entry by
  its place in its list, from 1 (a rule that adds a column also by that
  column, `rules:total`); `formats:<id>` and `refactors:<id>` by id. A part
  the module does not have fails the test, saying so.
- `input`: what the host would hand the part. For a rule `{ value, row,
  prevRow, column, i, count, inputs }` (each optional: `value` null, `row`
  empty, `column` named after the column the rule adds or `value`, of type
  `text`), called as the formula is with the host's `fmt`; for an inspector
  `{ value, column, surface, theme }`; for a format `{ columns, rows,
  purpose }`; for a refactor the statement (`{ text, caret, selection,
  tables, query, ... }`, `caret` 0, `keyword` the text's first word and
  `tables` empty unless given), with `serverVersion`, `queryPlace`,
  `paramStyle` and `settings` (by name) beside it for the context.
- `options`: a refactor module's option values for this test, over the
  declared defaults (section 14, Options).
- `naming`: the naming convention's fields this test sets (section 14, The
  naming convention), over its defaults: `snake_case`, `lower`, `any`, no
  prefix, `postgresql`, `{kind}_{table}_{columns}` and 63.
- `expect`: what the part should answer, compared STRUCTURALLY with what the
  host keeps of the answer (an inspector's answer as read, a refactor's offers
  as kept, a rule's and a format's as returned): every key `expect` names must
  match, keys it does not name are free, so a test does not break when a later
  version answers more; an array matches an array of the same length item by
  item; `null` matches null and undefined; a RegExp matches a string it finds
  in. Without `expect`, the part must answer without throwing.

Each test's answer is bounded by `extensions.runTimeoutMs`; the whole run by
ten seconds, past which the run stops and says so. A test that throws, or
whose answer differs, FAILS with the path where it differs (`answer[0].title:
expected "x", got "y"`) or what was thrown; what the part logs while it runs is
kept with its result. A view is not tested this way (it draws, or answers
through the paging of the whole result).

### 16. Lenses and exports

A module MAY declare `lenses` and `exports`: the parts of a MODEL extension,
which reads the database's model rather than a result or a statement. A lens
answers marks a host lays over the model where it draws it; an export answers
the model written as another tool's text. **Alone in its module**, as
refactors are: a module with lenses or exports declares nothing else (rules,
views, inspectors, formats and refactors are not read beside them, and the
editor's check of the file says so). In the Marketplace such a module is a
MODEL extension (`"kind": "model"` in its manifest, the same `.plumesql.js`
file); a grid or refactor extension's lenses and exports are not read.

**The model.** Each part is handed `objects`, an array of `ModelObject`: the
connection's relations (tables, partitioned tables, views, materialized views,
foreign tables), routines (functions, procedures) and types, never their parts
(an index or a constraint is a fact of its table). A lens is handed every such
object outside the schemas that are not the user's (PostgreSQL's `pg_catalog`,
`information_schema` and every other `pg_` schema, and the internal schemas of
TimescaleDB, Citus and PostGIS); an export, the objects of its scope, the whole
database without those schemas the same way. An object carries `ref`
(its name for a mark and a selection: `schema.name`, a routine with its
argument types, `schema.name(integer, text)`), `oid`, `schema`, `name`, `kind`
(the dictionary's word), `comment` (as it will be: a pending one over the
database's, `null` for none), `tags` (the comment's trailing `@key: value`
lines, by key, the last of a key written twice), and by kind: a relation's
`columns` (`name`, `type`, `notNull`, `default`, `comment`, `tags`),
`primaryKey` (its columns in order), `foreignKeys` (one per table it
references: its `columns`, `references` `{ schema, table, columns }`, and
`name` only when the host can pair the constraint with it), `referencedBy`
(the tables whose foreign keys reference it, with their columns), `indexes`
(`name`, `keys`, `unique`, `method`), `checks` (each CHECK constraint's `name`
and `definition`, its text as PostgreSQL's `pg_get_constraintdef` renders it,
`NOT VALID` or `NOT ENFORCED` included; one too long for the host's dictionary
is left out, never cut) and `stats` (once the statistics were
read: `rows`, the row count PostgreSQL estimated at its last ANALYZE or VACUUM;
`bytes`, the size on disk with its indexes and TOAST; `seqScans` and
`idxScans`, the sequential and index scans counted since the statistics were
last reset; `lastRead`, the last scan's time, from PostgreSQL 16; a
partitioned table's rows and bytes are its partitions' sum; absent otherwise,
so a part MUST work without them); a routine's `routine`
(`signature`, `returns`, `language`, `volatility`, `securityDefiner`); an
enum's `values` in order, when the host has read them. A fact the host does
not have is ABSENT, never guessed. `ctx` (`ModelContext`) carries `options`
(the module's, declared as a refactor module's are, section 14, Options: the
user's values or the defaults; PlumeSQL sets them on the extension's page and
under its lenses in the settings' Lenses shown), `naming` (the user's naming
convention, as a refactor's, section 14), `appVersion`, `theme` (the base, `dark` or
`light`), `purpose` (`lens` or `export`), `selection` for an export (the refs
the gesture covers) and `log`.

**Lenses.** A lens is an object with an `id` (lowercase letters, digits and
hyphens, unique in the module), an `annotate(objects, ctx)` function, and MAY
carry a `label` (what the host's settings call it, at most 80 characters) and
a `description` (at most 300). It answers an array of `LensMark`: `object`
(the ref of an object of the model), `column` (one of its columns, for a
column's mark), `badge` (at most 24 characters), `color` (one of `accent`,
`muted`, `text`, `red`, `amber`, `green`, `violet`: the palette's names,
never a color of its own), `severity` (`info`, `warning`, `problem`), `text`
(at most 300 characters: its tooltip and its line in Properties), `tint` (0 to
1: a card's heat in the mark's color) and `group` (a legend entry). The answer
is read LENIENTLY: a mark naming no object of the model or no column of it is
dropped, an unknown color or severity left out, a long string cut, a tint
clamped, a mark with none of `badge`, `text`, `tint` or `group` dropped; at
most 5,000 marks are read. A host runs a lens in the same sandbox as an
inspector (no DOM, no network, no host interface), MAY return a promise, and
bounds it (PlumeSQL: five times `extensions.runTimeoutMs`). It is asked when
what it reads changes, never on a keystroke (PlumeSQL: the dictionary built
anew, a pending comment, the statistics read, the lenses turned on or off and
their options), and its marks are drawn at render time, NEVER written into a
document: a Database Dictionary every teammate writes must come out the same
bytes on every computer. PlumeSQL draws them on a diagram's cards (a badge in
the header, a column's mark at the end of its line, the strongest tint as the
card's heat; Show ▸ Lens Marks), in a Database Dictionary's preview (beside
an object's comment and a column's; its menu's Lens Marks), in the object
tree (after a row's name, a mark that is a tint alone as a swatch filled
to the tint's strength; its menu's Lens Marks) and on an object's
Properties page (a Findings section, each mark with its lens's label), and
turns each lens on and off in its settings (`lenses.disabled`, the Lenses
shown checklist).

**Exports.** An export is an object with an `id`, an `extension` (the file
name's, `dbml`, `puml`, `yml`: letters, digits, `.`, `+` and `-`), an
`export(objects, ctx)` function, and MAY carry a `label`, a `description` and
a `language` (the editor language to open its text in, when the extension
does not say it). It answers a string, or `{ text, name }` (`name` the file
name's stem), at most 8,000,000 characters; anything else is no answer. The
host opens the text as a NEW unsaved tab named by it, and the user saves it:
the export itself writes no file. PlumeSQL offers every export under **Export
as** on a diagram (Copy and Save: the chosen cards, else every card), a
Database Dictionary's menu (what it holds), the object tree's connection,
schema and object rows (that scope) and its objects chosen together (exactly
those), and the palette's **Export Model as…** (it asks the export and the
scope).

**Failure.** A lens or an export that throws, rejects or runs out of time
answers nothing, and the host logs it once per module version, naming the
part and, when its stack passes through the module, the line, with the file
one click away. Its `ctx.log` lines go to the Console as a formula's do. A test
of the module's own (section 15) names a lens `lenses:<id>` and an export
`exports:<id>`; its `input` is the model (an array of `ModelObject`, or
`{ objects, selection }`), its `expect` compared with the marks as kept or the
export's `{ text, name }`.
