// @ts-check
// @description The names your scripts make, checked against your naming convention as you write them: the case, singular or plural tables, key and index names, the 63 byte limit, reserved words

// This extension CHECKS (docs: GRIDJSSPEC, Refactors, Checks). It reads the
// names a statement MAKES (CREATE, ADD COLUMN, ADD CONSTRAINT, RENAME TO),
// never a name a query only reads, whose fix would be a migration, not an
// edit. The convention is the user's naming convention (ctx.naming: the
// Naming settings, one for every extension that follows it, set there or on
// this extension's page), the one the Naming convention marks lens reads too,
// which marks the names a database already has on its diagrams and in its
// dictionary.
//
// A fix renames only the spot that makes the name, so it is offered only
// when the script writes that name nowhere else (statement.names[].uses is
// 0); otherwise the mark says how many more times the script writes it.
//
// The facts it reads (statement.names, ctx.naming) come with PlumeSQL
// 0.36.0; an older PlumeSQL does not ask checks at all.

/**
 * @typedef {{ from: number, to: number, text: string }} Edit
 * @typedef {{ title: string, edits: Edit[] }} Fix
 * @typedef {{ from: number, to: number, message: string, level?: 'hint' | 'warning', fixes?: Fix[] }} Mark
 * @typedef {NonNullable<RefactorStatement['names']>[number]} Name
 */

// The naming convention's own defaults, for a context without one.
/** @type {NamingConvention} */
const DEFAULTS = { case: 'snake_case', letters: 'lower', tables: 'any', prefix: '', objectNames: 'postgresql', template: '{kind}_{table}_{columns}', maxLength: 63 }
/**
 * The user's naming convention.
 * @param {CheckContext} ctx
 * @returns {NamingConvention}
 */
const conventionOf = (ctx) => ctx.naming ?? DEFAULTS

// Each case's names, as the Naming convention marks lens reads them: a letter
// first, then what the case allows.
/** @type {Record<string, RegExp>} */
const CASES = {
  snake_case: /^[a-z_][a-z0-9_]*$/,
  camelCase: /^[a-z][a-zA-Z0-9]*$/,
  PascalCase: /^[A-Z][a-zA-Z0-9]*$/
}

// PostgreSQL's reserved key words (its documentation's Appendix C, the
// "reserved" and "reserved (can be function or type)" ones): a table or a
// column of such a name is written in double quotes in every query.
const RESERVED = new Set(
  (
    'all analyse analyze and any array as asc asymmetric authorization binary both case cast check collate collation column ' +
    'concurrently constraint create cross current_catalog current_date current_role current_schema current_time ' +
    'current_timestamp current_user default deferrable desc distinct do else end except false fetch for foreign freeze ' +
    'from full grant group having ilike in initially inner intersect into is isnull join lateral leading left like limit ' +
    'localtime localtimestamp natural not notnull null offset on only or order outer overlaps placing primary references ' +
    'returning right select session_user similar some symmetric system_user table tablesample then to trailing true union ' +
    'unique user using variadic verbose when where window with'
  ).split(' ')
)

/**
 * A name as SQL writes it: bare when PostgreSQL reads it back the same, in
 * double quotes otherwise. Bare, it is in the letters the convention writes
 * names in: ORDERS and orders are the same name, orders, without quotes.
 * @param {string} name
 * @param {string} [letters] lower or upper (any writes lower case)
 */
function write(name, letters = 'lower') {
  if (!/^[a-z_][a-z0-9_$]*$/.test(name) || RESERVED.has(name)) return '"' + name.replace(/"/g, '""') + '"'
  return letters === 'upper' ? name.toUpperCase() : name
}

/**
 * The letters the convention writes names in without quotes (its
 * `letters`): lower, as PostgreSQL's documentation; upper, as the SQL standard
 * and other databases; or any. Read with snake_case alone: camelCase and
 * PascalCase keep their capitals in quotes.
 * @param {CheckContext} ctx
 */
function lettersOf(ctx) {
  if (conventionOf(ctx).case !== 'snake_case') return 'any'
  const l = conventionOf(ctx).letters
  return l === 'upper' || l === 'any' ? l : 'lower'
}

/**
 * A check's way of writing a name, in the convention's letters.
 * @param {CheckContext} ctx
 * @returns {(name: string) => string}
 */
const writer = (ctx) => {
  const letters = lettersOf(ctx)
  return (name) => write(name, letters)
}

/**
 * The words of a name as its author wrote it: split at underscores, spaces
 * and other marks, and where a capital starts a word (CustomerName,
 * HTTPServer), each in lower case.
 * @param {string} text
 */
function words(text) {
  return text
    .replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, '$1 $2')
    .replace(/(\p{Lu}+)(\p{Lu}\p{Ll})/gu, '$1 $2')
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .map((w) => w.toLowerCase())
}

