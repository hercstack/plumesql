// The ambient types a PlumeSQL grid extension (a .plumesql.js module) is
// written against: the application's extension editors load exactly these
// for completion and checking. Global, not a module: annotate the default
// export and the callbacks light up:
//
//   /** @type {PlumeSQLExtension} */
//   export default { rules: [ { match: { type: "boolean" }, fn: (value, row, prevRow, ctx) => value } ] }
//
// Published from the application source; edit it there, not here.
/** A cell's value before this rule shapes it: a formatter's cell, or undefined
 * for a computed column that has no source cell. Its runtime type follows the
 * column, which the checker cannot know, so it is any: the author works with it
 * as the type they know it is, and the checker still catches the rest. */
type GridValue = any;

/** A result row, addressable by column NAME (row.amount) or POSITION (row[0]).
 * Duplicate names resolve to the last; positions are unambiguous. Null-prototype,
 * so a column named "constructor" is safe. Cell values are any, like GridValue. */
type GridRow = { readonly [name: string]: any; readonly [index: number]: any };

/** The 0-based-indexed context of one formula call. */
interface GridContext {
  /** This row's absolute index in the whole result, from 0 (not the visible window). */
  i: number;
  /** The result's total row count. */
  count: number;
  /** The column this rule runs for. */
  column: { name: string; type: string; index: number };
  /** This column's OWN previous returned value (undefined on the first row):
   * what makes a running total possible. Any, like the cell value. */
  prev: any;
  /** The answers to the module's inputs (declared beside its rules), every one
   * a string: a column name, a threshold, a chosen option. Empty when the
   * module declares none. */
  inputs: Record<string, string>;
  /** Write a line to PlumeSQL's Console, like console.log (which is also captured). */
  log(...args: unknown[]): void;
  /** In a spread rule's column: the key its spread answered for this column.
   * Absent for every other rule. */
  key?: string;
  /** The formatting helpers: ctx.fmt.number(value), ctx.fmt.ago(value) and the
   * rest. A formula written on a script's -- @format or -- @computed line
   * reaches the same helpers as plain fmt. */
  fmt: GridFmt;
  /** The server's configuration parameters the result's statement ran under,
   * by name, at once: ctx.settings(['DateStyle', 'IntervalStyle']). What
   * shapes the server's text a formula reads (DateStyle, IntervalStyle,
   * bytea_output, lc_monetary) is here. Absent before PlumeSQL 0.29.0:
   * check it is there. */
  settings?(names: string[]): Record<string, ServerSetting>;
  /** The values the result's statement ran with, by parameter name: words for
   * $words and {words}, $1 for $1; null for NULL, empty when it has none.
   * Absent before PlumeSQL 0.38.0: check it is there. */
  params?: Record<string, string | null>;
}

/** The formatting helpers a formula reaches as ctx.fmt (and as fmt on a
 * script's -- @format and -- @computed lines). Each one leaves a value it
 * cannot read unchanged, NULL above all, so a NULL cell keeps showing NULL. */
interface GridFmt {
  /** The number with the locale's group separators, right aligned. options
   * are Intl.NumberFormat's, such as { maximumFractionDigits: 2 }. */
  number(value: GridValue, options?: Intl.NumberFormatOptions): GridResult;
  /** The number as an amount of money in the currency named by its ISO code
   * (USD by default), right aligned. */
  currency(value: GridValue, currency?: string, options?: Intl.NumberFormatOptions): GridResult;
  /** A fraction as a percentage with this many decimals (0 by default):
   * 0.25 reads 25%. */
  percent(value: GridValue, digits?: number): GridResult;
  /** The day of a date or timestamp, YYYY-MM-DD. */
  date(value: GridValue): GridResult;
  /** How long ago (or how far ahead) a timestamp is, such as 3 hours ago,
   * with the exact value on hover. */
  ago(value: GridValue): GridResult;
  /** A boolean in words (Yes and No by default), green for true and red for
   * false. */
  yesNo(value: GridValue, yes?: string, no?: string): GridResult;
  /** The text in capitals. */
  upper(value: GridValue): GridResult;
  /** The text in small letters. */
  lower(value: GridValue): GridResult;
  /** The value in a rounded tag. */
  tag(value: GridValue): GridResult;
  /** The value with every place the words stand in it marked, as a find marks
   * it, in any case. words is one text or a list of them; nothing to look for
   * leaves the value as it is. Since PlumeSQL 0.38.0. */
  mark(value: GridValue, words: string | null | undefined | (string | null | undefined)[]): GridResult;
  /** NULL as a dimmed word ((null) by default), so it stands apart from an
   * empty string. */
  dimNull(value: GridValue, text?: string): GridResult;
  /** Text made safe to put into a cell descriptor's html. */
  escape(text: unknown): string;
}

/** The formula on a script's -- @format or -- @computed line, as its editor
 * tab shows it: the cell, the row, the row above, the context and the
 * formatting helpers, returning what the cell shows. */
type PlumeSQLFormula = (value: GridValue, row: GridRow, prevRow: GridRow | null, ctx: GridContext, fmt: GridFmt) => GridResult;

/** The context of a spread rule's spread call. */
interface SpreadContext {
  /** The matched column being spread. */
  column: { name: string; type: string; index: number };
  /** Every column of the result, so a key that would repeat a column's name
   * can be given another header. */
  columns: ViewColumn[];
  /** The answers to the module's inputs, every one a string. */
  inputs: Record<string, string>;
  /** Write a line to PlumeSQL's Console, like console.log. */
  log(...args: unknown[]): void;
}

/** A formatter class: green ok, red bad, amber warn, grey muted, bold strong. */
type GridClass = 'fmt-ok' | 'fmt-bad' | 'fmt-warn' | 'fmt-muted' | 'fmt-strong';

/** A cell descriptor a formula may return to decorate the cell. Only these
 * fields are honoured, strings only for the string ones, so a formula can never
 * return a live object into the page. */
interface GridCellDescriptor {
  /** The cell text (or the value to decorate). */
  value?: unknown;
  /** A formatter class. The five built-ins (GridClass) are the ones PlumeSQL ships
   * CSS for; a custom class name is applied to the cell too, but an extension
   * cannot add the CSS to style it, so use the style field (inline CSS) for a
   * custom look and keep class for the built-ins. */
  class?: GridClass | (string & {});
  /** Inline CSS for anything the classes do not cover. */
  style?: string;
  /** Markup as a STRING (not an element), rendered into the cell. PlumeSQL
   * rebuilds it from the text formatting and SVG drawing elements it knows, so
   * a script, a handler, a link or an image never reaches the page; still
   * escape the data you put in it. A formula runs in a Worker with no DOM, and its result
   * is posted back (which cannot carry a DOM node), so it can neither create nor
   * return an HTMLElement; put the markup here as a string. For hand-built DOM,
   * a result VIEW is the place: its render(root, ...) runs in the iframe with a
   * real element to build into. */
  html?: string;
  /** The cell's hover text. */
  title?: string;
  /** Cell alignment (numbers read best right aligned). */
  align?: 'left' | 'right' | 'center';
}

/** What a formula returns: a plain value shows as text, a descriptor also
 * decorates, anything else shows as its string. It must be SERIALIZABLE (the
 * formula runs in a Worker and the result is posted back), so never an
 * HTMLElement or other live object; custom markup is the descriptor's html
 * string, and hand-built DOM belongs in a result view's render(root, ...). */
type GridResult = GridCellDescriptor | string | number | boolean | bigint | Date | null | undefined;

/** A rule's formula, called once per row in result order. Runs in a Worker (no
 * DOM, bounded by a timeout) and must be self contained. */
type GridFn = (value: GridValue, row: GridRow, prevRow: GridRow | null, ctx: GridContext) => GridResult;

