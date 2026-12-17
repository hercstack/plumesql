// @ts-check
// @description PostgreSQL's well known traps marked in your scripts as you write them: DEFAULT 'now', BETWEEN on a timestamp, SELECT * in a view, OFFSET and LIMIT without ORDER BY, serial, timestamp, char(n), money

// This extension CHECKS (docs: GRIDJSSPEC, Refactors, Checks): it reads
// every statement of a script after a pause in typing and marks what the
// PostgreSQL wiki's "Don't Do This" page warns about, each mark with its
// reason in the hover and, where the better form is certain, a Quick Fix
// that writes it. It reads only what the editor hands it (the statement,
// the columns it defines, the SELECTs it holds, its tables' columns), so
// nothing is asked of the server. Each check is switched on or off in the
// Checks settings and quieted in one query or one file with
// `-- @allow dont-do-this/<check>`.
//
// The facts it reads (statement.definitions and statement.selects) come
// with PlumeSQL 0.36.0; an older PlumeSQL does not ask checks at all.

/**
 * @typedef {{ from: number, to: number, text: string }} Edit
 * @typedef {{ title: string, edits: Edit[] }} Fix
 * @typedef {{ from: number, to: number, message: string, level?: 'hint' | 'warning', fixes?: Fix[], link?: string }} Mark
 */

// ---------------------------------------------------------------------------
// Shared helpers.

/**
 * A name as the catalog stores it: a quoted one exactly, a bare one in lower case.
 * @param {string} ident
 */
function unquote(ident) {
  return ident.startsWith('"') ? ident.slice(1, -1).replace(/""/g, '"') : ident.toLowerCase()
}

/**
 * The statement's table a qualifier names (its alias, or its name when it has none).
 * @param {RefactorStatement} st
 * @param {string} q
 */
function tableNamed(st, q) {
  return st.tables.find((t) => (t.alias ? unquote(t.alias) === q : t.name === q || unquote(t.ref.split('.').pop() ?? '') === q)) ?? null
}

/**
 * A column's declared type, from the statement's tables ('timestamp without time zone').
 * @param {RefactorStatement} st
 * @param {string[]} col
 */
function typeOf(st, col) {
  const name = col[col.length - 1]
  const owners = col.length > 1 ? [tableNamed(st, col[col.length - 2])].filter((t) => !!t) : st.tables.filter((t) => t.columns.some((c) => c.name === name))
  if (owners.length !== 1 || !owners[0]) return null
  return owners[0].columns.find((c) => c.name === name)?.type ?? null
}

/**
 * Every expression in a tree, the tree first, with its parent.
 * @param {RefactorExpr | undefined} e
 * @param {(e: RefactorExpr, parent: RefactorExpr | null) => void} visit
 * @param {RefactorExpr | null} [parent]
 */
function walk(e, visit, parent = null) {
  if (!e) return
  visit(e, parent)
  for (const a of e.args ?? []) walk(a, visit, e)
}

/**
 * The conditions a statement writes: a query's WHERE and its joins' ON, an
 * UPDATE's or a DELETE's WHERE.
 * @param {RefactorStatement} st
 */
function conditions(st) {
  /** @type {RefactorExpr[]} */
  const out = []
  if (st.query?.where) out.push(st.query.where)
  for (const j of st.query?.joins ?? []) if (j.on) out.push(j.on)
  if (st.where) out.push(st.where)
  return out
}

/**
 * A short form of a piece of the statement for a message.
 * @param {RefactorStatement} st
 * @param {{ from: number, to: number }} e
 */
function brief(st, e) {
  const t = st.text.slice(e.from, e.to).replace(/\s+/g, ' ')
  return t.length > 40 ? t.slice(0, 38) + '…' : t
}

// The definitions a check of a column's type reads: what a CREATE TABLE or
// an ADD COLUMN writes. An ALTER COLUMN ... TYPE is a change to a table
// that exists, whose data a new type would rewrite: marked, never fixed.
/**
 * @param {RefactorStatement} st
 */
const typed = (st) => (st.definitions ?? []).filter((d) => d.type)

// ---------------------------------------------------------------------------
// DEFAULT 'now': the table's creation time, frozen.