/**
 * Words joined in a case. Leading underscores of a snake_case name stay.
 * @param {string[]} ws
 * @param {string} style
 * @param {string} [lead]
 */
function inCase(ws, style, lead = '') {
  const cap = (/** @type {string} */ w) => w.charAt(0).toUpperCase() + w.slice(1)
  if (style === 'camelCase') return ws.map((w, i) => (i ? cap(w) : w)).join('')
  if (style === 'PascalCase') return ws.map(cap).join('')
  return lead + ws.join('_')
}

/** @param {string} s */
const bytes = (s) => new TextEncoder().encode(s).length

/**
 * What the script writes at the name's spot.
 * @param {RefactorStatement} st
 * @param {Name} n
 */
const typedOf = (st, n) => (n.written ? st.text.slice(n.written.from, n.written.to) : '')

/** @param {number} uses */
function elsewhere(uses) {
  return ` The script writes it ${uses === 1 ? 'once more' : `${uses} more times`}, so it is not renamed here: rename every use together.`
}

/**
 * A fix renaming the spot, when nothing else in the script names it.
 * @param {Name} n
 * @param {string} name the new name as stored
 * @param {string} typed
 * @param {(name: string) => string} w the check's writer
 * @returns {{ fixes?: Fix[] }}
 */
function rename(n, name, typed, w) {
  if (!n.written || (n.uses ?? 0) > 0 || w(name) === typed) return {}
  return { fixes: [{ title: `Rename to ${w(name)}`, edits: [{ from: n.written.from, to: n.written.to, text: w(name) }] }] }
}

// ---------------------------------------------------------------------------
// The case.

/**
 * @param {RefactorStatement} st
 * @param {CheckContext} ctx
 * @returns {Mark[]}
 */
function caseCheck(st, ctx) {
  const style = conventionOf(ctx).case
  const pattern = CASES[style]
  if (!pattern) return []
  const letters = lettersOf(ctx)
  const w = writer(ctx)
  const label = letters === 'upper' ? 'snake_case in capitals' : style
  /** @type {Mark[]} */
  const out = []
  for (const n of st.names ?? []) {
    if (!n.written) continue
    const typed = typedOf(st, n)
    // Without quotes PostgreSQL folds a name to lower case: CustomerName is
    // kept as customername, and the words its capitals marked are lost.
    const folded = !n.quoted && /\p{Lu}/u.test(typed) && /\p{Ll}/u.test(typed)
    // A name in one case of letters, without quotes: ORDERS and orders are
    // both kept as orders, so the letters are a spelling, never the name, and
    // the fix writes it here whatever else the script writes, since every
    // spelling reads the same name. Keys and indexes too: their names are
    // names like the others.
    if (!n.quoted && !folded && pattern.test(n.name)) {
      const want = w(n.name)
      if (letters === 'any' || typed === want || want.startsWith('"')) continue
      out.push({
        from: n.written.from,
        to: n.written.to,
        message:
          letters === 'upper'
            ? `${typed} is written in lower case; the convention writes names in capitals: ${want}. Without quotes both are the same name, ${n.name}, as PostgreSQL keeps it.`
            : `Without quotes, ${typed} is kept as ${n.name}, the name PostgreSQL shows back (in its messages, \\d and pg_dump). Its documentation's convention writes key words in capitals and names in lower case: ${want}.`,
        fixes: [{ title: `Write ${want}`, edits: [{ from: n.written.from, to: n.written.to, text: want }] }]
      })
      continue
    }
    // Keys and indexes have a convention of their own (object-names).
    if (n.kind === 'constraint' || n.kind === 'index') continue
    if (pattern.test(n.name) && !folded) continue
    const asMeant = n.quoted ? n.name : typed
    const ws = words(asMeant)
    if (!ws.length) continue
    const target = inCase(ws, style, /^_+/.exec(asMeant)?.[0] ?? '')
    if (target === n.name && !folded) continue
    let why
    if (folded) why = `Without quotes, ${typed} is kept as ${n.name}: PostgreSQL folds it to lower case. ${label} writes ${w(target)}.`
    else if (n.quoted && style === 'snake_case' && /\p{Lu}/u.test(n.name)) why = `In quotes, ${typed} keeps its capitals, so every query must write it in the same quotes. ${label} writes ${w(target)}, which needs none.`
    else why = `${typed} is not ${label}: ${label} writes ${w(target)}.`
    const uses = n.uses ?? 0
    out.push({ from: n.written.from, to: n.written.to, message: why + (uses > 0 ? elsewhere(uses) : ''), ...rename(n, target, typed, w) })
  }
  return out
}

