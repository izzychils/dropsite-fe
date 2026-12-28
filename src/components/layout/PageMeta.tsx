import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { canonicalUrl, findPage, notFoundPage } from '@/lib/pages'

/**
 * Keeps the title, description and canonical address right when a visitor
 * moves between pages. The first load already has them in the HTML.
 */
export const PageMeta = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = findPage(pathname)
    const { title, description } = page ?? notFoundPage
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    if (page) {
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl(page))
    }
  }, [pathname])

  return null
}