/** @type {Record<string, string>} */
const LIVE = { now: 'now()', today: 'current_date', tomorrow: 'current_date + 1', yesterday: 'current_date - 1' }
const DATETIME = /^(timestamp|timestamptz|date|time|timetz)$|^(timestamp|time)( with(out)? time zone)?/

/**
 * @param {RefactorStatement} st
 * @returns {Mark[]}
 */
function defaultNow(st) {
  /** @type {Mark[]} */
  const out = []
  for (const d of st.definitions ?? []) {
    if (!d.default) continue
    const m = /^\(?\s*'(now|today|tomorrow|yesterday)'\s*(?:::\s*([a-z ]+?)\s*)?\)?$/i.exec(d.default.text.trim())
    if (!m) continue
    const word = m[1].toLowerCase()
    // A literal on a text column is just the word: only a date or time column freezes it.
    const type = (m[2] ?? d.type?.name ?? typeOf(st, [d.table, d.name]) ?? '').toLowerCase()
    if (!DATETIME.test(type)) continue
    const live = LIVE[word]
    out.push({
      from: d.default.from,
      to: d.default.to,
      message: `'${word}' in a DEFAULT is read once, when the statement runs: every row gets that moment, not its own. ${live} is read for each row.`,
      fixes: [{ title: `Write ${live}: read for each row`, edits: [{ from: d.default.from, to: d.default.to, text: live }] }]
    })
  }
  return out
}

// ---------------------------------------------------------------------------
// BETWEEN on a timestamp, to a day.

const DAY = /^(\d{4})-(\d{2})-(\d{2})$/

/**
 * The day a bound is, when it is one: '2025-06-30', '2025-06-30'::date, date '2025-06-30'.
 * @param {RefactorExpr} e
 * @returns {string | null}
 */
function dayOf(e) {
  if (e.kind === 'constant' && e.type === 'string' && DAY.test(e.value ?? '')) return e.value ?? null
  if (e.kind === 'cast' && e.name === 'date' && e.args?.length === 1) return dayOf(e.args[0])
  return null
}

/** @param {string} day */
function nextDay(day) {
  const m = DAY.exec(day)
  if (!m) return day
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + 1))
  return d.toISOString().slice(0, 10)
}

/**
 * @param {RefactorStatement} st
 * @returns {Mark[]}
 */
function betweenDay(st) {
  /** @type {Mark[]} */
  const out = []
  for (const c of conditions(st)) {
    walk(c, (e, parent) => {
      const a = e.args
      if (e.kind !== 'between' || !a || a.length !== 3 || a[0].kind !== 'column' || !a[0].column) return
      if (!/^timestamp/.test(typeOf(st, a[0].column) ?? '')) return
      const hi = dayOf(a[2])
      if (!hi) return
      const next = nextDay(hi)
      const col = st.text.slice(a[0].from, a[0].to)
      const text = `${col} >= ${st.text.slice(a[1].from, a[1].to)} and ${col} < '${next}'`
      // Inside an OR or a NOT, two terms in place of one need parentheses.
      const wrap = !!parent && parent.kind !== 'and'
      out.push({
        from: e.from,
        to: e.to,
        message: `On a timestamp, BETWEEN ... '${hi}' stops at ${hi} 00:00, so the rest of that day is left out. Up to the next day, excluded, keeps all of it.`,
        // The same edits as Correctness refactors' offer: the lightbulb lists them once.
        fixes: [{ title: `Keep all of ${hi}: ${brief(st, a[0])} < '${next}' (BETWEEN stops at ${hi} 00:00 on a timestamp), more rows`, edits: [{ from: e.from, to: e.to, text: wrap ? `(${text})` : text }] }]
      })
    })
  }
  return out
}

// ---------------------------------------------------------------------------
// SELECT * in a view.

/**
 * @param {RefactorStatement} st
 * @returns {Mark[]}
 */
function viewStar(st) {
  if (!(st.names ?? []).some((n) => n.kind === 'view' || n.kind === 'materialized view')) return []
  /** @type {Mark[]} */
  const out = []
  for (const s of st.selects ?? []) {
    if (s.place !== 'view' && s.place !== 'branch') continue
    for (const star of s.stars)
      out.push({
        from: star.from,
        to: star.to,
        message: `A view stores * as the columns there are when it is created: a column added to the table later is not in the view, and dropping one of them fails while the view stands. Name the columns it shows.`
      })
  }
  return out
}

