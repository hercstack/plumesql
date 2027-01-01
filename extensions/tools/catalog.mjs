#!/usr/bin/env node
// The marketplace validator and catalog generator. Node, no dependencies.
//
//   node extensions/tools/catalog.mjs --check            validate every manifest and file (CI, every PR)
//   node extensions/tools/catalog.mjs --write            validate, then generate the index: extensions/catalog.json
//                                                        and extensions/locks/<id>.json (gitignored on main; the
//                                                        publish workflow puts them on the `catalog` branch)
//   node extensions/tools/catalog.mjs --write --commit <sha> --out <dir>
//                                                        the publish workflow: pin to the push and write elsewhere
//   --allow-missing-discussion                           a local checkout: a manifest may still say "discussion": 0
//   --base <ref>                                         the published catalog to compare versions against
//                                                        (default origin/catalog, then a local extensions/catalog.json)
//
// The directories and their manifests are the source of truth; the catalog
// is a derived INDEX that CI builds after every merge, so no pull request
// ever touches it and two contributors never collide on it. It holds only
// what search and the list need; the lock file of each extension holds the
// rest (the hashed file list, dependencies, permissions, discussion, author,
// license, the commit the files are served from), fetched when an extension
// is looked at or installed and verified against the hash the catalog
// carries for it.
//
// What it enforces is written down in docs/MARKETPLACE.md of the PlumeSQL
// repository (section 12); the numbered rules below quote it. When a rule
// here and that document disagree, one of them is wrong: fix it, do not
// bend the other.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, rmSync, statSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join, relative, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execSync } from 'node:child_process'
import { deriveKind, deriveAreas, membersAreas } from './areas.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const REPO = join(ROOT, '..')
const args = process.argv.slice(2)
const flag = (n) => args.includes(n)
const opt = (n) => {
  const i = args.indexOf(n)
  return i >= 0 ? args[i + 1] : undefined
}
const write = flag('--write')
const allowMissingDiscussion = flag('--allow-missing-discussion')
// resolve, not join: an absolute --out (the workflow's /tmp/index) must not
// land under the working directory, which left the catalog branch empty.
const OUT = opt('--out') ? resolve(process.cwd(), opt('--out')) : ROOT

// ----- the vocabulary ---------------------------------------------------------

export const FORMAT = 1


// The annotation names PlumeSQL's parsers know (docs/ACTIONSPEC.md), with their
// aliases, for the structural check of rule 11: an unknown `@word` opening a
// header line is a typo the app would report, so the catalog refuses it first.
export const ANNOTATIONS = new Set([
  'description', 'desc', 'refresh', 'hide', 'noedit', 'toolbar', 'color', 'face', 'remember', 'connection', 'extension',
  'inputs', 'ask', 'noask', 'format', 'computed', 'for', 'env', 'file', 'dir', 'var', 'open-on-success', 'open-on-failure',
  'open-on-done', 'alert-on-success', 'alert-on-failure', 'alert-on-done', 'format-keywords', 'format-commas',
  'format-indent', 'format-width', 'readonly', 'confirm-writes', 'parse', 'button', 'row-action', 'action',
  'open', 'on', 'confirm', 'at', 'inline', 'pick', 'choices', 'help', 'allow', 'include', 'link', 'args'
])
// Names a script reads and an extension never does: known (so a script's own word is no typo),
// and refused in an extension with the reason the app gives (docs/ACTIONSPEC.md 8.38).
const SCRIPT_ONLY = new Map([['include', 'an extension cannot include another file: @include is read in scripts, and an installed extension has no folder for its path']])
// The markers a grid extension's leading comments may carry (docs/GRIDJSSPEC.md).
export const GRID_MARKERS = new Set(['ts-check', 'description', 'color', 'for', 'query', 'ask', 'noask', 'extension'])