/** Which columns a rule matches. Every field set must hold (AND). */
interface ColumnMatch {
  /** An exact name (string), or a RegExp tested against the name. */
  name?: string | RegExp;
  /** The PostgreSQL type as the header shows it. A STRING matches by the BASE
   * type, ignoring any precision / length modifier: 'numeric' matches 'numeric'
   * and 'numeric(8,2)' and 'numeric(12,4)'; 'character varying' matches
   * 'character varying(255)'. A schema qualification is ignored the same way:
   * 'geometry' matches public.geometry (how format_type names a type whose
   * schema is off the search_path). A RegExp tests the full type text, for a prefix or
   * family match (/^numeric/, /timestamp/). */
  type?: string | RegExp;
  /** A 0-based position, or the first / last column. */
  index?: number | 'first' | 'last';
  /** The key of one of the module's column or multi-column inputs: the rule
   * matches the column(s) the user picked for it, and none while it has no
   * answer. */
  input?: string;
}

/** Where an added (computed) column goes. */
type ColumnPlacement = 'end' | 'start' | { before: ColumnMatch } | { after: ColumnMatch };

/** One grid rule: a FORMATTER (match + fn, shapes a column in place), a COMPUTED
 * column (add + fn, a new column), a COMPANION (match + add + fn, a computed
 * column beside each match), or a SPREAD (match + spread + fn, as many computed
 * columns beside each match as its values call for). */
interface GridRule {
  /** The columns to format (a formatter), or the source columns a companion
   * attaches to or a spread spreads. Absent for a plain computed column. */
  match?: ColumnMatch;
  /** The header of the computed column; absent for a formatter. As a companion
   * header, "{col}" stands for the matched column's name; as a spread's,
   * "{key}" for the column's key too (default "{key}"). */
  add?: string;
  /** A SPREAD: called once per matched column with its values in the first 500
   * rows (the server's text, NULL as null), it answers the keys of the columns
   * to add beside it, in order (strings, at most 50 count). Each column's fn
   * then reads the matched cell as value and its key as ctx.key. */
  spread?: (values: (string | null)[], ctx: SpreadContext) => string[] | Promise<string[]>;
  /** Where a computed column goes (default 'end'). With match AND add (a
   * companion, a computed column beside EACH matched column), 'before' puts it
   * before each match, anything else after. */
  at?: ColumnPlacement;
  /** Optional data guard: the rule applies only where this returns true for the
   * result's columns, and does nothing elsewhere. Write it as an ARROW: it is
   * compiled on its own, and a method shorthand cannot be. */
  when?: (columns: ViewColumn[]) => boolean;
  /** Higher wins when several formatters match one column; equal keeps the later. */
  priority?: number;
  /** The formula, run once per row. */
  fn: GridFn;
}

/** A result column, as when() and render() receive it. */
interface ViewColumn { name: string; type: string; }

/** A per-result INPUT a view (or a module's rules) asks the user for, so a
 * chart need not GUESS which column is which and a highlight knows its
 * threshold. The chosen value arrives as ctx.inputs[key]. */
interface ViewInput {
  /** The key the value arrives under in ctx.inputs. */
  key: string;
  /** What the pick form shows for this input:
   * "column": a pick over the result's columns (narrowed by types);
   * "multi-column": several columns at once, for comparison series; the value is
   *   a COMMA-SEPARATED list of column names (split it, then look each up). It
   *   pre-fills with every column matching the input's types, so a chart shows
   *   them all and the user edits the list to add or remove a series;
   * "choice": a pick over the options constants;
   * "number": a numeric field (the value still arrives as a string, parse it);
   * "text": a free-text field;
   * "color": swatches of the theme's colours and a custom picker; the value is
   *   a theme colour's NAME (accent, red, amber, green, violet), which changes
   *   with the theme, or a #rrggbb. In a rule write var(--name) for a name; in
   *   a view read ctx.palette[name] (a hex passes through as it is).
   * Every value reaches render as a STRING in ctx.inputs[key]. */
  kind: 'column' | 'multi-column' | 'choice' | 'number' | 'text' | 'color';
  /** The field label in the pick form. */
  label: string;
  /** One short sentence on what the input does, for an input its label
   * cannot make plain: shown on the label in the pick form and on the key in
   * a -- @inputs line. Leave it out when the label says it all. */
  description?: string;
  /** choice: the constants to pick from. */
  options?: string[];
  /** column: the type families the pick is narrowed to
   * ('numeric' | 'text' | 'temporal' | 'boolean' | 'json' | 'any'). */
  types?: string[];
  /** Prefills the input and makes it optional; absent means required (the tab
   * prompts for it before it draws). A number/text input with no default is a
   * required field the user fills before the first draw. */
  default?: string;
}

/** The data a view's render receives: a bounded window of the result, or,
 * for a view in a pipeline (`-- @extension pivot | echarts`), of the table
 * the stage before it made, its column types read from the values. */
interface RenderData {
  columns: ViewColumn[];
  rows: unknown[][];
}

/** The active color theme's colors, by role (RenderContext.palette). */
interface ViewPalette {
  /** The theme's id: "dark", "light" or a theme extension's ("nord"). */
  id: string;
  name: string;
  base: 'dark' | 'light';
  /** The window's background and the ground a view paints on. */
  background: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  accent: string;
  green: string;
  red: string;
  amber: string;
  violet: string;
  /** The editor's syntax colors, a ready categorical set for series. */
  keyword: string;
  string: string;
  number: string;
  comment: string;
  type: string;
  func: string;
}

/** One configuration parameter of the server a result came from
 * (RenderContext.settings): facts PlumeSQL read, for the view to judge. */
interface ServerSetting {
  name: string;
  /** PostgreSQL's own text in the parameter's base unit, as pg_settings
   * holds it: '4096' for a work_mem of 4MB (unit 'kB'), 'on', 'off'. */
  value: string;
  /** Whose value it is: 'session' when PlumeSQL read the session the
   * statement ran in (a SET earlier in the script counts), 'default' when it
   * did not (a result in a tab of its own), which is what a new session
   * starts with (RESET's value). A plan run inside a transaction after a
   * SET LOCAL ran under a value read only after it ends: the plan's own
   * Settings (EXPLAIN SETTINGS) are the stronger word for what they name. */
  from: 'session' | 'default';
  /** Where the session's value came from (pg_settings.source), when PlumeSQL
   * read the session: 'session' is a SET of the session's own, 'client' its
   * startup, 'configuration file', 'database', 'user' ..., 'default' the
   * built-in. PlumeSQL 0.29.0 and later. */
  source?: string;
  /** The value as SHOW writes it: '4MB', '30s', 'on'. */
  shown: string;
  /** The base unit ('kB', '8kB', 'MB', 'ms', 's', 'min'); absent for a
   * parameter without one. */
  unit?: string;
  /** A memory parameter's value in bytes. */
  bytes?: number;
  /** A time parameter's value in milliseconds. */
  ms?: number;
  /** 'bool', 'integer', 'real', 'string' or 'enum'. */
  type: string;
  /** What RESET gives in a session (the role's, the database's, the
   * configuration file's or the built-in default), and the built-in one. */
  reset?: string;
  boot?: string;
  /** RESET's value and the built-in one as SHOW writes them: '4MB'. */
  resetShown?: string;
  bootShown?: string;
  min?: string;
  max?: string;
  /** An enum's values. */
  enum?: string[];
  /** Where it may change: 'user' (any session), 'superuser', 'sighup' (the
   * configuration file and a reload), 'postmaster' (a restart) ... */
  context: string;
}

