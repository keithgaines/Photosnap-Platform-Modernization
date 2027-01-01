import { readdir, readFile, stat } from 'node:fs/promises'
import { join } from 'node:path'
import assert from 'node:assert/strict'
const root = 'dist'
async function walk(dir) {
  const found = []
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name)
    if (e.isDirectory()) found.push(...(await walk(p)))
    else found.push(p)
  }
  return found
}
const paths = await walk(root)
const docs = paths.filter((p) => p.endsWith('.html'))
assert.equal(
  docs.length,
  24,
  'Expected home, collection, features, pricing, saved, studio, all 17 essays, and 404'
)
for (const file of docs) {
  const html = await readFile(file, 'utf8')
  assert.match(
    html,
    /<main id="main-content">/,
    file + ' must contain server-rendered content'
  )
  assert.match(html, /<h1[ >]/, file + ' missing heading')
  assert.match(
    html,
    /<script type="module"[^>]+src="\/assets\//,
    file + ' missing client bundle'
  )
  for (const [, url] of html.matchAll(
    /(?:href|src)="(\/[^"#?]*)(?:\?[^"]*)?"/g
  )) {
    if (url === '/') continue
    const path = join(root, url.slice(1))
    const exists = await stat(path).then(
      (s) => s.isFile() || s.isDirectory(),
      () => false
    )
    assert(exists, file + ' refers to missing ' + url)
  }
}
for (const p of paths.filter((p) => p.endsWith('.js')))
  assert((await stat(p)).size > 100, p + ' invalid JavaScript')
console.log(
  'Validated ' +
    docs.length +
    ' HTML files and all referenced local links/assets.'
)