// ---------------------------------------------------------------------------
// Table names: singular or plural, and a prefix.

/**
 * A word's other number, by English's common endings; the lens reads a
 * final s as plural, and so does this.
 * @param {string} word
 * @param {boolean} toPlural
 */
function number(word, toPlural) {
  if (toPlural) {
    if (/[^aeiou]y$/i.test(word)) return word.slice(0, -1) + 'ies'
    if (/(s|x|z|ch|sh)$/i.test(word)) return word + 'es'
    return word + 's'
  }
  if (/ies$/i.test(word)) return word.slice(0, -3) + 'y'
  if (/(ss|x|z|ch|sh)es$/i.test(word)) return word.slice(0, -2)
  return word.slice(0, -1)
}

/**
 * @param {RefactorStatement} st
 * @param {CheckContext} ctx
 * @returns {Mark[]}
 */
function tableNames(st, ctx) {
  const want = conventionOf(ctx).tables
  // A prefix written in capitals (TBL_) is the one PostgreSQL keeps without quotes, tbl_.
  const typedPrefix = conventionOf(ctx).prefix
  const prefix = /^[A-Z0-9_$]+$/.test(typedPrefix) ? typedPrefix.toLowerCase() : typedPrefix
  if (want === 'any' && !prefix) return []
  const w = writer(ctx)
  /** @type {Mark[]} */
  const out = []
  for (const n of st.names ?? []) {
    if (n.kind !== 'table' || !n.written) continue
    const typed = typedOf(st, n)
    /** @type {string[]} */
    const why = []
    let name = n.name
    if (prefix && !name.startsWith(prefix)) {
      why.push(`does not start with ${prefix}`)
      name = prefix + name
    }
    const plural = /s$/.test(n.name)
    if ((want === 'plural' && !plural) || (want === 'singular' && plural)) {
      why.push(plural ? 'is plural' : 'is singular')
      // The last word changes number: order_item becomes order_items, OrderItem OrderItems.
      const m = /^(.*?)(\p{L}+)$/u.exec(name)
      if (m) name = m[1] + number(m[2], want === 'plural')
    }
    if (!why.length) continue
    const uses = n.uses ?? 0
    out.push({
      from: /** @type {{ from: number, to: number }} */ (n.written).from,
      to: /** @type {{ from: number, to: number }} */ (n.written).to,
      message: `The table name ${typed} ${why.join(' and ')}; the convention says ${w(name)}.` + (uses > 0 ? elsewhere(uses) : ''),
      ...rename(n, name, typed, w)
    })
  }
  return out
}

// ---------------------------------------------------------------------------
// Key, constraint and index names.

/** @type {Record<string, { kind: string, suffix: string }>} */
const PARTS = {
  'primary key': { kind: 'pk', suffix: 'pkey' },
  'foreign key': { kind: 'fk', suffix: 'fkey' },
  unique: { kind: 'uq', suffix: 'key' },
  check: { kind: 'ck', suffix: 'check' },
  exclusion: { kind: 'ex', suffix: 'excl' },
  index: { kind: 'ix', suffix: 'idx' }
}

