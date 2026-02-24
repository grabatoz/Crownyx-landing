import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import AbstractBackground from './AbstractBackground'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import AnimatedCard from './AnimatedCard'
import { getCatalogueItems } from '../services/catalogueService'

/** Detect mobile (< 640px, matches Tailwind's sm breakpoint) */
function useIsMobile() {
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 640)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)')
    const handler = (e) => setMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return mobile
}

/** Video that autoplays+loops on mobile, plays only on hover on desktop.
 *  Exposes a ref so the parent card can trigger play/pause on hover. */
const CatalogueVideo = ({ src, isMobile, videoRef }) => {
  return (
    <video
      ref={videoRef}
      src={src}
      muted
      playsInline
      autoPlay={isMobile}
      loop
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
    />
  )
}

/** Individual catalogue card — handles video hover play/pause on desktop */
const CatalogueCard = ({ item, index, isMobile, isArabic, isExternal, getTitle, getDescription, t }) => {
  const videoRef = useRef(null)
  const hasVideo = item.mediaType === 'video'

  const handleMouseEnter = useCallback(() => {
    if (!isMobile && hasVideo && videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current.play().catch(() => {})
    }
  }, [isMobile, hasVideo])

  const handleMouseLeave = useCallback(() => {
    if (!isMobile && hasVideo && videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }, [isMobile, hasVideo])

  const cardInner = (
    <div className="relative h-72 sm:h-80 lg:h-96 overflow-hidden">
      {/* Cover Image / GIF / Video */}
      {hasVideo ? (
        <CatalogueVideo src={item.coverImage} isMobile={isMobile} videoRef={videoRef} />
      ) : (
        <img
          src={item.coverImage}
          alt={getTitle(item)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      )}

      {/* Dark gradient overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-colors duration-300" />

      {/* Content on top */}
      <div className={`relative z-10 flex flex-col justify-end h-full p-4 sm:p-5 ${isArabic ? 'text-right' : 'text-left'}`}>
        <h3 className="text-base sm:text-lg font-bold text-white mb-1 leading-tight">
          {getTitle(item)}
        </h3>
        {getDescription(item) && (
          <p className="text-xs sm:text-sm text-white/80 line-clamp-2 mb-2">
            {getDescription(item)}
          </p>
        )}

        {/* CTA */}
        <div className={`flex items-center text-white/90 font-semibold text-xs group-hover:text-white transition-colors ${isArabic ? 'flex-row-reverse' : ''}`}>
          <span>{t('productCatalogue.exploreCollection')}</span>
          <svg
            className={`w-4 h-4 transform group-hover:translate-x-1 transition-transform ${isArabic ? 'mr-1 rotate-180 group-hover:-translate-x-1' : 'ml-1'}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      {/* Hover Effect Border */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/30 rounded-2xl transition-colors duration-300 pointer-events-none" />
    </div>
  )

  return (
    <AnimatedCard
      index={index}
      className="group relative overflow-hidden rounded-2xl shadow-lg ring-1 ring-gray-900/5 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 w-full sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)]"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {isExternal(item.ctaLink) ? (
        <a href={item.ctaLink} target="_blank" rel="noopener noreferrer" className="block">
          {cardInner}
        </a>
      ) : (
        <Link to={item.ctaLink} className="block">
          {cardInner}
        </Link>
      )}
    </AnimatedCard>
  )
}

const ProductCatalogue = () => {
  const { t, i18n } = useTranslation()
  const isArabic = i18n.language === 'ar'
  const [headerRef, isHeaderVisible] = useScrollAnimation({ threshold: 0.1, resetOnExit: true })
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    getCatalogueItems()
      .then((fetched) => {
        if (!cancelled && fetched?.length > 0) {
          setItems(fetched)
        }
      })
      .catch(() => {
        // Silently fail — section won't render if no items
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => { cancelled = true }
  }, [])

  const isMobile = useIsMobile()

  const getTitle = (item) => (isArabic && item.titleAr) ? item.titleAr : item.title
  const getDescription = (item) => (isArabic && item.descriptionAr) ? item.descriptionAr : item.description
  const isExternal = (link) => link?.startsWith('http')

  return (
    <section
      id="catalogue"
      className="relative bg-[#f9fafb] pt-16 pb-24 sm:pt-20 sm:pb-32 overflow-hidden section-continuity"
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <AbstractBackground variant="subtle" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2
            ref={headerRef}
            className={`text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl ${isHeaderVisible ? 'animate-fadeInRight' : 'opacity-0'}`}
          >
            {t('catalogue.sectionTitle')}
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            {t('catalogue.sectionSubtitle')}
          </p>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="w-full sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)] h-72 sm:h-80 lg:h-96 rounded-2xl bg-gray-200 animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Catalogue Grid */}
        {!loading && items.length > 0 && (
          <div className="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto">
            {items.map((item, index) => (
              <CatalogueCard
                key={item.id}
                item={item}
                index={index}
                isMobile={isMobile}
                isArabic={isArabic}
                isExternal={isExternal}
                getTitle={getTitle}
                getDescription={getDescription}
                t={t}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default ProductCatalogue
