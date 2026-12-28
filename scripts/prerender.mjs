/**
 * Runs after the two Vite builds. Writes one complete HTML file per public
 * page, a 404 page and the sitemap, so every page can be read without
 * JavaScript. React then takes over the same markup in the browser.
 */
import { readFile, rm, writeFile } from 'node:fs/promises'
import { notFoundPage, pages, renderBody, renderHead, site } from '../dist-ssr/entry-server.js'

const dist = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('index.html', dist), 'utf8')
const HEAD = /<!--page-head-->[\s\S]*?<!--\/page-head-->/
const BODY = '<div id="root"></div>'
if (!HEAD.test(template) || !template.includes(BODY)) {
  throw new Error('index.html is missing the page-head markers or the empty root element')
}

for (const page of [...pages, notFoundPage]) {
  const file = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`
  const html = template
    .replace(HEAD, () => renderHead(page))
    .replace(BODY, () => `<div id="root">${renderBody(page)}</div>`)
  await writeFile(new URL(file, dist), html)
}

const lastmod = new Date(site.lastUpdated + ' UTC').toISOString().slice(0, 10)
const urls = pages
  .map((page) => `  <url>\n    <loc>${site.url}${page.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
  .join('\n')
await writeFile(
  new URL('sitemap.xml', dist),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)

await rm(new URL('../dist-ssr/', import.meta.url), { recursive: true })
console.log(`Prerendered ${pages.length} pages, 404.html and sitemap.xml`)