/** The context a view's render receives. */
interface RenderContext {
  /** The app theme's BASE; paint for both (a hard rule). A theme extension
   * (Nord, Solarized Light ...) answers its base here and its colors in
   * palette. */
  theme: 'dark' | 'light';
  /** The active color theme's colors by role, concrete hex: paint a chart in
   * them and it follows every theme, not only Dark and Light. surface is
   * the ground the view sits on. */
  palette: ViewPalette;
  /** The resolved values of the view's inputs, keyed by their key (a picked
   * column's name, a chosen constant, a typed number or text); {} when none.
   * Every value is a STRING. */
  inputs: Record<string, string>;
  /** How many rows the result holds, what ctx.rows can page (a pipeline
   * stage: its table's rows). A view that reads past data.rows with a cap
   * says "first N of M rows" with it. */
  rowCount: number;
  /** Write a line to PlumeSQL's Console. */
  log(...args: unknown[]): void;
  /** Copy text to the clipboard through the host (the iframe cannot reach it):
   * a summary, a computed value, the data behind the chart. */
  copy(text: string): void;
  /** Select and reveal the row at this 0-based index in the result grid beside
   * the view, so a click on a bar or a point highlights its row. A no-op when no
   * grid is shown (a view opened in a tab of its own). */
  selectRow(index: number): void;
  /** Fetch a further window of the result, beyond the bounded one in RenderData:
   * ctx.rows(offset, limit) resolves to that block of rows (same shape as
   * data.rows). Use it when a chart or report needs more than the initial window
   * (a lot of points), paging through the result's own stored cap. A big pull can
   * take a moment, so render meanwhile and update when it resolves.
   * { columns } ships only those columns of each row, in the order given,
   * each named by its name (the first column of that name) or its 0-based
   * index; a name or index the result lacks reads as null. Paging ONE column
   * of a wide result this way moves that column alone:
   * ctx.rows(0, 20000, { columns: [ctx.inputs.column] }). */
  rows(offset: number, limit: number, options?: { columns?: (string | number)[] }): Promise<unknown[][]>;
  /** The basemap the user chose for maps (extensions.mapStyle), the URL of a
   * MapLibre style to fetch with fetchMap; '' when maps draw on a plain
   * background. A map view draws on it rather than naming a host of its own. */
  mapStyle: string;
  /** Fetch one file of a map's basemap (its style, a tile, a font, a sprite)
   * through PlumeSQL: the view itself has no network. The URL must be https
   * and its host on the user's allowed map tile hosts (extensions.mapTileHosts);
   * resolves to the file's bytes, from PlumeSQL's map cache when it has them,
   * and rejects otherwise (the Console then offers to allow the host, and the view
   * draws again when it is). A map library's own requests go through it with
   * a custom protocol (MapLibre's addProtocol). */
  fetchMap(url: string): Promise<ArrayBuffer>;
  /** The server's configuration parameters the result's statement ran
   * under, by name: ctx.settings(['work_mem', 'jit_above_cost']) resolves to
   * { work_mem: {...}, jit_above_cost: {...} }. A name the server does not
   * have is absent, and so is every parameter that can hold a secret or
   * names the server's files (a standby's primary_conninfo, the archive and
   * restore commands, the SSL key files, the data directory). Resolves to
   * {} when PlumeSQL knows no parameters for the connection yet. Absent
   * before PlumeSQL 0.29.0: check it is there before calling it. */
  settings?(names: string[]): Promise<Record<string, ServerSetting>>;
  /** Hand a GRAPH to PlumeSQL, which draws it with its own diagram canvas
   * (Svelte Flow, laid out by ELK) over the element `options.into` (the
   * view's root when absent): cards and lines as DATA, never markup, in
   * the theme's colors, with pan, zoom, keys and a fold button per card
   * that asks for one. The handlers hear the canvas (a card chosen,
   * opened, folded); answer by sending the graph again. ctx.flow(null)
   * takes it away. Absent before PlumeSQL 0.31.0: check it is there and
   * draw your own otherwise. */
  flow?(graph: FlowGraph | null, options?: FlowOptions): void;
  /** The statement the result came from, as PlumeSQL reads it: its text as
   * it ran (an EXPLAIN with its options included) and every relation it
   * names at every level, resolved in the connection's dictionary (its
   * indexes, its row estimate, its extended statistics) with where the text
   * names it. Facts, never a verdict: the view decides what they mean.
   * Resolves to null when PlumeSQL has no statement for the result (a view
   * in a tab of its own) or no dictionary for its connection yet. Absent
   * before PlumeSQL 0.33.0: check it is there before calling it. */
  statement?(): Promise<ResultStatement | null>;
  /** Mark spans of ResultStatement.text where the editor holds the
   * statement (the table a plan's step reads, the condition it filters
   * by), bringing the first into view when it is out of sight
   * ({ reveal: false } leaves the editor's scroll alone: marks answering
   * the caret's own move); the user's caret, selection and focus stay
   * where they are. null, or an empty
   * list, takes the marks away; so does the view going. Shows nothing
   * while the editor no longer holds the statement as it ran
   * (ResultStatement.inEditor). Absent before PlumeSQL 0.33.0. */
  mark?(spans: { from: number; to: number }[] | null, options?: { reveal?: boolean }): void;
  /** Hear where the editor's caret stands in the statement: an offset into
   * ResultStatement.text while it stands inside it, null when it leaves
   * (or the editor no longer holds the statement as it ran). Called once at
   * once with where it stands now, then on every move. One handler per
   * view: a second call replaces it, null stops it. Absent before PlumeSQL
   * 0.33.0. */
  onCaret?(handler: ((at: number | null) => void) | null): void;
}

/** The statement a result came from (RenderContext.statement). Every offset
 * indexes text. */
interface ResultStatement {
  /** The statement as it ran, from its first code token to its end. */
  text: string;
  /** Every relation it names, at every level (FROM and JOIN, a subquery's,
   * a CTE's query's, an UPDATE's or a DELETE's target, an EXPLAIN's
   * statement's), in the order the text names them: the same table named
   * twice is two entries, each with its own alias and written span. A name
   * the dictionary does not know (a CTE's own) is left out. */
  tables: ResultTable[];
  /** Whether the editor still holds the statement where it ran, as it ran:
   * mark and onCaret answer only then. */
  inEditor: boolean;
}

/** One relation of a result's statement: a refactor's table, and its
 * extended statistics. */
interface ResultTable extends RefactorTable {
  /** Its extended statistics objects (CREATE STATISTICS), when it has any:
   * each one's kinds ('ndistinct', 'dependencies', 'mcv'; none written
   * means all of them) and what it is on (a column's name, an
   * expression as written, in its parentheses). */
  statistics?: { name: string; kinds: string[]; on: string[] }[];
}

/** A color of ctx.flow, by name: the theme paints it. */
type FlowColor = 'accent' | 'muted' | 'text' | 'red' | 'amber' | 'green' | 'violet';

/** A card of ctx.flow: its words and numbers; PlumeSQL draws them. */
interface FlowNode {
  id: string;
  title: string;
  /** A second line, muted. */
  sub?: string;
  /** Label and value lines (at most 12). */
  lines?: { label?: string; value: string; color?: FlowColor }[];
  /** A share drawn as a bar, 0 to 1. */
  bar?: { value: number; color?: FlowColor; label?: string };
  badges?: { text: string; color?: FlowColor; hint?: string }[];
  /** A wash of a color over the card. */
  tint?: FlowColor;
  /** The card's tooltip. */
  hint?: string;
  /** A fold button on the card: − folds, + (with how many it hides) unfolds;
   * onToggle hears it. */
  collapsible?: boolean;
  collapsed?: boolean;
  hidden?: number;
}

/** A line of ctx.flow between two cards. */
interface FlowEdge {
  from: string;
  to: string;
  /** 1 to 12 pixels: as thick as what it carries. */
  width?: number;
  label?: string;
  color?: FlowColor;
  dashed?: boolean;
  arrow?: boolean;
}

/** What ctx.flow draws. */
interface FlowGraph {
  nodes: FlowNode[];
  edges: FlowEdge[];
  /** Which way it is laid out: down (the default), right, up, left. */
  direction?: 'down' | 'right' | 'up' | 'left';
  /** The card chosen. */
  selected?: string;
  /** A card to bring into view: PlumeSQL centres it, at the zoom it has, when
   * any of it is out of sight (a card a fact or a search went to). Send it
   * with the graph that should show it, and leave it out after. Ignored
   * before PlumeSQL 0.33.0. */
  reveal?: string;
  /** Draw a minimap. */
  minimap?: boolean;
}

/** Where ctx.flow draws, and what it tells the view. */
interface FlowOptions {
  /** The element to draw over; the view's root when absent. */
  into?: Element;
  onSelect?(id: string, ctx: RenderContext): void;
  /** A double click or Enter on a card. */
  onOpen?(id: string, ctx: RenderContext): void;
  /** A card's fold button. */
  onToggle?(id: string, ctx: RenderContext): void;
}

/** A button PlumeSQL renders in the view's header (its label and an optional icon
 * name); clicking it runs this action with the view's live ctx, so it can copy,
 * select a row, or anything ctx offers. The run happens in the iframe like
 * render, so it may read the view's own state (a chart instance, the last draw). */