// ---------------------------------------------------------------------------
// OFFSET and LIMIT without ORDER BY.

/**
 * @param {RefactorStatement} st
 * @returns {Mark[]}
 */
function offsetOrder(st) {
  return (st.selects ?? [])
    .filter((s) => s.offset && !s.orderBy)
    .map((s) => ({
      from: /** @type {{ from: number, to: number }} */ (s.offset).from,
      to: /** @type {{ from: number, to: number }} */ (s.offset).to,
      message: 'Without ORDER BY the rows come in no set order, so which rows OFFSET skips can change from one run to the next, and a page can repeat or miss rows.'
    }))
}

// Where a LIMIT's rows go on to something else. A query's own LIMIT is a
// look at the data and is never marked; nor an EXISTS's, whose rows are
// never read.
/** @type {Record<string, string>} */
const FEEDS = { subquery: 'the query around it', with: 'the query that reads it', insert: 'the table', view: 'the view', table: 'the new table' }

/**
 * @param {RefactorStatement} st
 * @returns {Mark[]}
 */
function limitOrder(st) {
  /** @type {Mark[]} */
  const out = []
  for (const s of st.selects ?? []) {
    if (!s.limit || s.orderBy || !FEEDS[s.place]) continue
    out.push({
      from: s.limit.from,
      to: s.limit.to,
      message: `Without ORDER BY, LIMIT takes whichever rows come first, which can differ from one run to the next, and those rows go on to ${FEEDS[s.place]}. ORDER BY says which.`
    })
  }
  return out
}

// ---------------------------------------------------------------------------
// The column types the wiki advises against.

/** @type {Record<string, string>} */
const IDENTITY = { serial: 'integer', serial4: 'integer', bigserial: 'bigint', serial8: 'bigint', smallserial: 'smallint', serial2: 'smallint' }

/**
 * @param {RefactorStatement} st
 * @param {CheckContext} ctx
 * @returns {Mark[]}
 */
function serial(st, ctx) {
  // Identity columns came with PostgreSQL 10.
  if (ctx.serverVersion && ctx.serverVersion < 10) return []
  /** @type {Mark[]} */
  const out = []
  for (const d of typed(st)) {
    const t = /** @type {NonNullable<typeof d.type>} */ (d.type)
    const base = IDENTITY[t.name]
    if (!base) continue
    const fix = d.how === 'alter type' ? [] : [{ title: `Write ${base} generated by default as identity`, edits: [{ from: t.from, to: t.to, text: `${base} generated by default as identity` }] }]
    out.push({
      from: t.from,
      to: t.to,
      message: `${t.text} makes a sequence of its own that the table's privileges do not cover: whoever may insert needs USAGE on it too. An identity column (PostgreSQL 10 and later, the SQL standard's) numbers rows the same way, and its sequence goes with the column.`,
      ...(fix.length ? { fixes: fix } : {})
    })
  }
  return out
}

/**
 * The type's text with another base name, its modifiers and array kept:
 * timestamp(3)[] becomes timestamptz(3)[].
 * @param {{ text: string, modifiers?: number[], array?: boolean }} t
 * @param {string} base
 */
function retype(t, base) {
  const mods = t.modifiers?.length ? `(${t.modifiers.join(', ')})` : ''
  const dims = t.array ? (/(\[[^\]]*\]\s*)+$/.exec(t.text)?.[0].trim() ?? '[]') : ''
  return base + mods + dims
}

/**
 * @param {RefactorStatement} st
 * @returns {Mark[]}
 */
function timestamp(st) {
  /** @type {Mark[]} */
  const out = []
  for (const d of typed(st)) {
    const t = /** @type {NonNullable<typeof d.type>} */ (d.type)
    if (t.name !== 'timestamp') continue
    const fix = d.how === 'alter type' ? [] : [{ title: `Write ${retype(t, 'timestamptz')}`, edits: [{ from: t.from, to: t.to, text: retype(t, 'timestamptz') }] }]
    out.push({
      from: t.from,
      to: t.to,
      message: `timestamp without time zone keeps a date and a clock time but not where: the same value means another moment in each time zone. timestamptz keeps the moment itself and shows it in each session's time zone.`,
      ...(fix.length ? { fixes: fix } : {})
    })
  }
  return out
}

