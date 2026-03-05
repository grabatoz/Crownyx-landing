import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const SCROLL_KEY = 'catalogue_list_scroll'

const ScrollToTop = () => {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  const prevPathnameRef = useRef(pathname)

  useEffect(() => {
    const isCatalogueDetail = /^\/catalogue\/[^/]+$/.test(pathname)
    const isListPage = pathname === '/' || pathname === '/catalogue'
    const prevIsListPage = prevPathnameRef.current === '/' || prevPathnameRef.current === '/catalogue'

    // Coming back to list page via Back button: restore scroll position
    if (navigationType === 'POP' && isListPage) {
      const saved = sessionStorage.getItem(SCROLL_KEY)
      if (saved) {
        const scrollY = parseInt(saved, 10)
        sessionStorage.removeItem(SCROLL_KEY)
        requestAnimationFrame(() => {
          window.scrollTo({ top: scrollY, left: 0, behavior: 'instant' })
        })
      }
      prevPathnameRef.current = pathname
      return
    }

    // Navigating forward to a new page: scroll to top
    if (navigationType === 'PUSH' || navigationType === 'REPLACE') {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      })
    }

    prevPathnameRef.current = pathname
  }, [pathname, navigationType])

  return null
}

/** Call before navigating to catalogue detail to save scroll for Back button restoration */
export const saveCatalogueListScroll = () => {
  sessionStorage.setItem(SCROLL_KEY, String(window.scrollY))
}

export default ScrollToTop
