import { useState, useEffect, useRef, useLayoutEffect } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../hooks/useLanguage'
import { useBranding } from '../contexts/BrandingContext'
import { useCatalogue } from '../contexts/CatalogueContext'
import { useMenu } from '../contexts/MenuContext'
import logoImage from '../assets/images/crownyx.png'
import { resolveLogoUrl } from '../services/brandingService'
import ChristmasLights from './ChristmasLights'

/** Desktop = md and up (768px) */
function useIsDesktop() {
  const [desktop, setDesktop] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 768)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const handler = (e) => setDesktop(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return desktop
}

const Header = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { t, i18n } = useTranslation()
  const isArabic = i18n.language === 'ar'
  const { currentLanguage, changeLanguage } = useLanguage()
  const branding = useBranding()
  const { catalogues } = useCatalogue()
  const { isMenuOpen: isDrawerOpen, setIsMenuOpen: setIsDrawerOpen } = useMenu()
  /** Keeps drawer anchored LTR/RTL side while open so language toggle does not re-slide the panel */
  const drawerArabicRef = useRef(isArabic)
  if (!isDrawerOpen) {
    drawerArabicRef.current = isArabic
  }
  const drawerArabic = drawerArabicRef.current
  /**
   * Slide transition only while open or while the close animation runs.
   * When fully idle (closed + not exiting), the panel is `invisible` so swapping L/R for EN/AR never paints a "flying" sheet.
   */
  const prevDrawerOpenRef = useRef(isDrawerOpen)
  const [drawerCloseAnimating, setDrawerCloseAnimating] = useState(false)
  useLayoutEffect(() => {
    const wasOpen = prevDrawerOpenRef.current
    if (wasOpen && !isDrawerOpen) {
      setDrawerCloseAnimating(true)
    }
    if (isDrawerOpen) {
      setDrawerCloseAnimating(false)
    }
    prevDrawerOpenRef.current = isDrawerOpen
  }, [isDrawerOpen])

  useEffect(() => {
    if (!drawerCloseAnimating) return
    const t = window.setTimeout(() => setDrawerCloseAnimating(false), 320)
    return () => window.clearTimeout(t)
  }, [drawerCloseAnimating])

  const drawerFullyIdle = !isDrawerOpen && !drawerCloseAnimating
  const drawerTransformTransition =
    isDrawerOpen || drawerCloseAnimating ? 'transition-transform duration-300 ease-out' : 'transition-none'

  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchExpanded, setIsSearchExpanded] = useState(false)
  const [isNavHovered, setIsNavHovered] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const isDesktop = useIsDesktop()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setIsSearchExpanded(false)
    }
  }

  const handleNavClick = (e, targetId) => {
    e.preventDefault()
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const element = document.querySelector(targetId)
        if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    } else {
      const element = document.querySelector(targetId)
      if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setIsDrawerOpen(false)
  }

  const handleContactClick = (e) => {
    e.preventDefault()
    navigate('/contact')
    setIsDrawerOpen(false)
  }

  const menuLinks = [
    { key: 'nav.home', href: '#home', handler: (e) => handleNavClick(e, '#home') },
    { key: 'nav.catalogue', href: '/catalogue', handler: (e) => { e.preventDefault(); navigate('/catalogue'); setIsDrawerOpen(false); } },
    { key: 'nav.products', href: '/products', handler: (e) => { e.preventDefault(); navigate('/products'); setIsDrawerOpen(false); } },
    { key: 'nav.about', href: '/about', handler: (e) => { e.preventDefault(); navigate('/about'); setIsDrawerOpen(false); } },
  ]

  const logoUrl = branding?.logo ? resolveLogoUrl(branding.logo) : logoImage

  // UGREEN-style: transparent at top; on scroll or hover (desktop) show backend color. Mobile: transparent at top, colored on scroll.
  const getHeaderStyle = () => {
    const base = { transition: 'background-color 0.25s ease, background-image 0.25s ease' }
    const showBg = isScrolled || (isDesktop && isNavHovered)
    if (!showBg) {
      return { ...base, backgroundColor: 'transparent', backgroundImage: 'none' }
    }
    if (branding) {
      const style = { ...base, color: branding.navbarIconColor }
      if (branding.navbarBackgroundType === 'solid') {
        style.backgroundColor = branding.navbarBackgroundSolid
      } else if (branding.navbarBackgroundType === 'gradient' && branding.navbarBackgroundGradient) {
        style.backgroundImage = branding.navbarBackgroundGradient
      } else if (branding.navbarBackgroundType === 'image' && branding.navbarBackgroundImage) {
        const bgUrl = resolveLogoUrl(branding.navbarBackgroundImage)
        style.backgroundImage = bgUrl ? `url(${bgUrl})` : undefined
        style.backgroundSize = 'cover'
        style.backgroundPosition = 'center'
      } else {
        style.backgroundColor = branding.navbarBackgroundSolid || '#ffffff'
      }
      return style
    }
    return { ...base, background: 'linear-gradient(to right, #1a1108, #B87333)' }
  }

  const headerStyle = getHeaderStyle()
  const showBg = isScrolled || (isDesktop && isNavHovered)
  const navColorClass = showBg && branding ? 'text-inherit' : 'text-white'
  const drawerSideClass = drawerArabic ? 'right-0' : 'left-0'
  const drawerSlideClosedClass = drawerArabic ? 'translate-x-full' : '-translate-x-full'
  const drawerSlideClass = isDrawerOpen ? 'translate-x-0' : drawerSlideClosedClass

  const toggleDrawer = () => setIsDrawerOpen((open) => !open)

  const drawerPortal =
    typeof document !== 'undefined'
      ? createPortal(
          <>
            <div
              className={`fixed inset-0 z-[60] bg-black/40 ${isDrawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'} transition-opacity duration-300`}
              onClick={() => setIsDrawerOpen(false)}
              aria-hidden="true"
            />

            <div
              className={`fixed top-0 z-[70] h-full w-96 max-w-[90vw] sm:w-[420px] bg-white shadow-xl ${drawerFullyIdle ? 'invisible pointer-events-none' : ''} ${drawerFullyIdle ? '' : 'will-change-transform'} ${drawerTransformTransition} ${drawerSideClass} ${drawerSlideClass}`}
              role="dialog"
              aria-label={t('common.navigationMenu')}
              aria-modal={isDrawerOpen}
              aria-hidden={!isDrawerOpen}
            >
              <div className="flex flex-col h-full" dir="ltr">
                <div className="flex items-center justify-between px-4 sm:px-5 py-3 sm:py-4 border-b border-gray-100">
                  <span className="text-xs sm:text-sm font-medium uppercase tracking-wider text-gray-500">{t('nav.menu') || 'Menu'}</span>
                  <button
                    type="button"
                    onClick={() => setIsDrawerOpen(false)}
                    className="p-2 -mr-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
                    aria-label={t('common.closeMenu')}
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <nav className="flex-1 min-h-0 overflow-y-auto px-4 py-3 sm:py-5">
                  <ul className="space-y-0.5">
                    {menuLinks.map(({ key, href, handler }) => (
                      <li key={key}>
                        <a
                          href={href}
                          onClick={handler}
                          className="flex items-center gap-3 rounded-lg px-4 py-2.5 sm:py-3 text-base sm:text-lg font-medium text-gray-700 hover:bg-gray-50 hover:text-[#3b82f6] hover:underline hover:decoration-[#3b82f6] hover:decoration-2 hover:underline-offset-4 transition-all duration-300 ease-out"
                        >
                          {t(key)}
                        </a>
                      </li>
                    ))}
                  </ul>

                  {catalogues.length > 0 && (
                    <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-gray-100">
                      <h3 className="px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-500">
                        {t('footer.quickLinks')}
                      </h3>
                      <div className="space-y-1.5 sm:space-y-2">
                        {catalogues.map((item) => {
                          const title = (isArabic && item.titleAr) ? item.titleAr : item.title
                          const description = (isArabic && item.descriptionAr) ? item.descriptionAr : item.description
                          const isVideo = item.mediaType === 'video'
                          return (
                            <Link
                              key={item.id}
                              to={`/catalogue/${item.id}`}
                              onClick={() => setIsDrawerOpen(false)}
                              className="group flex gap-2 sm:gap-3 rounded-lg px-3 py-2 sm:py-2.5 hover:bg-gray-50 transition-colors"
                            >
                              <div className="h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                                {isVideo ? (
                                  <video
                                    src={item.coverImage}
                                    muted
                                    playsInline
                                    loop
                                    autoPlay
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                                  />
                                ) : (
                                  <img
                                    src={item.coverImage}
                                    alt={title}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                                  />
                                )}
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-sm sm:text-base font-medium text-gray-900 group-hover:text-[#3b82f6] transition-colors truncate">
                                  {title}
                                </p>
                                {description && (
                                  <p className="text-xs sm:text-sm text-gray-500 line-clamp-1">{description}</p>
                                )}
                              </div>
                              <svg className="h-5 w-5 flex-shrink-0 text-gray-400 group-hover:text-[#3b82f6] self-center transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </Link>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </nav>

                <div className="md:hidden border-t border-gray-100 bg-gray-50/80 px-4 py-2 sm:py-4">
                  <form onSubmit={handleSearch} className="w-full">
                    <div className="relative">
                      <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t('nav.search') || 'Search products...'}
                        className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-3 rounded-lg bg-white text-sm sm:text-base text-gray-900 placeholder-gray-400 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/30 focus:border-[#3b82f6]"
                      />
                    </div>
                  </form>
                </div>

                <div className="border-t border-gray-100 px-4 py-2 sm:py-4">
                  <button
                    type="button"
                    onClick={handleContactClick}
                    className="w-full rounded-lg bg-[#3b82f6] px-4 py-2.5 sm:py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-[#2563eb] transition-colors shadow-sm"
                  >
                    {t('nav.contact')}
                  </button>
                </div>
              </div>
            </div>
          </>,
          document.body,
        )
      : null

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-50 w-full min-w-0"
        style={headerStyle}
        dir="ltr"
        onMouseEnter={() => isDesktop && setIsNavHovered(true)}
        onMouseLeave={() => isDesktop && setIsNavHovered(false)}
      >
        <ChristmasLights />
        <nav className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 sm:h-32 items-center justify-between gap-4">
            <div className="flex flex-1 min-w-0 items-center justify-start">
              <a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }} className="block md:hidden">
                <img src={logoUrl} alt={t('common.logoAlt')} className="h-12 w-auto object-contain" />
              </a>
              <button
                type="button"
                onClick={toggleDrawer}
                className={`hidden md:inline-flex items-center justify-center rounded-md p-2.5 ${navColorClass} hover:bg-white/15 focus:outline-none transition-colors`}
                aria-label={t('common.openMenu')}
                aria-expanded={isDrawerOpen}
              >
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>

            <div className="hidden md:flex flex-1 min-w-0 items-center justify-center">
              <a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }} className="block">
                <img src={logoUrl} alt={t('common.logoAlt')} className="h-32 w-auto object-contain" />
              </a>
            </div>

            <div className="flex flex-1 min-w-0 items-center justify-end gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => changeLanguage(currentLanguage === 'en' ? 'ar' : 'en')}
                className={`md:hidden rounded-lg px-3 py-2 text-sm sm:text-base font-medium ${navColorClass} hover:bg-white/15 focus:outline-none transition-colors shrink-0`}
                aria-label={currentLanguage === 'en' ? t('common.switchToArabic') : t('common.switchToEnglish')}
              >
                {currentLanguage === 'en' ? t('common.langArabic') : t('common.langEnglish')}
              </button>
              <button
                type="button"
                onClick={toggleDrawer}
                className={`md:hidden inline-flex items-center justify-center rounded-md p-2.5 ${navColorClass} hover:bg-white/15 focus:outline-none transition-colors shrink-0`}
                aria-label={t('common.openMenu')}
                aria-expanded={isDrawerOpen}
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div className="hidden md:flex items-center gap-3 sm:gap-4 justify-end">
                <button
                  type="button"
                  onClick={() => changeLanguage(currentLanguage === 'en' ? 'ar' : 'en')}
                  className={`rounded-lg px-4 py-2 text-lg font-medium ${navColorClass} hover:bg-white/15 transition-colors`}
                  aria-label={currentLanguage === 'en' ? t('common.switchToArabic') : t('common.switchToEnglish')}
                >
                  {currentLanguage === 'en' ? t('common.langArabic') : t('common.langEnglish')}
                </button>

                <div className="flex items-center">
                  <form onSubmit={handleSearch} className={`flex items-center overflow-hidden transition-all duration-300 ease-out rounded-lg ${isSearchExpanded ? 'bg-white/15' : ''}`}>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t('nav.search') || 'Search products...'}
                      onBlur={() => {
                        if (!searchQuery.trim()) setTimeout(() => setIsSearchExpanded(false), 200)
                      }}
                      className={`shrink-0 py-2.5 text-lg rounded-lg border border-white/30 transition-all duration-300 bg-white/15 ${navColorClass} placeholder-white/60 focus:border-white focus:outline-none backdrop-blur-sm ${
                        isSearchExpanded ? 'w-44 sm:w-56 px-4 opacity-100 ml-1' : 'w-0 p-0 border-0 opacity-0 overflow-hidden'
                      }`}
                    />
                    {isSearchExpanded && (
                      <button
                        type="submit"
                        className={`flex-shrink-0 p-2.5 rounded-md ${navColorClass} hover:bg-white/15 transition-colors`}
                        aria-label={t('common.search')}
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setIsSearchExpanded(!isSearchExpanded)
                        if (isSearchExpanded) setSearchQuery('')
                      }}
                      className={`flex-shrink-0 p-2.5 rounded-md ${navColorClass} hover:bg-white/15 transition-colors`}
                      aria-label={isSearchExpanded ? t('common.closeSearch') : t('common.openSearch')}
                    >
                      {isSearchExpanded ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      ) : (
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
      {drawerPortal}
    </>
  )
}

export default Header