interface PlumeSQLViewAction {
  /** The button's label (also its tooltip). */
  label: string;
  /** An optional icon name, one of the app's own glyphs: `copy` (the copy
   * glyph every pane's Copy all rows has), `refresh`, `reset`, `play`,
   * `search`. The button then shows the glyph with the label as its
   * tooltip; with no icon, or a name not in this list, it shows the label. */
  icon?: string;
  /** What the button does, given the view's render ctx. */
  run(ctx: RenderContext): void | Promise<void>;
}

/** What a TABLE view answers: columns and rows PlumeSQL shows in its own result
 * grid (selection, copy, filter, export and the grid's every service), instead
 * of a drawing. A cell is a value the grid shows as text, as it does a
 * server's, or a GridCellDescriptor to DECORATE it the way a formatter rule
 * does (its value is the text copy and filter read; html, style, class, title
 * and align paint it: a histogram, a bar, a colour). A column's type names its
 * alignment and formatting ('numeric', 'text', 'timestamp', 'boolean'; absent
 * means text). */
interface TableResult {
  columns: { name: string; type?: string }[];
  rows: (unknown | GridCellDescriptor)[][];
  /** Rows kept in view while the rest scroll: indexes into rows, frozen at
   * the top (a heading row) or at the bottom (a totals row), the grid's own
   * Freeze Row at Top / at Bottom. */
  frozenRows?: { top?: number[]; bottom?: number[] };
  /** Columns kept in view while the rest scroll sideways: column names,
   * frozen at the start (a key column) or at the end (a total), the grid's
   * own Freeze Column at Start / at End. */
  frozenColumns?: { start?: string[]; end?: string[] };
}

/** A result VIEW: a tab a matching result grows. It either DRAWS (render, in a
 * sandboxed iframe) or answers a TABLE (table, shown in the app's own grid);
 * one of the two is required. */
interface PlumeSQLView {
  /** The tab's label. */
  tab: string;
  /** Optional guard on the column shape: only offer the tab when it returns
   * true. Write it as an ARROW: it is compiled on its own, and a method
   * shorthand cannot be. */
  when?: (columns: ViewColumn[]) => boolean;
  /** Buttons PlumeSQL shows in the view's header, each running with the live ctx. */
  actions?: PlumeSQLViewAction[];
  /** CLASSIC-script (UMD / IIFE / global) library URLs the view needs, e.g. a
   * charting library's browser build that defines a global (Chart.js's UMD
   * build). Each is fetched from an allowlisted host and injected as a <script>
   * BEFORE the view's module runs, so the global it defines (window.Chart, ...)
   * is there for render to use. This is NOT for ES modules: an ESM dependency is
   * a normal import at the top of the file (a local $store/ helper, or an
   * allowlisted CDN ESM URL), resolved through the module graph, not listed
   * here. Use scripts only for a library that has no ESM build, or whose ESM
   * build you would rather not pull. Loaded only from
   * extensions.remoteScriptHosts hosts; a blocked host is logged with a one-click
   * "Allow host". */
  scripts?: string[];
  /** Inputs to ask the user for (which column is X / Y, the chart kind). */
  inputs?: ViewInput[];
  /** When the form for those inputs opens, the view's own word; a script's
   * -- @ask / -- @noask lines win over it. 'first' (the default): on the first
   * draw of a result, so the user confirms guessed columns; 'missing': only
   * while a required input has no answer, so a view whose defaults are exact
   * (a fixed catalog shape) draws at once; 'never': never, render sees what it
   * has; 'always': on every fresh result. A file of several views sets the
   * word once with a // @ask <word> marker at its top; this wins over it. */
  ask?: 'first' | 'missing' | 'never' | 'always';
  /** Whether a right-click inside the view opens the app's view menu (the
   * default). A view that uses the right mouse button itself (a 3D chart's
   * rotate drag) sets false: the right button is then the view's alone, and
   * the same menu stays one click away on the header's dots button. */
  contextMenu?: boolean;
  /** An entry in the COLUMN menu (a header's menu, a cell's Column submenu)
   * of every column match selects, while the view applies to the result (in
   * scope, its when() passing): choosing it opens the view, focused, with
   * inputs[input] set to that column. input names one of the view's column
   * (or multi-column) inputs; a match on an input is not allowed. A view
   * that reads one column (a sketch of every geometry in it) offers itself
   * where the column is. */
  column?: { input: string; label: string; match: ColumnMatch };
  /** true: the view OPENS by itself on a result it applies to (in scope, and
   * its when() passes), the way an '-- @extension <id> open' line opens it, unless a
   * script line names another view to open on. For a view that is the point
   * of such a result (an EXPLAIN plan), never for one that is a choice among
   * many. */
  open?: boolean;
  /** Draw the view into root (the iframe body). Runs with full DOM, isolated from
   * the app: no database, no network beyond scripts, no navigation. A view
   * declares render or table, not both. */
  render?(root: HTMLElement, data: RenderData, ctx: RenderContext): void | Promise<void>;
  /** Compute a TABLE from the result instead of drawing: a pivot, a profile,
   * a report. Runs in the same sandbox with the same data and ctx (ctx.rows
   * pages the whole result), answers { columns, rows }, and PlumeSQL shows the
   * rows in its own result grid, with selection, copy, filter and export, the
   * same look as the result's. The first 100,000 rows show; a longer table
   * says so. Runs again when the inputs or the result change. */
  table?(data: RenderData, ctx: RenderContext): TableResult | Promise<TableResult>;
  /** Fit the drawing to a new pane size WITHOUT drawing again: called on a
   * settled resize instead of render when present (a WebGL view re-projects
   * its scene in a frame where render would rebuild every point). Throw to
   * have render run instead. The user may still choose Keep Size on Resize
   * (extensions.viewResize), in which case neither runs and the drawing scrolls. */
  resize?(root: HTMLElement, size: { width: number; height: number }, ctx: RenderContext): void | Promise<void>;
}

/** The surface an inspection is asked for: 'hover' the grid's hover card,
 * 'peek' the strip above a peeked value (Space), 'value' the value tab
 * (panel, subtitle, face toggle), 'field' the preview under a row editor's
 * input (called with what is TYPED, a literal being written). */
type InspectSurface = 'hover' | 'peek' | 'value' | 'field';

/** The context of one inspect call. */
interface InspectContext {
  /** The column the value belongs to. */
  column: { name: string; type: string; index: number };
  /** Which surface asks; answer each in its own room. */
  surface: InspectSurface;
  /** The sketch box the surface has room for, in CSS pixels: html beyond it
   * is clipped. */
  width: number;
  height: number;
  /** The app theme's BASE. */
  theme: 'dark' | 'light';
  /** The active theme's colours by role, for a sketch painted in concrete
   * colours (the host's sketch classes follow the theme on their own). */
  palette?: ViewPalette;
  /** Write a line to PlumeSQL's Console, like console.log (also captured). */
  log(...args: unknown[]): void;
}

/** What an inspector answers about one value. Every field is optional and a
 * string (facts an array of strings); anything else is dropped. */
interface Inspection {
  /** One line reading the value: the hover card's text, the peek's strip,
   * and on the value surface the subtitle after the type. */
  line?: string;
  /** A small sketch as markup (SVG or text formatting) within width x height.
   * PlumeSQL rebuilds it from the elements it knows (svg, g, path, polyline,
   * polygon, circle, ellipse, rect, line, text and text formatting), so no
   * script, handler, link or image reaches the page. Shapes with no colour of
   * their own follow the theme: strokes in the accent, class "closed" on a
   * path (or a polygon) fills faintly, class "axis" on a line is a quiet
   * zero line. */
  html?: string;
  /** The value tab's facts, one short span each; the first is the headline. */
  facts?: string[];
  /** One sentence under the facts. */
  note?: string;
  /** The value in another SPELLING (EWKB hex decoded to EWKT). The value tab
   * shows it by default with a "Decode <label>" toggle back to the stored
   * value, and Copy copies the face shown; the card and the peek show it
   * clipped. label names the spelling in the toggle's tooltip, title
   * replaces that tooltip. */
  face?: { text: string; label?: string; title?: string };
}

