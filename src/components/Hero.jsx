import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getCarouselSlides } from '../services/carouselService'
import whiteBackground from '../assets/images/white-background.png'

const Hero = () => {
  const { t, i18n } = useTranslation()
  const isArabic = i18n.language === 'ar'
  const [slides, setSlides] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const intervalRef = useRef(null)

  // Fetch carousel slides when the page loads
  useEffect(() => {
    let cancelled = false
    setLoading(true)
    getCarouselSlides()
      .then(({ slides: nextSlides }) => {
        if (!cancelled && nextSlides?.length > 0) {
          setSlides(nextSlides)
          setCurrentSlideIndex(0)
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => { cancelled = true }
  }, [])

  // Auto-advance: use interval only for image slides; video slides advance on video 'ended'
  useEffect(() => {
    const currentIsVideo = slides[currentSlideIndex]?.mediaType === 'video'
    if (slides.length > 1 && !isPaused && !currentIsVideo) {
      intervalRef.current = setInterval(() => {
        setIsTransitioning(true)
        setTimeout(() => {
          setCurrentSlideIndex((prev) => (prev + 1) % slides.length)
          setIsTransitioning(false)
        }, 300)
      }, 5000)
      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current)
      }
    }
  }, [slides.length, isPaused, currentSlideIndex, slides])

  const goToSlide = (index) => {
    if (index === currentSlideIndex) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentSlideIndex(index)
      setIsTransitioning(false)
    }, 300)
  }

  const goToPrevious = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentSlideIndex((prev) => (prev - 1 + slides.length) % slides.length)
      setIsTransitioning(false)
    }, 300)
  }

  const goToNext = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % slides.length)
      setIsTransitioning(false)
    }, 300)
  }

  const renderMedia = (slide, className, extraProps = {}) => {
    if (!slide) return null
    const { onVideoEnd, loop, ...rest } = extraProps
    const common = { className, ...rest }
    if (slide.mediaType === 'video') {
      return (
        <video
          src={slide.mediaUrl}
          muted
          playsInline
          autoPlay
          loop={!!loop}
          onEnded={loop ? undefined : onVideoEnd}
          {...common}
          style={{ ...(rest.style || {}), objectFit: 'cover', objectPosition: 'center' }}
        />
      )
    }
    return <img src={slide.mediaUrl} alt={slide.title || t('common.slide')} {...common} />
  }

  if (loading && slides.length === 0) {
    return (
      <section id="home" className="relative bg-gray-900 overflow-hidden min-h-[70vh] sm:min-h-0 sm:h-[calc(100vh-8rem)] flex items-center justify-center">
        <div className="text-white/70">{t('common.loadingCarousel')}</div>
      </section>
    )
  }

  if (slides.length === 0) return null

  const currentSlide = slides[currentSlideIndex]
  const prevSlide = slides[(currentSlideIndex - 1 + slides.length) % slides.length]
  const nextSlide = slides[(currentSlideIndex + 1) % slides.length]
  const mediaClass = 'h-full w-full object-cover'
  const mediaStyle = { filter: 'brightness(0.85)' }

  return (
    <section id="home" className="relative bg-gray-900 overflow-hidden min-h-[70vh] sm:min-h-0 sm:h-[calc(100vh-8rem)]" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="absolute inset-0 z-[1]">
        <img
          src={whiteBackground}
          alt=""
          className="h-full w-full object-cover"
          aria-hidden
        />
      </div>

      <div className="absolute inset-0 overflow-hidden z-[1]">
        {slides.length > 1 && (
          <div className="absolute inset-0 opacity-0 pointer-events-none">
            {renderMedia(prevSlide, mediaClass, { style: { transform: 'scale(1.05)' } })}
          </div>
        )}

        <div
          className={`absolute inset-0 ${currentSlide?.mediaType === 'video' ? 'bg-white' : ''}`}
          style={currentSlide?.mediaType === 'video' ? { backgroundImage: `url(${whiteBackground})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
        >
          {renderMedia(currentSlide, `${mediaClass} transition-all duration-700 ${isTransitioning ? 'scale-105 opacity-90' : 'scale-100 opacity-100'}`, {
            style: mediaStyle,
            loop: slides.length === 1,
            onVideoEnd: slides.length > 1 ? () => goToNext() : undefined,
          })}
        </div>

        {slides.length > 1 && (
          <div className="absolute inset-0 opacity-0 pointer-events-none">
            {renderMedia(nextSlide, mediaClass, { style: { transform: 'scale(1.05)' } })}
          </div>
        )}

        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Bottom area: content + carousel controls - stacks on mobile; on desktop: content at start (left LTR, right RTL), controls at end */}
      <div
        className={`absolute bottom-0 left-0 right-0 z-20 flex flex-col-reverse sm:items-end gap-4 sm:gap-6 pb-4 sm:pb-6 lg:pb-8 pl-4 sm:pl-6 lg:pl-8 lg:pl-12 xl:pl-16 pr-4 sm:pr-6 lg:pr-8 ${
          slides.length > 1 ? 'sm:flex-row-reverse sm:justify-between' : 'sm:flex-row sm:justify-start'
        }`}
      >
        {/* Carousel controls - on mobile: below content (flex-col-reverse); on desktop: bottom-right */}
        {slides.length > 1 && (() => {
          const total = slides.length
          const showPagination = total > 4
          const getVisibleIndices = () => {
            if (!showPagination) return slides.map((_, i) => i)
            const indices = new Set([currentSlideIndex - 1, currentSlideIndex, currentSlideIndex + 1])
            if (currentSlideIndex <= 1) indices.add(0)
            return [...indices].filter((i) => i >= 0 && i < total).sort((a, b) => a - b)
          }
          const visible = getVisibleIndices()
          const withEllipsis = []
          visible.forEach((idx, i) => {
            if (i > 0 && idx - visible[i - 1] > 1) withEllipsis.push('ellipsis')
            withEllipsis.push(idx)
          })
          return (
            <div
              className={`flex-shrink-0 flex items-center justify-center sm:justify-end gap-3 max-w-full sm:max-w-[300px] ${isArabic ? 'flex-row-reverse' : ''}`}
              style={{ direction: isArabic ? 'rtl' : 'ltr' }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <button
                onClick={goToPrevious}
                className="flex-shrink-0 p-2.5 sm:p-3 rounded-full bg-white/95 shadow-lg backdrop-blur-sm border border-white/80 hover:bg-white hover:shadow-xl hover:scale-105 transition-all duration-200 group min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label={t('common.previousSlide')}
              >
                <svg className={`w-5 h-5 text-[#B87333] group-hover:-translate-x-0.5 transition-transform ${isArabic ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="flex items-center gap-2 min-w-0 flex-1 justify-center px-1 max-w-[200px] sm:max-w-none">
                {showPagination
                  ? withEllipsis.map((item, i) =>
                      item === 'ellipsis' ? (
                        <span key={`e-${i}`} className="text-white/70 text-sm">•••</span>
                      ) : (
                        <button
                          key={slides[item]?.id ?? item}
                          onClick={() => goToSlide(item)}
                          className={`relative flex-shrink-0 h-2 rounded-full transition-all duration-300 min-w-[8px] ${
                            item === currentSlideIndex ? 'w-8 sm:w-10 bg-[#B87333]' : 'w-2 bg-white/60 hover:bg-white/80'
                          }`}
                          aria-label={t('common.goToSlide', { num: item + 1 })}
                        >
                          {item === currentSlideIndex && (
                            <div className="absolute inset-0 bg-[#B87333] rounded-full" style={{ animation: 'progress 5s linear' }} />
                          )}
                        </button>
                      )
                    )
                  : slides.map((_, index) => (
                      <button
                        key={slides[index]?.id ?? index}
                        onClick={() => goToSlide(index)}
                        className={`relative flex-shrink-0 h-2 rounded-full transition-all duration-300 min-w-[8px] ${
                          index === currentSlideIndex ? 'w-8 sm:w-10 bg-[#B87333]' : 'w-2 bg-white/60 hover:bg-white/80'
                        }`}
                        aria-label={t('common.goToSlide', { num: index + 1 })}
                      >
                        {index === currentSlideIndex && (
                          <div className="absolute inset-0 bg-[#B87333] rounded-full" style={{ animation: 'progress 5s linear' }} />
                        )}
                      </button>
                    ))}
              </div>
              <button
                onClick={goToNext}
                className="flex-shrink-0 p-2.5 sm:p-3 rounded-full bg-white/95 shadow-lg backdrop-blur-sm border border-white/80 hover:bg-white hover:shadow-xl hover:scale-105 transition-all duration-200 group min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label={t('common.nextSlide')}
              >
                <svg className={`w-5 h-5 text-[#B87333] group-hover:translate-x-0.5 transition-transform ${isArabic ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )
        })()}
        {/* Content strip */}
        <div
          key={`slide-${currentSlideIndex}-${currentSlide?.id ?? ''}`}
          className={`flex-1 min-w-0 max-w-3xl sm:max-w-4xl lg:max-w-5xl ${isArabic ? 'text-right' : 'text-left'} animate-fadeInUp-slow`}
          dir={isArabic ? 'rtl' : 'ltr'}
        >
          {/* 1. Title - always shown */}
          <h1 className="text-lg font-bold tracking-tight text-white sm:text-2xl md:text-3xl lg:text-4xl">
            {isArabic ? (currentSlide.titleAr || currentSlide.title) : (currentSlide.title || currentSlide.titleAr)}
          </h1>
          {/* 2. Subtitle */}
          {(currentSlide.subTitle || currentSlide.subTitleAr) && (
            <p className="mt-4 sm:mt-6 text-lg text-gray-200 sm:text-2xl max-w-xl sm:max-w-2xl">
              {isArabic && currentSlide.subTitleAr ? currentSlide.subTitleAr : currentSlide.subTitle}
            </p>
          )}
          {/* 3. Description */}
          {(currentSlide.description || currentSlide.descriptionAr) && (
            <p className="mt-2 sm:mt-4 text-base sm:text-lg md:text-xl text-gray-300 max-w-lg sm:max-w-xl">
              {isArabic && currentSlide.descriptionAr ? currentSlide.descriptionAr : currentSlide.description}
            </p>
          )}
          <div
            className="mt-6 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-2xl sm:max-w-3xl justify-start"
            dir={isArabic ? 'rtl' : 'ltr'}
          >
            {(currentSlide.primaryCtaText || currentSlide.primaryCtaTextAr) && (
              <a
                href={currentSlide.primaryCtaLink || '#'}
                className="rounded-md bg-[#B87333] px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-[#9a6029] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B87333] transition-colors inline-block text-center"
                {...(currentSlide.primaryCtaLink?.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {isArabic && currentSlide.primaryCtaTextAr ? currentSlide.primaryCtaTextAr : (currentSlide.primaryCtaText || t('hero.exploreProduct'))}
              </a>
            )}
            {(currentSlide.secondaryCtaText || currentSlide.secondaryCtaTextAr) && (
              <a
                href={currentSlide.secondaryCtaLink || '#'}
                className="rounded-md bg-white/10 px-8 py-3 text-base font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors border border-white/20 inline-block text-center"
                {...(currentSlide.secondaryCtaLink?.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {isArabic && currentSlide.secondaryCtaTextAr ? currentSlide.secondaryCtaTextAr : (currentSlide.secondaryCtaText || t('hero.learnMore'))}
              </a>
            )}
            {!(currentSlide.primaryCtaText || currentSlide.primaryCtaTextAr || currentSlide.secondaryCtaText || currentSlide.secondaryCtaTextAr) && (
              <>
                <Link to="/products" className="rounded-md bg-[#B87333] px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-[#9a6029] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B87333] transition-colors inline-block text-center">
                  {t('hero.exploreProduct')}
                </Link>
                <a href="/about" className="rounded-md bg-white/10 px-8 py-3 text-base font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors border border-white/20 inline-block text-center">
                  {t('hero.learnMore')}
                </a>
              </>
            )}
          </div>
        </div>
      </div>

    </section>
  )
}

export default Hero
