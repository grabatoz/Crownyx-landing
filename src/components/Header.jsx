import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../hooks/useLanguage'
import { useBranding } from '../contexts/BrandingContext'
import logoImage from '../assets/images/crownyx.png'
import { resolveLogoUrl } from '../services/brandingService'

const Header = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { t } = useTranslation()
  const { currentLanguage, isRTL, changeLanguage } = useLanguage()
  const branding = useBranding()
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchExpanded, setIsSearchExpanded] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/catalogue?search=${encodeURIComponent(searchQuery.trim())}`)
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
    { key: 'nav.products', href: '#products', handler: (e) => handleNavClick(e, '#products') },
    { key: 'nav.catalogue', href: '#catalogue', handler: (e) => handleNavClick(e, '#catalogue') },
    { key: 'nav.features', href: '#features', handler: (e) => handleNavClick(e, '#features') },
    { key: 'nav.about', href: '/about', handler: (e) => { e.preventDefault(); navigate('/about'); setIsDrawerOpen(false); } },
  ]

  const logoUrl = branding?.logo ? resolveLogoUrl(branding.logo) : logoImage
  const headerStyle = branding
    ? (() => {
        const style = { color: branding.navbarIconColor }
        if (branding.navbarBackgroundType === 'solid') {
          style.backgroundColor = branding.navbarBackgroundSolid
        } else if (branding.navbarBackgroundType === 'gradient' && branding.navbarBackgroundGradient) {
          style.backgroundImage = branding.navbarBackgroundGradient
        } else if (branding.navbarBackgroundType === 'image' && branding.navbarBackgroundImage) {
          const bgUrl = resolveLogoUrl(branding.navbarBackgroundImage)
          style.backgroundImage = bgUrl ? `url(${bgUrl})` : undefined
          style.backgroundSize = 'cover'
          style.backgroundPosition = 'center'
        }
        return style
      })()
    : undefined
  const headerClassName = branding
    ? 'sticky top-0 z-50'
    : 'sticky top-0 z-50 bg-gradient-to-r from-[#1a1108] to-[#B87333]'
  const navColorClass = branding ? 'text-inherit' : 'text-white'

  return (
    <header className={headerClassName} style={headerStyle} dir="ltr">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-32 items-center justify-between gap-4">
          {/* Left: Hamburger - opens drawer, aligned to start */}
          <div className="flex flex-1 min-w-0 items-center justify-start">
            <button
              onClick={() => setIsDrawerOpen(true)}
              className={`inline-flex items-center justify-center rounded-md p-2.5 ${navColorClass} hover:bg-white/15 focus:outline-none transition-colors`}
              aria-label="Open menu"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Center: Logo - absolute so it stays centered */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex-shrink-0">
            <a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }}>
              <img
                src={logoUrl}
                alt="CROWNYX - Own Your Style"
                className="h-32 w-auto object-contain"
              />
            </a>
          </div>

          {/* Right: Language switch + expandable search (desktop only) */}
          <div className="hidden md:flex flex-1 min-w-0 items-center gap-3 sm:gap-4 justify-end">
            {/* Language Switcher: show other language in its script */}
            <button
              onClick={() => changeLanguage(currentLanguage === 'en' ? 'ar' : 'en')}
              className={`rounded-lg px-4 py-2 text-lg font-medium ${navColorClass} hover:bg-white/15 transition-colors`}
              aria-label={currentLanguage === 'en' ? 'Switch to Arabic' : 'Switch to English'}
            >
              {currentLanguage === 'en' ? 'العربية' : 'English'}
            </button>

            {/* Expandable Search */}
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
                    aria-label="Search"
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
                  aria-label={isSearchExpanded ? 'Close search' : 'Open search'}
                >
                  {isSearchExpanded ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>

      {/* Drawer overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-black/40 ${isDrawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'} transition-opacity duration-300`}
        onClick={() => setIsDrawerOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer panel - always from left */}
      <div
        className={`fixed top-0 left-0 z-[70] h-full w-80 max-w-[85vw] bg-[#B87333] transition-transform duration-300 ease-out ${isDrawerOpen ? 'translate-x-0' : '-translate-x-full'}`}
        role="dialog"
        aria-label="Navigation menu"
      >
        <div className="flex flex-col h-full pt-6 pb-8 px-6" dir="ltr">
          <div className="flex items-center justify-between mb-8">
            <span className="text-xl font-semibold text-white">{t('nav.menu') || 'Menu'}</span>
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="p-2 rounded-md text-white hover:bg-white/20 transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col gap-1">
            {menuLinks.map(({ key, href, handler }) => (
              <a
                key={key}
                href={href}
                onClick={handler}
                className="rounded-md px-3 py-3 text-lg font-medium text-white hover:bg-white/20 transition-colors"
              >
                {t(key)}
              </a>
            ))}
            <button
              onClick={handleContactClick}
              className="mt-4 rounded-md bg-white text-[#B87333] px-4 py-3 text-lg font-semibold hover:bg-white/90 transition-colors text-left"
            >
              {t('nav.contact')}
            </button>
          </nav>
          {/* Search + Language in drawer (main place on mobile) */}
          <div className="mt-auto pt-6 border-t border-white/30 space-y-4">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('nav.search') || 'Search products...'}
                  className="w-full px-4 py-3 pl-10 rounded-lg bg-white text-lg text-gray-900 placeholder-gray-500 border border-white/50 focus:outline-none focus:border-white"
                />
                <button
                  type="submit"
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-[#B87333] hover:bg-[#B87333]/10 transition-colors"
                  aria-label="Search"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </form>
            <button
              onClick={() => changeLanguage(currentLanguage === 'en' ? 'ar' : 'en')}
              className="w-full rounded-lg px-4 py-3 text-lg font-medium text-white hover:bg-white/20 transition-colors text-left"
              aria-label={currentLanguage === 'en' ? 'Switch to Arabic' : 'Switch to English'}
            >
              {currentLanguage === 'en' ? 'العربية' : 'English'}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
