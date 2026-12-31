// The specifications of this folder as pages of the documentation. They stay the files they are
// (docs/ACTIONSPEC.md, which GitHub and CONTRIBUTING.md read), and are pages under reference/ for
// the two readers of the documentation, the site (hercstack/plume-website) and the app's book
// (book.mjs). Nothing is written: a page is made as it is read.
import { posix } from 'node:path'

const GITHUB = 'https://github.com/hercstack/plumesql/blob/main/'

// file in docs/ -> the page's path
export const SPEC_PAGES = {
  'ACTIONSPEC.md': 'reference/annotations.md',
  'GRIDJSSPEC.md': 'reference/grid-extensions.md',
  'EXTENSIONPOINTS.md': 'reference/extension-points.md',
  'THEMES.md': 'reference/themes.md',
  'CONNECTIONFILES.md': 'reference/connection-files.md'
}

// `<word>` outside code goes into a code span, so that nothing reads it as a tag.
function escapeAngles(md) {
  const out = []
  let fenced = false
  // The backtick run that opened the code span we are in, if any. A span
  // may wrap onto the next line of its paragraph, so it carries over until
  // a blank line.
  let span = ''
  for (const line of md.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) { fenced = !fenced; span = ''; out.push(line); continue }
    if (fenced) { out.push(line); continue }
    if (!line.trim()) span = ''
    // A wrapped span's next line that opens with a tag would start an HTML
    // block, so it goes back onto the line before.
    const rejoin = span && /^\s*</.test(line)
    const parts = line.split(/(`+)/)
    for (let i = 0; i < parts.length; i++) {
      if (i % 2) {
        if (!span) span = parts[i]
        else if (parts[i] === span) span = ''
      } else if (!span) {
        parts[i] = parts[i]
          .replace(/<([A-Za-z][\w.-]*)>/g, '`<$1>`')
          .replace(/\{\{/g, '{ {')
      }
    }
    if (rejoin) out[out.length - 1] += ' ' + parts.join('').trim()
    else out.push(parts.join(''))
  }
  return out.join('\n')
}

// A link to another specification leads to its page, another relative one to GitHub.
function rewriteLinks(md) {
  return md.replace(/\]\(([^)#\s]+)(#[^)]*)?\)/g, (m, target, hash) => {
    if (/^[a-z]+:/i.test(target)) return m
    const file = target.replace(/^\.\//, '').replace(/^docs\//, '')
    const page = SPEC_PAGES[file]
    return page ? `](/${page.replace(/\.md$/, '')}${hash || ''})` : `](${GITHUB}${posix.normalize('docs/' + target)}${hash || ''})`
  })
}

// specPage is a specification's text as its page's Markdown.
export const specPage = (md) => rewriteLinks(escapeAngles(md))