/** @param {string} s */
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * The name the convention gives a key, a constraint or an index: `name`
 * when every part is known (null otherwise), and `test`, which a written
 * name must pass (a part not known, such as a CHECK's columns, matches any
 * text). PostgreSQL's own adds a number on a clash (orders_email_key1).
 * @param {Name} n
 * @param {string} mode
 * @param {string} template
 * @returns {{ name: string | null, test: RegExp } | null}
 */
function expected(n, mode, template) {
  const part = PARTS[n.kind === 'index' ? 'index' : n.constraint ?? '']
  if (!part || !n.table) return null
  const columns = n.columns?.length ? n.columns.join('_') : null
  const pattern =
    mode === 'postgresql'
      ? part.suffix === 'pkey'
        ? '{table}_{suffix}'
        : // PostgreSQL leaves the column out of a CHECK's name that reads several.
          part.suffix === 'check' && !columns
          ? '{table}{columns?}_{suffix}'
          : '{table}_{columns}_{suffix}'
      : template
  /** @type {Record<string, string | null>} */
  const values = { table: n.table, columns, kind: part.kind, suffix: part.suffix }
  let known = true
  const name = pattern.replace(/\{(\w+)\??\}/g, (_, k) => {
    const v = values[k]
    if (v === null || v === undefined) known = false
    return v ?? ''
  })
  const body = pattern
    .split(/(\{\w+\??\})/)
    .map((piece) => {
      const m = /^\{(\w+)(\?)?\}$/.exec(piece)
      if (!m) return escape(piece)
      const v = values[m[1]]
      if (m[2]) return '(?:_.+)?'
      return v === null || v === undefined ? '.+' : escape(v)
    })
    .join('')
  // A name past 63 bytes is cut by PostgreSQL in its own way: not checked.
  if (known && bytes(name) > 63) return null
  return { name: known ? name : null, test: new RegExp(`^${body}${mode === 'postgresql' ? '\\d*' : ''}$`) }
}

/**
 * Where to mark an unnamed key or index: its first word (PRIMARY, UNIQUE,
 * FOREIGN, CHECK, EXCLUDE), or an index's INDEX keyword before its ON.
 * @param {RefactorStatement} st
 * @param {Name} n
 * @returns {{ from: number, to: number } | null}
 */
function unnamedSpot(st, n) {
  const at = /** @type {number} */ (n.at)
  if (n.kind === 'index') {
    const m = /\bindex(\s+concurrently)?(\s+if\s+not\s+exists)?\s*$/i.exec(st.text.slice(0, at))
    if (m) return { from: m.index, to: m.index + 5 }
  }
  const w = /^[A-Za-z_]+/.exec(st.text.slice(at))
  return w ? { from: at, to: at + w[0].length } : null
}

/**
 * @param {RefactorStatement} st
 * @param {CheckContext} ctx
 * @returns {Mark[]}
 */
