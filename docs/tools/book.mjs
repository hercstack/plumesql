// The documentation of this folder as ONE FILE, the book the app's Documentation tab downloads.
//
//   node docs/tools/book.mjs                       docs/docs.json, committed on a version branch:
//                                                  the app's builds of that version read it there
//                                                  until the version is released
//   node docs/tools/book.mjs --commit <sha> --out <dir>
//                                                  the publish workflow: <dir>/docs.json, for the
//                                                  `catalog` branch, where the app reads it
//
// Beside it, pages/<name>.json is each page alone with the pictures it shows: what the app reads when
// a page is wanted and the whole book is not on disk.
//
// It holds every page's Markdown, the contents, and the pictures' names with their SHA-256. The
// pictures stay in docs/media: the app reads one, of the commit named here, when a page shows it.
//
// What changes on the way, for a reader that is not the site: the front matter goes; a page's name
// is its path with dots (guide/editor is guide.editor); a heading carries its place as the site's
// address names it; a tip, an info or a warning is GitHub's alert; a video is a link to it. A link
// to a page, a place or a picture that is not there fails the script, and nothing is written, so
// this is also the documentation's check (validate.yml).
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join, posix, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SPEC_PAGES, specPage } from './specs.mjs'

const docs = fileURLToPath(new URL('..', import.meta.url))
const opt = (n) => (process.argv.includes(n) ? process.argv[process.argv.indexOf(n) + 1] : undefined)
const out = opt('--out') ? resolve(process.cwd(), opt('--out')) : docs
const json = (name) => JSON.parse(readFileSync(join(docs, name), 'utf8'))
const SECTIONS = ['guide', 'annotations', 'reference']
const problems = []

const walk = (dir) => readdirSync(join(docs, dir), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : e.name.endsWith('.md') ? [`${dir}/${e.name}`] : []))
const specs = Object.fromEntries(Object.entries(SPEC_PAGES).map(([file, page]) => [page, file]))
const files = [...SECTIONS.flatMap(walk), ...Object.keys(specs)].sort()
const source = (path) => (specs[path] ? specPage(readFileSync(join(docs, specs[path]), 'utf8')) : readFileSync(join(docs, path), 'utf8'))
const nameOf = (path) => path.replace(/\.(md|html)$/, '').replaceAll('/', '.')
const names = new Set(files.map(nameOf))

const videos = json('videos.json')

// A heading's id as the site makes it (VitePress's slugify), cut as every book's places are.
const slug = (text) =>
  text.normalize('NFKD').replace(/[\u0300-\u036F]/g, '').replace(/[\u0000-\u001f]/g, '')
    .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, '-').replace(/-{2,}/g, '-').replace(/^-+|-+$/g, '')
    .replace(/^(\d)/, '_$1').toLowerCase()