/** An INSPECTOR: reads one value of the columns it matches and answers what
 * it is, on the grid's hover card, the peek, the value tab and the row
 * editor's field. PlumeSQL owns those surfaces; the inspector only answers.
 * For a column the matching inspectors are tried most specific first, then
 * PlumeSQL's own readings of core types; the first answer wins. */
interface PlumeSQLInspector {
  /** The columns it reads, usually by type ({ type: 'hstore' }). A match on
   * an input is not allowed. */
  match: ColumnMatch;
  /** What the value decodes to, for the value tab's "Decode <label>" toggle;
   * absent, the column's type names it. */
  label?: string;
  /** Read one non-NULL value (the server's text). Runs in a sandboxed Worker
   * kept warm per module version (no DOM, bounded by a timeout). Return null
   * or undefined to DECLINE (not this inspector's value): the next matching
   * inspector, or the plain value, has it. A throw or a timeout declines
   * too, and is logged once per module version. */
  inspect(value: string, ctx: InspectContext): Inspection | null | undefined | Promise<Inspection | null | undefined>;
}

/** What a format is given: the columns being copied or saved, in the order the
 * grid shows them, and their rows, every value the server's text or null. */
interface FormatData {
  columns: { name: string; type: string }[];
  rows: (string | null)[][];
}

/** The context of one format call. */
interface FormatContext {
  /** The table the result was read from, when PlumeSQL knows it (a query on
   * one table) and every copied column is one of its columns (none an
   * expression or computed): its schema, its name and the columns that identify a row
   * (the primary key or a unique index standing in for one; empty when there
   * is none). Absent for a join, an expression or a function's result. */
  source?: { schema: string; table: string; key: string[] };
  /** Whether the text goes to the clipboard or to a file. */
  purpose: 'copy' | 'save';
  /** Write a line to PlumeSQL's Console. */
  log(...args: unknown[]): void;
}

/** A FORMAT: one more shape for the result grid's Copy and Save, beside the
 * built-in tab and comma separated, JSON and Markdown. It is offered on every
 * result once the extension is installed: in Copy As, Copy Format, Save As and
 * Save Format, and the copy shortcut follows the chosen Copy Format. */
interface PlumeSQLFormat {
  /** Its name within the extension: lowercase letters, digits and hyphens.
   * The settings remember it as "<extension id>/<id>". */
  id: string;
  /** What the menus say ("SQL INSERT"). */
  label: string;
  /** The file extension a save takes, without the dot; "txt" when absent. */
  extension?: string;
  /** Turn the rows into one text. Runs in a sandboxed Worker (no DOM, no
   * network), bounded by a timeout. A throw, a timeout or anything but a
   * string fails the copy or the save, and the Console says why. */
  format(data: FormatData, ctx: FormatContext): string | Promise<string>;
}

/** One column of a statement's table, as the connection's dictionary has it. */
interface RefactorColumn {
  name: string;
  /** The declared type as PostgreSQL prints it ('integer', 'vector(3)'). */
  type: string;
  /** Its place in the primary key, 1 for the first column; absent when in none. */
  pk?: number;
  /** True when it can hold no NULL (NOT NULL, or in the primary key); absent otherwise. PlumeSQL 0.26.0 and later. */
  notNull?: boolean;
  /** An identity column's GENERATED ALWAYS or BY DEFAULT; absent for any other. PlumeSQL 0.26.0 and later. */
  identity?: 'always' | 'by default';
  /** A generated column (GENERATED ALWAYS AS (...)), computed from the others: an INSERT cannot set it. PlumeSQL 0.26.0 and later. */
  generated?: 'stored' | 'virtual';
  /** The DEFAULT expression as PostgreSQL prints it (`now()`, `nextval('orders_id_seq'::regclass)`); absent when none. PlumeSQL 0.26.0 and later. */
  default?: string;
  /** The column a foreign key makes this one reference. */
  ref?: { schema: string; table: string; column: string };
}

/** One relation of the statement, resolved in the dictionary. */
interface RefactorTable {
  /** How the statement names it, as written (maybe qualified). */
  ref: string;
  /** Its alias in the statement, when it has one. */
  alias?: string;
  schema: string;
  name: string;
  /** What the relation is, as the dictionary names it: 'table', 'view',
   * 'materialized view', 'foreign table', 'hypertable' ... PlumeSQL 0.29.0
   * and later. */
  kind?: string;
  columns: RefactorColumn[];
  /** TimescaleDB's hypertable facts, when the table is one. */
  timescale?: { timeColumn?: string };
  /** Its indexes, when the dictionary knows their keys (absent otherwise: a snapshot built before PlumeSQL 0.24.0). */
  indexes?: RefactorIndex[];
  /** The statistics' row estimate, once PlumeSQL has read the statistics
   * (when the lightbulb's list is opened); absent before, and for a table
   * never analyzed. */
  rows?: number;
  /** Its constraints' names (keys, foreign keys, checks, exclusions), when it has any. PlumeSQL 0.26.0 and later. */
  constraints?: string[];
  /** Where the statement names it: the relation's name as the text spells it, schema included.
   * Absent until PostgreSQL's parser has loaded and for a statement that does not parse. PlumeSQL 0.29.0 and later. */
  written?: { from: number; to: number };
  /** Every qualifier that reads as it: its alias's, or for a table without one its name's
   * ("customer." or "public.customer."), resolved through the statement's scopes, never an inner
   * query's own same-named relation, a string or a comment. Same absences as "written". PlumeSQL 0.29.0 and later. */
  qualifiers?: { from: number; to: number }[];
}

/** One index of a relation. */
interface RefactorIndex {
  name: string;
  /** The access method: 'btree', 'gin', 'hnsw' ... */
  method: string;
  unique: boolean;
  /** The key columns in order; '' for an expression key. */
  keys: string[];
  /** Each key's operator class ('vector_cosine_ops'), in the same order. */
  ops: string[];
}

/** The statement a refactor reads. Every offset indexes text. */
interface RefactorStatement {
  /** From its first code token to its end, the ';' included. */
  text: string;
  /** Where the caret stands in text. Offer the same rewrites wherever the
   * caret stands; read it only to choose among several of one kind. */
  caret: number;
  /** What is selected in text, when something is; absent for a bare caret. A
   * refactor MAY offer something only for a selection: the user's way of naming
   * the columns they mean. PlumeSQL 0.30.0 and later. */
  selection?: { from: number; to: number };
  /** Its leading keyword in lower case: 'select', 'with', 'insert', ... */
  keyword: string;
  /** The relations it reads or writes at its own level (FROM and JOINs, an
   * UPDATE's or a DELETE's target, an INSERT's table, and from PlumeSQL
   * 0.26.0 an ALTER TABLE's table). */
  tables: RefactorTable[];
  /** A query's main SELECT, read by PlumeSQL so a refactor carries no SQL
   * parser: absent for anything but a SELECT (or a WITH over one) and for
   * a set operation (UNION, INTERSECT, EXCEPT). */
  query?: RefactorQuery;
  /** An UPDATE's or a DELETE's WHERE, read by PostgreSQL's own parser, in
   * the shape of query.where: absent for any other statement, for one
   * without a WHERE, and until the parser has loaded. PlumeSQL 0.29.0 and
   * later. */
  where?: RefactorExpr;
  /** A CREATE FUNCTION's or CREATE PROCEDURE's facts and what its body
   * does, read by PostgreSQL's own parser: absent for anything else and
   * until the parser has loaded. PlumeSQL 0.26.0 and later. */
  routine?: RefactorRoutine;
  /** The columns the statement defines or changes (CREATE TABLE, ADD COLUMN,
   * ALTER COLUMN ... TYPE, ALTER COLUMN ... SET DEFAULT), read by PostgreSQL's
   * own parser: empty for a statement that defines none, absent until the
   * parser has loaded and for a statement that does not parse. PlumeSQL
   * 0.36.0 and later. */
  definitions?: RefactorDefinition[];
  /** The names the statement makes (a CREATE's, an ADD COLUMN's, an ADD
   * CONSTRAINT's, a RENAME's new one), never one it only reads; empty and
   * absent as definitions are. PlumeSQL 0.36.0 and later. */
  names?: RefactorName[];
  /** Every SELECT the statement holds, at every level; empty and absent as
   * definitions are. PlumeSQL 0.36.0 and later. */
  selects?: RefactorSelect[];
}

