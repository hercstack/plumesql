// @ts-check
// @description Save a result as an Excel workbook from Save As: the rows under a bold header on sheet data, the columns and their types on sheet fields
// @color green

// A Save As format returns ONE string, which PlumeSQL writes to the file as
// UTF-8 text. A workbook is a zip, so every byte of this one is kept in the
// range where UTF-8 text and bytes are the same, below 0x80: the parts are
// stored, not deflated (no compressor in the sandbox, and deflate writes
// any byte); every other character in the XML is a character reference;
// and the zip's few binary fields (CRC-32, sizes, offsets) are brought into
// that range by spaces after each part's root element, which XML allows,
// and by the padding a local header's extra field and the last directory
// entry's comment may carry.

const NUMBER = /^(smallint|integer|bigint|numeric|decimal|real|double precision|int[248]?|float[48])$/i
const FLOAT = /^(real|double precision|float[48])$/i
const BOOLEAN = /^bool(ean)?$/i
const DATE = /^date$/i
const TIMESTAMP = /^timestamp( without time zone)?$/i
const TIMESTAMPTZ = /^(timestamp with time zone|timestamptz)$/i
const TIME = /^time( without time zone)?$/i
const CELL_MAX = 32767
const SHEET_MAX = 1048576

// Cell styles, by their place in styles.xml's cellXfs; each date style is
// a number format Excel shows a date number in.
const PLAIN = 0, BOLD = 1, AS_DATE = 2, AS_TIMESTAMP = 3, AS_TIMESTAMP_MS = 4, AS_TIME = 5, AS_TIME_MS = 6
const DATE_FORMATS = ['yyyy-mm-dd', 'yyyy-mm-dd hh:mm:ss', 'yyyy-mm-dd hh:mm:ss.000', 'hh:mm:ss', 'hh:mm:ss.000']
// The column width each date style needs: Excel fills a date too wide for
// its column with ####, where text would run on into the next cell.
const DATE_WIDTHS = [12, 20, 24, 10, 14]

const NS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'
const RELS = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
const PKG = 'http://schemas.openxmlformats.org/package/2006/'
const CT = 'application/vnd.openxmlformats-officedocument.spreadsheetml.'
const DECL = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'

