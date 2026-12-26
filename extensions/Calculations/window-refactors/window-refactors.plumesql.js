// @ts-check
// @description Window functions in the editor's lightbulb: a running total, a moving average, the change, a share, a rank, the top rows per group, a year before, missing days, sessions, duplicates

// This extension REFACTORS (docs: GRIDJSSPEC, Refactors): on a SELECT, the
// editor's lightbulb (Ctrl+. or Cmd+.) offers the window functions people
// look up every time, written into the query as a new column:
//
//   select *, sum(amount) over (order by placed_at) as amount_running_total
//   from shop_order
//   order by placed_at;
//
// and, where a window's result has to be filtered, as a query written above
// the one you have (the top rows per group, the latest row per key), which
// stays as it was. They are the SQL side of the Calculations grid
// extensions of the same names (Running total, Moving average, Change,
// Percent of total, Rank): those compute in the grid over the rows a query
// returned, these let PostgreSQL compute over every row, in a query you
// keep, filter and share.
//
// The column comes from the CARET: put it on a number column to choose it
// (else the query's first number column that is no id). The order is the
// query's own ORDER BY, else a date or time column, else the primary key;
// the group ("per customer_id") is a foreign key column, or, once the query
// has run, a column whose values repeat. It reads only what the editor hands
// it (statement.query, the tables' columns, the last result's first rows),
// so nothing is asked of the server.

