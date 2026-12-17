// What an extension IS and what it CHANGES, read from its files alone
// (PlumeSQL's docs/MARKETPLACE.md, 4 and 4.9). Pure: no file system, no
// state; catalog.mjs hands it the main file's name and text.
//
// The KIND is how PlumeSQL loads an extension and what installing it asks
// (a query or a command extension asks first). It follows from the main
// file: its double extension, and for a .plumesql.js module the parts its
// default export declares (refactors, or checks alone, make a refactor
// extension, lenses or exports a model extension, anything else a grid
// extension). A manifest
// no longer has to say it.
//
// The AREAS are what a user sees: the places of the PlumeSQL window the
// extension changes once installed, several when it changes several. The
// app's copy of these rules is internal/marketplace/areas.go, checked
// against this file over every extension of the repository.

// The areas, in the order a row lists them.
export const AREAS = ['results', 'editor', 'objects', 'diagram', 'dictionary', 'properties', 'toolbar', 'connections', 'explorer', 'extensions', 'terminal', 'appearance']

const MAIN_KINDS = [
  ['.plumesql.sql', 'query'],
  ['.plumesql.run', 'command'],
  ['.plumesql.js', 'module'],
  ['.plumesql-theme.json', 'theme'],
  ['.plumesql-diagram-style.json', 'diagram-style'],
  ['.plumesql-icons.json', 'theme'],
  ['.plumesql-pack.json', 'pack']
]

// What each part of a module changes.
const PART_AREAS = {
  rules: ['results'],
  views: ['results'],
  inspectors: ['results'],
  formats: ['results'],
  refactors: ['editor'],
  checks: ['editor'],
  lenses: ['diagram', 'objects', 'dictionary', 'properties'],
  exports: ['objects', 'diagram', 'dictionary']
}
const PARTS = Object.keys(PART_AREAS)

// The parts a module declares: the keys of its default export, written
// `key: value`, whose value is not an empty list (a library writes
// `rules: [], views: []` and has none). The older shape,
// `export default [ ... ]`, is a list of rules.
export function moduleParts(text) {
  const at = text.search(/\bexport\s+default\b/)
  if (at < 0) return []
  // Comments out (a word in one is no key); a `//` after a colon is a URL's.
  const body = text.slice(at).replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|\s)\/\/.*$/gm, '$1')
  if (/^export\s+default\s*\[/.test(body)) return ['rules']
  return PARTS.filter((p) => new RegExp(`(^|[\\s,{])${p}\\s*:(?!\\s*\\[\\s*\\])`, 'm').test(body))
}

// The kind of an extension whose main file is `main` with this text; ''
// when the name is no main file.
export function deriveKind(main, text = '') {
  const k = MAIN_KINDS.find(([ext]) => main.endsWith(ext))?.[1]
  if (!k) return ''
  if (k !== 'module') return k
  const parts = moduleParts(text)
  if (parts.includes('refactors')) return 'refactor'
  if (parts.includes('lenses') || parts.includes('exports')) return 'model'
  // Checks alone (a refactor module's other part) are a refactor extension;
  // beside a result's parts the word is some other key (a test's data).
  if (parts.includes('checks') && !RESULT_PARTS.some((p) => parts.includes(p))) return 'refactor'
  return 'grid'
}

// The parts each module kind is read for (the app drops the others).
const RESULT_PARTS = ['rules', 'views', 'inspectors', 'formats']
const KIND_PARTS = { grid: RESULT_PARTS, refactor: ['refactors', 'checks'], model: ['lenses', 'exports'] }

// The value of every armed annotation line `@name` of a query or command
// file (a disarmed one, `-- -@toolbar`, is not read).
function annotations(text, name) {
  const re = new RegExp(`^\\s*(?:--+|#+|/\\*+|\\*+)\\s*@${name}\\b(.*)$`, 'gim')
  return [...text.matchAll(re)].map((m) => m[1].replace(/\*\/\s*$/, '').trim())
}

// The words of a `@for` line: split at the commas outside parentheses
// (`value(geometry, geography)` is one word).
function forWords(value) {
  const out = []
  let depth = 0
  let cur = ''
  for (const ch of value) {
    if (ch === '(') depth++
    if (ch === ')') depth = Math.max(0, depth - 1)
    if (ch === ',' && depth === 0) {
      out.push(cur.trim().toLowerCase())
      cur = ''
    } else cur += ch
  }
  out.push(cur.trim().toLowerCase())
  return out.filter(Boolean)
}

// The areas a `@for` word's menu entries stand in (docs/ACTIONSPEC.md, @for):
// an object's row menu in the Objects tree, with a pin in the extensions
// toolbar while that object's tab is active; a result's column header or
// cell; the editor's statement; a connection; a file or folder in the
// Explorer; one of the user's own extensions in the Extensions tab.
function forAreas(word) {
  if (word === 'my extension') return ['extensions']
  if (word === 'connection') return ['connections']
  if (word === 'file' || word === 'directory') return ['explorer']
  if (word === 'statement') return ['editor', 'results']
  if (word === 'column' || /^(column|value)\s*\(/.test(word)) return ['results']
  return ['objects', 'toolbar']
}

// The areas of an extension of `kind` whose main file reads `text`. A
// pack's are its members', which the caller unites (membersAreas).
export function deriveAreas(kind, text = '') {
  const out = new Set()
  if (kind === 'grid' || kind === 'refactor' || kind === 'model') {
    // Only the parts the kind reads: a word another kind's part is named by
    // (a test's `checks:` in a model module) changes nothing.
    for (const p of moduleParts(text)) if (KIND_PARTS[kind].includes(p)) for (const a of PART_AREAS[p]) out.add(a)
  } else if (kind === 'query' || kind === 'command') {
    // Run from its row in the Extensions side tab, unless @for attaches it
    // to a thing: then from that thing's menu alone. A command runs in a
    // terminal.
    const words = annotations(text, 'for').flatMap((v) => forWords(v))
    if (!words.length) out.add('extensions')
    if (kind === 'command') out.add('terminal')
    // The button: the last @toolbar line's place word decides where.
    const pins = annotations(text, 'toolbar')
    if (pins.length) {
      const place = (/^([a-z-]+)(?=\s|$)/i.exec(pins[pins.length - 1])?.[1] ?? '').toLowerCase()
      out.add(place === 'editor' ? 'editor' : place === 'results' || place === 'result' ? 'results' : 'toolbar')
    }
    for (const w of words) for (const a of forAreas(w)) out.add(a)
  } else if (kind === 'theme') {
    // A theme's pictures stand on the rows of the Objects tab too: `text` is the file of
    // pictures when the theme has one (it says so in its first field).
    out.add('appearance')
    if (/"iconTheme"\s*:/.test(text)) out.add('objects')
  } else if (kind === 'diagram-style') out.add('diagram')
  return AREAS.filter((a) => out.has(a))
}

// A pack's areas: every member's, in the areas' order.
export function membersAreas(lists) {
  const all = new Set(lists.flat())
  return AREAS.filter((a) => all.has(a))
}
