import { site } from './site'

export interface PageInfo {
  path: string
  title: string
  description: string
}

/**
 * Every public page. The build writes one HTML file per entry, each with its
 * own title, description and canonical address, and lists them in the sitemap.
 */
export const pages: PageInfo[] = [
  {
    path: '/',
    title: 'dropsite: AI website builder',
    description:
      'Describe the website you need in plain words. dropsite is an AI website builder that is not yet open to the public. See what is planned and request a demo.',
  },
  {
    path: '/about',
    title: 'About dropsite',
    description:
      'What dropsite is, who it is for and how the AI website builder is designed to work.',
  },
  {
    path: '/products',
    title: 'Products | dropsite',
    description:
      'What you can use on dropsite today, and the builder features that are planned but not yet available.',
  },
  {
    path: '/contact',
    title: 'Contact | dropsite',
    description: `How to reach dropsite for product help, sales, privacy and legal questions. Write to ${site.email}.`,
  },
  {
    path: '/verify',
    title: 'Company Verification | dropsite',
    description:
      'Official company information for dropsite: name, website, business email, location, products and current development stage.',
  },
  {
    path: '/request-demo',
    title: 'Request a Demo | dropsite',
    description: 'Tell us about the website you want to build and ask for a dropsite demo.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | dropsite',
    description: 'What information the dropsite website handles today, and what it does not collect.',
  },
  {
    path: '/terms-of-use',
    title: 'Terms of Use | dropsite',
    description: 'The rules for using the dropsite website and, once it opens, the builder.',
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions | dropsite',
    description: 'The planned commercial terms for dropsite plans, billing and cancellation.',
  },
]

export const notFoundPage: PageInfo = {
  path: '/404',
  title: 'Page not found | dropsite',
  description: 'This page does not exist.',
}

const normalise = (pathname: string) => pathname.replace(/\/+$/, '') || '/'

export const findPage = (pathname: string) =>
  pages.find((page) => page.path === normalise(pathname))

export const canonicalUrl = (page: PageInfo) => site.url + page.path
