import { useState, useEffect, useRef } from 'react'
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
  const [heroMediaReady, setHeroMediaReady] = useState(false)
  const intervalRef = useRef(null)

  // Warm browser cache for every slide so navigation does not keep showing a stale frame
  useEffect(() => {
    if (!slides.length) return
    for (const slide of slides) {
      if (slide.mediaType === 'image' && slide.mediaUrl) {
        const img = new Image()
        img.src = slide.mediaUrl
      }
    }
  }, [slides])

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

  const currentSlide = slides[currentSlideIndex]

  // Avoid showing the previous slide's bitmap while the new URL is still loading (browser quirk)
  useEffect(() => {
    if (!currentSlide) return
    let cancelled = false
    if (currentSlide.mediaType === 'video') {
      setHeroMediaReady(false)
      return
    }
    setHeroMediaReady(false)
    const url = currentSlide.mediaUrl
    if (!url) {
      setHeroMediaReady(true)
      return () => { cancelled = true }
    }
    const probe = new Image()
    const markReady = () => {
      if (!cancelled) setHeroMediaReady(true)
    }
    probe.onload = markReady
    probe.onerror = markReady
    probe.src = url
    if (probe.complete) markReady()
    return () => { cancelled = true }
  }, [currentSlide?.id, currentSlide?.mediaUrl, currentSlide?.mediaType])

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
    const {
      onVideoEnd,
      loop,
      onVideoReady,
      fetchPriority,
      imageKey,
      ...rest
    } = extraProps
    const common = { className, ...rest }
    if (slide.mediaType === 'video') {
      return (
        <video
          key={imageKey}
          src={slide.mediaUrl}
          muted
          playsInline
          autoPlay
          preload="auto"
          loop={!!loop}
          onEnded={loop ? undefined : onVideoEnd}
          onLoadedData={onVideoReady}
          onError={onVideoReady}
          {...common}
          style={{ ...rest.style, objectFit: 'cover', objectPosition: 'center' }}
        />
      )
    }
    return (
      <img
        key={imageKey}
        src={slide.mediaUrl}
        alt={slide.title || t('common.slide')}
        fetchPriority={fetchPriority}
        decoding="async"
        {...common}
      />
    )
  }

  if (loading && slides.length === 0) {
    return (
      <section id="home" className="relative w-full min-w-0 bg-gray-900 overflow-hidden min-h-[70vh] sm:min-h-0 sm:h-screen flex items-center justify-center">
        <div className="text-white/70">{t('common.loadingCarousel')}</div>
      </section>
    )
  }

  if (slides.length === 0) return null

  const prevSlide = slides[(currentSlideIndex - 1 + slides.length) % slides.length]
  const nextSlide = slides[(currentSlideIndex + 1) % slides.length]
  const mediaClass = 'h-full w-full object-cover'
  const mediaStyle = { filter: 'brightness(0.85)' }
  const heroOpacityClass = heroMediaReady ? 'opacity-100' : 'opacity-0'

  return (
    <section id="home" className="relative w-full min-w-0 bg-gray-900 overflow-hidden min-h-[70vh] sm:min-h-0 sm:h-screen">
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
          {renderMedia(currentSlide, `${mediaClass} transition-all duration-700 ${heroOpacityClass} ${isTransitioning ? 'scale-105 brightness-90' : 'scale-100'}`, {
            style: mediaStyle,
            loop: slides.length === 1,
            onVideoEnd: slides.length > 1 ? () => goToNext() : undefined,
            onVideoReady: () => setHeroMediaReady(true),
            imageKey: currentSlide?.id ? `hero-${currentSlide.id}` : `hero-${currentSlideIndex}`,
            fetchPriority: currentSlideIndex === 0 && currentSlide?.mediaType === 'image' ? 'high' : undefined,
          })}
        </div>

        {slides.length > 1 && (
          <div className="absolute inset-0 opacity-0 pointer-events-none">
            {renderMedia(nextSlide, mediaClass, { style: { transform: 'scale(1.05)' } })}
          </div>
        )}

        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Prev/Next buttons - positioned on left and right edges, vertically centered (UGREEN-style) */}
      {slides.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className={`absolute top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-white/95 shadow-lg backdrop-blur-sm border border-white/80 hover:bg-white hover:shadow-xl hover:scale-105 transition-all duration-200 group min-w-[44px] min-h-[44px] flex items-center justify-center ${isArabic ? 'right-4 sm:right-6' : 'left-4 sm:left-6'}`}
            aria-label={t('common.previousSlide')}
          >
            <svg className={`w-5 h-5 text-[#B87333] group-hover:-translate-x-0.5 transition-transform ${isArabic ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={goToNext}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className={`absolute top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-white/95 shadow-lg backdrop-blur-sm border border-white/80 hover:bg-white hover:shadow-xl hover:scale-105 transition-all duration-200 group min-w-[44px] min-h-[44px] flex items-center justify-center ${isArabic ? 'left-4 sm:left-6' : 'right-4 sm:right-6'}`}
            aria-label={t('common.nextSlide')}
          >
            <svg className={`w-5 h-5 text-[#B87333] group-hover:translate-x-0.5 transition-transform ${isArabic ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* Top area: centered content + button */}
      <div
        className="absolute top-0 left-0 right-0 z-20 flex flex-col items-center justify-center pt-24 sm:pt-32 lg:pt-40 px-4 sm:px-6 lg:px-8"
      >
        {/* Content strip - centered */}
        <div
          key={`slide-${currentSlideIndex}-${currentSlide?.id ?? ''}`}
          className="flex-1 min-w-0 max-w-3xl sm:max-w-4xl lg:max-w-5xl mx-auto text-center animate-fadeInUp-slow"
        >
          {/* 1. Title - always shown */}
          <h1 className="text-base font-bold tracking-tight text-white sm:text-xl md:text-2xl lg:text-3xl">
            {isArabic ? (currentSlide.titleAr || currentSlide.title) : (currentSlide.title || currentSlide.titleAr)}
          </h1>
          {/* 2. Subtitle - hidden on mobile */}
          {(currentSlide.subTitle || currentSlide.subTitleAr) && (
            <p className="hidden sm:block mt-4 sm:mt-6 text-lg text-gray-200 sm:text-2xl max-w-xl sm:max-w-2xl mx-auto">
              {isArabic && currentSlide.subTitleAr ? currentSlide.subTitleAr : currentSlide.subTitle}
            </p>
          )}
          {/* 3. Learn More button */}
          <div className="mt-4 sm:mt-6 flex justify-center">
            {(() => {
              const learnMoreHref = (currentSlide.secondaryCtaText || currentSlide.secondaryCtaTextAr)
                ? (currentSlide.secondaryCtaLink || '#')
                : '/about'
              return (
                <a
                  href={learnMoreHref}
                  className="rounded-md bg-white/30 sm:bg-white/10 px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/40 sm:hover:bg-white/20 transition-colors border border-white/40 sm:border-white/20 text-center"
                  {...(learnMoreHref.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {isArabic && currentSlide.secondaryCtaTextAr ? currentSlide.secondaryCtaTextAr : (currentSlide.secondaryCtaText || t('hero.learnMore'))}
                </a>
              )
            })()}
          </div>
        </div>
      </div>

    </section>
  )
}

export default Hero