const place = (id) => id.replace(/[^A-Za-z0-9._-]/g, '-').slice(0, 80)
const plain = (md) => md.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[`*]/g, '').replace(/\\(.)/g, '$1').trim()

// The name of the page a link of `from` leads to, or null when it is not a page's.
function target(from, href) {
  let path = href.startsWith('/') ? href.slice(1) : posix.join(posix.dirname(from), href)
  if (path === '' || path === '.' || path.endsWith('/')) path = path.replace(/^\.?\/?$/, '') + 'index'
  const name = nameOf(path)
  return name === 'index' || names.has(name) ? name : null
}

const media = new Set()
const placesOf = new Map()
const linked = []
function page(path) {
  let src = source(path).replace(/\r\n?/g, '\n')
  src = src.replace(/^---\n[\s\S]*?\n---\n+/, '')
  const at = nameOf(path)
  const ids = new Set()
  placesOf.set(at, ids)
  const links = (line) =>
    line.replace(/(!?)\[((?:`[^`]*`|\\.|[^\]\\`])*)\]\(([^()\s]+)((?:\s+"[^"]*")?)\)|`+[^`]*`+/g, (all, pic, label, href, title) => {
      if (href === undefined) return all
      if (pic) {
        const file = /^\/media\/([\w.-]+)$/.exec(href)?.[1]
        if (!file || !existsSync(join(docs, 'media', file))) problems.push(`${path}: no picture ${href}`)
        else media.add(file)
        return all
      }
      if (/^[a-z][a-z0-9+.-]*:/i.test(href)) {
        // The site's own address of a page of the documentation is that page of the book.
        const own = /^https:\/\/plumesql\.com\/docs\/([^#?]*)(#.*)?$/.exec(href)
        if (!own) return all
        href = '/' + own[1] + (own[2] ?? '')
      }
      const [to, anchor] = href.split('#')
      const name = to === '' ? at : target(path, to)
      if (name === null) {
        problems.push(`${path}: no page ${href}`)
        return all
      }
      const id = anchor ? place(anchor) : ''
      if (id) linked.push({ path, href, name, id })
      return `[${label}](${to === '' ? '' : name + '.html'}${id ? '#' + id : ''}${title})`
    })
  const body = []
  let fence = ''
  let box = false
  for (const raw of src.split('\n')) {
    let line = raw
    const mark = /^\s*(`{3,}|~{3,})/.exec(line)?.[1]
    const put = (l) => body.push(box ? `> ${l}`.trimEnd() : l)
    if (fence) {
      if (mark && mark[0] === fence[0] && mark.length >= fence.length && line.trim() === mark) fence = ''
      put(line)
      continue
    }
    if (mark) {
      fence = mark
      put(line)
      continue
    }
    const open = /^:::\s*([a-z-]+)\s*(.*)$/.exec(line)
    if (open) {
      const kind = { info: 'NOTE', tip: 'TIP', warning: 'WARNING', danger: 'CAUTION' }[open[1]]
      if (!kind || box) problems.push(`${path}: a container not known: ${line}`)
      box = true
      put(`[!${kind}]`)
      if (open[2]) {
        put(`**${links(open[2])}**`)
        put('')
      }
      continue
    }
    if (/^:::\s*$/.test(line)) {
      box = false
      continue
    }
    const video = /^<TourVideo name="([\w-]+)" \/>$/.exec(line.trim())
    if (video) {
      const v = videos[video[1]]
      if (!v) problems.push(`${path}: no video ${video[1]}`)
      else put(`[▶ Watch: ${v.title} (${v.length})](https://youtu.be/${v.id})`)
      continue
    }
    if (/^\s*<[A-Za-z/]/.test(line)) problems.push(`${path}: a tag not known: ${line.trim()}`)
    const head = /^(#{1,6})\s+(.*?)(?:\s*\{#([\w.-]+)\})?\s*$/.exec(line)
    if (head) {
      const base = place(head[3] ?? slug(plain(head[2])))
      let id = base
      for (let n = 1; ids.has(id); n++) id = `${base}-${n}`
      ids.add(id)
      put(`${head[1]} <a id="${id}"></a>${links(head[2])}`)
      continue
    }
    // A table's rule spaced as every book writes it, which the search's excerpts leave out.
    put(/^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(line) && line.includes('|') ? `| ${line.split('|').map((c) => c.trim()).filter(Boolean).join(' | ')} |` : links(line))
  }
  if (fence || box) problems.push(`${path}: a block that never ends`)
  return body.join('\n').trimEnd() + '\n'
}
const pages = new Map(files.map((f) => [nameOf(f), page(f)]))

// The contents (contents.json, the site's sidebars too). The guide's groups stand at the top, then the
// annotations and the reference, each under its own page; Settings' own pages are what its index lists.
const bars = json('contents.json')
const node = (bar, i) => {
  const name = i.link ? target('index.md', i.link) : null
  if (i.link && !name) problems.push(`contents.json: no page ${i.link}`)
  const items = i.link === '/reference/settings/' ? settings : (i.items ?? [])
  const k = items.map((x) => node(bar, x))
  return { t: i.text, h: name ? `${name}.html` : `category:${bar}/${i.text}`, ...(k.length ? { k } : {}) }
}
const settings = [...source('reference/settings/index.md').matchAll(/^### \[(.+)\]\((.+)\)$/gm)].map(([, text, link]) => ({ text, link }))
const groups = (bar) => bars[bar].map((g) => node(bar, g))
const under = (nodes, own) => nodes.flatMap((n) => (n.t === own ? (n.k ?? []) : [n])).filter((n) => n.h !== 'annotations.index.html')
const toc = [
  ...groups('guide'),
  { t: 'Annotations', h: 'annotations.index.html', k: under(groups('annotations'), 'Annotations') },
  { t: 'Reference', h: 'category:reference', k: groups('reference') }
]
// The book's first page: the contents, two levels of them.
const row = (n, depth) => `${'  '.repeat(depth)}- ${n.h.startsWith('category:') ? n.t : `[${n.t}](${n.h})`}`
const first = [
  '# PlumeSQL Documentation', '',
  'How to use everything in PlumeSQL, one page for each part. The same pages are on plumesql.com.', '',
  ...toc.flatMap((n) => [`## ${n.h.startsWith('category:') ? n.t : `[${n.t}](${n.h})`}`, '', ...(n.k ?? []).flatMap((c) => [row(c, 0), ...(c.k ?? []).map((d) => row(d, 1))]), ''])
]
pages.set('index', first.join('\n').trimEnd() + '\n')

for (const l of linked) if (l.name !== 'index' && !placesOf.get(l.name)?.has(l.id)) problems.push(`${l.path}: ${l.href} has no such place`)
const left = [...pages.keys()].filter((n) => n !== 'index' && !JSON.stringify(toc).includes(`"${n}.html"`))
for (const n of left) problems.push(`${n}: not in contents.json`)
for (const f of readdirSync(join(docs, 'media'))) if (/^[^.]/.test(f) && !media.has(f)) problems.push(`media/${f}: no page shows it`)
if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
const sums = Object.fromEntries([...media].sort().map((f) => [f, createHash('sha256').update(readFileSync(join(docs, 'media', f))).digest('hex')]))
mkdirSync(out, { recursive: true })
const commit = opt('--commit') ?? ''
rmSync(join(out, 'pages'), { recursive: true, force: true })
mkdirSync(join(out, 'pages'))
for (const [name, page] of pages) {
  const shown = Object.fromEntries([...page.matchAll(/\]\(\/media\/([\w.-]+)/g)].filter((m) => sums[m[1]]).map((m) => [m[1], sums[m[1]]]))
  writeFileSync(join(out, 'pages', `${name}.json`), JSON.stringify({ format: 1, commit, page, media: shown }) + '\n')
}
writeFileSync(join(out, 'docs.json'), JSON.stringify({ format: 1, commit, toc, pages: Object.fromEntries(pages), media: sums }) + '\n')
console.log(`${pages.size} pages, ${media.size} pictures`)