/**
 * @param {RefactorStatement} st
 * @returns {Mark[]}
 */
function charN(st) {
  /** @type {Mark[]} */
  const out = []
  for (const d of typed(st)) {
    const t = /** @type {NonNullable<typeof d.type>} */ (d.type)
    if (t.name !== 'bpchar') continue
    const n = t.modifiers?.[0]
    const fixes =
      d.how === 'alter type'
        ? []
        : [
            { title: `Write ${retype({ ...t, modifiers: [] }, 'text')}`, edits: [{ from: t.from, to: t.to, text: retype({ ...t, modifiers: [] }, 'text') }] },
            ...(n ? [{ title: `Write ${retype(t, 'varchar')}`, edits: [{ from: t.from, to: t.to, text: retype(t, 'varchar') }] }] : [])
          ]
    out.push({
      from: t.from,
      to: t.to,
      message: `${t.text} pads every value with spaces to ${n ?? 1} character${n === 1 || !n ? '' : 's'} and ignores trailing spaces when it compares, and it is no faster than text or varchar.`,
      ...(fixes.length ? { fixes } : {})
    })
  }
  return out
}

/**
 * @param {RefactorStatement} st
 * @returns {Mark[]}
 */
function money(st) {
  /** @type {Mark[]} */
  const out = []
  for (const d of typed(st)) {
    const t = /** @type {NonNullable<typeof d.type>} */ (d.type)
    if (t.name !== 'money') continue
    const fix = d.how === 'alter type' ? [] : [{ title: `Write ${retype(t, 'numeric')}`, edits: [{ from: t.from, to: t.to, text: retype(t, 'numeric') }] }]
    out.push({
      from: t.from,
      to: t.to,
      message: `money keeps as many decimals as the server's lc_monetary says and reads and prints amounts in its format, so a dump restored on a server with another locale can read them wrong. numeric keeps the amount exactly; the currency goes in a column of its own.`,
      ...(fix.length ? { fixes: fix } : {})
    })
  }
  return out
}

// ---------------------------------------------------------------------------
// Integer division, by the option alone (id / 1000 is often meant).

const INTEGER = /^(smallint|integer|bigint|int2|int4|int8)$/

/**
 * Whether an expression is a whole number for certain: an integer column, an
 * integer constant, count() or a cast to an integer type.
 * @param {RefactorStatement} st
 * @param {RefactorExpr} e
 */
function whole(st, e) {
  if (e.kind === 'constant') return e.type === 'number' && /^\d+$/.test(e.value ?? '')
  if (e.kind === 'column' && e.column) return INTEGER.test(typeOf(st, e.column) ?? '')
  if (e.kind === 'function') return e.name === 'count'
  if (e.kind === 'cast') return INTEGER.test(e.name ?? '')
  return false
}

/**
 * @param {RefactorStatement} st
 * @param {CheckContext} ctx
 * @returns {Mark[]}
 */
function integerDivision(st, ctx) {
  if (ctx.options.integerDivision !== 'mark') return []
  /** @type {RefactorExpr[]} */
  const trees = [...(st.query?.items ?? []).map((i) => i.expr).filter((x) => !!x), ...conditions(st)].map((x) => /** @type {RefactorExpr} */ (x))
  /** @type {Mark[]} */
  const out = []
  for (const tree of trees) {
    walk(tree, (e) => {
      const a = e.args
      if (e.kind !== 'operator' || e.op !== '/' || !a || a.length !== 2 || !whole(st, a[0]) || !whole(st, a[1])) return
      // Two constants (7 / 2) are written to be read; a column or a count is the trap.
      if (a[0].kind === 'constant' && a[1].kind === 'constant') return
      const left = st.text.slice(a[0].from, a[0].to)
      const cast = a[0].kind === 'column' || a[0].kind === 'constant' ? `${left}::numeric` : `(${left})::numeric`
      out.push({
        from: e.from,
        to: e.to,
        message: `Both sides are whole numbers, so ${brief(st, e)} drops the fraction: 7 / 2 is 3. Cast one side to numeric for the exact quotient.`,
        fixes: [{ title: `Divide as numeric: ${cast} / ${brief(st, a[1])}`, edits: [{ from: a[0].from, to: a[0].to, text: cast }] }]
      })
    })
  }
  return out
}