/** A column a statement defines or changes. Offsets index the statement's text. */
interface RefactorDefinition {
  how: 'create table' | 'add column' | 'alter type' | 'set default';
  /** The table's and the column's names as PostgreSQL stores them. */
  table: string;
  name: string;
  /** The column's name as written; absent for an ALTER COLUMN. */
  written?: { from: number; to: number };
  /** Its type: the name the parser reads ('int4', 'timestamp',
   * 'timestamptz', 'bpchar' for char(n), 'varchar', 'serial', 'money'), its
   * modifiers (varchar(40)'s [40]), array when it is one, and the words that
   * write it. Absent for SET DEFAULT. */
  type?: { from: number; to: number; name: string; text: string; modifiers?: number[]; array?: boolean };
  /** The DEFAULT's expression as written. */
  default?: { from: number; to: number; text: string };
  notNull?: boolean;
  primaryKey?: boolean;
  unique?: boolean;
  /** REFERENCES other (column). */
  references?: { table: string; column?: string };
  identity?: boolean;
  generated?: boolean;
}

/** A name a statement makes. Offsets index the statement's text. */
interface RefactorName {
  kind: 'table' | 'column' | 'constraint' | 'index' | 'view' | 'materialized view' | 'sequence' | 'schema' | 'function' | 'procedure' | 'type' | 'domain' | 'trigger';
  /** As PostgreSQL stores it: a bare name in lower case, a quoted one as
   * written inside its quotes. '' for a constraint or an index left unnamed. */
  name: string;
  /** Where it is written; absent for an unnamed constraint or index, whose
   * name PostgreSQL makes (orders_pkey). */
  written?: { from: number; to: number };
  /** Written in double quotes. */
  quoted?: boolean;
  /** An unnamed constraint's or index's spot for a name: 'constraint <name> '
   * goes at 'at' for a constraint, '<name> ' for an index. */
  at?: number;
  /** The table of a column, a constraint, an index or a trigger. */
  table?: string;
  constraint?: 'primary key' | 'unique' | 'foreign key' | 'check' | 'exclusion';
  /** A key's, a unique's, a foreign key's or an index's columns, in order;
   * none for an index on an expression. */
  columns?: string[];
  /** A foreign key's referenced table. */
  references?: string;
  /** An index's UNIQUE. */
  unique?: boolean;
  /** The name is a RENAME's new one. */
  renamed?: boolean;
  /** How many more times the script writes this name, the spot that makes
   * it not counted: read by the words alone (a bare word in lower case, a
   * quoted name as written), comments and strings left out, a function's
   * body read as text. A name another object shares counts too, so 0 is
   * the sure answer: nothing else in the script names it. */
  uses?: number;
}

/** One SELECT of a statement. Offsets index the statement's text. */
interface RefactorSelect {
  /** Where it stands: the statement's own query ('statement', an EXPLAIN's
   * or a cursor's too), a WITH query, a subquery in FROM or an expression, an
   * EXISTS, an INSERT's rows, a view's or a materialized view's query, CREATE
   * TABLE AS ('table'), one side of a UNION, INTERSECT or EXCEPT ('branch'). */
  place: 'statement' | 'with' | 'subquery' | 'exists' | 'insert' | 'view' | 'table' | 'branch';
  /** It has an ORDER BY of its own. */
  orderBy: boolean;
  /** Where its LIMIT (or FETCH) keyword is written; LIMIT ALL is none. */
  limit?: { from: number; to: number };
  /** Where its OFFSET keyword is written. */
  offset?: { from: number; to: number };
  /** Every * and t.* of its select list. */
  stars: { from: number; to: number }[];
}

/** What a CREATE FUNCTION or CREATE PROCEDURE states, and what its body does. */
interface RefactorRoutine {
  kind: 'function' | 'procedure';
  /** Lower case: 'plpgsql', 'sql', 'c' ... */
  language: string;
  /** As declared; absent when the statement declares none (PostgreSQL then takes VOLATILE). */
  volatility?: 'immutable' | 'stable' | 'volatile';
  /** The return type as the parser names it ('int4', 'text', 'void', 'trigger'), 'setof ' before a set; absent for a procedure. */
  returns?: string;
  /** The LANGUAGE clause in text: a word added after it (' stable') goes at its 'to'. */
  languageClause?: { from: number; to: number };
  /** What the body does; absent when it does not parse, and for a C or internal function. */
  body?: RefactorRoutineBody;
}

/** What a routine's body does, read statement by statement. */
interface RefactorRoutineBody {
  /** A statement that is not a query (INSERT, UPDATE, DELETE, MERGE, DDL, SET ...), or a query with a data-modifying WITH. */
  writes: boolean;
  /** SQL built at run time: EXECUTE, FOR ... IN EXECUTE, OPEN ... FOR EXECUTE, RETURN QUERY EXECUTE. */
  dynamic: boolean;
  /** COMMIT or ROLLBACK. */
  transaction: boolean;
  /** A query that locks rows (FOR UPDATE, FOR SHARE ...). */
  locks: boolean;
  /** Every function and procedure it calls, each name once in order, with
   * its volatility from the dictionary (absent for a name the dictionary
   * does not know). */
  calls: { name: string; volatility?: 'immutable' | 'stable' | 'volatile' }[];
  /** The tables, views and sequences the body names, each once in order, as
   * written (schema.name when it writes one; a CTE's name too). PlumeSQL
   * 0.29.1 and later, whose own volatility check also offers Declare STABLE. */
  reads?: string[];
}

/** The main SELECT of a query, at the statement's own level (a CTE's body
 * and a subquery are not it). Every offset indexes the statement's text. */
interface RefactorQuery {
  /** The select list; an item appended goes at 'to', after a comma. */
  select: { from: number; to: number };
  /** The list's items, in order. */
  items: RefactorQueryItem[];
  /** Each clause after the list, from its keyword to its last token;
   * absent when the query has none. */
  clauses: {
    into?: { from: number; to: number };
    from?: { from: number; to: number };
    where?: { from: number; to: number };
    groupBy?: { from: number; to: number };
    having?: { from: number; to: number };
    window?: { from: number; to: number };
    orderBy?: { from: number; to: number };
    limit?: { from: number; to: number };
    offset?: { from: number; to: number };
    fetch?: { from: number; to: number };
    for?: { from: number; to: number };
  };
  /** SELECT DISTINCT (or DISTINCT ON). */
  distinct?: boolean;
  /** Where the body ends, before the ';' and any trailing comment: the
   * query as a CTE is text.slice(0, end). */
  end: number;
  /** The FROM's joins in the order written, as PostgreSQL's parser reads
   * them. Absent until the parser has loaded, for a statement that does
   * not parse, and before PlumeSQL 0.26.2. */
  joins?: RefactorJoin[];
  /** The WHERE as an expression tree, as PostgreSQL's parser reads it.
   * Absent when the query has none, until the parser has loaded, for a
   * statement that does not parse, and before PlumeSQL 0.26.2. */
  where?: RefactorExpr;
}

/** One join of a query's FROM. */
interface RefactorJoin {
  /** 'cross' for CROSS JOIN (an inner join with no condition). */
  kind: 'inner' | 'left' | 'right' | 'full' | 'cross';
  /** NATURAL JOIN. */
  natural?: boolean;
  /** The table or view joined (the right side), as the parser reads its
   * name (unquoted; an unquoted name in lower case), and its schema when
   * written. Absent for a subquery or a function. */
  table?: string;
  schema?: string;
  /** The alias of what is joined. */
  alias?: string;
  /** A LATERAL subquery or function. */
  lateral?: boolean;
  /** The join's words, from the first (LEFT, INNER, NATURAL, CROSS) to
   * JOIN: an edit turning a LEFT JOIN into a JOIN replaces them. Absent
   * where the words could not be placed (a join inside parentheses). */
  keyword?: { from: number; to: number };
  /** ON's condition; absent for USING, NATURAL and CROSS. */
  on?: RefactorExpr;
  /** USING's columns. */
  using?: string[];
}

