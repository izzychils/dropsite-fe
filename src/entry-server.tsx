import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App'
import { canonicalUrl, notFoundPage, pages, type PageInfo } from './lib/pages'
import { site } from './lib/site'

export { notFoundPage, pages, site }

/** Used only at build time, by scripts/prerender.mjs. */
export function renderBody(page: PageInfo) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={page.path}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function renderHead(page: PageInfo) {
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  const image = `${site.url}/logo.jpeg`
  const basics = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
  ]
  if (page === notFoundPage) {
    return [...basics, '<meta name="robots" content="noindex" />'].join('\n    ')
  }

  const url = canonicalUrl(page)
  const organization = {
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.name,
    url: `${site.url}/`,
    logo: image,
    email: site.email,
    description: site.description,
    address: { '@type': 'PostalAddress', addressRegion: 'Rivers State', addressCountry: 'NG' },
  }
  const website = {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: `${site.url}/`,
    name: site.name,
    publisher: { '@id': organization['@id'] },
    inLanguage: 'en',
  }
  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [organization, website],
  }).replace(/</g, '\\u003c')

  return [
    ...basics,
    `<link rel="canonical" href="${url}" />`,
    '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />',
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${site.name}" />`,
    '<meta property="og:locale" content="en_NG" />',
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:alt" content="${site.name}" />`,
    '<meta name="twitter:card" content="summary" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${structuredData}</script>`,
  ].join('\n    ')
}