// Where each check's reason is told at length: the wiki's section, or the
// documentation's page. A mark carries it as its link, which the hover shows
// (PlumeSQL opens the wiki's page in its docs tab when the wiki is there).
const WIKI = "https://wiki.postgresql.org/wiki/Don%27t_Do_This#"
const DOCS = 'https://www.postgresql.org/docs/current/'

/**
 * A check whose marks carry a link.
 * @param {(statement: any, ctx: any) => Mark[] | Mark | null | undefined} check
 * @param {string} link
 */
function linked(check, link) {
  return (/** @type {any} */ statement, /** @type {any} */ ctx) => {
    const out = check(statement, ctx)
    if (!out) return out
    return (Array.isArray(out) ? out : [out]).map((m) => ({ ...m, link }))
  }
}

/** @type {PlumeSQLExtension} */
export default {
  checks: [
    {
      id: 'default-now',
      label: "DEFAULT 'now'",
      description: "'now', 'today', 'tomorrow' and 'yesterday' in a DEFAULT are read once, when the table is made, so every row gets that moment. now() and current_date are read for each row.",
      level: 'warning',
      check: linked(defaultNow, DOCS + 'functions-datetime.html#FUNCTIONS-DATETIME-CURRENT')
    },
    {
      id: 'between-day',
      label: 'BETWEEN on a timestamp, to a day',
      description: "On a timestamp, BETWEEN '2025-06-01' AND '2025-06-30' stops at June 30 00:00 and leaves the rest of that day out. The fix writes >= and < the next day.",
      check: linked(betweenDay, WIKI + 'Don.27t_use_BETWEEN_.28especially_with_timestamps.29')
    },
    {
      id: 'view-star',
      label: 'SELECT * in a view',
      description: 'A view stores * as the columns there are when it is made: a column added later is not in it, and none of them can be dropped while it stands.',
      check: viewStar
    },
    {
      id: 'offset-order',
      label: 'OFFSET without ORDER BY',
      description: 'Without ORDER BY, which rows OFFSET skips can change from run to run, so pages repeat or miss rows.',
      check: linked(offsetOrder, DOCS + 'queries-limit.html')
    },
    {
      id: 'limit-order',
      label: 'LIMIT without ORDER BY where its rows go on',
      description: 'A LIMIT without ORDER BY in a subquery, a WITH query, an INSERT, a view or CREATE TABLE AS takes whichever rows come first. A query that only looks at rows is never marked.',
      check: linked(limitOrder, DOCS + 'queries-limit.html')
    },
    {
      id: 'serial',
      label: 'serial',
      description: 'serial, bigserial and smallserial make a sequence the table’s privileges do not cover. The fix writes an identity column (PostgreSQL 10 and later).',
      check: linked(serial, WIKI + 'Don.27t_use_serial')
    },
    {
      id: 'timestamp',
      label: 'timestamp without time zone',
      description: 'timestamp keeps a date and a clock time but not where; timestamptz keeps the moment. The fix writes timestamptz.',
      check: linked(timestamp, WIKI + 'Don.27t_use_timestamp_.28without_time_zone.29')
    },
    {
      id: 'char',
      label: 'char(n)',
      description: 'char(n) pads with spaces and ignores trailing spaces when it compares, and is no faster than text or varchar. The fixes write text or varchar(n).',
      check: linked(charN, WIKI + 'Don.27t_use_char.28n.29')
    },
    {
      id: 'money',
      label: 'money',
      description: "money's decimals and format follow the server's lc_monetary. The fix writes numeric.",
      check: linked(money, WIKI + 'Don.27t_use_money')
    },
    {
      id: 'integer-division',
      label: 'Integer division',
      description: 'A division of two whole numbers drops the fraction (7 / 2 is 3). Off until its option says Mark, since id / 1000 is often meant.',
      check: linked(integerDivision, DOCS + 'functions-math.html')
    }
  ],
  options: [
    {
      key: 'integerDivision',
      kind: 'choice',
      label: 'Integer division',
      default: 'off',
      options: ['off', 'mark'],
      description: 'Mark a division of two whole numbers (a column, a count, a constant), whose fraction is dropped.'
    }
  ],
  tests: [
    {
      name: "DEFAULT 'now' on a timestamptz, with its fix",
      part: 'checks:default-now',
      input: { text: "create table t (at timestamptz default 'now');", tables: [], definitions: [{ how: 'create table', table: 't', name: 'at', type: { from: 19, to: 30, name: 'timestamptz', text: 'timestamptz' }, default: { from: 39, to: 44, text: "'now'" } }] },
      expect: [{ from: 39, to: 44, level: 'warning', fixes: [{ title: 'Write now(): read for each row', edits: [{ from: 39, to: 44, text: 'now()' }] }] }]
    },
    {
      name: "DEFAULT 'today'::date writes current_date",
      part: 'checks:default-now',
      input: { text: "create table t (d date default 'today'::date);", tables: [], definitions: [{ how: 'create table', table: 't', name: 'd', type: { from: 18, to: 22, name: 'date', text: 'date' }, default: { from: 31, to: 44, text: "'today'::date" } }] },
      expect: [{ fixes: [{ edits: [{ text: 'current_date' }] }] }]
    },
    {
      name: "'now' on a text column is just a word",
      part: 'checks:default-now',
      input: { text: "create table t (s text default 'now');", tables: [], definitions: [{ how: 'create table', table: 't', name: 's', type: { from: 18, to: 22, name: 'text', text: 'text' }, default: { from: 31, to: 36, text: "'now'" } }] },
      expect: []
    },
    {
      name: 'BETWEEN to a day on a timestamp',
      part: 'checks:between-day',
      input: {
        text: "select * from e where at between '2025-06-01' and '2025-06-30';",
        tables: [{ ref: 'e', name: 'e', columns: [{ name: 'at', type: 'timestamp with time zone' }] }],
        query: {
          where: {
            kind: 'between',
            from: 22,
            to: 62,
            args: [
              { kind: 'column', column: ['at'], from: 22, to: 24 },
              { kind: 'constant', type: 'string', value: '2025-06-01', from: 33, to: 45 },
              { kind: 'constant', type: 'string', value: '2025-06-30', from: 50, to: 62 }
            ]
          }
        }
      },
      expect: [{ from: 22, to: 62, fixes: [{ edits: [{ from: 22, to: 62, text: "at >= '2025-06-01' and at < '2025-07-01'" }] }] }]
    },
    {
      name: 'BETWEEN on a date column is fine',
      part: 'checks:between-day',
      input: {
        text: "select * from e where d between '2025-06-01' and '2025-06-30';",
        tables: [{ ref: 'e', name: 'e', columns: [{ name: 'd', type: 'date' }] }],
        query: { where: { kind: 'between', from: 22, to: 61, args: [{ kind: 'column', column: ['d'], from: 22, to: 23 }, { kind: 'constant', type: 'string', value: '2025-06-01', from: 32, to: 44 }, { kind: 'constant', type: 'string', value: '2025-06-30', from: 49, to: 61 }] } }
      },
      expect: []
    },
    {
      name: 'SELECT * in a view',
      part: 'checks:view-star',
      input: { text: 'create view v as select * from t;', tables: [], names: [{ kind: 'view', name: 'v' }], selects: [{ place: 'view', orderBy: false, stars: [{ from: 24, to: 25 }] }] },
      expect: [{ from: 24, to: 25, level: 'hint' }]
    },
    {
      name: 'OFFSET without ORDER BY',
      part: 'checks:offset-order',
      input: { text: 'select * from t offset 10;', tables: [], selects: [{ place: 'statement', orderBy: false, offset: { from: 16, to: 22 }, stars: [] }] },
      expect: [{ from: 16, to: 22 }]
    },
    {
      name: "a query's own LIMIT is a look at the data",
      part: 'checks:limit-order',
      input: { text: 'select * from t limit 10;', tables: [], selects: [{ place: 'statement', orderBy: false, limit: { from: 16, to: 21 }, stars: [] }] },
      expect: []
    },
    {
      name: 'a LIMIT that feeds an INSERT',
      part: 'checks:limit-order',
      input: { text: 'insert into a select * from b limit 10;', tables: [], selects: [{ place: 'insert', orderBy: false, limit: { from: 30, to: 35 }, stars: [] }] },
      expect: [{ from: 30, to: 35 }]
    },
    {
      name: 'serial becomes an identity column',
      part: 'checks:serial',
      input: { text: 'create table t (id bigserial primary key);', tables: [], definitions: [{ how: 'create table', table: 't', name: 'id', type: { from: 19, to: 28, name: 'bigserial', text: 'bigserial' } }] },
      expect: [{ from: 19, to: 28, fixes: [{ edits: [{ text: 'bigint generated by default as identity' }] }] }]
    },
    {
      name: 'timestamp(3)[] becomes timestamptz(3)[]',
      part: 'checks:timestamp',
      input: { text: 'create table t (a timestamp(3)[]);', tables: [], definitions: [{ how: 'create table', table: 't', name: 'a', type: { from: 18, to: 32, name: 'timestamp', text: 'timestamp(3)[]', modifiers: [3], array: true } }] },
      expect: [{ fixes: [{ edits: [{ text: 'timestamptz(3)[]' }] }] }]
    },
    {
      name: 'an ALTER COLUMN TYPE is marked, never fixed',
      part: 'checks:timestamp',
      input: { text: 'alter table t alter column a type timestamp;', tables: [], definitions: [{ how: 'alter type', table: 't', name: 'a', type: { from: 34, to: 43, name: 'timestamp', text: 'timestamp' } }] },
      expect: [{ from: 34, to: 43, fixes: undefined }]
    },
    {
      name: 'char(10) offers text and varchar(10)',
      part: 'checks:char',
      input: { text: 'create table t (c character(10));', tables: [], definitions: [{ how: 'create table', table: 't', name: 'c', type: { from: 18, to: 31, name: 'bpchar', text: 'character(10)', modifiers: [10] } }] },
      expect: [{ fixes: [{ edits: [{ text: 'text' }] }, { edits: [{ text: 'varchar(10)' }] }] }]
    },
    {
      name: 'money becomes numeric',
      part: 'checks:money',
      input: { text: 'create table t (m money);', tables: [], definitions: [{ how: 'create table', table: 't', name: 'm', type: { from: 18, to: 23, name: 'money', text: 'money' } }] },
      expect: [{ fixes: [{ edits: [{ text: 'numeric' }] }] }]
    },
    {
      name: 'integer division is off by default',
      part: 'checks:integer-division',
      input: {
        text: 'select qty / 2 from o;',
        tables: [{ ref: 'o', name: 'o', columns: [{ name: 'qty', type: 'integer' }] }],
        query: { items: [{ text: 'qty / 2', from: 7, to: 14, name: '?column?', expr: { kind: 'operator', op: '/', from: 7, to: 14, args: [{ kind: 'column', column: ['qty'], from: 7, to: 10 }, { kind: 'constant', type: 'number', value: '2', from: 13, to: 14 }] } }] }
      },
      expect: []
    },
    {
      name: 'integer division marked when the option says so',
      part: 'checks:integer-division',
      options: { integerDivision: 'mark' },
      input: {
        text: 'select qty / 2 from o;',
        tables: [{ ref: 'o', name: 'o', columns: [{ name: 'qty', type: 'integer' }] }],
        query: { items: [{ text: 'qty / 2', from: 7, to: 14, name: '?column?', expr: { kind: 'operator', op: '/', from: 7, to: 14, args: [{ kind: 'column', column: ['qty'], from: 7, to: 10 }, { kind: 'constant', type: 'number', value: '2', from: 13, to: 14 }] } }] }
      },
      expect: [{ from: 7, to: 14, fixes: [{ edits: [{ from: 7, to: 10, text: 'qty::numeric' }] }] }]
    }
  ]
}