/** An expression as PostgreSQL's parser reads it, where it is written. */
interface RefactorExpr {
  kind:
    | 'and' | 'or' | 'not'
    | 'operator'
    | 'between' | 'not between'
    | 'in' | 'not in'
    | 'like' | 'not like' | 'ilike' | 'not ilike'
    | 'distinct' | 'not distinct'
    | 'is null' | 'is not null'
    | 'column' | 'constant' | 'cast' | 'function' | 'subquery' | 'case' | 'other';
  /** The expression at text[from, to), its own parentheses outside. */
  from: number;
  to: number;
  /** Written inside parentheses of its own: (a and b). */
  parenthesized?: boolean;
  /** 'operator': the operator as PostgreSQL names it ('=', '<>' for both <> and !=, '<=', '||'). */
  op?: string;
  /** The operands in order: an operator's (one for a prefix operator), a
   * BETWEEN's value, low and high bound, an IN's value then its list, a
   * LIKE's value and pattern, a null test's value, AND's and OR's terms,
   * NOT's term, a cast's value, a function's arguments. Absent when the
   * text could not be taken apart the way the parser reads it: offer
   * nothing about such an expression. */
  args?: RefactorExpr[];
  /** 'column': its parts, unquoted ('o.amount': ['o', 'amount']). */
  column?: string[];
  /** 'constant': its value as text, a string without its quotes; absent for NULL. */
  value?: string;
  /** 'constant': what it is. */
  type?: 'string' | 'number' | 'boolean' | 'null';
  /** 'function': its name, unqualified; 'cast': the type as the parser names it ('date', 'timestamptz'). */
  name?: string;
  /** 'function': the * of count(*). */
  star?: { from: number; to: number };
  /** 'function': called with OVER. */
  over?: boolean;
}

/** One item of a select list. */
interface RefactorQueryItem {
  /** The item as written, at text[from, to). */
  text: string;
  from: number;
  to: number;
  /** The column it gives the result: its alias, else the column it names,
   * else the function it calls, else '?column?'. */
  name: string;
  alias?: string;
  /** '*' or 't.*'. */
  star?: boolean;
  /** It is, or holds, an aggregate call no OVER makes a window one. */
  aggregate?: boolean;
  /** A bare column reference's parts, unquoted ('o.amount': ['o', 'amount']). */
  column?: string[];
  /** Its declared type when known: the result's once the statement has run
   * as written, else the dictionary's for a column of its tables. */
  type?: string;
  /** Its expression as PostgreSQL's parser reads it, the alias left out.
   * Absent for a star, until the parser has loaded, and before PlumeSQL 0.26.2. */
  expr?: RefactorExpr;
}

/** What the statement returned the last time it ran as written. */
interface RefactorResult {
  /** The columns, with their declared types as PostgreSQL prints them. */
  columns: { name: string; type: string }[];
  /** The first rows (at most 50), each value the server's text, null for
   * NULL, cut at 4096 characters. */
  rows: (string | null)[][];
}

/** The context of one refactor call. */
/** The user's naming convention (the Naming settings, the workspace's over
 * the global ones), the same for every extension. Facts: what breaks it is
 * the extension's to say. */
interface NamingConvention {
  /** The case of a name: snake_case (order_items), camelCase, PascalCase, or any. */
  case: 'snake_case' | 'camelCase' | 'PascalCase' | 'any';
  /** With snake_case, the letters a name is written in without quotes:
   * lower (order_items), upper (ORDER_ITEMS) or any. PostgreSQL keeps both
   * as lower case, so this is a spelling in a script, never a name. */
  letters: 'lower' | 'upper' | 'any';
  /** Table names plural, singular, or any. */
  tables: 'any' | 'plural' | 'singular';
  /** The prefix every table name carries (tbl_); empty for none. */
  prefix: string;
  /** How keys, constraints and indexes are named: postgresql (orders_pkey,
   * orders_customer_id_fkey, orders_email_key, orders_created_at_idx), by
   * the template, or any (not checked). */
  objectNames: 'postgresql' | 'template' | 'any';
  /** The template: {table}, {columns} (joined by _), {kind} (pk fk uq ck ex
   * ix) and {suffix} (pkey fkey key check excl idx). */
  template: string;
  /** The longest name, in bytes (PostgreSQL keeps 63). */
  maxLength: number;
}

interface RefactorContext {
  /** The connected server's major version (17, 18), when known. */
  serverVersion?: number;
  /** The extension's options (its options export), each the user's value
   * from the Refactors settings or its default: a number for a number
   * option, a string otherwise. */
  options: Record<string, string | number>;
  /** The user's naming convention. Absent before PlumeSQL 0.36.0. */
  naming?: NamingConvention;
  /** Where the user wants a new statement a refactor writes: 'above' the
   * statement, or in a new 'tab' (answer an offer with tab then). */
  queryPlace: 'above' | 'tab';
  /** How the user writes a run parameter (the Refactors settings): '$name' or ':name'. Absent before PlumeSQL 0.26.0, which wrote '$name'. */
  paramStyle?: '$name' | ':name';
  /** What the statement returned the last time it ran AS WRITTEN (its text
   * unchanged since): absent before a run and after an edit. Offer what
   * depends on the data only when it is here. */
  result?: RefactorResult;
  /** The server's configuration parameters the statement would run under,
   * by name, at once: ctx.settings(['DateStyle', 'hnsw.ef_search']). The tab
   * session's own values when it has a session on the statement's
   * connection, else what a new session starts with. A name the server does
   * not have is absent, and so is every parameter that can hold a secret or
   * names the server's files. A library's parameter the session loaded and
   * the kept list lacks (hnsw.ef_search) carries its value alone. Absent
   * before PlumeSQL 0.29.0: check it is there. */
  settings?(names: string[]): Record<string, ServerSetting>;
  /** Write a line to PlumeSQL's Console. */
  log(...args: unknown[]): void;
}

/** One rewrite offered: what the lightbulb says, and the edits, applied at
 * once as one undo step. Edits replace text[from, to) and must not overlap. */
interface RefactorOffer {
  title: string;
  edits: { from: number; to: number; text: string }[];
  /** A new statement to open in a new tab instead of editing this one;
   * the edits are then ignored and may be empty. */
  tab?: string;
}

/** An OPTION of a refactor extension: a setting its refactors read as
 * ctx.options[key]. The user sets it in the Refactors settings (under the
 * refactor it names, or under the extension) and on the extension's page. */
interface RefactorOption {
  /** Its name: letters, digits and underscores, a letter first. */
  key: string;
  kind: 'choice' | 'number' | 'text';
  /** What the settings say ("Distance in metres"). */
  label: string;
  /** Its value until the user sets one; required (a refactor never asks).
   * A number for a number option, one of options for a choice. */
  default: string | number;
  /** A choice's constants. */
  options?: string[];
  /** One sentence on what it does, under its label. */
  description?: string;
  /** The id of the refactor it shapes; absent, it belongs to the extension. */
  refactor?: string;
}

/** A REFACTOR: a rewrite the SQL editor offers on a statement, beside its own
 * (the lightbulb, Ctrl+. or Cmd+.). Asked in the editors the extension is
 * attached to, on every caret move: answer quickly, from what you are given,
 * and nothing when the statement is not yours. A module with refactors
 * declares nothing else (no rules, views, inspectors or formats). Runs in a sandboxed Worker (no
 * DOM, no network), bounded by a timeout; a throw offers nothing and the Console
 * says why once. */
interface PlumeSQLRefactor {
  /** Its name within the extension: lowercase letters, digits and hyphens. */
  id: string;
  /** What the Refactors settings call it ("Rows near the first row"); its id when absent. */
  label?: string;
  /** One sentence on what it offers, under its label in the Refactors settings. */
  description?: string;
  /** A short piece of the SQL it writes ('limit 100'), shown under the description. */
  example?: string;
  refactor(statement: RefactorStatement, ctx: RefactorContext): RefactorOffer[] | RefactorOffer | null | undefined | Promise<RefactorOffer[] | RefactorOffer | null | undefined>;
}

/** The context of one check call: a refactor's, without what only a rewrite
 * needs (queryPlace, paramStyle, result). */
interface CheckContext {
  serverVersion?: number;
  /** The extension's options, each the user's value or its default. */
  options: Record<string, string | number>;
  /** The user's naming convention. */
  naming?: NamingConvention;
  settings?(names: string[]): Record<string, ServerSetting>;
  log(...args: unknown[]): void;
}