/** Text as XML character data in ASCII alone. @param {string} s */
const esc = (s) => {
  if (/^[ !#-%'-;=?-~]*$/.test(s)) return s
  let out = ''
  for (const ch of s) {
    const c = /** @type {number} */ (ch.codePointAt(0))
    if (c === 38) out += '&amp;'
    else if (c === 60) out += '&lt;'
    else if (c === 62) out += '&gt;'
    else if (c === 34) out += '&quot;'
    else if (c >= 32 && c < 127) out += ch
    else if (c === 9 || c === 10 || c === 13) out += '&#' + c + ';'
    // Characters XML 1.0 has no place for, a lone surrogate among them.
    else if (c < 32 || c === 0xfffe || c === 0xffff || (c >= 0xd800 && c <= 0xdfff)) continue
    else out += '&#' + c + ';'
  }
  return out
}

/** @param {number} c 0-based column */
const colName = (c) => {
  let s = ''
  for (let n = c + 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s
  return s
}

/** Significant digits of a decimal's text. @param {string} v */
const digits = (v) => {
  let d = v.replace(/[^0-9.]/g, '')
  if (d.includes('.')) d = d.replace(/0+$/, '')
  return d.replace('.', '').replace(/^0+/, '').length
}

/** A type as the header names it, without its modifiers: numeric(12,2) is numeric, timestamp(3) with time zone is timestamp with time zone. @param {string} type */
const baseType = (type) => type.replace(/\(\s*\d+(\s*,\s*\d+)?\s*\)/g, '').replace(/\s+/g, ' ').trim()

// Excel counts days from 1899-12-30, and counts a 29 February 1900 that
// never was: from 1 March 1900 on, its date numbers are plain days, and an
// earlier date stays text rather than land a day off.
const EPOCH = Date.UTC(1899, 11, 30)
const FIRST_DAY = Date.UTC(1900, 2, 1)
const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/
const ISO_TIMESTAMP = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})(\.\d+)?([+-]\d{2}(?::\d{2}){0,2})?$/
const ISO_TIME = /^(\d{2}):(\d{2}):(\d{2})(\.\d+)?$/

/** The date's Excel day number, or null for a date it cannot hold. @param {string} y @param {string} m @param {string} d */
const dayNumber = (y, m, d) => {
  const t = Date.UTC(+y, +m - 1, +d), back = new Date(t)
  if (back.getUTCFullYear() !== +y || back.getUTCMonth() !== +m - 1 || back.getUTCDate() !== +d || t < FIRST_DAY) return null
  return (t - EPOCH) / 86400000
}

/** The time as a fraction of a day, or null. @param {string} h @param {string} mi @param {string} s @param {string | undefined} frac */
const dayFraction = (h, mi, s, frac) =>
  +h > 23 || +mi > 59 || +s > 59 ? null : (+h * 3600 + +mi * 60 + +s + (frac ? Number('0' + frac) : 0)) / 86400

/**
 * A date, timestamp or time in PostgreSQL's ISO output as an Excel date
 * number and the style that shows it, or null to keep the value as text
 * (another DateStyle, BC, infinity, a year Excel has no number for). A
 * timestamp with time zone keeps the wall clock the grid shows and drops
 * the offset, since an Excel date has no time zone.
 * @param {string} v @param {string} base
 * @returns {{ serial: number, style: number } | null}
 */
const asDate = (v, base) => {
  let m
  if (DATE.test(base) && (m = ISO_DATE.exec(v))) {
    const day = dayNumber(m[1], m[2], m[3])
    return day === null ? null : { serial: day, style: AS_DATE }
  }
  const zoned = TIMESTAMPTZ.test(base)
  if ((zoned || TIMESTAMP.test(base)) && (m = ISO_TIMESTAMP.exec(v)) && (zoned || !m[8])) {
    const day = dayNumber(m[1], m[2], m[3]), part = dayFraction(m[4], m[5], m[6], m[7])
    return day === null || part === null ? null : { serial: day + part, style: m[7] ? AS_TIMESTAMP_MS : AS_TIMESTAMP }
  }
  if (TIME.test(base) && (m = ISO_TIME.exec(v))) {
    const part = dayFraction(m[1], m[2], m[3], m[4])
    return part === null ? null : { serial: part, style: m[4] ? AS_TIME_MS : AS_TIME }
  }
  return null
}

/**
 * Text, cut to the most an Excel cell holds; onCut hears of a cut.
 * @param {string} ref @param {string} v @param {number} style @param {() => void} [onCut]
 */
const textCell = (ref, v, style, onCut) => {
  if (v.length > CELL_MAX) {
    v = v.slice(0, CELL_MAX)
    if (onCut) onCut()
  }
  return '<c r="' + ref + '" t="inlineStr"' + (style ? ' s="' + style + '"' : '') + '><is><t' +
    (/^\s|\s$|[\t\n\r]/.test(v) ? ' xml:space="preserve"' : '') + '>' + esc(v) + '</t></is></c>'
}

/**
 * One value: a number, a boolean or a date where the column's type says so.
 * @param {string} ref @param {string | null} v @param {string} type @param {() => void} onCut
 * @param {(style: number) => void} onDate
 */
const valueCell = (ref, v, type, onCut, onDate) => {
  if (v === null || v === undefined) return ''
  v = String(v)
  const base = baseType(type)
  if (BOOLEAN.test(base) && /^(t|f|true|false)$/.test(v)) return '<c r="' + ref + '" t="b"><v>' + (v[0] === 't' ? 1 : 0) + '</v></c>'
  // Excel keeps 15 significant digits: a wider numeric or bigint stays exact, as text.
  if (NUMBER.test(base) && v !== '' && v.trim() === v && Number.isFinite(Number(v)) && (FLOAT.test(base) || digits(v) <= 15))
    return '<c r="' + ref + '"><v>' + v + '</v></c>'
  const date = asDate(v, base)
  if (date) {
    onDate(date.style)
    return '<c r="' + ref + '" s="' + date.style + '"><v>' + date.serial + '</v></c>'
  }
  return textCell(ref, v, PLAIN, onCut)
}

/** @param {string[]} rows @param {string} ref @param {string} [widths] the <cols> element, when a column needs a width */
const sheet = (rows, ref, widths = '') =>
  DECL + '<worksheet xmlns="' + NS + '"><dimension ref="' + ref + '"/>' + widths + '<sheetData>' + rows.join('') + '</sheetData></worksheet>'

/** @param {number} r @param {string[]} cells */
const row = (r, cells) => '<row r="' + r + '">' + cells.join('') + '</row>'

// ----- the zip ----------------------------------------------------------------

const TABLE = new Int32Array(256)
for (let n = 0; n < 256; n++) {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  TABLE[n] = c
}
/** A byte the file may hold. @param {number} b */
const okByte = (b) => b < 0x80
/** @param {number} n */
const ok32 = (n) => okByte(n & 255) && okByte((n >>> 8) & 255) && okByte((n >>> 16) & 255) && okByte(n >>> 24)
/** A local extra field length that can be written: none, or its 4 header bytes and the rest. @param {number} e */
const okExtra = (e) => e === 0 || (e >= 4 && okByte(e) && okByte(e - 4))

/** @param {number} n */
const u16 = (n) => String.fromCharCode(n & 255, (n >>> 8) & 255)
/** @param {number} n */
const u32 = (n) => String.fromCharCode(n & 255, (n >>> 8) & 255, (n >>> 16) & 255, n >>> 24)

const DOS_TIME = 0
const DOS_DATE = (40 << 9) | (1 << 5) | 1 // 2020-01-01: the stamp is not the point, its bytes are

/**
 * The zip as a string of bytes below 0x80. Each part (ASCII already) is
 * padded with spaces until its size and its CRC-32 are writable and the next
 * header can start on a writable offset, at most 127 bytes of local extra
 * field away.
 * @param {[string, string][]} parts
 */
const zip = (parts) => {
  const out = [], dir = []
  let offset = 0
  for (const [name, content] of parts) {
    let state = -1
    for (let i = 0; i < content.length; i++) state = TABLE[(state ^ content.charCodeAt(i)) & 255] ^ (state >>> 8)
    let size = content.length, pad = 0, extra = -1, sum = 0
    for (;;) {
      sum = (state ^ -1) >>> 0
      if (ok32(size) && ok32(sum)) {
        const next = offset + 30 + name.length + size
        for (let e = 0; e < 128; e++) if (okExtra(e) && ok32(next + e)) { extra = e; break }
        if (extra >= 0) break
      }
      state = TABLE[(state ^ 32) & 255] ^ (state >>> 8)
      size++
      pad++
    }
    const fixed = u16(20) + u16(0) + u16(0) + u16(DOS_TIME) + u16(DOS_DATE) + u32(sum) + u32(size) + u32(size) + u16(name.length)
    const ext = extra ? u16(0x5850) + u16(extra - 4) + ' '.repeat(extra - 4) : ''
    out.push('PK\x03\x04' + fixed + u16(extra) + name + ext, content, ' '.repeat(pad))
    dir.push({ name, fixed, offset })
    offset += 30 + name.length + extra + size
  }
  let dirSize = dir.reduce((n, d) => n + 46 + d.name.length, 0), comment = 0
  while (comment < 128 && (!ok32(dirSize + comment) || !okByte(comment))) comment++
  if (comment >= 128) throw new Error('the workbook directory could not be laid out')
  dirSize += comment
  dir.forEach((d, i) => {
    const last = i === dir.length - 1 ? comment : 0
    out.push('PK\x01\x02' + u16(20) + d.fixed + u16(0) + u16(last) + u16(0) + u16(0) + u32(0) + u32(d.offset) + d.name + ' '.repeat(last))
  })
  out.push('PK\x05\x06' + u16(0) + u16(0) + u16(dir.length) + u16(dir.length) + u32(dirSize) + u32(offset) + u16(0))
  const file = out.join('')
  if (/[^\x00-\x7f]/.test(file)) throw new Error('the workbook would not survive being written as text')
  return file
}

// ----- the workbook -----------------------------------------------------------

/** @param {FormatData} data @param {FormatContext} ctx */
const workbook = (data, ctx) => {
  const cols = data.columns
  if (!cols.length) throw new Error('The result has no columns to save.')
  if (data.rows.length > SHEET_MAX - 1) throw new Error('A sheet holds 1,048,575 rows below its header; this result has ' + data.rows.length + '.')
  const letters = cols.map((_, c) => colName(c))
  const dataRows = [row(1, cols.map((c, i) => textCell(letters[i] + '1', c.name, BOLD)))]
  let cut = 0, firstCut = ''
  const width = cols.map(() => 0)
  data.rows.forEach((r, i) => dataRows.push(row(i + 2, r.map((v, c) => valueCell(letters[c] + (i + 2), v, cols[c].type || '', () => {
    if (!cut++) firstCut = 'column ' + cols[c].name + ', row ' + (i + 1)
  }, (style) => {
    width[c] = Math.max(width[c], DATE_WIDTHS[style - AS_DATE])
  })))))
  const widths = width.some((w) => w > 0)
    ? '<cols>' + width.map((w, c) => (w ? '<col min="' + (c + 1) + '" max="' + (c + 1) + '" width="' + w + '" customWidth="1"/>' : '')).join('') + '</cols>'
    : ''
  const limit = 'longer than the 32,767 characters an Excel cell holds'
  if (cut === 1) ctx.log('The value in ' + firstCut + ', was ' + limit + ' and was cut to that length.')
  else if (cut > 1) ctx.log(cut.toLocaleString('en-US') + ' values were ' + limit + ' and were cut to that length; the first is in ' + firstCut + '.')

  const now = new Date(), two = (/** @type {number} */ x) => String(x).padStart(2, '0')
  const when = now.getFullYear() + '-' + two(now.getMonth() + 1) + '-' + two(now.getDate()) + ' ' +
    two(now.getHours()) + ':' + two(now.getMinutes()) + ':' + two(now.getSeconds())
  const fieldRows = [row(1, [textCell('A1', 'field', BOLD), textCell('B1', 'type', BOLD)])]
  cols.forEach((c, i) => fieldRows.push(row(i + 2, [textCell('A' + (i + 2), c.name, PLAIN), textCell('B' + (i + 2), c.type || '', PLAIN)])))
  const facts = [['rows', String(data.rows.length)]]
  if (ctx.source) facts.push(['source', ctx.source.schema + '.' + ctx.source.table])
  facts.push(['exported', when])
  facts.forEach(([label, value], i) => {
    const r = cols.length + 3 + i
    fieldRows.push(row(r, [textCell('A' + r, label, BOLD), label === 'rows' ? '<c r="B' + r + '"><v>' + value + '</v></c>' : textCell('B' + r, value, PLAIN)]))
  })

  const rel = (/** @type {string} */ id, /** @type {string} */ type, /** @type {string} */ target) =>
    '<Relationship Id="' + id + '" Type="' + RELS + '/' + type + '" Target="' + target + '"/>'
  const font = (/** @type {boolean} */ bold) => '<font>' + (bold ? '<b/>' : '') + '<sz val="11"/><name val="Calibri"/></font>'
  return zip([
    ['[Content_Types].xml', DECL + '<Types xmlns="' + PKG + 'content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/xl/workbook.xml" ContentType="' + CT + 'sheet.main+xml"/>' +
      '<Override PartName="/xl/styles.xml" ContentType="' + CT + 'styles+xml"/>' +
      '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="' + CT + 'worksheet+xml"/>' +
      '<Override PartName="/xl/worksheets/sheet2.xml" ContentType="' + CT + 'worksheet+xml"/></Types>'],
    ['_rels/.rels', DECL + '<Relationships xmlns="' + PKG + 'relationships">' + rel('rId1', 'officeDocument', 'xl/workbook.xml') + '</Relationships>'],
    ['xl/workbook.xml', DECL + '<workbook xmlns="' + NS + '" xmlns:r="' + RELS + '"><sheets>' +
      '<sheet name="data" sheetId="1" r:id="rId1"/><sheet name="fields" sheetId="2" r:id="rId2"/></sheets></workbook>'],
    ['xl/_rels/workbook.xml.rels', DECL + '<Relationships xmlns="' + PKG + 'relationships">' +
      rel('rId1', 'worksheet', 'worksheets/sheet1.xml') + rel('rId2', 'worksheet', 'worksheets/sheet2.xml') + rel('rId3', 'styles', 'styles.xml') + '</Relationships>'],
    ['xl/styles.xml', DECL + '<styleSheet xmlns="' + NS + '">' +
      '<numFmts count="' + DATE_FORMATS.length + '">' +
      DATE_FORMATS.map((f, i) => '<numFmt numFmtId="' + (164 + i) + '" formatCode="' + f + '"/>').join('') + '</numFmts>' +
      '<fonts count="2">' + font(false) + font(true) + '</fonts>' +
      '<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>' +
      '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="' + (2 + DATE_FORMATS.length) + '"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
      '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +
      DATE_FORMATS.map((_, i) => '<xf numFmtId="' + (164 + i) + '" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>').join('') +
      '</cellXfs>' +
      '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'],
    ['xl/worksheets/sheet2.xml', sheet(fieldRows, 'A1:B' + (cols.length + 2 + facts.length))],
    ['xl/worksheets/sheet1.xml', sheet(dataRows, 'A1:' + letters[letters.length - 1] + dataRows.length, widths)]
  ])
}

/** Copy As gets the rows as tab separated text with a header, which pastes into Excel as cells. @param {FormatData} data */
const tabbed = (data) => {
  const cell = (/** @type {string | null} */ v) => (v == null ? '' : /[\t\n\r"]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v)
  return [data.columns.map((c) => cell(c.name)), ...data.rows.map((r) => r.map(cell))].map((r) => r.join('\t')).join('\n')
}

/** @type {PlumeSQLExtension} */
export default {
  formats: [
    {
      id: 'xlsx',
      label: 'Excel workbook',
      extension: 'xlsx',
      format: (data, ctx) => (ctx.purpose === 'save' ? workbook(data, ctx) : tabbed(data))
    }
  ]
}