function objectNames(st, ctx) {
  const mode = conventionOf(ctx).objectNames
  if (mode === 'any') return []
  const template = conventionOf(ctx).template || '{kind}_{table}_{columns}'
  const w = writer(ctx)
  // CONSTRAINT in the letters the statement writes its first key word in.
  const constraintWord = /^[A-Z]/.test(st.text.replace(/--[^\n]*|\/\*[\s\S]*?\*\//g, ' ').trimStart()) ? 'CONSTRAINT' : 'constraint'
  /** @type {Mark[]} */
  const out = []
  for (const n of st.names ?? []) {
    if (n.kind !== 'constraint' && n.kind !== 'index') continue
    const e = expected(n, mode, template)
    if (!e) continue
    const what = n.kind === 'index' ? (n.unique ? 'unique index' : 'index') : n.constraint === 'primary key' ? 'primary key' : n.constraint === 'foreign key' ? 'foreign key' : `${n.constraint} constraint`
    if (!n.name) {
      // PostgreSQL names an unnamed one its own way: only a template asks for a name.
      if (mode !== 'template' || n.at === undefined) continue
      const spot = unnamedSpot(st, n)
      if (!spot) continue
      const insert = n.kind === 'index' ? `${w(e.name ?? '')} ` : `${constraintWord} ${w(e.name ?? '')} `
      out.push({
        ...spot,
        message: `This ${what} has no name, so PostgreSQL makes one its own way; the convention names it ${e.name ? w(e.name) : `by ${template}`}.`,
        ...(e.name ? { fixes: [{ title: `Name it ${w(e.name)}`, edits: [{ from: n.at, to: n.at, text: insert }] }] } : {})
      })
      continue
    }
    if (!n.written || e.test.test(n.name)) continue
    const typed = typedOf(st, n)
    const said = mode === 'postgresql' ? (e.name ? `PostgreSQL's own name for it is ${w(e.name)}` : `PostgreSQL's own names end in _${PARTS[n.kind === 'index' ? 'index' : n.constraint ?? '']?.suffix}`) : `the convention (${template}) names it ${e.name ? w(e.name) : 'otherwise'}`
    const uses = n.uses ?? 0
    out.push({ from: n.written.from, to: n.written.to, message: `The ${what} ${typed}: ${said}.` + (uses > 0 ? elsewhere(uses) : ''), ...(e.name ? rename(n, e.name, typed, w) : {}) })
  }
  return out
}

// ---------------------------------------------------------------------------
// The length and reserved words.

/**
 * @param {RefactorStatement} st
 * @param {CheckContext} ctx
 * @returns {Mark[]}
 */
function length(st, ctx) {
  const max = Math.max(1, Math.min(63, Number(conventionOf(ctx).maxLength) || 63))
  /** @type {Mark[]} */
  const out = []
  for (const n of st.names ?? []) {
    if (!n.written) continue
    const size = bytes(n.name)
    if (size <= max) continue
    const cut = size > 63
    out.push({
      from: n.written.from,
      to: n.written.to,
      level: cut ? 'warning' : 'hint',
      message: cut
        ? `This name is ${size} bytes. PostgreSQL keeps the first 63 and cuts the rest with only a NOTICE, so two long names that start alike become one name.`
        : `This name is ${size} bytes, longer than the convention's ${max}.`
    })
  }
  return out
}

/**
 * @param {RefactorStatement} st
 * @returns {Mark[]}
 */
function reservedWord(st) {
  /** @type {Mark[]} */
  const out = []
  for (const n of st.names ?? []) {
    if (!n.written || !n.quoted || !RESERVED.has(n.name)) continue
    out.push({
      from: n.written.from,
      to: n.written.to,
      message: `${n.name} is a reserved word in PostgreSQL: every query must write it in double quotes, "${n.name}", or it does not parse.`
    })
  }
  return out
}

/** @type {PlumeSQLExtension} */
export default {
  checks: [
    {
      id: 'case',
      label: 'Case',
      description: 'A name the script makes that is not in the case of your naming convention (snake_case by default), one written in capitals without quotes, which PostgreSQL folds to lower case, or one not in the letters it writes names in.',
      check: caseCheck
    },
    {
      id: 'table-names',
      label: 'Table names',
      description: 'A table name that is not plural or not singular, or lacks the prefix, as your naming convention says. Off until it says one of them.',
      check: tableNames
    },
    {
      id: 'object-names',
      label: 'Key, constraint and index names',
      description: "A key's, a constraint's or an index's name not named PostgreSQL's way (orders_customer_id_fkey) or by your template; with a template, also one left unnamed.",
      check: objectNames
    },
    {
      id: 'length',
      label: 'Name length',
      description: 'A name longer than the convention allows; past 63 bytes a warning, since PostgreSQL cuts such a name.',
      level: 'warning',
      check: length
    },
    {
      id: 'reserved-word',
      label: 'Reserved words',
      description: 'A name that is one of PostgreSQL’s reserved words, so every query must write it in double quotes.',
      level: 'warning',
      check: reservedWord
    }
  ],
  // The naming convention it reads (ctx.naming), set on its page as in the Naming settings.
  follows: ['naming'],
  tests: [
    {
      name: 'CustomerName without quotes folds; snake_case writes customer_name',
      part: 'checks:case',
      input: { text: 'create table t (CustomerName text);', tables: [], names: [{ kind: 'table', name: 't', written: { from: 13, to: 14 }, uses: 0 }, { kind: 'column', name: 'customername', written: { from: 16, to: 28 }, table: 't', uses: 0 }] },
      expect: [{ from: 16, to: 28, fixes: [{ title: 'Rename to customer_name', edits: [{ from: 16, to: 28, text: 'customer_name' }] }] }]
    },
    {
      name: 'a quoted capital in snake_case, used elsewhere: marked without a fix',
      part: 'checks:case',
      input: { text: 'create table "Invoices" (id int);', tables: [], names: [{ kind: 'table', name: 'Invoices', written: { from: 13, to: 23 }, quoted: true, uses: 2 }, { kind: 'column', name: 'id', written: { from: 25, to: 27 }, table: 'Invoices', uses: 0 }] },
      expect: [{ from: 13, to: 23, fixes: undefined }]
    },
    {
      name: 'ORDERS in capitals is kept as orders: written in lower case, as PostgreSQL shows it, wherever else the script writes it',
      part: 'checks:case',
      input: { text: 'create table ORDERS (ID int);', tables: [], names: [{ kind: 'table', name: 'orders', written: { from: 13, to: 19 }, uses: 2 }, { kind: 'column', name: 'id', written: { from: 21, to: 23 }, table: 'orders', uses: 0 }] },
      expect: [{ from: 13, to: 19, fixes: [{ title: 'Write orders', edits: [{ from: 13, to: 19, text: 'orders' }] }] }, { from: 21, to: 23, fixes: [{ title: 'Write id', edits: [{ from: 21, to: 23, text: 'id' }] }] }]
    },
    {
      name: 'Letters upper: orders is written ORDERS, a key name too, and ORDERS is right',
      part: 'checks:case',
      naming: { letters: 'upper' },
      input: { text: 'create table orders (ID int constraint orders_pkey primary key);', tables: [], names: [{ kind: 'table', name: 'orders', written: { from: 13, to: 19 }, uses: 0 }, { kind: 'column', name: 'id', written: { from: 21, to: 23 }, table: 'orders', uses: 0 }, { kind: 'constraint', constraint: 'primary key', name: 'orders_pkey', written: { from: 39, to: 50 }, table: 'orders', uses: 0 }] },
      expect: [{ from: 13, to: 19, fixes: [{ title: 'Write ORDERS', edits: [{ text: 'ORDERS' }] }] }, { from: 39, to: 50, fixes: [{ title: 'Write ORDERS_PKEY' }] }]
    },
    {
      name: 'Letters upper: CustomerOrder folds; the convention writes CUSTOMER_ORDER',
      part: 'checks:case',
      naming: { letters: 'upper' },
      input: { text: 'create table CustomerOrder (id int);', tables: [], names: [{ kind: 'table', name: 'customerorder', written: { from: 13, to: 26 }, uses: 0 }] },
      expect: [{ from: 13, to: 26, fixes: [{ title: 'Rename to CUSTOMER_ORDER', edits: [{ text: 'CUSTOMER_ORDER' }] }] }]
    },
    {
      name: 'Letters upper: "ORDERS" in quotes is another name than ORDERS',
      part: 'checks:case',
      naming: { letters: 'upper' },
      input: { text: 'create table "ORDERS" (id int);', tables: [], names: [{ kind: 'table', name: 'ORDERS', written: { from: 13, to: 21 }, quoted: true, uses: 0 }] },
      expect: [{ from: 13, to: 21, fixes: [{ title: 'Rename to ORDERS', edits: [{ text: 'ORDERS' }] }] }]
    },
    {
      name: 'Letters any: ORDERS and orders alike',
      part: 'checks:case',
      naming: { letters: 'any' },
      input: { text: 'create table ORDERS (id int);', tables: [], names: [{ kind: 'table', name: 'orders', written: { from: 13, to: 19 }, uses: 0 }, { kind: 'column', name: 'id', written: { from: 21, to: 23 }, table: 'orders', uses: 0 }] },
      expect: []
    },
    {
      name: 'a name in lower case and the key words in capitals: nothing to say',
      part: 'checks:case',
      input: { text: 'CREATE TABLE orders (id INT);', tables: [], names: [{ kind: 'table', name: 'orders', written: { from: 13, to: 19 }, uses: 0 }, { kind: 'column', name: 'id', written: { from: 21, to: 23 }, table: 'orders', uses: 0 }] },
      expect: []
    },
    {
      name: 'camelCase quotes what it keeps',
      part: 'checks:case',
      naming: { case: 'camelCase' },
      input: { text: 'create table t (unit_price numeric);', tables: [], names: [{ kind: 'column', name: 'unit_price', written: { from: 16, to: 26 }, table: 't', uses: 0 }] },
      expect: [{ fixes: [{ edits: [{ text: '"unitPrice"' }] }] }]
    },
    {
      name: 'plural tables: order_item becomes order_items',
      part: 'checks:table-names',
      naming: { tables: 'plural' },
      input: { text: 'create table order_item (id int);', tables: [], names: [{ kind: 'table', name: 'order_item', written: { from: 13, to: 23 }, uses: 0 }] },
      expect: [{ fixes: [{ edits: [{ text: 'order_items' }] }] }]
    },
    {
      name: 'singular tables: categories becomes category',
      part: 'checks:table-names',
      naming: { tables: 'singular' },
      input: { text: 'create table categories (id int);', tables: [], names: [{ kind: 'table', name: 'categories', written: { from: 13, to: 23 }, uses: 0 }] },
      expect: [{ fixes: [{ edits: [{ text: 'category' }] }] }]
    },
    {
      name: "PostgreSQL's own key names pass, with a clash's number",
      part: 'checks:object-names',
      input: { text: 'alter table orders add constraint orders_email_key1 unique (email);', tables: [], names: [{ kind: 'constraint', name: 'orders_email_key1', written: { from: 34, to: 51 }, table: 'orders', constraint: 'unique', columns: ['email'], uses: 0 }] },
      expect: []
    },
    {
      name: "a foreign key not named PostgreSQL's way gets its name",
      part: 'checks:object-names',
      input: { text: 'alter table orders add constraint fk_x foreign key (customer_id) references customers;', tables: [], names: [{ kind: 'constraint', name: 'fk_x', written: { from: 34, to: 38 }, table: 'orders', constraint: 'foreign key', columns: ['customer_id'], uses: 0 }] },
      expect: [{ from: 34, to: 38, fixes: [{ edits: [{ text: 'orders_customer_id_fkey' }] }] }]
    },
    {
      name: 'a template names an unnamed index',
      part: 'checks:object-names',
      naming: { objectNames: 'template' },
      input: { text: 'create index on orders (customer_id);', tables: [], names: [{ kind: 'index', name: '', at: 13, table: 'orders', columns: ['customer_id'] }] },
      expect: [{ from: 7, to: 12, fixes: [{ edits: [{ from: 13, to: 13, text: 'ix_orders_customer_id ' }] }] }]
    },
    {
      name: 'a template names an unnamed primary key',
      part: 'checks:object-names',
      naming: { objectNames: 'template' },
      input: { text: 'create table t (id int primary key);', tables: [], names: [{ kind: 'constraint', name: '', at: 23, table: 't', constraint: 'primary key', columns: ['id'] }] },
      expect: [{ from: 23, to: 30, fixes: [{ edits: [{ from: 23, to: 23, text: 'constraint pk_t_id ' }] }] }]
    },
    {
      name: 'Letters upper and key words in capitals: CONSTRAINT PK_T_ID',
      part: 'checks:object-names',
      naming: { objectNames: 'template', letters: 'upper' },
      input: { text: 'CREATE TABLE T (ID INT PRIMARY KEY);', tables: [], names: [{ kind: 'constraint', name: '', at: 23, table: 't', constraint: 'primary key', columns: ['id'] }] },
      expect: [{ from: 23, to: 30, fixes: [{ title: 'Name it PK_T_ID', edits: [{ from: 23, to: 23, text: 'CONSTRAINT PK_T_ID ' }] }] }]
    },
    {
      name: 'a name past 63 bytes is a warning',
      part: 'checks:length',
      input: { text: 'create table x;', tables: [], names: [{ kind: 'table', name: 'a'.repeat(70), written: { from: 13, to: 14 } }] },
      expect: [{ level: 'warning' }]
    },
    {
      name: 'a quoted reserved word',
      part: 'checks:reserved-word',
      input: { text: 'create table "user" (id int);', tables: [], names: [{ kind: 'table', name: 'user', written: { from: 13, to: 19 }, quoted: true }] },
      expect: [{ from: 13, to: 19, level: 'warning' }]
    }
  ]
}