/** One mark a check lays on a statement. from and to index the statement's
 * text and cover at least one character. */
interface CheckMark {
  from: number;
  to: number;
  /** What its hover and its Problems row say. */
  message: string;
  /** Overrides the check's own level for this mark. */
  level?: 'hint' | 'warning';
  /** An https address with more on what the mark says (a section of the PostgreSQL Wiki, a page
   * of the documentation), at most 400 characters: its hover links it. PlumeSQL 0.36.0 and later. */
  link?: string;
  /** Its Quick Fixes: a title and edits, as a refactor's offer (never a tab). */
  fixes?: { title: string; edits: { from: number; to: number; text: string }[] }[];
}

/** A CHECK: marks the SQL editor lays where a statement has something to
 * say about it, as the editor's own checks do: a 'hint' (dotted, a HINT row
 * in Problems, never counted) or a 'warning' (a squiggle, counted). Asked
 * about EVERY statement of a script after a pause in typing, in the editors
 * the extension is attached to: answer quickly, from what you are given,
 * and nothing when the statement has nothing for you. Quieted with
 * '-- @allow <extension id>/<check id>', switched off in the Checks
 * settings. A module declares checks beside its refactors and options, and
 * nothing else. PlumeSQL 0.36.0 and later. */
interface PlumeSQLCheck {
  /** Its name within the extension: lowercase letters, digits and hyphens. */
  id: string;
  /** What the Checks settings call it; its id when absent. */
  label?: string;
  /** One sentence on what it marks, under its label in the Checks settings. */
  description?: string;
  /** Its marks' level unless a mark says its own; 'hint' when absent. */
  level?: 'hint' | 'warning';
  check(statement: RefactorStatement, ctx: CheckContext): CheckMark[] | CheckMark | null | undefined | Promise<CheckMark[] | CheckMark | null | undefined>;
}

/** A PlumeSQL grid extension's default export: an array of rules, or an object with
 * rules, views, inspectors, formats and / or refactors. The object's inputs belong to its rules: the host asks
 * for them once per result (a script's -- @inputs line answers them), a match
 * may name one (match: { input: 'column' }), and every formula reads the
 * answers as ctx.inputs. A view declares inputs of its own. Annotate the export
 * with a JSDoc @type PlumeSQLExtension to type the formula and render callbacks. */
/**
 * One object of the MODEL a model extension's lens or export is handed (Lenses and exports): the
 * database's relations, routines and types as facts, from the connection's dictionary, its
 * statistics when read, and each comment as it will be. A fact the host does not have is
 * absent, never guessed.
 */
interface ModelObject {
  /** Its name for a mark and a selection: schema.name; a routine with its argument types. */
  ref: string;
  oid: number;
  schema: string;
  name: string;
  /** What it is: table, view, materialized view, foreign table, function, procedure, type ... */
  kind: string;
  comment: string | null;
  /** The comment's tags (its trailing "@key: value" lines), by key. */
  tags: Record<string, string>;
  columns?: ModelColumn[];
  primaryKey?: string[];
  /** One per table it references; name only when the host can pair it. */
  foreignKeys?: { name?: string; columns: string[]; references: { schema: string; table: string; columns: string[] } }[];
  referencedBy?: { schema: string; table: string; columns: string[] }[];
  indexes?: { name: string; keys: string[]; unique: boolean; method: string }[];
  /** Its CHECK constraints, each with its text as PostgreSQL renders it ("CHECK (price > 0)", with NOT VALID or NOT ENFORCED when it is). Absent on a table with none; a very long one is left out rather than cut. */
  checks?: { name: string; definition: string }[];
  /** The statistics when read: rows as PostgreSQL estimated them at the last ANALYZE or VACUUM; bytes on disk, indexes and TOAST included; sequential and index scans since the statistics were last reset; the last scan's time (PostgreSQL 16 on). A partitioned table's rows and bytes are its partitions'. Absent otherwise: a lens works without them. */
  stats?: { rows?: number; bytes?: number; seqScans?: number; idxScans?: number; lastRead?: string };
  routine?: { signature: string; returns: string; language: string; volatility: string; securityDefiner: boolean };
  /** An enum's labels in order. */
  values?: string[];
}

interface ModelColumn {
  name: string;
  type: string;
  notNull: boolean;
  default: string | null;
  comment: string | null;
  tags: Record<string, string>;
}

/** What a lens or an export is told besides the model. */
interface ModelContext {
  /** The module's options (the same declaration a refactor module's options have): the user's value or the default. */
  options: Record<string, string | number>;
  /** The user's naming convention. Absent before PlumeSQL 0.36.0. */
  naming?: NamingConvention;
  appVersion: string;
  theme: 'dark' | 'light';
  purpose: 'lens' | 'export';
  /** For an export: the refs the gesture covers (a diagram's selection, a schema). */
  selection?: string[];
  log: (...args: unknown[]) => void;
}

/** One mark of a lens, read leniently: a mark naming no object of the model, an unknown color or a long string is dropped or cut, never an error. */
interface LensMark {
  /** The ref of the object it marks. */
  object: string;
  /** One of its columns, for a column's mark. */
  column?: string;
  /** At most 24 characters. */
  badge?: string;
  color?: 'accent' | 'muted' | 'text' | 'red' | 'amber' | 'green' | 'violet';
  severity?: 'info' | 'warning' | 'problem';
  /** At most 300 characters: its tooltip and its line in Properties. */
  text?: string;
  /** 0 to 1: a card's heat, in the mark's color. */
  tint?: number;
  /** A legend entry (a team, a kind). */
  group?: string;
}

/** A LENS: marks laid over the model where the host draws it (a diagram's cards, a dictionary's preview, the object tree, Properties). */
interface PlumeSQLLens {
  /** Lowercase letters, digits and hyphens, unique in the module. */
  id: string;
  /** What the Lenses settings call it; its id when absent. */
  label?: string;
  description?: string;
  annotate(objects: ModelObject[], ctx: ModelContext): LensMark[] | null | undefined | Promise<LensMark[] | null | undefined>;
}

/** An EXPORT: the model written as another tool's text (DBML, PlantUML, dbt's sources), opened as a new unsaved tab. */
interface PlumeSQLExport {
  id: string;
  /** What Export as says; its id when absent. */
  label?: string;
  description?: string;
  /** The file name's extension of what it writes (dbml, puml, yml). */
  extension: string;
  /** The editor language to open it in, when the extension does not say it. */
  language?: string;
  export(objects: ModelObject[], ctx: ModelContext): string | { text: string; name?: string } | Promise<string | { text: string; name?: string }>;
}

/**
 * One test of the module's own (Tests): run on the editor's check of the file, Run Extension
 * Tests and an update, never on an ordinary load. `part` names what it calls: `rules:1` or
 * `inspectors:1` by place from 1 (a rule that adds a column also `rules:<its column>`),
 * `formats:<id>`, `refactors:<id>`. `input` is what the part would be handed (a rule's
 * `{ value, row }`, an inspector's `{ value }`, a format's `{ columns, rows }`, a refactor's
 * statement `{ text, tables, caret }`), `options` a refactor module's option values for the
 * test. `expect` is compared structurally: the keys it names must match, others are free, a
 * RegExp matches a string it finds in; without it the part must answer without throwing.
 */
interface PlumeSQLTest {
  name: string;
  part: string;
  input?: unknown;
  options?: Record<string, string | number>;
  /** The naming convention's fields this test sets; the rest are the defaults (snake_case, lower, any, no prefix, postgresql, {kind}_{table}_{columns}, 63). */
  naming?: Partial<NamingConvention>;
  expect?: unknown;
}

type PlumeSQLExtension =
  | GridRule[]
  | { inputs?: ViewInput[]; rules?: GridRule[]; views?: PlumeSQLView[]; inspectors?: PlumeSQLInspector[]; formats?: PlumeSQLFormat[]; refactors?: PlumeSQLRefactor[]; checks?: PlumeSQLCheck[]; options?: RefactorOption[]; follows?: 'naming'[]; tests?: PlumeSQLTest[]; lenses?: PlumeSQLLens[]; exports?: PlumeSQLExport[] };
