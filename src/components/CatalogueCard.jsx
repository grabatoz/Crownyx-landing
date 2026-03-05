import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import AnimatedCard from './AnimatedCard'
import { saveCatalogueListScroll } from './ScrollToTop'

/** Detect mobile (< 640px, matches Tailwind's sm breakpoint) */
export function useIsMobile() {
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 640)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)')
    const handler = (e) => setMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return mobile
}

/** Video that autoplays+loops on mobile, plays only on hover on desktop */
export const CatalogueVideo = ({ src, isMobile, videoRef }) => (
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

/**
 * Individual catalogue card. Use internalLink to force a specific internal path
 * (e.g. /catalogue/:id). When internalLink is not provided, uses item.ctaLink
 * (external href or internal Link).
 */
const CatalogueCard = ({
  item,
  index,
  isMobile,
  isArabic,
  isExternal,
  getTitle,
  getDescription,
  t,
  internalLink,
}) => {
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
      {hasVideo ? (
        <CatalogueVideo src={item.coverImage} isMobile={isMobile} videoRef={videoRef} />
      ) : (
        <img
          src={item.coverImage}
          alt={getTitle(item)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-colors duration-300" />

      <div className={`relative z-10 flex flex-col justify-end h-full p-4 sm:p-5 ${isArabic ? 'text-right' : 'text-left'}`}>
        <h3 className="text-base sm:text-lg font-bold text-white mb-1 leading-tight">
          {getTitle(item)}
        </h3>
        {getDescription(item) && (
          <p className="text-xs sm:text-sm text-white/80 line-clamp-2 mb-2">
            {getDescription(item)}
          </p>
        )}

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

      <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/30 rounded-2xl transition-colors duration-300 pointer-events-none" />
    </div>
  )

  const handleCatalogueClick = useCallback(() => {
    saveCatalogueListScroll()
  }, [])

  // When internalLink is provided (e.g. from FullCatalogue), always use that
  if (internalLink) {
    return (
      <AnimatedCard
        index={index}
        className="group relative overflow-hidden rounded-2xl shadow-lg ring-1 ring-gray-900/5 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 w-full sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)]"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <Link to={internalLink} className="block" onClick={handleCatalogueClick}>
          {cardInner}
        </Link>
      </AnimatedCard>
    )
  }

  // Otherwise use ctaLink (external or internal)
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
        <Link to={item.ctaLink || `/catalogue/${item.id}`} className="block" onClick={item.ctaLink?.startsWith('http') ? undefined : handleCatalogueClick}>
          {cardInner}
        </Link>
      )}
    </AnimatedCard>
  )
}

export default CatalogueCard
