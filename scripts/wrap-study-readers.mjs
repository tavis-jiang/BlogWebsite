import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import { pairStudySolutions } from './pair-study-solutions.mjs'

// The rendered Study board already uses BaseLayout. Borrow its exact site shell
// after Astro builds so static .html paths and relative reader URLs stay intact.
export function wrapStudyReader(shell, source, pathname, versions = {}) {
  const head = source.match(/<head>([\s\S]*?)<\/head>/i)?.[1]
  const body = source.match(/<body(?:\s[^>]*)?>([\s\S]*?)<\/body>/i)?.[1]
  const title = head?.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim().replace(/\s+/g, ' ')
  if (!head || !body || !title || !/<article(?:\s|>)/i.test(body)) {
    throw new Error('Expected a study article at ' + pathname)
  }

  const readerHead = [...head.matchAll(/<link\b[^>]*>|<style\b[^>]*>[\s\S]*?<\/style>|<script\b[^>]*>[\s\S]*?<\/script>/gi)]
    .map(match => match[0])
    .filter(tag => !/<link\b[^>]*rel=["']canonical["']/i.test(tag))
    .map(tag => {
      if (/<style\b/i.test(tag) && tag.includes('.math.display')) {
        // Legacy answer pages supplied small, document-global MathML rules.
        // reader-theme.css now supplies equivalent rules inside .study-reader.
        return ''
      }
      return tag
        .replace(/href="(?:\.\.\/|\.\/)?site\.css(?:\?[^"]*)?"/, 'href="/finals-study/reader-theme.css' + (versions.reader || '') + '"')
        .replace('href="assets/dsp01.css"', 'href="assets/dsp01.css' + (versions.dsp || '') + '"')
    })
    .join('')
  if (!readerHead.includes('/finals-study/reader-theme.css')) {
    throw new Error('Missing recognized study stylesheet at ' + pathname)
  }

  const fullTitle = title + ' • Tavis&#39;s Island'
  const attr = str => str.replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const canonical = new URL(pathname, 'https://tavisj.top').href
  const main = /<main\b[^>]*class="[^"]*\bboard-shell\b[^"]*"[^>]*>[\s\S]*?<\/main>/
  if (!main.test(shell)) throw new Error('Board shell no longer contains the expected slot')

  const articleGradient = 'hsl(var(--primary) / var(--un-text-opacity))'
  const wrapped = shell
    .replace(/<div\b[^>]*\bid="highlight-gradient"[^>]*>/, tag =>
      tag.replace(/style="[^"]*"/, 'style="background-image:linear-gradient(' + articleGradient +
        ',transparent); --highlightColor: ' + articleGradient + ';"'))
    .replace(main, () => '<div class="study-reader" lang="zh-CN" data-study-theme="tavis-shared">' + body + '</div>')
    .replace(/<script\b[^>]*src="\/finals-study\/board\.js"[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<title>[\s\S]*?<\/title>/i, () => '<title>' + fullTitle + '</title>')
    .replace(/(<meta\b[^>]*(?:property|name)="(?:og|twitter):title"[^>]*content=")[^"]*"/gi,
      (_, prefix) => prefix + attr(fullTitle) + '"')
    .replace(/(<meta\b[^>]*property="og:url"[^>]*content=")[^"]*"/gi,
      (_, prefix) => prefix + canonical + '"')
    .replace(/(<link\b[^>]*rel="canonical"[^>]*href=")[^"]*"/i, (_, prefix) => prefix + canonical + '"')
    .replace('</head>', () => readerHead + '</head>')

  if (!wrapped.includes(body) || !wrapped.includes('<header-component') ||
      (body.match(/\bid="[^"]+"/g) || []).some(id => !wrapped.includes(id))) {
    throw new Error('Reader content or shared shell did not survive: ' + pathname)
  }
  return wrapped
}

function* htmlFiles(root) {
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    const path = join(root, entry.name)
    if (entry.isDirectory()) yield* htmlFiles(path)
    else if (entry.isFile() && entry.name.endsWith('.html')) yield path
  }
}

export function wrapStudyDirectory(dist = 'dist') {
  const root = join(dist, 'finals-study')
  const shell = readFileSync(join(root, 'index.html'), 'utf8')
  pairStudySolutions(root)
  const v = file => '?v=' + createHash('sha256').update(readFileSync(join(root, file))).digest('hex').slice(0, 12)
  const versions = { reader: v('reader-theme.css'), dsp: v('dsp-chapter/assets/dsp01.css') }
  const touched = new Set()
  for (const file of htmlFiles(root)) {
    const source = readFileSync(file, 'utf8')
    if (!/<link\b[^>]*href="(?:\.\.\/|\.\/)?site\.css(?:\?[^"]*)?"/i.test(source)) continue
    // Includes historical answers, but leaves forwards and the board unchanged.
    const path = relative(dist, file).split(sep).join('/').replace(/\/index\.html$/, '/')
    writeFileSync(file, wrapStudyReader(shell, source, '/' + path, versions))
    touched.add(path)
  }
  for (const path of ['finals-study/microwave.html', 'finals-study/microwave-practice.html',
    'finals-study/dsp-chapter/', 'finals-study/dsp-first.html', 'finals-study/hdl.html']) {
    if (!touched.has(path)) throw new Error('Expected study reader was not themed: ' + path)
  }
  console.log('Shared study theme applied without rewriting content: ' + touched.size + ' pages.')
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) wrapStudyDirectory()
