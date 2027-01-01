import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { render, staticPaths } from '../.prerender/entry-server.js'
const template = await readFile('dist/index.html', 'utf8')
const escape = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
if (!template.includes('<!--app-html-->'))
  throw new Error('Missing prerender mount marker')
for (const path of [...staticPaths, '/404']) {
  const { html, title, description } = render(path)
  const page = template
    .replace('<!--app-html-->', () => html)
    .replace(
      /<title>.*?<\/title>/,
      () => '<title>' + escape(title) + '</title>'
    )
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?\s*>/,
      () => '<meta name="description" content="' + escape(description) + '">'
    )
  const file =
    path === '/'
      ? 'dist/index.html'
      : path === '/404'
        ? 'dist/404.html'
        : join('dist', path.slice(1), 'index.html')
  await mkdir(join(file, '..'), { recursive: true })
  await writeFile(file, page)
}
console.log('Generated ' + (staticPaths.length + 1) + ' static HTML documents.')