const ID_RE = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/
const SEMVER_RE = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/
const RANGE_RE = /^>=(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/
const SPDX_RE = /^[A-Za-z0-9.+-]+$/
const KINDS = { '.plumesql.sql': 'query', '.plumesql.run': 'command', '.plumesql.js': 'grid', '.plumesql-theme.json': 'theme', '.plumesql-diagram-style.json': 'diagram-style', '.plumesql-icons.json': 'theme', '.plumesql-pack.json': 'pack' }
// A theme extension's file (PlumeSQL's docs/THEMES.md): the tokens a theme
// may color, the four it must, and the sixteen ANSI colors it may give the
// terminal. Every value a hex color, nothing else.
const THEME_COLORS = new Set([
  'bg', 'panel', 'panel-2', 'editor-gutter', 'border', 'text', 'muted', 'accent', 'accent-dim', 'green', 'red', 'amber', 'violet',
  'row-hover', 'grid-line', 'grid-null', 'grid-hl', 'find-match', 'find-match-hl', 'float-border', 'footer-bg', 'footer-text',
  'footer-muted', 'footer-conn', 'footer-conn-hover'
])
const THEME_REQUIRED = ['bg', 'panel', 'text', 'accent']
// A face a theme names: a family's name and nothing else (docs/THEMES.md 2.4).
const FONT_NAME_RE = /^[A-Za-z0-9](?:[A-Za-z0-9 ._-]{0,62}[A-Za-z0-9.])?$/
const THEME_SYNTAX = new Set(['keyword', 'string', 'number', 'comment', 'operator', 'type', 'func', 'annotation'])
const THEME_TERMINAL = new Set([
  'black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white',
  'brightBlack', 'brightRed', 'brightGreen', 'brightYellow', 'brightBlue', 'brightMagenta', 'brightCyan', 'brightWhite'
])
const HEX_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/
const MANIFEST_FIELDS = new Set([
  'format', 'id', 'kind', 'version', 'plumesql', 'name', 'description', 'categories', 'tags', 'requires',
  'files', 'dependencies', 'permissions', 'discussion', 'author', 'license', 'featured', 'icon', 'externals', 'demo',
  'recommend', 'forkedFrom', 'scope', 'types', 'suggest'
])
// rule 8g: a grid extension's starting scope, where it applies right after
// its first install (docs/MARKETPLACE.md 7.7): the attachment's own
// vocabulary, `for` the breadth words and script targets, `query` tables,
// exact queries and /regex/ patterns.
const SCOPE_FOR_WORDS = new Set(['global', 'workspace'])
// The app-side signals a manifest's `recommend` may name (rule 8e): the
// words the app knows; a new signal is a new word here and in the app.
const RECOMMEND_SIGNALS = new Set(['my-extensions'])
// rule 8i: the statement signals a refactor extension's `suggest` may name,
// which offer its install in the editor's lightbulb: `numbers`, a query
// returning a number column that is no key; `arrays`, a query over an
// array column; `unindexed` (PlumeSQL 0.35.0 and later), a query filtering
// on a column of a big table that no index starts with. An older app
// ignores a word it does not know. A new signal is a new word here
// and in the app. Maintainers set the field, like `featured` (the review
// grants it; the validator checks only its shape).
const SUGGEST_SIGNALS = new Set(['numbers', 'arrays', 'unindexed'])
// rule 8h: the data types a grid extension reads (or a refactor extension
// rewrites), bare lowercase names as
// format_type spells them without a schema or a modifier (geometry,
// vector, double precision).
const TYPE_RE = /^[a-z_][a-z0-9_$]*(?: [a-z_][a-z0-9_$]*)*$/
// The external libraries an extension loads at run time (rule 8b): every
// https URL the code names, in a view's `scripts: [...]` or an import, and
// nothing the code does not name. The app shows them with their hosts.
const EXTERNAL_RE = /['"](https:\/\/[^'"\s]+)['"]/g
// A link into the documentation PlumeSQL reads itself (a check mark's link) is a page to read,
// never a load: not an external (CATALOG.md, rule 8b).
const DOC_LINK_RE = /^https:\/\/(?:www\.postgresql\.org\/docs\/|wiki\.postgresql\.org\/wiki\/|postgis\.net\/docs\/)/
// The logo (rule 8a): one of the extension's files, an image by extension,
// at most this many bytes; the app refuses a bigger one and draws the kind's
// glyph instead.
const ICON_EXTS = new Set(['.png', '.svg', '.jpg', '.jpeg', '.webp', '.gif'])
const ICON_MAX_BYTES = 64 * 1024
// The demo (rule 8d): a recording of the extension in USE (never its
// install), under media/ so it rides the README cache and not the install,
// an animated image, at most this many bytes. The app shows it as the second
// face of the page's "What it adds" section, behind a Map | Demo switch.
const DEMO_EXTS = new Set(['.gif', '.webp', '.png', '.jpg', '.jpeg'])
const DEMO_MAX_BYTES = 4 * 1024 * 1024
// rule 8e: an SVG is an image and nothing else. PlumeSQL serves marketplace
// files sandboxed and shows images through <img>, but a catalog is read in
// more places than PlumeSQL, so the file itself must be inert: no script,
// no foreign HTML, no handler, no reference outside the file.
function svgProblems(text) {
  const out = []
  if (/<([a-z0-9-]+:)?script[\s>/]/i.test(text)) out.push('a <script>')
  if (/<([a-z0-9-]+:)?foreignObject[\s>/]/i.test(text)) out.push('a <foreignObject>')
  if (/\son[a-z]+\s*=/i.test(text)) out.push('an on… event attribute')
  if (/javascript\s*:/i.test(text)) out.push('a javascript: URL')
  if (/<!DOCTYPE|<!ENTITY/i.test(text)) out.push('a DOCTYPE or entity declaration')
  if (/@import/i.test(text)) out.push('a CSS @import')
  for (const m of text.matchAll(/(?:^|[\s"'])(?:xlink:)?href\s*=\s*("([^"]*)"|'([^']*)')/gi)) {
    const v = (m[2] ?? m[3] ?? '').trim()
    if (!v.startsWith('#') && !/^data:image\/(png|jpeg|gif|webp);/i.test(v)) out.push(`a reference outside the file (href "${v.slice(0, 40)}")`)
  }
  for (const m of text.matchAll(/url\(\s*['"]?\s*([^'")\s]*)/gi)) {
    if (!m[1].startsWith('#')) out.push(`a reference outside the file (url(${m[1].slice(0, 40)}))`)
  }
  return [...new Set(out)]
}
const REQUIRES_FIELDS = new Set(['pgExtensions', 'pgVersion'])
const PERMISSION_FIELDS = new Set(['fork'])
const AUTHOR_FIELDS = new Set(['name', 'url'])

// ----- collecting -----------------------------------------------------------------

const problems = []
const warnings = []
const fail = (where, msg) => problems.push(`${where}: ${msg}`)
const warn = (where, msg) => warnings.push(`${where}: ${msg}`)

function sha256(buf) {
  return createHash('sha256').update(buf).digest('hex')
}

function listDirs(p) {
  return readdirSync(p, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
    .map((d) => d.name)
    .sort()
}

function walkFiles(dir, base = dir) {
  const out = []
  for (const d of readdirSync(dir, { withFileTypes: true })) {
    if (d.name.startsWith('.')) continue
    const p = join(dir, d.name)
    if (d.isDirectory()) out.push(...walkFiles(p, base))
    else out.push(relative(base, p).split('\\').join('/'))
  }
  return out.sort()
}

function readManifest(dir, where) {
  const p = join(dir, 'manifest.json')
  if (!existsSync(p)) {
    fail(where, 'manifest.json is missing') // rule 1
    return null
  }
  let m
  try {
    m = JSON.parse(readFileSync(p, 'utf8'))
  } catch (e) {
    fail(where, `manifest.json is not valid JSON: ${e.message}`) // rule 1
    return null
  }
  if (typeof m !== 'object' || m === null || Array.isArray(m)) {
    fail(where, 'manifest.json is not an object')
    return null
  }
  for (const k of Object.keys(m)) if (!MANIFEST_FIELDS.has(k)) fail(where, `unknown manifest field "${k}"`) // rule 1
  if (m.format !== FORMAT) fail(where, `format must be ${FORMAT}, found ${JSON.stringify(m.format)}`) // rule 1
  return m
}

// One extension directory: every rule that needs only this directory.
function collect(category, id) {
  const dir = join(ROOT, category, id)
  const where = `${category}/${id}`
  const m = readManifest(dir, where)
  if (!m) return null

  // rule 2: the id
  if (typeof m.id !== 'string' || !ID_RE.test(m.id) || m.id.length < 3 || m.id.length > 48) fail(where, `id "${m.id}" is not 3 to 48 characters of a-z, 0-9 and single hyphens, starting with a letter`)
  if (m.id !== id) fail(where, `id "${m.id}" differs from the directory name "${id}"`)

  // rule 3: kind, main file, files
  const present = walkFiles(dir).filter((f) => f !== 'manifest.json' && f !== 'README.md' && !f.startsWith('media/'))
  const mainExt = Object.keys(KINDS).find((ext) => present.includes(id + ext))
  if (!mainExt) fail(where, `no main file ${id}.plumesql.sql, ${id}.plumesql.run, ${id}.plumesql.js, ${id}.plumesql-theme.json, ${id}.plumesql-diagram-style.json or ${id}.plumesql-icons.json`)
  // The kind follows from the main file (areas.mjs): its double extension,
  // and for a .plumesql.js module the parts its default export declares
  // (refactors, or checks alone: a refactor extension; lenses or exports: a
  // model one; the rest: a grid one). A manifest may still say it, and then must agree.
  const mainText = mainExt && mainExt !== '.plumesql-pack.json' ? readFileSync(join(dir, id + mainExt), 'utf8') : ''
  const kind = mainExt ? deriveKind(id + mainExt, mainText) : undefined
  if (kind && m.kind !== undefined && m.kind !== kind) fail(where, `kind "${m.kind}" does not match the main file (${kind}); leave kind out, the files decide it`)
  // A theme is its colors (<id>.plumesql-theme.json), its pictures (<id>.plumesql-icons.json) or
  // both; the colors' file is the main one when both are there, and the areas follow the pictures.
  const themeColors = kind === 'theme' && present.includes(id + '.plumesql-theme.json')
  const themeIcons = kind === 'theme' && present.includes(id + '.plumesql-icons.json')
  const areas = kind && kind !== 'pack' ? deriveAreas(kind, themeColors && themeIcons ? readFileSync(join(dir, id + '.plumesql-icons.json'), 'utf8') : mainText) : []
  // A model extension (lenses and exports) is read from PlumeSQL 0.34.0: an
  // older one skips the kind, so the manifest says so.
  if (kind === 'model' && !/^>=\s*(0\.(3[4-9]|[4-9]\d)|[1-9])/.test(String(m.plumesql ?? ''))) fail(where, 'a model extension needs "plumesql": ">=0.34.0"')
  // rule 8j: a diagram style (catalog section 4.8) is its style file alone, read from 0.34.0.
  if (kind === 'diagram-style') {
    if (!/^>=\s*(0\.(3[4-9]|[4-9]\d)|[1-9])/.test(String(m.plumesql ?? ''))) fail(where, 'a diagram style extension needs "plumesql": ">=0.34.0"')
    if (present.length !== 1) fail(where, 'a diagram style extension is its style file alone')
    if ((m.dependencies ?? []).length || (m.externals ?? []).length) fail(where, 'a diagram style extension has no dependencies and no externals')
  }
  // rule 8k: a theme's pictures (catalog section 4.10) are read from 0.35.0, and load nothing.
  if (themeIcons) {
    if (!/^>=\s*(0\.(3[5-9]|[4-9]\d)|[1-9])/.test(String(m.plumesql ?? ''))) fail(where, 'a theme with pictures (its .plumesql-icons.json) needs "plumesql": ">=0.35.0"')
    if ((m.externals ?? []).length) fail(where, 'a theme with pictures has no externals')
  }
  // rule 8l: a command extension that takes its caller's arguments (# @args) is read from 0.36.0;
  // an older PlumeSQL reads the line as an unknown annotation and refuses to run the file.
  if (kind === 'command' && /^\s*#+\s*@args\b/im.test(mainText) && !/^>=\s*(0\.(3[6-9]|[4-9]\d)|[1-9])/.test(String(m.plumesql ?? ''))) fail(where, 'a command extension with # @args needs "plumesql": ">=0.36.0"')
  // rule 3b: a pack is its member list alone, and no code (it names what it
  // installs; each member installs the way its own kind does)
  if (kind === 'pack' && present.length !== 1) fail(where, 'a pack is its pack file alone')
  if (kind === 'pack' && ((m.dependencies ?? []).length || (m.externals ?? []).length)) fail(where, 'a pack names its members in its pack file: no dependencies, no externals')
  if (kind === 'theme' && present.some((f) => f !== id + '.plumesql-theme.json' && f !== id + '.plumesql-icons.json')) fail(where, `a theme extension is its colors (${id}.plumesql-theme.json), its pictures (${id}.plumesql-icons.json) or both, and no other file`)
  if (kind === 'theme' && (m.dependencies ?? []).length) fail(where, 'a theme extension has no dependencies')
  if (!Array.isArray(m.files) || m.files.length === 0 || !m.files.every((f) => typeof f === 'string')) {
    fail(where, 'files must be a non-empty list of paths')
  } else {
    if (mainExt && m.files[0] !== id + mainExt) fail(where, `files must list the main file first (${id + mainExt})`)
    for (const f of m.files) if (!present.includes(f)) fail(where, `files lists "${f}", which is not in the directory`)
    for (const f of present) if (!m.files.includes(f)) fail(where, `"${f}" is in the directory but not in files`)
    if (m.files.some((f) => f === 'manifest.json' || f === 'README.md' || f.startsWith('media/'))) fail(where, 'files must not list manifest.json, README.md or media/')
  }
  if (!existsSync(join(dir, 'README.md'))) fail(where, 'README.md is missing')

  // rule 4: categories
  if (!Array.isArray(m.categories) || m.categories.length === 0) fail(where, 'categories must be a non-empty list')
  else {
    for (const c of m.categories) if (!CATEGORIES.includes(c)) fail(where, `unknown category "${c}": a category is a directory under extensions/`)
    if (m.categories[0] !== category) fail(where, `the first category must be the directory's ("${category}"), found "${m.categories[0]}"`)
    if (new Set(m.categories).size !== m.categories.length) fail(where, 'categories repeats an entry')
  }

  // rule 6 and 7: versions
  if (typeof m.version !== 'string' || !SEMVER_RE.test(m.version)) fail(where, `version "${m.version}" is not MAJOR.MINOR.PATCH`)
  if (typeof m.plumesql !== 'string' || !RANGE_RE.test(m.plumesql)) fail(where, `plumesql "${m.plumesql}" is not a ">=X.Y.Z" range`)

  // the descriptive fields
  if (typeof m.name !== 'string' || !m.name.trim() || m.name.length > 40) fail(where, 'name must be 1 to 40 characters')
  else if (/\.$/.test(m.name.trim())) fail(where, 'name must not end with a period')
  if (typeof m.description !== 'string' || !m.description.trim() || m.description.length > 140) fail(where, 'description must be 1 to 140 characters')
  if (m.tags !== undefined) {
    if (!Array.isArray(m.tags) || m.tags.length > 12 || !m.tags.every((t) => typeof t === 'string' && /^[a-z0-9][a-z0-9 ._-]*$/.test(t))) fail(where, 'tags must be at most 12 lowercase words')
  }
  if (m.requires !== undefined) {
    if (typeof m.requires !== 'object' || m.requires === null) fail(where, 'requires must be an object')
    else {
      for (const k of Object.keys(m.requires)) if (!REQUIRES_FIELDS.has(k)) fail(where, `unknown requires field "${k}"`)
      if (m.requires.pgExtensions !== undefined && !(Array.isArray(m.requires.pgExtensions) && m.requires.pgExtensions.every((x) => typeof x === 'string'))) fail(where, 'requires.pgExtensions must be a list of names')
      if (m.requires.pgVersion !== undefined && !/^>=\d+(\.\d+)?$/.test(String(m.requires.pgVersion))) fail(where, 'requires.pgVersion must be ">=N" or ">=N.M"')
    }
  }
  if (m.dependencies !== undefined && !(Array.isArray(m.dependencies) && m.dependencies.every((d) => typeof d === 'string'))) fail(where, 'dependencies must be a list of ids')
  if (m.permissions !== undefined) {
    // rule 9
    if (typeof m.permissions !== 'object' || m.permissions === null) fail(where, 'permissions must be an object')
    else {
      for (const k of Object.keys(m.permissions)) if (!PERMISSION_FIELDS.has(k)) fail(where, `unknown permission "${k}"`)
      if (m.permissions.fork !== undefined && typeof m.permissions.fork !== 'boolean') fail(where, 'permissions.fork must be true or false')
    }
  }
  // rule 8 (existence is checked below, with the token)
  if (!Number.isInteger(m.discussion) || m.discussion < 0) fail(where, 'discussion must be the thread number (an integer)')
  else if (m.discussion === 0 && !allowMissingDiscussion) fail(where, 'discussion is 0: open the thread in Discussions (category Extensions, title the id) and write its number')
  if (typeof m.author !== 'object' || m.author === null || typeof m.author.name !== 'string' || !m.author.name.trim()) fail(where, 'author.name is required')
  else for (const k of Object.keys(m.author)) if (!AUTHOR_FIELDS.has(k)) fail(where, `unknown author field "${k}"`)
  if (typeof m.license !== 'string' || !SPDX_RE.test(m.license)) fail(where, 'license must be an SPDX identifier')
  if (m.featured !== undefined && typeof m.featured !== 'boolean') fail(where, 'featured must be true or false')
  // rule 8e: recommend names known app-side signals; forkedFrom names an id
  if (m.recommend !== undefined) {
    if (!Array.isArray(m.recommend) || !m.recommend.every((w) => typeof w === 'string')) fail(where, 'recommend must be a list of signal words')
    else for (const w of m.recommend) if (!RECOMMEND_SIGNALS.has(w)) fail(where, `unknown recommend signal "${w}" (known: ${[...RECOMMEND_SIGNALS].join(', ')})`)
  }
  // rule 8g: the starting scope
  if (m.scope !== undefined) {
    const sc = m.scope
    const keys = sc && typeof sc === 'object' && !Array.isArray(sc) ? Object.keys(sc) : null
    if (kind !== 'grid' && kind !== 'refactor') fail(where, 'scope is for a grid or a refactor extension alone: the others run on a gesture and attach to nothing')
    else if (!keys || keys.some((k) => k !== 'for' && k !== 'query')) fail(where, 'scope is { "for": [...], "query": [...] } and nothing else')
    else {
      const list = (v) => v === undefined || (Array.isArray(v) && v.every((x) => typeof x === 'string' && x.trim()))
      if (!list(sc.for) || !list(sc.query)) fail(where, 'scope.for and scope.query are lists of targets')
      else if (!(sc.for ?? []).length && !(sc.query ?? []).length) fail(where, 'scope names no target')
      else for (const t of sc.for ?? []) if (!SCOPE_FOR_WORDS.has(t)) fail(where, `scope.for "${t}" is not global or workspace: a marketplace extension knows no script of the user's`)
    }
  }
  // rule 8h: the types it reads
  if (m.types !== undefined) {
    if (kind !== 'grid' && kind !== 'refactor') fail(where, 'types is for a grid or a refactor extension: it names the column types whose values its inspectors read, or that its refactors rewrite')
    else if (!Array.isArray(m.types) || m.types.length === 0 || m.types.length > 12) fail(where, 'types must be a list of 1 to 12 type names')
    else {
      for (const t of m.types) if (typeof t !== 'string' || t.length > 63 || !TYPE_RE.test(t)) fail(where, `types "${t}" is not a bare lowercase type name (geometry, vector: no schema, no modifier)`)
      if (new Set(m.types).size !== m.types.length) fail(where, 'types lists a type twice')
    }
  }
  // rule 8i: the lightbulb's signals
  if (m.suggest !== undefined) {
    if (kind !== 'refactor') fail(where, 'suggest is for a refactor extension alone: it offers the install in the editor\'s lightbulb')
    else if (!Array.isArray(m.suggest) || m.suggest.length === 0 || !m.suggest.every((w) => typeof w === 'string')) fail(where, 'suggest must be a list of signal words')
    else {
      for (const w of m.suggest) if (!SUGGEST_SIGNALS.has(w)) fail(where, `unknown suggest signal "${w}" (known: ${[...SUGGEST_SIGNALS].join(', ')})`)
      if (new Set(m.suggest).size !== m.suggest.length) fail(where, 'suggest lists a signal twice')
    }
  }
  if (m.forkedFrom !== undefined && (typeof m.forkedFrom !== 'string' || !ID_RE.test(m.forkedFrom))) fail(where, 'forkedFrom must be an extension id')

  // rule 8a: the logo is a listed file of an image type, within the size ceiling
  if (m.icon !== undefined) {
    if (typeof m.icon !== 'string' || !m.icon.trim()) fail(where, 'icon must be the path of an image file in the directory')
    else {
      const ext = m.icon.slice(m.icon.lastIndexOf('.')).toLowerCase()
      if (!ICON_EXTS.has(ext)) fail(where, `icon "${m.icon}" is not a PNG, SVG, JPEG, WebP or GIF`)
      if (!present.includes(m.icon)) fail(where, `icon "${m.icon}" is not in the directory (media/ is not for the icon; it installs with the files)`)
      else if (Array.isArray(m.files) && !m.files.includes(m.icon)) fail(where, `icon "${m.icon}" must be listed in files`)
      else if (statSync(join(dir, m.icon)).size > ICON_MAX_BYTES) fail(where, `icon "${m.icon}" is ${statSync(join(dir, m.icon)).size} bytes, the ceiling is ${ICON_MAX_BYTES}`)
    }
  }
  // rule 8e: every SVG in the directory, the icon and media/ alike, is inert
  for (const f of walkFiles(dir)) {
    if (!f.toLowerCase().endsWith('.svg')) continue
    const found = svgProblems(readFileSync(join(dir, f), 'utf8'))
    if (found.length) fail(where, `${f} is not an inert image: it carries ${found.join(', ')}`)
  }
  // rule 8d: the demo
  if (m.demo !== undefined) {
    if (typeof m.demo !== 'string' || !/^media\/[^/]+$/.test(m.demo)) fail(where, 'demo must be the path of a file directly under media/')
    else {
      const ext = m.demo.slice(m.demo.lastIndexOf('.')).toLowerCase()
      if (!DEMO_EXTS.has(ext)) fail(where, `demo "${m.demo}" is not a GIF, WebP, PNG or JPEG`)
      if (!existsSync(join(dir, m.demo))) fail(where, `demo "${m.demo}" is not in the directory`)
      else if (statSync(join(dir, m.demo)).size > DEMO_MAX_BYTES) fail(where, `demo "${m.demo}" is ${statSync(join(dir, m.demo)).size} bytes, the ceiling is ${DEMO_MAX_BYTES}`)
    }
  }

  // rule 8b: externals is the list of https URLs the code loads, exactly
  if (m.externals !== undefined && !(Array.isArray(m.externals) && m.externals.every((x) => typeof x === 'string'))) fail(where, 'externals must be a list of https URLs')
  else {
    const declared = new Set((m.externals ?? []).map(String))
    for (const x of declared) {
      let ok = false
      try { ok = new URL(x).protocol === 'https:' } catch { ok = false }
      if (!ok) fail(where, `external "${x}" is not an https URL`)
    }
    const found = new Set()
    for (const f of present.filter((f) => /\.(js|sql|run)$/.test(f))) {
      const text = readFileSync(join(dir, f), 'utf8')
      for (const hit of text.matchAll(EXTERNAL_RE)) if (!DOC_LINK_RE.test(hit[1])) found.add(hit[1])
    }
    for (const x of found) if (!declared.has(x)) fail(where, `the code loads ${x}, which externals does not list`)
    for (const x of declared) if (!found.has(x)) fail(where, `externals lists ${x}, which the code does not load`)
  }

  // rule 8c: dependencies is the list of marketplace ids the code references, exactly
  // (an `@extension <id>` line, an import from `$ext/<id>/`);
  // a path reference (./, $global/, $scripts/) is a file, not a dependency.
  {
    const declared = new Set(m.dependencies ?? [])
    const found = new Set()
    const idOf = (raw) => {
      const first = raw.trim().split(/\s+/)[0] ?? ''
      const bare = first.split(':')[0]
      return ID_RE.test(bare) && !first.includes('/') && !first.startsWith('.') && !first.startsWith('$') ? bare : ''
    }
    for (const f of present.filter((f) => /\.(js|sql|run)$/.test(f))) {
      const text = readFileSync(join(dir, f), 'utf8')
      for (const hit of text.matchAll(/^\s*(?:--+|#+|\/\/+)\s*@extension\s+(.+)$/gim)) {
        // Every stage of a pipeline (`pivot | echarts`) is a reference.
        for (const item of hit[1].split(/[,|]/)) {
          const ref = idOf(item)
          if (ref && ref !== id) found.add(ref)
        }
      }
      for (const hit of text.matchAll(/['"]\$ext\/([a-z0-9-]+)\//g)) if (hit[1] !== id) found.add(hit[1])
    }
    for (const d of found) if (!declared.has(d)) fail(where, `the code references ${d} (@extension or $ext/), which dependencies does not list`)
    for (const d of declared) if (!found.has(d)) fail(where, `dependencies lists ${d}, which the code does not reference`)
  }

  // rule 11 (structural half): every header line opening with @ names a known annotation
  let members
  const needs = themeColors ? checkTheme(join(dir, id + '.plumesql-theme.json'), where) : null
  if (themeIcons) checkIconTheme(join(dir, id + '.plumesql-icons.json'), where)
  if (needs && RANGE_RE.test(m.plumesql ?? '') && compareSemver(m.plumesql.slice(2), needs) < 0) {
    // An older app refuses a theme for these fields (docs/THEMES.md 2.5).
    fail(where, needs === '0.35.0' ? `a theme that names text needs "plumesql": ">=0.35.0", not "${m.plumesql}"` : needs === '0.28.0' ? `a theme that names fonts or shape needs "plumesql": ">=0.28.0", not "${m.plumesql}"` : `a theme with shape.bevels needs "plumesql": ">=${needs}", not "${m.plumesql}"`)
  }
  else if (mainExt && kind === 'pack') members = readPack(join(dir, id + mainExt), where)
  else if (mainExt && kind === 'diagram-style') checkDiagramStyle(join(dir, id + mainExt), where)
  else if (kind === 'theme') {
    // checked above, each of its files
  }
  else if (mainExt) checkHeaders(join(dir, id + mainExt), kind, where)
  if (kind === 'grid' || kind === 'refactor' || kind === 'model') {
    for (const f of present.filter((f) => f.endsWith('.js') && f !== id + mainExt)) checkHeaders(join(dir, f), 'helper', where + '/' + f)
  }

  // A listed file that is missing was reported above (rule 3); only the
  // present ones are hashed, so one bad manifest never stops the run.
  const files = Array.isArray(m.files)
    ? m.files.filter((f) => typeof f === 'string' && present.includes(f)).map((f) => {
        const buf = readFileSync(join(dir, f))
        return { path: f, sha256: sha256(buf), bytes: buf.length }
      })
    : []
  return { m, id, category, kind, areas, files, path: `${category}/${id}`, ...(members ? { members } : {}) }
}

// A pack file: { "members": ["<id>", ...] }, two or more distinct ids and
// nothing else. That the ids exist and are not packs is rule 5b.
function readPack(file, where) {
  let doc
  try {
    doc = JSON.parse(readFileSync(file, 'utf8'))
  } catch (err) {
    fail(where, `the pack file is not JSON: ${err.message}`)
    return []
  }
  const extra = Object.keys(doc ?? {}).filter((k) => k !== 'members')
  if (extra.length) fail(where, `the pack file has unknown fields: ${extra.join(', ')}`)
  const members = Array.isArray(doc?.members) ? doc.members : []
  if (members.length < 2 || !members.every((x) => typeof x === 'string' && ID_RE.test(x))) fail(where, 'a pack lists two or more member ids')
  if (new Set(members).size !== members.length) fail(where, 'a pack lists a member twice')
  return members.filter((x) => typeof x === 'string')
}

// A theme file: a `themes` list of one or more themes, each with a unique id, a
// name, a base (dark or light) and its colors, every one a hex literal, and
// perhaps its faces (family NAMES) and its shape (docs/THEMES.md 2.4, 2.5). A
// theme whose text reads under 4.5:1 on its background is a warning, not a stop.
// Answers the release its fields need: 0.29.0 for shape.bevels, 0.28.0 for
// any other fonts or shape field, null for neither.
// rule 8j: a diagram style's file, as catalog section 4.8 lists it (the app's parser, lib/diagram.ts
// readSettings, reads the same keys and values and leaves out any other).
const DS_COLOR = /^#[0-9a-f]{3,8}$/i
const DS_CHOICE = {
  notation: ['crowsfoot', 'arrow', 'uml', 'none'], lines: ['routed', 'step', 'smooth', 'straight'], jumps: ['arc', 'gap', 'off'],
  background: ['dots', 'lines', 'cross', 'none'], roughness: ['light', 'normal', 'strong']
}
const DS_DISPLAY_CHOICE = {
  columns: ['none', 'keys', 'all'], columnOrder: ['table', 'keys', 'name'], nullability: ['off', 'mark', 'words'], commentLines: ['summary', '4', '8', 'all'],
  titleWeight: ['auto', 'normal', 'bold'], titleAlign: ['left', 'center'], textSize: ['small', 'normal', 'large'], corners: ['square', 'rounded', 'round'],
  opacity: ['100', '75', '50', '25'], routine: ['name', 'signature', 'details'], schemaName: ['auto', 'on', 'off'], borderWidth: ['1', '2', '3'], borderStyle: ['auto', 'solid', 'dashed', 'dotted']
}
const DS_DISPLAY_COLOR = ['color', 'header', 'titleColor', 'fill', 'textColor', 'border']
const DS_DISPLAY_BOOL = ['kindIcon', 'kindWord', 'types', 'defaults', 'columnComments', 'comment', 'indexes', 'constraints', 'triggers', 'policies', 'stats', 'values', 'shortTypes', 'definition', 'collapsed', 'fkLines', 'depLines', 'sketch']
// An icon theme's file (catalog section 4.10): `iconTheme` 1, a name, and a picture for each key,
// written in plain shapes only. The same rules as the app's reader (web/src/lib/icontheme.ts in the
// application), which draws nothing it refuses.
const IT_KEYS = ['schema', 'extensions', 'roles', 'tables', 'views', 'materialized_views', 'functions', 'procedures', 'sequences', 'types', 'enums', 'ranges', 'domains', 'aggregates', 'constraints', 'indexes', 'foreign_tables', 'servers', 'foreign_data_wrappers', 'statistics', 'event_triggers', 'publications', 'column', 'option', 'mapping', 'parameter', 'triggers', 'policies', 'rules', 'collations', 'text_search_configurations', 'text_search_dictionaries']
const IT_ELEMENTS = ['path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'g']
const IT_NUM = /^-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?$/i
const IT_OPACITY = (v) => IT_NUM.test(v) && +v >= 0 && +v <= 1
const IT_ATTRS = {
  d: (v) => /^[MmLlHhVvCcSsQqTtAaZz0-9eE.,\s+-]+$/.test(v),
  points: (v) => /^[0-9eE.,\s+-]+$/.test(v),
  fill: (v) => v === 'none' || v === 'currentColor',
  stroke: (v) => v === 'none' || v === 'currentColor',
  opacity: IT_OPACITY,
  'fill-opacity': IT_OPACITY,
  'stroke-opacity': IT_OPACITY,
  'stroke-width': (v) => IT_NUM.test(v) && +v >= 0.5 && +v <= 4,
  'stroke-linecap': (v) => ['round', 'butt', 'square'].includes(v),
  'stroke-linejoin': (v) => ['round', 'miter', 'bevel'].includes(v),
  'fill-rule': (v) => ['nonzero', 'evenodd'].includes(v),
  'clip-rule': (v) => ['nonzero', 'evenodd'].includes(v),
  'stroke-dasharray': (v) => v === 'none' || /^[0-9.]+(?:[\s,]+[0-9.]+)*$/.test(v)
}
for (const a of ['x', 'y', 'width', 'height', 'rx', 'ry', 'cx', 'cy', 'r', 'x1', 'y1', 'x2', 'y2']) IT_ATTRS[a] = (v) => IT_NUM.test(v)

function iconProblem(markup) {
  if (typeof markup !== 'string' || !markup.trim()) return 'empty'
  if (markup.length > 4096) return 'longer than 4096 characters'
  const token = /\s*<(\/?)([a-z]+)((?:\s+[a-z][a-z0-9-]*\s*=\s*"[^"<>]*")*)\s*(\/?)>/iy
  const open = []
  let shapes = 0
  let at = 0
  while (at < markup.length && markup.slice(at).trim()) {
    token.lastIndex = at
    const m = token.exec(markup)
    if (!m) return `not a shape at "${markup.slice(at, at + 24).trim()}"`
    at = token.lastIndex
    const [, closing, name, attrs, selfClose] = m
    const el = name.toLowerCase()
    if (!IT_ELEMENTS.includes(el)) return `<${name}> is not one of ${IT_ELEMENTS.join(', ')}`
    if (closing) {
      if (attrs.trim() || open.pop() !== el) return `</${name}> closes nothing`
      continue
    }
    for (const a of attrs.matchAll(/\s*([a-z][a-z0-9-]*)\s*=\s*"([^"<>]*)"/gi)) {
      const key = a[1].toLowerCase()
      if (!IT_ATTRS[key]) return `${el}: the attribute ${key} is not allowed`
      if (!IT_ATTRS[key](a[2].trim())) return `${el}: ${key}="${a[2].trim()}" is not allowed`
    }
    if (el !== 'g') shapes++
    if (el === 'g' && !selfClose) open.push(el)
    else if (!selfClose) {
      token.lastIndex = at
      const c = token.exec(markup)
      if (!c || c[1] !== '/' || c[2].toLowerCase() !== el) return `<${el}> is not closed`
      at = token.lastIndex
    }
  }
  if (open.length) return '<g> is not closed'
  if (!shapes) return 'no shape'
  return null
}

// The names of the app's own chrome an icon theme may draw (its `ui` section), the app's
// UI_ICON_NAMES (web/src/lib/icontheme.ts there).
// A `ui` name is the app's (generated there from its components, and growing with it): the
// validator holds it to the shape of a name, the app leaves out one it does not draw.
const IT_UI_NAME = /^[a-z][a-z0-9-]*(?:\.[a-z0-9]+(?:-[a-z0-9]+)*)*$/
const IT_COLORS = ['yellow', 'green', 'blue', 'red', 'violet', 'gray']
// A theme's text (docs/THEMES.md 2.6).
const TEXT_PARTS = ['titlebar', 'tabs', 'sidebar', 'toolbar', 'bottom', 'statusbar']
const TEXT_PIECES = ['tree.name', 'tree.comment', 'tree.stats', 'tree.count']
const TEXT_WEIGHTS = ['normal', 'medium', 'semibold', 'bold']
const IT_FILE_ONE = ['file', 'folder', 'folderExpanded']
const IT_FILE_MAPS = ['fileExtensions', 'fileNames', 'folderNames', 'folderNamesExpanded', 'languageIds']

function checkIconTheme(file, where) {
  const text = readFileSync(file, 'utf8')
  if (text.length > 256 * 1024) return fail(where, 'the icons file is larger than 256 KB')
  let doc
  try {
    doc = JSON.parse(text)
  } catch (err) {
    return fail(where, `the icons file is not JSON: ${err.message}`)
  }
  const obj = (v) => v && typeof v === 'object' && !Array.isArray(v)
  if (!obj(doc)) return fail(where, 'the icons file is not a JSON object')
  for (const k of Object.keys(doc)) if (!['iconTheme', 'name', 'definitions', 'icons', 'files', 'ui'].includes(k)) fail(where, `the icons file has an unknown field "${k}"`)
  if (doc.iconTheme !== 1) fail(where, 'the icons file needs "iconTheme": 1')
  if (typeof doc.name !== 'string' || !doc.name.trim() || doc.name.length > 80) fail(where, 'the icons file needs a "name" of 1 to 80 characters')
  for (const k of ['definitions', 'icons', 'files', 'ui']) if (doc[k] !== undefined && !obj(doc[k])) fail(where, `"${k}" must be an object`)
  const defs = obj(doc.definitions) ? doc.definitions : {}
  // A picture: shapes, `#` and a definition, or { svg, color } with a named or a hex color.
  let pictures = 0
  const picture = (path, v, inDefs = false) => {
    let shapes = v
    if (obj(v)) {
      for (const k of Object.keys(v)) if (!['svg', 'color'].includes(k)) fail(where, `${path}.${k}: a picture takes svg and color`)
      if (v.color !== undefined && !IT_COLORS.includes(v.color) && !(typeof v.color === 'string' && /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(v.color))) fail(where, `${path}.color: one of ${IT_COLORS.join(', ')}, or a hex color (#rgb, #rrggbb)`)
      shapes = v.svg
    }
    if (typeof shapes === 'string' && shapes.startsWith('#')) {
      if (inDefs) return fail(where, `${path}: a definition is shapes, never another definition`)
      if (!Object.hasOwn(defs, shapes.slice(1))) return fail(where, `${path}: no definition ${shapes.slice(1)}`)
      pictures++
      return
    }
    const why = iconProblem(shapes)
    if (why) return fail(where, `${path}: ${why}`)
    pictures++
  }
  for (const [k, v] of Object.entries(defs)) {
    if (!/^[a-z0-9][a-z0-9._-]{0,63}$/i.test(k)) fail(where, `definitions.${k}: not a name (letters, digits, . _ -)`)
    picture(`definitions.${k}`, v, true)
  }
  const defCount = pictures
  for (const [k, v] of Object.entries(obj(doc.icons) ? doc.icons : {})) {
    if (!IT_KEYS.includes(k)) {
      fail(where, `icons.${k}: not a kind the app draws (${IT_KEYS.join(', ')})`)
      continue
    }
    picture(`icons.${k}`, v)
  }
  for (const [k, v] of Object.entries(obj(doc.ui) ? doc.ui : {})) {
    if (!IT_UI_NAME.test(k)) {
      fail(where, `ui.${k}: not the shape of an icon's name (area.name, lowercase words and dashes)`)
      continue
    }
    picture(`ui.${k}`, v)
  }
  const files = obj(doc.files) ? doc.files : {}
  for (const [k, v] of Object.entries(files)) {
    if (IT_FILE_ONE.includes(k)) picture(`files.${k}`, v)
    else if (IT_FILE_MAPS.includes(k)) {
      if (!obj(v)) {
        fail(where, `files.${k}: must be an object`)
        continue
      }
      if (Object.keys(v).length > 2000) fail(where, `files.${k}: at most 2000 entries`)
      for (const [n, p] of Object.entries(v)) picture(`files.${k}.${n}`, p)
    } else fail(where, `files.${k}: not a map the app reads (${[...IT_FILE_ONE, ...IT_FILE_MAPS].join(', ')})`)
  }
  if (pictures === defCount) fail(where, 'the icons file draws nothing: icons, files or ui needs a picture')
}

function checkDiagramStyle(file, where) {
  let doc
  try {
    doc = JSON.parse(readFileSync(file, 'utf8'))
  } catch (err) {
    return fail(where, `the style file is not JSON: ${err.message}`)
  }
  const obj = (v) => v && typeof v === 'object' && !Array.isArray(v)
  if (!obj(doc)) return fail(where, 'the style file is not a JSON object')
  for (const k of Object.keys(doc)) if (!['diagramStyle', 'name', 'settings'].includes(k)) fail(where, `the style file has an unknown field "${k}"`)
  if (doc.diagramStyle !== 1) fail(where, 'the style file needs "diagramStyle": 1')
  if (typeof doc.name !== 'string' || !doc.name.trim() || doc.name.length > 80) fail(where, 'the style file needs a "name" of 1 to 80 characters')
  if (!obj(doc.settings)) return fail(where, '"settings" must be an object')
  const bad = (path, why) => fail(where, `settings.${path}: ${why}`)
  const display = (d, path) => {
    if (!obj(d)) return bad(path, 'must be an object')
    for (const [k, v] of Object.entries(d)) {
      if (DS_DISPLAY_COLOR.includes(k)) { if (typeof v !== 'string' || !DS_COLOR.test(v)) bad(`${path}.${k}`, 'a hex color') }
      else if (DS_DISPLAY_CHOICE[k]) { if (!DS_DISPLAY_CHOICE[k].includes(v)) bad(`${path}.${k}`, `one of ${DS_DISPLAY_CHOICE[k].join(', ')}`) }
      else if (DS_DISPLAY_BOOL.includes(k)) { if (typeof v !== 'boolean') bad(`${path}.${k}`, 'true or false') }
      else if (k === 'width') { if (typeof v !== 'number' || v < 120 || v > 800) bad(`${path}.${k}`, '120 to 800') }
      else if (k === 'height') { if (typeof v !== 'number' || v < 40 || v > 3000) bad(`${path}.${k}`, '40 to 3000') }
      else bad(`${path}.${k}`, 'not a key a style takes')
    }
  }
  const frame = (f, path) => {
    if (!obj(f)) return bad(path, 'must be an object')
    for (const [k, v] of Object.entries(f)) {
      if (['fill', 'border', 'title', 'titleFill'].includes(k)) { if (typeof v !== 'string' || !DS_COLOR.test(v)) bad(`${path}.${k}`, 'a hex color') }
      else if (k === 'borderWidth') { if (!['1', '2', '3'].includes(v)) bad(`${path}.${k}`, '"1", "2" or "3"') }
      else if (k === 'borderStyle') { if (!['solid', 'dashed', 'dotted'].includes(v)) bad(`${path}.${k}`, 'solid, dashed or dotted') }
      else if (k === 'corners') { if (!['square', 'rounded', 'round'].includes(v)) bad(`${path}.${k}`, 'square, rounded or round') }
      else if (k === 'titleWeight') { if (!['normal', 'bold'].includes(v)) bad(`${path}.${k}`, 'normal or bold') }
      else if (k === 'sketch') { if (typeof v !== 'boolean') bad(`${path}.${k}`, 'true or false') }
      else if (k === 'info') { if (!Array.isArray(v) || !v.every((x) => ['count', 'owner', 'privileges', 'comment', 'documented'].includes(x))) bad(`${path}.${k}`, 'a list of count, owner, privileges, comment, documented') }
      else bad(`${path}.${k}`, "not a key a style's frame takes (a frame's box is one diagram's)")
    }
  }
  const line = (l, path) => {
    if (!obj(l)) return bad(path, 'must be an object')
    for (const [k, v] of Object.entries(l)) {
      if (['color', 'labelColor', 'labelFill'].includes(k)) { if (typeof v !== 'string' || !DS_COLOR.test(v)) bad(`${path}.${k}`, 'a hex color') }
      else if (k === 'style') { if (!['solid', 'dashed', 'dotted'].includes(v)) bad(`${path}.${k}`, 'solid, dashed or dotted') }
      else if (k === 'curve') { if (!DS_CHOICE.lines.includes(v)) bad(`${path}.${k}`, DS_CHOICE.lines.join(', ')) }
      else if (k === 'width') { if (!['1', '2', '3'].includes(v)) bad(`${path}.${k}`, '"1", "2" or "3"') }
      else if (k === 'attach') { if (!['column', 'card'].includes(v)) bad(`${path}.${k}`, 'column or card') }
      else if (k === 'label') { if (!Array.isArray(v) || !v.every((x) => ['name', 'comment', 'columns', 'actions'].includes(x))) bad(`${path}.${k}`, 'a list of name, comment, columns, actions') }
      else if (k === 'labelSize') { if (typeof v !== 'number' || v < 8 || v > 18) bad(`${path}.${k}`, '8 to 18') }
      else if (k === 'labelTurn') { if (!['along', 'level'].includes(v)) bad(`${path}.${k}`, 'along or level') }
      else if (k === 'sketch') { if (typeof v !== 'boolean') bad(`${path}.${k}`, 'true or false') }
      else bad(`${path}.${k}`, "not a key a line's look takes")
    }
  }
  for (const [k, v] of Object.entries(doc.settings)) {
    if (DS_CHOICE[k]) { if (!DS_CHOICE[k].includes(v)) bad(k, `one of ${DS_CHOICE[k].join(', ')}`) }
    else if (k === 'canvas') { if (typeof v !== 'string' || !DS_COLOR.test(v)) bad(k, 'a hex color') }
    else if (k === 'sketch') { if (typeof v !== 'boolean') bad(k, 'true or false') }
    else if (k === 'display') display(v, k)
    else if (k === 'kinds' || k === 'schemas') { if (!obj(v)) bad(k, 'must be an object'); else for (const [n, d] of Object.entries(v)) display(d, `${k}.${n}`) }
    else if (k === 'frame') frame(v, k)
    else if (k === 'frames') { if (!obj(v)) bad(k, 'must be an object'); else for (const [n, f] of Object.entries(v)) frame(f, `frames.${n}`) }
    else if (k === 'fkLine' || k === 'depLine') line(v, k)
    else bad(k, 'not a key a style takes (a style holds the look alone: catalog section 4.8)')
  }
}

function checkTheme(file, where) {
  let doc
  try {
    doc = JSON.parse(readFileSync(file, 'utf8'))
  } catch (err) {
    fail(where, `the theme file is not JSON: ${err.message}`)
    return
  }
  if (!doc || typeof doc !== 'object' || Array.isArray(doc)) return fail(where, 'the theme file is not a JSON object')
  for (const k of Object.keys(doc)) if (k !== 'themes' && k !== 'format') fail(where, `the theme file has an unknown field "${k}"`)
  if (!Array.isArray(doc.themes) || !doc.themes.length) return fail(where, '"themes" must be a non-empty list')
  const ids = new Set()
  let newer = null
  doc.themes.forEach((t, i) => {
    const at = `${where} themes[${i}]`
    if (!t || typeof t !== 'object') return fail(at, 'not an object')
    for (const k of Object.keys(t)) if (!['id', 'name', 'base', 'highContrast', 'colors', 'syntax', 'terminal', 'fonts', 'shape', 'text'].includes(k)) fail(at, `unknown field "${k}"`)
    if (typeof t.id !== 'string' || !ID_RE.test(t.id) || t.id.length > 48) fail(at, `id "${t.id}" is not lowercase words joined by hyphens`)
    else if (ids.has(t.id)) fail(at, `id "${t.id}" repeats`)
    ids.add(t.id)
    if (typeof t.name !== 'string' || !t.name.trim() || t.name.length > 40) fail(at, 'name must be 1 to 40 characters')
    if (t.base !== 'dark' && t.base !== 'light') fail(at, 'base must be "dark" or "light"')
    if (t.highContrast !== undefined && typeof t.highContrast !== 'boolean') fail(at, 'highContrast must be true or false')
    const group = (field, keys, required) => {
      const g = t[field]
      if (g === undefined) {
        if (required.length) fail(at, `"${field}" is missing`)
        return
      }
      if (!g || typeof g !== 'object' || Array.isArray(g)) return fail(at, `"${field}" is not an object`)
      for (const [k, v] of Object.entries(g)) {
        if (!keys.has(k)) fail(at, `${field}: unknown color "${k}"`)
        else if (typeof v !== 'string' || !HEX_RE.test(v)) fail(at, `${field}.${k}: ${JSON.stringify(v)} is not a hex color`)
      }
      for (const k of required) if (!(k in g)) fail(at, `${field}: "${k}" is required`)
    }
    group('colors', THEME_COLORS, THEME_REQUIRED)
    group('syntax', THEME_SYNTAX, [])
    group('terminal', THEME_TERMINAL, [])
    const words = (field, check) => {
      const g = t[field]
      if (g === undefined) return
      if (!g || typeof g !== 'object' || Array.isArray(g)) return fail(at, `"${field}" is not an object`)
      for (const [k, v] of Object.entries(g)) {
        const why = check(k, v)
        if (why) fail(at, `${field}.${k}: ${why}`)
      }
    }
    // How the words of a place are written (docs/THEMES.md 2.6): a place of the vocabulary and
    // what may be said of it, the same rules as the app's reader (web/src/lib/themetext.ts).
    if (t.text !== undefined) {
      newer = '0.35.0'
      if (!t.text || typeof t.text !== 'object' || Array.isArray(t.text)) fail(at, '"text" is not an object')
      else
        for (const [place, st] of Object.entries(t.text)) {
          const part = TEXT_PARTS.includes(place)
          if (!part && !TEXT_PIECES.includes(place) && !(place.startsWith('objects.') && IT_KEYS.includes(place.slice(8)))) {
            fail(at, `text: unknown place "${place}"`)
            continue
          }
          if (!st || typeof st !== 'object' || Array.isArray(st)) {
            fail(at, `text.${place}: not an object`)
            continue
          }
          for (const [k, v] of Object.entries(st)) {
            const why =
              k === 'family' ? (v === 'ui' || v === 'code' ? '' : 'must be "ui" or "code"')
              : k === 'weight' ? (TEXT_WEIGHTS.includes(v) ? '' : `one of ${TEXT_WEIGHTS.join(', ')}`)
              : k === 'italic' ? (typeof v === 'boolean' ? '' : 'must be true or false')
              : k === 'size' ? (Number.isInteger(v) && Math.abs(v) <= 3 ? '' : 'a whole number from -3 to 3')
              : k === 'color' ? (part ? "a part's colors are its tokens in colors" : typeof v === 'string' && /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(v) ? '' : 'a hex color (#rgb, #rrggbb)')
              : 'unknown field'
            if (why) fail(at, `text.${place}.${k}: ${why}`)
          }
        }
    }
    if (newer === '0.35.0') {
    } else if (t.shape?.bevels !== undefined) newer = '0.29.0'
    else if ((t.fonts !== undefined || t.shape !== undefined) && !newer) newer = '0.28.0'
    words('fonts', (k, v) =>
      k === 'ui' || k === 'code' ? (typeof v === 'string' && FONT_NAME_RE.test(v) ? '' : `${JSON.stringify(v)} is not a font family name (letters, digits, spaces, . _ -; at most 64)`)
      : k === 'smoothing' ? (typeof v === 'boolean' ? '' : 'must be true or false')
      : 'unknown field')
    words('shape', (k, v) =>
      k === 'corners' ? (v === 'rounded' || v === 'square' ? '' : 'must be "rounded" or "square"')
      : k === 'shadows' ? (v === 'soft' || v === 'hard' ? '' : 'must be "soft" or "hard"')
      : k === 'bevels' ? (v === 'flat' || v === 'raised' ? '' : 'must be "flat" or "raised"')
      : 'unknown field')
    const c = t.colors ?? {}
    if (HEX_RE.test(c.text ?? '') && HEX_RE.test(c.bg ?? '')) {
      const ratio = contrast(c.text, c.bg)
      if (ratio < 4.5) warn(at, `the text reads at ${ratio.toFixed(1)}:1 on the background, under the 4.5:1 WCAG asks for`)
    }
  })
  return newer
}

// The WCAG contrast ratio of two opaque hex colors.
function contrast(a, b) {
  const lum = (hex) => {
    let h = hex.slice(1)
    if (h.length <= 4) h = [...h].map((x) => x + x).join('')
    const ch = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2]
  }
  const x = lum(a)
  const y = lum(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

// Every comment line that opens with @ must name a known annotation (a query or
// command extension) or a known marker (a grid extension). Prose comments are
// fine; a misspelt annotation is not.
function checkHeaders(file, kind, where) {
  const text = readFileSync(file, 'utf8')
  const lines = text.split('\n')
  if (kind === 'query' || kind === 'command') {
    const opener = kind === 'command' ? /^\s*#+\s*@([A-Za-z][\w-]*)/ : /^\s*(?:--+|\/\*+|\*+)\s*@([A-Za-z][\w-]*)/
    lines.forEach((l, i) => {
      const m = opener.exec(l)
      if (m && !ANNOTATIONS.has(m[1].toLowerCase())) fail(where, `line ${i + 1}: unknown annotation @${m[1]}`)
      else if (m && SCRIPT_ONLY.has(m[1].toLowerCase())) fail(where, `line ${i + 1}: ${SCRIPT_ONLY.get(m[1].toLowerCase())}`)
      else if (m && m[1].toLowerCase() === 'args' && kind !== 'command') fail(where, `line ${i + 1}: @args is a command extension's: it hands the caller's arguments to the program`)
      else if (m && m[1].toLowerCase() === 'args' && l.slice(m.index + m[0].length).trim() !== '') fail(where, `line ${i + 1}: @args takes no value: the arguments are the caller's`)
    })
    if (kind === 'query' && !/^\s*--+\s*@description\b/im.test(text) && !/^\s*--+\s*@desc\b/im.test(text)) fail(where, 'a query extension starts with a -- @description line')
    if (kind === 'command' && !/^\s*#+\s*@description\b/im.test(text) && !/^\s*#+\s*@desc\b/im.test(text)) fail(where, 'a command extension starts with a # @description line')
    if (kind === 'command' && /\{password\}/.test(text.split('\n').filter((l) => !/^\s*#+\s*@env\b/.test(l)).join('\n'))) fail(where, '{password} may stand on a # @env line and nowhere else')
  } else {
    // A grid extension's leading // comments, up to the first code line.
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i]
      if (l.trim() === '') continue
      if (!/^\s*\/\//.test(l)) break
      const m = /^\s*\/\/\s*@([A-Za-z][\w-]*)/.exec(l)
      if (m && (kind === 'grid' || kind === 'refactor' || kind === 'model') && !GRID_MARKERS.has(m[1])) fail(where, `line ${i + 1}: unknown marker // @${m[1]}`)
    }
    if ((kind === 'grid' || kind === 'refactor' || kind === 'model') && !/^\s*\/\/\s*@description\b/m.test(text)) fail(where, `a ${kind} extension carries a // @description marker`)
  }
}

// ----- the whole marketplace ------------------------------------------------------

// The categories are the DIRECTORIES under extensions/ (tools/ and locks/
// aside): nothing is listed anywhere, a new category is a new directory in
// the pull request that adds its first extension, and the review is what
// keeps the set sensible. What the validator checks is only that a name
// READS as a category (rule 4): a word or words of letters, digits and
// underscores separated by single spaces, at most 40 characters, so a
// directory can be shown as it is; that no two directories differ only in
// case, spacing or underscores (Backup / backup / Back up would be one
// rubric split three ways); and that every category holds an extension.
const CATEGORY_RE = /^[A-Za-z][A-Za-z0-9_]*(?: [A-Za-z0-9_]+)*$/
const categoryKey = (name) => name.toLowerCase().replace(/[\s_-]+/g, '')
const CATEGORIES = listDirs(ROOT).filter((d) => d !== 'tools' && d !== 'locks')
{
  const byKey = new Map()
  for (const c of CATEGORIES) {
    if (!CATEGORY_RE.test(c) || c.length > 40) fail(c, 'is not a category name: letters, digits and underscores in words separated by single spaces, at most 40 characters') // rule 4
    const k = categoryKey(c)
    if (byKey.has(k)) fail(c, `differs from the category "${byKey.get(k)}" only in case, spacing or underscores`) // rule 4
    else byKey.set(k, c)
  }
}

// rule 4b: every category belongs to exactly one audience group
// (groups.json), so the panel can offer "who is it for" as a filter; a new
// category adds itself to a group in the same pull request.
const GROUPS = (() => {
  const file = join(ROOT, 'groups.json')
  if (!existsSync(file)) {
    fail('groups.json', 'is missing: every category belongs to a group') // rule 4b
    return []
  }
  let doc
  try {
    doc = JSON.parse(readFileSync(file, 'utf8'))
  } catch (err) {
    fail('groups.json', `is not JSON: ${err.message}`) // rule 4b
    return []
  }
  const groups = Array.isArray(doc?.groups) ? doc.groups : []
  if (!groups.length) fail('groups.json', 'must hold a non-empty "groups" list') // rule 4b
  const owner = new Map()
  const names = new Set()
  for (const g of groups) {
    if (typeof g?.name !== 'string' || !g.name.trim() || g.name.length > 40) fail('groups.json', 'a group needs a name of at most 40 characters') // rule 4b
    else if (names.has(g.name)) fail('groups.json', `the group "${g.name}" is listed twice`) // rule 4b
    else names.add(g.name)
    if (g.description !== undefined && (typeof g.description !== 'string' || g.description.length > 140)) fail('groups.json', `the group "${g.name}": a description is one sentence of at most 140 characters`) // rule 4b
    if (!Array.isArray(g.categories) || !g.categories.length) fail('groups.json', `the group "${g.name}" lists no category`) // rule 4b
    for (const c of g.categories ?? []) {
      if (!CATEGORIES.includes(c)) fail('groups.json', `the group "${g.name}" lists "${c}", which is not a category directory`) // rule 4b
      else if (owner.has(c)) fail('groups.json', `"${c}" is in both "${owner.get(c)}" and "${g.name}"`) // rule 4b
      else owner.set(c, g.name)
    }
  }
  for (const c of CATEGORIES) if (!owner.has(c)) fail(c, 'belongs to no group in groups.json') // rule 4b
  return groups.map((g) => ({ name: g.name, ...(g.description ? { description: g.description } : {}), categories: g.categories ?? [] }))
})()

const entries = []
const seen = new Map()
for (const category of CATEGORIES) {
  const ids = listDirs(join(ROOT, category))
  if (ids.length === 0) fail(category, 'is a category directory with no extension in it') // rule 4
  for (const id of ids) {
    const e = collect(category, id)
    if (!e) continue
    if (seen.has(e.id)) fail(e.path, `id "${e.id}" is also ${seen.get(e.id)}`) // rule 2
    seen.set(e.id, e.path)
    entries.push(e)
  }
}
entries.sort((a, b) => a.id.localeCompare(b.id))
const byId = new Map(entries.map((e) => [e.id, e]))

// rule 5b: a pack's members exist and are not packs themselves
for (const e of entries) {
  if (e.kind !== 'pack') continue
  for (const id of e.members ?? []) {
    const t = byId.get(id)
    if (!t) fail(e.path, `member ${id} is not an extension of this repository`)
    else if (t.kind === 'pack') fail(e.path, `member ${id} is a pack; a pack lists extensions`)
    else if (id === e.id) fail(e.path, 'a pack lists itself')
  }
}

// A pack's areas are its members' (a member missing was said above).
for (const e of entries) if (e.kind === 'pack') e.areas = membersAreas((e.members ?? []).map((id) => byId.get(id)?.areas ?? []))

// rule 5: dependencies exist, are not command extensions, form no cycle
for (const e of entries) {
  const deps = e.m.dependencies ?? []
  for (const d of deps) {
    const t = byId.get(d)
    if (!t) fail(e.path, `dependency "${d}" is not a catalog id`)
    else if (t.kind === 'command') fail(e.path, `dependency "${d}" is a command extension, which is never a dependency`)
    if (d === e.id) fail(e.path, 'depends on itself')
  }
  if (e.kind === 'command' && deps.length) fail(e.path, 'a command extension has no dependencies')
}
{
  const state = new Map()
  const visit = (id, trail) => {
    if (state.get(id) === 2) return
    if (state.get(id) === 1) {
      fail(trail[0], `dependency cycle: ${[...trail, id].join(' -> ')}`)
      return
    }
    state.set(id, 1)
    for (const d of byId.get(id)?.m.dependencies ?? []) if (byId.has(d)) visit(d, [...trail, id])
    state.set(id, 2)
  }
  for (const e of entries) visit(e.id, [])
}

function currentCommit() {
  const pinned = opt('--commit')
  if (pinned) return pinned
  try {
    return execSync('git rev-parse HEAD', { cwd: REPO, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
  } catch {
    return ''
  }
}
const commit = currentCommit()

// A lock is everything the app needs to INSTALL or show the details of
// one extension, generated from its manifest and its files: the hashed
// file list, the dependencies, the permissions, the discussion, the author,
// the license, and the commit the files are served from. Bytes are
// canonical (stable key order, two-space indent, trailing newline) so the
// same content always hashes the same.
const lockCache = new Map()
function lockOf(e) {
  if (lockCache.has(e.id)) return lockCache.get(e.id)
  const lock = {
    format: FORMAT,
    id: e.id,
    kind: e.kind,
    version: e.m.version,
    plumesql: e.m.plumesql,
    commit,
    path: e.path,
    files: e.files,
    dependencies: e.m.dependencies ?? [],
    externals: e.m.externals ?? [],
    // The demo rides the lock: the detail view shows it, the install does
    // not fetch it (media/ is the README's, served through the cache).
    ...(e.m.demo ? { demo: e.m.demo } : {}),
    // Where a grid extension applies right after its first install (rule 8g).
    ...(e.m.scope ? { scope: { for: e.m.scope.for ?? [], query: e.m.scope.query ?? [] } } : {}),
    permissions: { fork: e.m.permissions?.fork ?? true },
    discussion: e.m.discussion,
    author: e.m.author,
    license: e.m.license
  }
  const text = JSON.stringify(lock, null, 2) + '\n'
  const out = { text, sha: sha256(Buffer.from(text)) }
  lockCache.set(e.id, out)
  return out
}

// The catalog's comment header (JSONC) goes before parsing: whole lines
// opening with // and nothing else, which is all the generator writes.
function stripComments(text) {
  return text
    .split('\n')
    .filter((l) => !/^\s*\/\//.test(l))
    .join('\n')
}

// The PUBLISHED catalog, for rules 2 (retired ids) and 6 (version bumps):
// the `catalog` branch's catalog.json (the publish workflow writes it at the
// branch root), else a locally generated extensions/catalog.json. Absent on
// a fresh repository.
function previousCatalog() {
  const base = opt('--base')
  const refs = base ? [base] : ['origin/catalog']
  for (const ref of refs) {
    for (const path of ['catalog.json', 'extensions/catalog.json']) {
      try {
        const out = execSync(`git show ${ref}:${path}`, { cwd: REPO, stdio: ['ignore', 'pipe', 'ignore'] }).toString()
        return JSON.parse(stripComments(out))
      } catch {
        // try the next spelling or ref
      }
    }
  }
  const local = join(ROOT, 'catalog.json')
  if (existsSync(local)) {
    try {
      return JSON.parse(stripComments(readFileSync(local, 'utf8')))
    } catch {
      // unreadable: no previous
    }
  }
  return null
}
// The PUBLISHED lock of one extension, from the same place as the catalog:
// what rule 6 compares the files with. The lock names the commit it was
// built at, so its own hash changes on every push; the files' hashes are
// what says whether the extension changed.
function previousLock(id) {
  const base = opt('--base')
  for (const ref of base ? [base] : ['origin/catalog']) {
    for (const path of [`locks/${id}.json`, `extensions/locks/${id}.json`]) {
      try {
        return JSON.parse(execSync(`git show ${ref}:${path}`, { cwd: REPO, stdio: ['ignore', 'pipe', 'ignore'] }).toString())
      } catch {
        // try the next spelling or ref
      }
    }
  }
  try {
    return JSON.parse(readFileSync(join(ROOT, 'locks', `${id}.json`), 'utf8'))
  } catch {
    return null
  }
}
const filesSig = (files) => JSON.stringify((files ?? []).map((f) => [f.path, f.sha256]))

const prev = previousCatalog()
const retired = new Set(prev?.retired ?? [])
if (prev) {
  const prevById = new Map(prev.extensions.map((x) => [x.id, x]))
  for (const e of entries) {
    if (retired.has(e.id)) fail(e.path, `id "${e.id}" is retired and cannot come back`) // rule 2
    const p = prevById.get(e.id)
    if (!p) continue
    // The installed files' hashes against the published lock's: the lock's
    // own hash also carries the commit, which every push moves.
    const pl = previousLock(e.id)
    const changed = pl ? filesSig(pl.files) !== filesSig(e.files) : p.lockSha256 !== lockOf(e).sha
    const cmp = compareSemver(e.m.version, p.version)
    if (cmp < 0) fail(e.path, `version ${e.m.version} is lower than the published ${p.version}`) // rule 6
    if (changed && cmp === 0) fail(e.path, `files changed but version ${e.m.version} did not`) // rule 6
    if (!changed && cmp > 0) warn(e.path, `version bumped to ${e.m.version} with no file change`)
  }
  for (const p of prev.extensions) if (!byId.has(p.id)) retired.add(p.id) // a removed extension retires its id
}

function compareSemver(a, b) {
  const pa = a.split('.').map(Number)
  const pb = b.split('.').map(Number)
  for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pa[i] - pb[i]
  return 0
}

// rule 8: the discussion thread exists and its title is the id (needs a token)
async function checkDiscussions() {
  const token = process.env.GITHUB_TOKEN
  const repo = process.env.GITHUB_REPOSITORY ?? 'hercstack/plumesql'
  if (!token) {
    warn('discussions', 'GITHUB_TOKEN is not set: the threads were not checked')
    return
  }
  const [owner, name] = repo.split('/')
  for (const e of entries) {
    const n = e.m.discussion
    if (!Number.isInteger(n) || n <= 0) continue
    const q = `query($owner:String!,$name:String!,$n:Int!){repository(owner:$owner,name:$name){discussion(number:$n){title category{name}}}}`
    let res
    try {
      res = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: { authorization: `bearer ${token}`, 'content-type': 'application/json' },
        body: JSON.stringify({ query: q, variables: { owner, name, n } })
      }).then((r) => r.json())
    } catch (err) {
      warn(e.path, `discussion #${n} could not be checked: ${err.message}`)
      continue
    }
    const d = res?.data?.repository?.discussion
    if (!d) fail(e.path, `discussion #${n} does not exist`)
    else {
      if (d.title !== e.id) fail(e.path, `discussion #${n} is titled "${d.title}", not "${e.id}"`)
      if (d.category?.name !== 'Extensions') fail(e.path, `discussion #${n} is in category "${d.category?.name}", not "Extensions"`)
    }
  }
}
await checkDiscussions()

// ----- the index: the catalog and one lock per extension ----------------------------

const catalog = {
  format: FORMAT,
  commit,
  generatedAt: new Date().toISOString(),
  // The category directories, sorted as the panel lists them.
  categories: [...CATEGORIES].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' })),
  // The audience groups (groups.json), in their order, each with its
  // categories: the panel's "for whom" filter. A reader that does not know
  // the field ignores it.
  groups: GROUPS,
  retired: [...retired].sort(),
  extensions: entries.map((e) => ({
    id: e.id,
    kind: e.kind,
    version: e.m.version,
    plumesql: e.m.plumesql,
    name: e.m.name,
    description: e.m.description,
    categories: e.m.categories,
    tags: e.m.tags ?? [],
    requires: { pgExtensions: e.m.requires?.pgExtensions ?? [], ...(e.m.requires?.pgVersion ? { pgVersion: e.m.requires.pgVersion } : {}) },
    path: e.path,
    featured: e.m.featured === true,
    ...(e.kind === 'pack' ? { members: e.members ?? [] } : {}),
    // The places of the window it changes (areas.mjs), the row's chips;
    // always written, empty for a library, so an absent field means a
    // catalog older than it. A reader leaves out an area it does not know.
    areas: e.areas,
    // The app-side signals that recommend it (rule 8e), the logo and the
    // author's name ride the catalog: the row shows them without a lock
    // in hand.
    ...((e.m.recommend ?? []).length ? { recommend: e.m.recommend } : {}),
    // The types it reads (rule 8h): a result column of one offers the
    // extension's page while it is not installed.
    ...((e.m.types ?? []).length ? { types: e.m.types } : {}),
    // The statement signals that offer its install in the lightbulb
    // (rule 8i).
    ...((e.m.suggest ?? []).length ? { suggest: e.m.suggest } : {}),
    ...(e.m.icon ? { icon: e.m.icon } : {}),
    author: e.m.author.name,
    // The hosts the external libraries load from, so the row can say
    // "needs the network" and the app can offer the allowlist.
    ...((e.m.externals ?? []).length ? { hosts: [...new Set((e.m.externals ?? []).map((x) => new URL(x).host.toLowerCase()))] } : {}),
    lockSha256: lockOf(e).sha
  }))
}

if (write && problems.length === 0) {
  const locksDir = join(OUT, 'locks')
  mkdirSync(locksDir, { recursive: true })
  // Stale locks of retired extensions go, so the index never serves one.
  for (const f of readdirSync(locksDir)) if (f.endsWith('.json') && !byId.has(f.slice(0, -5))) rmSync(join(locksDir, f))
  for (const e of entries) writeFileSync(join(locksDir, e.id + '.json'), lockOf(e).text)
  // JSON with a comment header (JSONC): the first lines say what wrote the
  // file and from what, so nobody edits it by hand. PlumeSQL strips the
  // comments before parsing; the locks stay plain JSON, since their bytes
  // are what the catalog hashes.
  const header = [
    '// The PlumeSQL Extensions Marketplace catalog: the search index of every extension.',
    '// GENERATED by `node extensions/tools/catalog.mjs --write` from the manifests under',
    '// extensions/ and published by the publish workflow to the `catalog` branch after',
    '// every push to main. Never edit by hand; edit a manifest and run the tool.',
    `// Built from commit ${commit || '(uncommitted checkout)'} at ${catalog.generatedAt}.`
  ].join('\n')
  writeFileSync(join(OUT, 'catalog.json'), header + '\n' + JSON.stringify(catalog, null, 2) + '\n')
  console.log(`wrote ${relative(REPO, join(OUT, 'catalog.json'))} and ${entries.length} lock${entries.length === 1 ? '' : 's'}, commit ${commit || '(none)'}`)
}

for (const w of warnings) console.warn('warning: ' + w)
if (problems.length) {
  for (const p of problems) console.error('error: ' + p)
  console.error(`${problems.length} problem${problems.length === 1 ? '' : 's'}`)
  process.exit(1)
}
console.log(`${entries.length} extension${entries.length === 1 ? '' : 's'} valid`)