const NUMERIC = /^(smallint|integer|bigint|real|double precision|numeric|decimal)\b/i
const TEMPORAL = /^(date|timestamp|time)\b/i
// A RANGE frame in days needs a date or a timestamp to count from.
const DATED = /^(date|timestamp)\b/i
// An aggregate whose value is a number whatever it reads.
const NUMBER_AGGREGATES = /^\s*(count|sum|avg)\s*\(/i

/**
 * A name as SQL needs it.
 * @param {string} name
 */
function ident(name) {
  return /^[a-z_][a-z0-9_$]*$/.test(name) ? name : '"' + name.replace(/"/g, '""') + '"'
}

/** @param {string} name */
const isId = (name) => /^id$|_id$/i.test(name)

/**
 * @typedef {{ name: string, expr: string, type: string, fk?: boolean, pk?: boolean, aggregate?: boolean, window?: boolean, from?: number, to?: number }} Col
 */

/**
 * What a refactor here chooses from: the query's OUTPUT columns (its items,
 * a star expanded into its table's columns) and the columns it can READ
 * (its tables'), each with the expression the select list would use.
 * @param {RefactorStatement} statement
 * @param {RefactorContext} ctx
 */
function model(statement, ctx) {
  const q = statement.query
  /** @type {Col[]} */
  const readable = []
  const many = statement.tables.length > 1
  for (const t of statement.tables) {
    const qual = t.alias ?? t.ref
    for (const c of t.columns) {
      readable.push({ name: c.name, expr: (many ? qual + '.' : '') + ident(c.name), type: c.type, fk: !!c.ref, pk: !!c.pk })
    }
  }
  /** @type {Col[]} */
  const out = []
  if (q) {
    for (const it of q.items) {
      if (it.star) {
        const qual = it.text.replace(/\s*\.\s*\*$/, '').trim()
        const named = qual !== '*'
        for (const t of statement.tables) {
          if (named && qual !== (t.alias ?? t.ref) && qual !== t.name) continue
          for (const c of t.columns) {
            out.push({ name: c.name, expr: (named || many ? (t.alias ?? t.ref) + '.' : '') + ident(c.name), type: c.type, fk: !!c.ref, pk: !!c.pk })
          }
        }
        continue
      }
      const r = it.column ? readable.find((c) => c.name === it.column?.[it.column.length - 1]) : undefined
      out.push({
        name: it.name,
        expr: exprOf(statement.text, it),
        type: it.type ?? (it.aggregate && NUMBER_AGGREGATES.test(it.text) ? 'numeric' : ''),
        fk: r?.fk,
        pk: r?.pk,
        aggregate: it.aggregate,
        // A window call already: PostgreSQL nests no window in another.
        window: /\bover\s*[("\w]/i.test(it.text),
        from: it.from,
        to: it.to
      })
    }
  } else if (ctx.result && /^(select|with)$/.test(statement.keyword)) {
    // A set operation: no one list to write into, but its result's columns
    // can be wrapped.
    for (const c of ctx.result.columns) out.push({ name: c.name, expr: ident(c.name), type: c.type })
  }
  return { q, out, readable, grouped: !!q?.clauses.groupBy }
}

/**
 * An item's expression without its alias: what another item may repeat.
 * @param {string} text
 * @param {RefactorQueryItem} it
 */
function exprOf(text, it) {
  const s = text.slice(it.from, it.to)
  if (!it.alias) return s
  const a = it.alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return s.replace(new RegExp(`\\s+(?:as\\s+)?(?:"${a.replace(/"/g, '""')}"|${a})$`, 'i'), '')
}

/**
 * The word under the caret, lower case, or ''.
 * @param {RefactorStatement} statement
 */
function caretWord(statement) {
  const t = statement.text
  let a = statement.caret
  let b = statement.caret
  while (a > 0 && /[\w$]/.test(t[a - 1])) a--
  while (b < t.length && /[\w$]/.test(t[b])) b++
  return t.slice(a, b).toLowerCase()
}

/**
 * The number column the refactors read: the one under the caret (its item,
 * or its name), else the first one that is no id. In a grouped query, a
 * number aggregate.
 * @param {RefactorStatement} statement
 * @param {Col[]} out
 * @param {boolean} grouped
 */
function measure(statement, out, grouped) {
  const cands = out.filter((c) => NUMERIC.test(c.type) && !c.window && (grouped ? c.aggregate : !c.aggregate) && (grouped || !isId(c.name)))
  if (!cands.length) return null
  const w = caretWord(statement)
  return (
    cands.find((c) => c.from !== undefined && c.to !== undefined && statement.caret >= c.from && statement.caret <= c.to) ??
    cands.find((c) => c.name.toLowerCase() === w) ??
    cands[0]
  )
}

/**
 * What the query groups by, each as an expression a window can read: an
 * ordinal and an output alias are read back to their item.
 * @param {string} text
 * @param {RefactorQuery} q
 * @param {Col[]} readable
 */
function groupTerms(text, q, readable) {
  const g = q.clauses.groupBy
  if (!g) return []
  return split(text.slice(g.from, g.to).replace(/^group\s+by\s+/i, '')).map((term) => {
    const low = term.toLowerCase()
    // A column of a table goes before an alias of its name.
    const it = /^\d+$/.test(term)
      ? q.items[Number(term) - 1]
      : /^("|[\w$]+$)/.test(term) && !readable.some((c) => c.name === kept(term))
        ? q.items.find((i) => i.alias && (i.alias === kept(term) || i.alias.toLowerCase() === low))
        : undefined
    const expr = it ? exprOf(text, it).trim() : term
    const shown = it ?? q.items.find((i) => exprOf(text, i).trim() === expr)
    return { name: shown?.name ?? expr, expr, type: shown?.type ?? readable.find((c) => c.expr === expr || c.name === expr.split('.').pop())?.type ?? '' }
  })
}

/**
 * The order a window runs in: the query's own ORDER BY (its first plain
 * column), else a date or time column, else the hypertable's time column,
 * else the primary key. In a grouped query, its first GROUP BY term.
 * @param {RefactorStatement} statement
 * @param {ReturnType<typeof model>} m
 * @returns {Col | null}
 */
function order(statement, m) {
  const { q, out, readable, grouped } = m
  if (!q) return null
  const text = statement.text
  if (grouped) {
    const first = groupTerms(text, q, readable)[0]
    return first ? { name: first.name, expr: first.expr, type: first.type } : null
  }
  if (q.clauses.orderBy) {
    const first = text.slice(q.clauses.orderBy.from, q.clauses.orderBy.to).replace(/^order\s+by\s+/i, '').split(',')[0].trim()
    const plain = /^([\w$]+\.)?[\w$]+/.exec(first)?.[0]
    if (plain && /^[\w$.]+(\s+(asc|desc))?(\s+nulls\s+(first|last))?$/i.test(first)) {
      // A window sees no output alias and no ordinal: those are read
      // back to the item's own expression.
      const item = /^\d+$/.test(plain) ? q.items[Number(plain) - 1] : q.items.find((i) => i.alias && i.alias.toLowerCase() === plain.toLowerCase())
      if (item && !item.star && !/\bover\s*[("\w]/i.test(item.text)) return { name: item.name, expr: exprOf(text, item), type: item.type ?? '' }
      if (!/^\d+$/.test(plain) && !item) {
        const name = plain.split('.').pop() ?? plain
        const known = out.find((c) => c.name === name) ?? readable.find((c) => c.name === name)
        if (!known?.window) return { name, expr: plain, type: known?.type ?? '' }
      }
    }
  }
  const timed = out.find((c) => TEMPORAL.test(c.type) && !c.window) ?? readable.find((c) => TEMPORAL.test(c.type))
  if (timed) return timed
  const ts = statement.tables.find((t) => t.timescale?.timeColumn)
  if (ts) return readable.find((c) => c.name === ts.timescale?.timeColumn) ?? null
  if (statement.tables.length === 1) {
    const pk = statement.tables[0].columns.filter((c) => c.pk)
    if (pk.length === 1) return readable.find((c) => c.name === pk[0].name) ?? null
  }
  return null
}

/**
 * The group a window restarts for ("per customer_id"): a foreign key
 * column, or, once the query has run, a column whose values repeat in its
 * first rows. Only among the output columns when it must be one (a query
 * written above reads the query's columns, nothing else).
 * @param {ReturnType<typeof model>} m
 * @param {RefactorContext} ctx
 * @param {Col} not the measure, which is no group
 * @param {boolean} outputOnly
 * @returns {Col | null}
 */
function group(m, ctx, not, outputOnly) {
  if (m.grouped) return null
  const fk = m.out.find((c) => c.fk && c.name !== not.name)
  if (fk) return fk
  const r = ctx.result
  if (r && r.rows.length >= 4) {
    for (const [i, c] of r.columns.entries()) {
      if (c.name === not.name || NUMERIC.test(c.type) || TEMPORAL.test(c.type) || isId(c.name)) continue
      const values = r.rows.map((row) => row[i]).filter((v) => v !== null)
      const distinct = new Set(values).size
      if (distinct >= 2 && distinct <= values.length / 2) {
        const col = m.out.find((o) => o.name === c.name)
        if (col) return col
      }
    }
  }
  if (outputOnly) return null
  return m.readable.find((c) => c.fk && c.name !== not.name) ?? null
}

/**
 * A new column appended to the select list, and an ORDER BY when the
 * query has none (a running total read down unordered rows means nothing).
 * @param {RefactorStatement} statement
 * @param {RefactorQuery} q
 * @param {string} column the item, alias included
 * @param {string | null} orderBy what to order by when the query does not
 * @returns {{ from: number, to: number, text: string }[]}
 */
function appendColumn(statement, q, column, orderBy) {
  const text = statement.text
  const list = text.slice(q.select.from, q.select.to)
  let sep = ', '
  if (list.includes('\n')) {
    const lineStart = text.lastIndexOf('\n', q.items[q.items.length - 1].from - 1) + 1
    sep = ',\n' + (/^[ \t]*/.exec(text.slice(lineStart))?.[0] ?? '')
  } else {
    // A one-line list grown past 80 characters takes the new item on a
    // line of its own, under the first.
    const lineStart = text.lastIndexOf('\n', q.select.from - 1) + 1
    const lineEnd = text.indexOf('\n', q.select.to)
    const line = text.slice(lineStart, lineEnd < 0 ? text.length : lineEnd)
    if (line.length + column.length + 2 > 80) sep = ',\n' + ' '.repeat(q.select.from - lineStart)
  }
  const edits = [{ from: q.select.to, to: q.select.to, text: sep + column }]
  if (orderBy && !q.clauses.orderBy) {
    const tail = q.clauses.limit ?? q.clauses.offset ?? q.clauses.fetch ?? q.clauses.for
    if (tail) edits.push({ from: tail.from, to: tail.from, text: `order by ${orderBy}\n` })
    else edits.push({ from: q.end, to: q.end, text: `\norder by ${orderBy}` })
  }
  return edits
}

/**
 * A column name the query does not have yet.
 * @param {Col[]} out
 * @param {string} name
 */
function fresh(out, name) {
  const taken = new Set(out.map((c) => c.name))
  let n = name
  for (let k = 2; taken.has(n); k++) n = `${name}_${k}`
  return ident(n)
}

/**
 * Whether a window column can go INTO the query: a SELECT with a list of
 * its own that is not DISTINCT, and either grouped or with no aggregate
 * (an ungrouped aggregate query returns one row).
 * @param {ReturnType<typeof model>} m
 */
function inPlace(m) {
  const q = m.q
  if (!q || q.distinct || q.clauses.into) return false
  return m.grouped || !m.out.some((c) => c.aggregate)
}

/**
 * A query written above (or in a new tab), over the statement's own as a
 * CTE named q.
 * @param {RefactorStatement} statement
 * @param {RefactorContext} ctx
 * @param {string} title
 * @param {string} sql the new query's body after "with q as (...)"
 * @returns {RefactorOffer}
 */
function above(statement, ctx, title, sql) {
  const end = statement.query?.end ?? statement.text.replace(/[\s;]+$/, '').length
  const inner = statement.text.slice(0, end).replace(/\n/g, '\n    ')
  const full = `with q as (\n    ${inner}\n)\n${sql};\n`
  if (ctx.queryPlace === 'tab') return { title: title.replace(/ \(above\)$/, ' (new tab)'), edits: [], tab: full }
  return { title, edits: [{ from: 0, to: 0, text: full }] }
}

/** @param {unknown} v @param {number} lo @param {number} hi @param {number} dflt */
function count(v, lo, hi, dflt) {
  const n = Math.round(Number(v))
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : dflt
}

/**
 * The setting up every refactor here shares: the model, the number
 * column, the order and whether the column can go into the query.
 * @param {RefactorStatement} statement
 * @param {RefactorContext} ctx
 */
function setup(statement, ctx) {
  if (!/^(select|with)$/.test(statement.keyword)) return null
  const m = model(statement, ctx)
  const x = measure(statement, m.out, m.grouped)
  if (!x) return null
  return { m, x, t: order(statement, m), here: inPlace(m) }
}

/**
 * Running total: sum over the rows so far, and per group.
 * @param {RefactorStatement} statement
 * @param {RefactorContext} ctx
 * @returns {RefactorOffer[]}
 */
function runningTotal(statement, ctx) {
  const s = setup(statement, ctx)
  if (!s || !s.here || !s.t || !s.m.q) return []
  const { m, x, t } = s
  const q = s.m.q
  const offers = [
    {
      title: `Running total of ${x.name}`,
      edits: appendColumn(statement, q, `sum(${x.expr}) over (order by ${t.expr}) as ${fresh(m.out, x.name + '_running_total')}`, t.expr)
    }
  ]
  const g = group(m, ctx, x, false)
  if (g) {
    offers.push({
      title: `Running total of ${x.name} per ${g.name}`,
      edits: appendColumn(statement, q, `sum(${x.expr}) over (partition by ${g.expr} order by ${t.expr}) as ${fresh(m.out, x.name + '_running_total')}`, `${g.expr}, ${t.expr}`)
    })
  }
  return offers
}

/**
 * Whether an order column counts in days: a date does; a timestamp does
 * when the query has run and its rows lie hours apart (readings every few
 * minutes average over rows: seven days of them would be the whole
 * result).
 * @param {Col} t
 * @param {RefactorContext} ctx
 */
function daily(t, ctx) {
  if (/^date\b/i.test(t.type)) return true
  if (!DATED.test(t.type) || !ctx.result) return false
  const i = ctx.result.columns.findIndex((c) => c.name === t.name)
  if (i < 0) return false
  const times = ctx.result.rows
    .map((r) => Date.parse(String(r[i] ?? '').replace(' ', 'T').replace(/([+-]\d\d)$/, '$1:00')))
    .filter((v) => Number.isFinite(v))
    .sort((a, b) => a - b)
  const gaps = times.slice(1).map((v, k) => v - times[k]).filter((g) => g > 0).sort((a, b) => a - b)
  if (gaps.length < 3) return false
  return gaps[Math.floor(gaps.length / 2)] >= 6 * 3600 * 1000
}

/**
 * Moving average: the average of the last N rows, or, over a date order
 * (daily), of the last N days (a RANGE frame, right when days are missing).
 * @param {RefactorStatement} statement
 * @param {RefactorContext} ctx
 * @returns {RefactorOffer[]}
 */
function movingAverage(statement, ctx) {
  const s = setup(statement, ctx)
  if (!s || !s.here || !s.t || !s.m.q) return []
  const { m, x, t } = s
  const n = count(ctx.options.window, 2, 1000, 7)
  const byDate = ctx.options.frame !== 'by rows' && !m.grouped && daily(t, ctx)
  const frame = byDate ? `range between interval '${n - 1} days' preceding and current row` : `rows between ${n - 1} preceding and current row`
  return [
    {
      title: `Moving average of ${x.name}, ${n} ${byDate ? 'days' : 'rows'}`,
      edits: appendColumn(statement, s.m.q, `avg(${x.expr}) over (order by ${t.expr} ${frame}) as ${fresh(m.out, x.name + '_moving_avg')}`, t.expr)
    }
  ]
}

/**
 * Change: the difference from the previous row and the percent it is
 * (no division by zero: a zero before reads NULL).
 * @param {RefactorStatement} statement
 * @param {RefactorContext} ctx
 * @returns {RefactorOffer[]}
 */
function change(statement, ctx) {
  const s = setup(statement, ctx)
  if (!s || !s.here || !s.t || !s.m.q) return []
  const { m, x, t } = s
  const prev = `lag(${x.expr}) over (order by ${t.expr})`
  const diff = `${x.expr} - ${prev} as ${fresh(m.out, x.name + '_change')}`
  const pct = `round((100.0 * (${x.expr} - ${prev}) / nullif(${prev}, 0))::numeric, 2) as ${fresh(m.out, x.name + '_change_pct')}`
  const kind = String(ctx.options.change ?? 'difference and percent')
  const column = kind === 'difference' ? diff : kind === 'percent' ? pct : `${diff}, ${pct}`
  return [{ title: `Change of ${x.name} from the previous row`, edits: appendColumn(statement, s.m.q, column, t.expr) }]
}

/**
 * Percent of total: each row's share of the whole, and of its group.
 * @param {RefactorStatement} statement
 * @param {RefactorContext} ctx
 * @returns {RefactorOffer[]}
 */
function percentOfTotal(statement, ctx) {
  const s = setup(statement, ctx)
  if (!s || !s.here || !s.m.q) return []
  const { m, x } = s
  /** @param {string} over */
  const pct = (over) => `round((100.0 * ${x.expr} / nullif(sum(${x.expr}) over (${over}), 0))::numeric, 2)`
  const offers = [{ title: `${x.name} as a percent of the total`, edits: appendColumn(statement, s.m.q, `${pct('')} as ${fresh(m.out, x.name + '_pct')}`, null) }]
  const g = group(m, ctx, x, false)
  if (g) {
    offers.push({
      title: `${x.name} as a percent of its ${g.name}'s total`,
      edits: appendColumn(statement, s.m.q, `${pct('partition by ' + g.expr)} as ${fresh(m.out, x.name + '_pct_of_' + g.name)}`, null)
    })
  }
  return offers
}

/**
 * Rank: by the number column, highest first, overall and per group.
 * @param {RefactorStatement} statement
 * @param {RefactorContext} ctx
 * @returns {RefactorOffer[]}
 */
function rank(statement, ctx) {
  const s = setup(statement, ctx)
  if (!s || !s.here || !s.m.q) return []
  const { m, x } = s
  const fn = ['rank', 'dense_rank', 'row_number'].includes(String(ctx.options.rank)) ? String(ctx.options.rank) : 'rank'
  const offers = [{ title: `Rank by ${x.name}`, edits: appendColumn(statement, s.m.q, `${fn}() over (order by ${x.expr} desc) as ${fresh(m.out, x.name + '_rank')}`, null) }]
  const g = group(m, ctx, x, false)
  if (g) {
    offers.push({
      title: `Rank by ${x.name} within its ${g.name}`,
      edits: appendColumn(statement, s.m.q, `${fn}() over (partition by ${g.expr} order by ${x.expr} desc) as ${fresh(m.out, x.name + '_rank')}`, null)
    })
  }
  return offers
}

/**
 * Tiles: which quarter (or Nth) of the rows by the number column a row is
 * in, lowest first.
 * @param {RefactorStatement} statement
 * @param {RefactorContext} ctx
 * @returns {RefactorOffer[]}
 */
function tiles(statement, ctx) {
  const s = setup(statement, ctx)
  if (!s || !s.here || !s.m.q) return []
  const n = count(ctx.options.tiles, 2, 100, 4)
  const word = n === 4 ? 'quartile' : n === 5 ? 'quintile' : n === 10 ? 'decile' : `tile_of_${n}`
  return [
    {
      title: n === 4 ? `Quartile of ${s.x.name}` : `Which of ${n} groups ${s.x.name} is in`,
      edits: appendColumn(statement, s.m.q, `ntile(${n}) over (order by ${s.x.expr}) as ${fresh(s.m.out, s.x.name + '_' + word)}`, null)
    }
  ]
}

/**
 * Row numbers: in the query's order (or the one this extension picks).
 * @param {RefactorStatement} statement
 * @param {RefactorContext} ctx
 * @returns {RefactorOffer[]}
 */
function rowNumbers(statement, ctx) {
  if (!/^(select|with)$/.test(statement.keyword)) return []
  const m = model(statement, ctx)
  if (!inPlace(m) || !m.q) return []
  const t = order(statement, m)
  if (!t) return []
  if (m.out.some((c) => /^(rn|row_number)$/i.test(c.name))) return []
  return [{ title: `Row numbers by ${t.name}`, edits: appendColumn(statement, m.q, `row_number() over (order by ${t.expr}) as row_number`, t.expr) }]
}

/**
 * Top N per group: the rows with the highest number in each group, as a
 * query above (a window's result is filtered only from outside it).
 * @param {RefactorStatement} statement
 * @param {RefactorContext} ctx
 * @returns {RefactorOffer[]}
 */
function topPerGroup(statement, ctx) {
  if (!/^(select|with)$/.test(statement.keyword)) return []
  const m = model(statement, ctx)
  if (m.grouped) return []
  const x = measure(statement, m.out, false)
  if (!x) return []
  const g = group(m, ctx, x, true)
  if (!g) return []
  const n = count(ctx.options.top, 1, 1000, 3)
  const gx = ident(g.name)
  const sql =
    `select *\n` +
    `from (\n` +
    `    select q.*, row_number() over (partition by ${gx} order by ${ident(x.name)} desc) as rank_in_${g.name.replace(/\W/g, '_')}\n` +
    `    from q\n` +
    `) ranked\n` +
    `where rank_in_${g.name.replace(/\W/g, '_')} <= ${n}\n` +
    `order by ${gx}, rank_in_${g.name.replace(/\W/g, '_')}`
  return [above(statement, ctx, `Top ${n} rows by ${x.name} per ${g.name} (above)`, sql)]
}

/**
 * Latest per key: each group's newest row, PostgreSQL's DISTINCT ON, as a
 * query above.
 * @param {RefactorStatement} statement
 * @param {RefactorContext} ctx
 * @returns {RefactorOffer[]}
 */
function latestPerKey(statement, ctx) {
  if (!/^(select|with)$/.test(statement.keyword)) return []
  const m = model(statement, ctx)
  if (m.grouped) return []
  const t = m.out.find((c) => TEMPORAL.test(c.type))
  if (!t) return []
  const g = group(m, ctx, t, true)
  if (!g) return []
  const sql = `select distinct on (${ident(g.name)}) *\nfrom q\norder by ${ident(g.name)}, ${ident(t.name)} desc`
  return [above(statement, ctx, `Latest row per ${g.name}, by ${t.name} (above)`, sql)]
}

// ----- Windows named, and written in place --------------------------------

/**
 * The OVERs of the query's own level, in its select list and its ORDER BY: a
 * subquery's are its own. Strings, quoted names and comments are stepped over.
 * `spec` is what stands between OVER's parentheses, `name` a named window's.
 * @param {string} text
 * @param {RefactorQuery} q
 * @returns {{ from: number, to: number, spec?: string, name?: string }[]}
 */
function overs(text, q) {
  /** @type {{ from: number, to: number, spec?: string, name?: string }[]} */
  const out = []
  for (const part of [q.select, q.clauses.orderBy]) {
    if (!part) continue
    for (let i = part.from; i < part.to; ) {
      const step = skip(text, i)
      if (step > i) {
        i = step
        continue
      }
      const sub = /^\(\s*(select|with|values)\b/i.test(text.slice(i, i + 200))
      if (sub) {
        i = close(text, i) + 1
        continue
      }
      const m = /[\w$]/.test(text[i]) ? /^[\w$]+/.exec(text.slice(i, i + 200)) : null
      if (!m) {
        i++
        continue
      }
      const end = i + m[0].length
      if (m[0].toLowerCase() === 'over' && text[i - 1] !== '.') {
        const next = /^\s*/.exec(text.slice(end))?.[0].length ?? 0
        const at = end + next
        if (text[at] === '(') {
          const c = close(text, at)
          out.push({ from: at, to: c + 1, spec: text.slice(at + 1, c) })
          i = c + 1
          continue
        }
        const n = /^("(?:[^"]|"")+"|[\w$]+)/.exec(text.slice(at))
        if (n) {
          out.push({ from: at, to: at + n[0].length, name: n[0] })
          i = at + n[0].length
          continue
        }
      }
      i = end
    }
  }
  return out
}

/**
 * Past a string, a quoted name or a comment that starts at `i`; `i` where none does.
 * @param {string} text
 * @param {number} i
 */
function skip(text, i) {
  const rest = text.slice(i)
  const m =
    /^(?:[eE](?=')'(?:[^'\\]|\\[\s\S]|'')*'|'(?:[^']|'')*'|"(?:[^"]|"")*"|--[^\n]*)/.exec(/[\w$]/.test(text[i - 1] ?? '') && /^[eE]/.test(rest) ? '' : rest) ??
    /^(\$(?:[A-Za-z_]\w*)?\$)[\s\S]*?\1/.exec(rest)
  if (m) return i + m[0].length
  if (rest.startsWith('/*')) {
    let depth = 0
    for (let k = i; k < text.length; k++) {
      if (text.startsWith('/*', k)) depth++, k++
      else if (text.startsWith('*/', k) && (k++, --depth === 0)) return k + 1
    }
    return text.length
  }
  return i
}

/**
 * The place of the parenthesis that closes the one at `open`.
 * @param {string} text
 * @param {number} open
 */
function close(text, open) {
  let depth = 0
  for (let i = open; i < text.length; ) {
    const step = skip(text, i)
    if (step > i) {
      i = step
      continue
    }
    if (text[i] === '(') depth++
    else if (text[i] === ')' && --depth === 0) return i
    i++
  }
  return text.length
}

/** @param {string} s */
const flat = (s) => s.replace(/\s+/g, ' ').trim()
/** A name as PostgreSQL keeps it. @param {string} s */
const kept = (s) => (s[0] === '"' ? s.slice(1, -1).replace(/""/g, '"') : s.toLowerCase())

/**
 * The windows the WINDOW clause names, in order.
 * @param {string} text
 * @param {RefactorQuery} q
 */
function namedWindows(text, q) {
  const w = q.clauses.window
  /** @type {{ name: string, spec: string }[]} */
  const out = []
  if (!w) return out
  let i = w.from + 'window'.length
  while (i < w.to) {
    const m = /^[\s,]*("(?:[^"]|"")+"|[\w$]+)\s+as\s*(?=\()/i.exec(text.slice(i, w.to))
    if (!m) return []
    const open = i + m[0].length
    const end = close(text, open)
    out.push({ name: m[1], spec: text.slice(open + 1, end) })
    i = end + 1
  }
  return out
}

/**
 * Windows added to the query's WINDOW clause, or a clause of them.
 * @param {string} text
 * @param {RefactorQuery} q
 * @param {string[]} defs each "name as (...)"
 */
function addWindows(text, q, defs) {
  const c = q.clauses
  const list = defs.join(', ')
  if (c.window) return { from: c.window.to, to: c.window.to, text: ', ' + list }
  const tail = c.orderBy ?? c.limit ?? c.offset ?? c.fetch ?? c.for
  // On a line of its own in a query of many lines, indented as the clause it stands by.
  const beside = tail ?? c.from ?? q.select
  const indent = /^[ \t]*/.exec(text.slice(text.lastIndexOf('\n', beside.from - 1) + 1))?.[0] ?? ''
  const nl = text.slice(0, q.end).includes('\n') ? '\n' + indent : ' '
  return tail ? { from: tail.from, to: tail.from, text: `window ${list}${nl}` } : { from: q.end, to: q.end, text: `${nl}window ${list}` }
}

/**
 * The same OVER written more than once, written once in a WINDOW clause.
 * @param {RefactorStatement} statement
 * @returns {RefactorOffer[]}
 */
function nameWindow(statement) {
  const q = statement.query
  if (!q) return []
  const text = statement.text
  /** @type {Map<string, { from: number, to: number, spec?: string }[]>} */
  const by = new Map()
  for (const o of overs(text, q)) {
    // One that builds on a named window is let be.
    if (o.spec === undefined || !/^\s*(partition|order)\s+by\b/i.test(o.spec)) continue
    const key = /['"]|--|\/\*/.test(o.spec) ? o.spec : flat(o.spec)
    by.set(key, [...(by.get(key) ?? []), o])
  }
  const again = [...by].filter(([, list]) => list.length > 1)
  if (!again.length) return []
  const taken = new Set(namedWindows(text, q).map((w) => kept(w.name)))
  const edits = []
  const defs = []
  let k = 1
  for (const [spec, list] of again) {
    let name = 'w'
    while (taken.has(name)) name = 'w' + ++k
    taken.add(name)
    defs.push(`${name} as (${spec})`)
    for (const o of list) edits.push({ from: o.from, to: o.to, text: name })
  }
  edits.push(addWindows(text, q, defs))
  return [{ title: again.length === 1 ? 'Write the repeated window once, in a WINDOW clause' : 'Write the repeated windows once, in a WINDOW clause', edits }]
}

/**
 * The windows of the WINDOW clause written where they are used, the clause gone.
 * @param {RefactorStatement} statement
 * @returns {RefactorOffer[]}
 */
function inlineWindow(statement) {
  const q = statement.query
  if (!q?.clauses.window) return []
  const text = statement.text
  const names = namedWindows(text, q)
  if (!names.length) return []
  /** @type {Map<string, string>} */
  const defs = new Map()
  const base = /^\s*("(?:[^"]|"")+"|(?!(?:partition|order)\s+by\b|(?:rows|range|groups)\s+(?:between|unbounded|current|\d|interval|'))[\w$]+)(?=\s|$)\s*/i
  /** A specification with the window it builds on written in. @param {string} spec @returns {string} */
  const whole = (spec) => {
    const m = base.exec(spec)
    const def = m ? defs.get(kept(m[1])) : undefined
    return m && def !== undefined ? `${def} ${spec.slice(m[0].length)}`.trim() : spec
  }
  for (const w of names) defs.set(kept(w.name), whole(w.spec))
  const edits = []
  for (const o of overs(text, q)) {
    if (o.name !== undefined) {
      const def = defs.get(kept(o.name))
      if (def === undefined) return []
      edits.push({ from: o.from, to: o.to, text: `(${def})` })
    } else if (o.spec !== undefined && whole(o.spec) !== o.spec) edits.push({ from: o.from, to: o.to, text: `(${whole(o.spec)})` })
  }
  // The clause goes with the space before it.
  let from = q.clauses.window.from
  while (from > 0 && /\s/.test(text[from - 1])) from--
  if (/--[^\n]*$/.test(text.slice(0, from))) from = q.clauses.window.from
  edits.push({ from, to: q.clauses.window.to, text: '' })
  return [{ title: names.length === 1 ? `Write window ${names[0].name} where it is used` : 'Write the named windows where they are used', edits }]
}

// ----- Days, numbers and time between rows --------------------------------

// A number whose holes mean something: a key, an invoice's or an order's number.
const NUMBERED = /(^|_)(id|no|nr|num|number|seq|sequence|position)$/i
const WHOLE = /^(smallint|integer|bigint)\b/i

/**
 * The column whose missing values and unbroken runs are asked for: the one under
 * the caret when it is a date, a timestamp or a numbered column, else the
 * query's first date or timestamp.
 * @param {RefactorStatement} statement
 * @param {Col[]} out
 */
function counted(statement, out) {
  const fits = out.filter((c) => !c.window && (DATED.test(c.type) || (WHOLE.test(c.type) && !c.fk && NUMBERED.test(c.name))))
  const w = caretWord(statement)
  return (
    fits.find((c) => c.from !== undefined && c.to !== undefined && statement.caret >= c.from && statement.caret <= c.to) ??
    fits.find((c) => c.name.toLowerCase() === w) ??
    fits.find((c) => DATED.test(c.type)) ??
    null
  )
}

/**
 * Whether the caret asks about this column: on its item, on its name anywhere
 * in the query, or on the star that brings it. Anywhere else the list would
 * only grow longer.
 * @param {RefactorStatement} statement
 * @param {Col} c
 */
function asked(statement, c) {
  const { caret, query: q } = statement
  if (!q || caretWord(statement) === c.name.toLowerCase()) return true
  const on = q.items.find((i) => caret >= i.from && caret <= i.to)
  return !!on && (!!on.star || on.from === c.from)
}

/**
 * How far apart the dates of a column lie when none is missing: what its
 * date_trunc says, a month when every date of the last run is the first of
 * one, else a day. Null for steps shorter than a day.
 * @param {Col} c
 * @param {RefactorContext} ctx
 * @returns {'day' | 'week' | 'month' | 'quarter' | 'year' | null}
 */
function stepOf(c, ctx) {
  const unit = /^date_trunc\s*\(\s*'(\w+)'/i.exec(c.expr.trim())?.[1].toLowerCase()
  if (unit === 'day' || unit === 'week' || unit === 'month' || unit === 'quarter' || unit === 'year') return unit
  if (unit) return null
  const i = ctx.result?.columns.findIndex((x) => x.name === c.name) ?? -1
  const seen = new Set((ctx.result?.rows ?? []).map((r) => r[i]).filter((v) => v !== null && v !== undefined).map(String))
  return seen.size >= 3 && [...seen].every((v) => /^\d{4}-\d\d-01($|[ T]00:00:00(?![.\d]))/.test(v)) ? 'month' : 'day'
}

/**
 * Gaps: the days (weeks, months) or the numbers missing between the first and
 * the last. Runs: the unbroken stretches of them. Each per group as well.
 * @param {'gaps' | 'runs'} what
 * @returns {(statement: RefactorStatement, ctx: RefactorContext) => RefactorOffer[]}
 */
function between(what) {
  return (statement, ctx) => {
    if (!/^(select|with)$/.test(statement.keyword)) return []
    const m = model(statement, ctx)
    const c = counted(statement, m.out)
    if (!c || twice(m.out, c.name) || !asked(statement, c)) return []
    const dated = DATED.test(c.type)
    const unit = dated ? stepOf(c, ctx) : 'number'
    if (!unit) return []
    const value = /^timestamp\b/i.test(c.type) ? `${ident(c.name)}::date` : ident(c.name)
    const long = unit === 'month' || unit === 'quarter' || unit === 'year'
    const step = unit === 'quarter' ? `interval '3 months'` : `interval '1 ${unit}'`
    const months = unit === 'quarter' ? 3 : unit === 'year' ? 12 : 1
    // One step before and after, and how many steps are missing between two values.
    const next = long ? `(before + ${step})::date` : unit === 'week' ? 'before + 7' : 'before + 1'
    const last = long ? `(this - ${step})::date` : unit === 'week' ? 'this - 7' : 'this - 1'
    const apart = `(extract(year from age(this, before)) * 12 + extract(month from age(this, before)))::int`
    const missing = long ? `${apart}${months > 1 ? ` / ${months}` : ''} - 1` : unit === 'week' ? '(this - before) / 7 - 1' : 'this - before - 1'
    const hole = long ? `this > before + ${step}` : `this - before > ${unit === 'week' ? 7 : 1}`
    // A day a group may miss; a number is counted over all of them.
    const g = dated ? group(m, ctx, c, true) : null
    return [null, ...(g && !twice(m.out, g.name) ? [g] : [])].map((by) => {
      const key = by ? ident(by.name) : ''
      const lead = by ? `${key}, ` : ''
      const over = `(${by ? `partition by ${key} ` : ''}order by ${value})`
      const per = by ? ` per ${by.name}` : ''
      if (what === 'gaps') {
        const sql =
          `select ${lead}${next} as missing_from, ${last} as missing_to, ${missing} as ${unit}s_missing\n` +
          `from (\n` +
          `    select ${lead}${value} as this, lag(${value}) over ${over} as before\n` +
          `    from q\n` +
          `) steps\n` +
          `where ${hole}\n` +
          `order by ${lead}missing_from`
        return above(statement, ctx, `Missing ${unit}s of ${c.name}${per} (above)`, sql)
      }
      const place = `dense_rank() over ${over}`
      const run = long ? `${value} - ${place} * ${step}` : `${value} - ${unit === 'week' ? '7 * ' : ''}(${place})::int`
      const sql =
        `select ${lead}min(this) as run_from, max(this) as run_to, count(distinct this) as ${unit}s, count(*) as row_count\n` +
        `from (\n` +
        // Along a run the value and its place rise together, so their difference stays.
        `    select ${lead}${value} as this, ${run} as run\n` +
        `    from q\n` +
        `    where ${ident(c.name)} is not null\n` +
        `) steps\n` +
        `group by ${lead}run\n` +
        `order by ${lead}run_from`
      return above(statement, ctx, `Runs of ${dated ? `${unit}s in a row` : 'numbers without a gap'} by ${c.name}${per} (above)`, sql)
    })
  }
}

/** Two output columns of one name: a query above could not say which. @param {Col[]} out @param {string} name */
const twice = (out, name) => out.filter((c) => c.name === name).length > 1

/**
 * Sessions: the rows of a group that follow each other closely belong together,
 * a longer pause starts the next one.
 * @param {RefactorStatement} statement
 * @param {RefactorContext} ctx
 * @returns {RefactorOffer[]}
 */
function sessions(statement, ctx) {
  if (!/^(select|with)$/.test(statement.keyword)) return []
  const m = model(statement, ctx)
  const w = caretWord(statement)
  const times = m.out.filter((c) => /^timestamp\b/i.test(c.type) && !c.window && !c.aggregate && !twice(m.out, c.name))
  const t = times.find((c) => c.name.toLowerCase() === w) ?? times[0]
  if (!t || m.grouped || !asked(statement, t)) return []
  const g = group(m, ctx, t, true)
  if (g && twice(m.out, g.name)) return []
  const pause = count(ctx.options.pause, 1, 525600, 30)
  const tx = ident(t.name)
  const key = g ? ident(g.name) : ''
  const over = `(${g ? `partition by ${key} ` : ''}order by ${tx})`
  const lead = g ? `${key}, ` : ''
  const each = ctx.options.sessions === 'every row'
  const session = fresh(m.out, 'session')
  const starts = fresh(m.out, 'session_starts')
  const rows =
    `    select q.*, case when ${tx} - lag(${tx}) over ${over} <= interval '${pause} minutes' then 0 else 1 end as ${starts}\n` +
    `    from q\n` +
    `    where ${tx} is not null\n`
  const numbered = `sum(${starts}) over ${over} as ${session}`
  const sql = each
    ? `select *, ${numbered}\nfrom (\n${rows}) marked\norder by ${lead}${tx}`
    : `select ${lead}${session}, min(${tx}) as started, max(${tx}) as ended, max(${tx}) - min(${tx}) as lasted, count(*) as row_count\n` +
      `from (\n    select *, ${numbered}\n    from (\n${rows.replace(/^/gm, '    ').replace(/ +$/, '')}    ) marked\n) numbered\n` +
      `group by ${lead}${session}\norder by ${lead}${session}`
  return [above(statement, ctx, `Sessions by ${t.name}${g ? ` per ${g.name}` : ''}, a new one after ${pause} minutes (above)`, sql)]
}

/**
 * Duplicates: one row for each value of the column under the caret (or of the
 * selected ones), and apart from them the other copies.
 * @param {RefactorStatement} statement
 * @param {RefactorContext} ctx
 * @returns {RefactorOffer[]}
 */
function duplicates(statement, ctx) {
  if (!/^(select|with)$/.test(statement.keyword)) return []
  const m = model(statement, ctx)
  if (m.grouped || m.out.some((c) => c.aggregate)) return []
  const s = statement.selection
  const w = caretWord(statement)
  /** @param {Col} c */
  const at = (c) =>
    c.from !== undefined && c.to !== undefined && (s ? c.from < s.to && c.to > s.from : statement.caret >= c.from && statement.caret <= c.to)
  let keys = m.out.filter(at)
  if (!keys.length && !s) keys = m.out.filter((c) => c.name.toLowerCase() === w).slice(0, 1)
  // Bare columns, none of them a key: its values have no copies. A single number or a date
  // under the caret is asked for its calculations.
  if (!keys.length || keys.some((c) => c.pk || c.window || twice(m.out, c.name))) return []
  if (keys.length === 1 && (keys[0].fk || NUMERIC.test(keys[0].type) || TEMPORAL.test(keys[0].type) || !keys[0].type)) return []
  const names = keys.map((c) => c.name)
  const by = names.map(ident).join(', ')
  const rest = m.out.filter((c) => !names.includes(c.name) && !c.window && !twice(m.out, c.name))
  const t = rest.find((c) => DATED.test(c.type))
  const pk = rest.find((c) => c.pk)
  const sort = [...(t ? [`${ident(t.name)} desc nulls last`] : []), ...(pk ? [ident(pk.name) + (t ? ' desc' : '')] : [])]
  const which = t ? `the newest by ${t.name}` : pk ? `the lowest ${pk.name}` : 'any of them'
  const copy = fresh(m.out, 'copy')
  /** @param {string} test */
  const sql = (test) =>
    `select *\n` +
    `from (\n` +
    `    select q.*, row_number() over (partition by ${by}${sort.length ? ` order by ${sort.join(', ')}` : ''}) as ${copy}\n` +
    `    from q\n` +
    `) numbered\n` +
    `where ${copy} ${test}\n` +
    `order by ${by}${test === '= 1' ? '' : `, ${copy}`}`
  const said = names.join(', ')
  return [
    above(statement, ctx, `One row per ${said}, ${which} (above)`, sql('= 1')),
    above(statement, ctx, `The other copies of each ${said} (above)`, sql('> 1'))
  ]
}

/**
 * A year before: the value of the same month (day, quarter, week) of the year
 * before beside each one, and the percent it changed. By the DATE, never by
 * counting rows back, so a missing month reads NULL and moves nothing.
 * @param {RefactorStatement} statement
 * @param {RefactorContext} ctx
 * @returns {RefactorOffer[]}
 */
function yearBefore(statement, ctx) {
  const s = setup(statement, ctx)
  const q = s?.m.q
  if (!s || !s.here || !q || NUMBERED.test(s.x.name)) return []
  const { m, x } = s
  const text = statement.text
  /** @type {string[]} */
  let others = []
  let t = s.t
  if (m.grouped) {
    const terms = groupTerms(text, q, m.readable)
    if (terms.some((c) => /^(\(|rollup\b|cube\b|grouping\b|all\b|distinct\b)/i.test(c.expr))) return []
    const dated = terms.filter((c) => DATED.test(c.type) || (!c.type && /^date_trunc\s*\(|::\s*(date|timestamp|timestamptz)$/i.test(c.expr)))
    if (dated.length !== 1) return []
    t = dated[0]
    others = terms.filter((c) => c !== t).map((c) => c.expr)
  }
  const i = t ? (ctx.result?.columns.findIndex((c) => c.name === t.name) ?? -1) : -1
  const seen = i < 0 ? [] : (ctx.result?.rows ?? []).map((row) => row[i])
  if (!t) return []
  // Rows, not groups: only where the run showed one row for each date.
  if (!m.grouped && (!DATED.test(t.type) || seen.length < 4 || new Set(seen).size !== seen.length)) return []
  // A week starts on another date each year: 52 weeks before is one again.
  const back = /^date_trunc\s*\(\s*'week'/i.test(t.expr) ? '52 weeks' : '1 year'
  const taken = new Set(namedWindows(text, q).map((w) => kept(w.name)))
  let w = 'year_before'
  for (let k = 2; taken.has(w); k++) w = 'year_before_' + k
  const spec = `${others.length ? `partition by ${others.join(', ')} ` : ''}order by ${t.expr} range between interval '${back}' preceding and interval '${back}' preceding`
  // To a window the rows with no date are each other's year before.
  const before = `sum(${x.expr})${seen.includes(null) ? ` filter (where ${t.expr} is not null)` : ''} over ${w}`
  const column = `${before} as ${fresh(m.out, x.name + '_year_before')}`
  const pct = `round((100.0 * (${x.expr} - ${before}) / nullif(${before}, 0))::numeric, 2) as ${fresh(m.out, x.name + '_year_change_pct')}`
  const both = `${column}, ${pct}`
  const [item, ...order] = appendColumn(statement, q, both, t.expr)
  // The percent as the column before it: on a line of its own when that one is.
  const sep = item.text.slice(0, -both.length)
  item.text = sep + column + sep + pct
  return [{ title: `${x.name} a year before, and the change in percent`, edits: [item, addWindows(text, q, [`${w} as (${spec})`]), ...order] }]
}

/** A list split at its own commas. @param {string} s */
function split(s) {
  /** @type {string[]} */
  const out = []
  let depth = 0
  let from = 0
  for (let i = 0; i < s.length; ) {
    const step = skip(s, i)
    if (step > i) {
      i = step
      continue
    }
    if (s[i] === '(' || s[i] === '[') depth++
    else if (s[i] === ')' || s[i] === ']') depth--
    else if (s[i] === ',' && !depth) {
      out.push(s.slice(from, i).trim())
      from = i + 1
    }
    i++
  }
  out.push(s.slice(from).trim())
  return out.filter(Boolean)
}

/** @type {PlumeSQLExtension} */
export default {
  refactors: [
    { id: 'gaps', label: 'Missing days or numbers', description: 'The days without a row, or the numbers left out, as a query above yours.', example: 'lag(day) over (order by day) ... where this - before > 1', refactor: between('gaps') },
    { id: 'runs', label: 'Runs in a row', description: 'The unbroken runs of days or numbers: from, to and how long, as a query above yours.', example: 'day - (dense_rank() over (order by day))::int', refactor: between('runs') },
    { id: 'sessions', label: 'Sessions', description: 'Rows that follow each other closely put together, a longer pause starting the next session, as a query above yours.', example: "case when seen_at - lag(seen_at) over (order by seen_at) <= interval '30 minutes' then 0 else 1 end", refactor: sessions },
    { id: 'duplicates', label: 'One row per value, and the other copies', description: 'For the column under the caret, or the selected ones: one row of each value, or every copy but that one, as a query above yours.', example: 'row_number() over (partition by email order by created_at desc) = 1', refactor: duplicates },
    { id: 'running-total', label: 'Running total', description: 'A column that adds the number up row by row, over the query or per group, in the order of its dates.', example: 'sum(amount) over (order by placed_at)', refactor: runningTotal },
    { id: 'moving-average', label: 'Moving average', description: 'The average of the last few rows, or of the last few days when the query is ordered by a date.', example: "avg(amount) over (order by day range between interval '6 days' preceding and current row)", refactor: movingAverage },
    { id: 'change', label: 'Change', description: 'The difference from the previous row, and the percent it is.', example: 'amount - lag(amount) over (order by placed_at)', refactor: change },
    { id: 'percent-of-total', label: 'Percent of total', description: "Each row's share of the total, or of its group's.", example: 'round(100.0 * amount / sum(amount) over (), 2)', refactor: percentOfTotal },
    { id: 'rank', label: 'Rank', description: 'A rank by the number, highest first, overall or within each group.', example: 'rank() over (order by amount desc)', refactor: rank },
    { id: 'tiles', label: 'Quartile', description: 'Which quarter of the rows (or which of N groups) by the number a row is in.', example: 'ntile(4) over (order by amount)', refactor: tiles },
    { id: 'row-numbers', label: 'Row numbers', description: 'A column that numbers the rows in their order.', example: 'row_number() over (order by placed_at)', refactor: rowNumbers },
    { id: 'top-per-group', label: 'Top N per group', description: 'The rows with the highest number in each group, as a query above yours.', example: 'row_number() over (partition by customer_id order by amount desc) <= 3', refactor: topPerGroup },
    { id: 'latest-per-key', label: 'Latest row per key', description: "Each group's newest row, with PostgreSQL's DISTINCT ON, as a query above yours.", example: 'select distinct on (customer_id) * ... order by customer_id, placed_at desc', refactor: latestPerKey },
    { id: 'year-before', label: 'A year before', description: 'The same month (day, week, quarter) of the year before beside each one, and the percent it changed, found by its date, so a missing month moves nothing.', example: "sum(total) over (order by month range between interval '1 year' preceding and interval '1 year' preceding)", refactor: yearBefore },
    { id: 'name-window', label: 'Write a repeated window once', description: 'The same OVER written twice or more goes into a WINDOW clause.', example: 'window w as (partition by customer_id order by placed_at)', refactor: nameWindow },
    { id: 'inline-window', label: 'Write a named window where it is used', description: 'The windows of the WINDOW clause written in their OVERs, the clause removed.', example: 'over w becomes over (partition by customer_id order by placed_at)', refactor: inlineWindow }
  ],
  options: [
    { key: 'window', kind: 'number', label: 'Moving average window', default: 7, description: 'How many rows, or days, each average reads.', refactor: 'moving-average' },
    { key: 'frame', kind: 'choice', label: 'Moving average frame', options: ['by date', 'by rows'], default: 'by date', description: 'By date counts the days before each row when the query is ordered by a date; by rows counts the rows.', refactor: 'moving-average' },
    { key: 'change', kind: 'choice', label: 'Change as', options: ['difference and percent', 'difference', 'percent'], default: 'difference and percent', refactor: 'change' },
    { key: 'rank', kind: 'choice', label: 'Ties', options: ['rank', 'dense_rank', 'row_number'], default: 'rank', description: 'rank leaves gaps after ties (1, 1, 3), dense_rank does not (1, 1, 2), row_number numbers ties apart.', refactor: 'rank' },
    { key: 'tiles', kind: 'number', label: 'Groups', default: 4, description: '4 for quartiles, 10 for deciles.', refactor: 'tiles' },
    { key: 'top', kind: 'number', label: 'Rows per group', default: 3, refactor: 'top-per-group' },
    { key: 'pause', kind: 'number', label: 'Minutes between sessions', default: 30, description: 'A pause longer than this starts a new session.', refactor: 'sessions' },
    { key: 'sessions', kind: 'choice', label: 'Sessions as', options: ['one row per session', 'every row'], default: 'one row per session', description: 'One row per session with its start, end and length, or every row with the number of its session.', refactor: 'sessions' }
  ]
}
