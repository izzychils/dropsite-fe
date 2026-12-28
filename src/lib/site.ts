/**
 * Single source of truth for the dropsite name, address and contact details.
 * Pages, metadata and structured data all read from here.
 */
export const site = {
  name: 'dropsite',
  domain: 'dropsite.shop',
  url: 'https://www.dropsite.shop',
  description:
    'dropsite is an AI website builder: describe the site you need in plain words, and it is designed to produce the pages, layout and copy for you to edit.',
  email: 'hello@dropsite.shop',
  location: 'Rivers State, Nigeria',
  stage: 'Website live. Builder not yet open to the public.',
  /** Official company registration number. Shown on /verify once filled in. */
  registrationNumber: '',
  lastUpdated: '28 December 2026',
}

/** A mailto link to the one public address, with a subject that sorts it. */
export function mailTo(subject: string, body?: string) {
  const query = [`subject=${encodeURIComponent(subject)}`]
  if (body) query.push(`body=${encodeURIComponent(body)}`)
  return `mailto:${site.email}?${query.join('&')}`
}
