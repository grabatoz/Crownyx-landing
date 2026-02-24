import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import AbstractBackground from './AbstractBackground'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { getPublicReviews } from '../services/reviewsService'

const REVIEWS_PER_SLIDE = 3
const AUTO_ADVANCE_MS = 6000

function StarRating({ rating }) {
  const r = Math.min(5, Math.max(0, Number(rating) || 0))
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i <= r ? 'text-yellow-400' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function ReviewCard({ review }) {
  return (
    <div className="flex flex-col h-full rounded-2xl bg-white p-6 sm:p-8 shadow-sm ring-1 ring-gray-900/5 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3 mb-3">
        {review.imageUrl ? (
          <img
            src={review.imageUrl}
            alt=""
            className="w-12 h-12 rounded-full object-cover bg-gray-100"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-[#B87333]/20 flex items-center justify-center text-[#B87333] font-semibold text-lg">
            {(review.customerName || 'A').charAt(0).toUpperCase()}
          </div>
        )}
        <div>
          <p className="font-semibold text-gray-900">{review.customerName}</p>
          <StarRating rating={review.rating} />
        </div>
      </div>
      {review.date && (
        <p className="text-sm text-gray-500 mb-2">
          {new Date(review.date).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </p>
      )}
      {review.title && (
        <h4 className="text-base font-semibold text-gray-900 mb-2">{review.title}</h4>
      )}
      <p className="text-gray-600 text-sm sm:text-base leading-relaxed flex-grow line-clamp-4">
        {review.comment}
      </p>
      {review.productName && (
        <p className="text-xs text-gray-400 mt-2">{review.productName}</p>
      )}
    </div>
  )
}

const FADE_DURATION_MS = 400

export default function ReviewsCarousel() {
  const { t } = useTranslation()
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [slideIndex, setSlideIndex] = useState(0)
  const [isFading, setIsFading] = useState(false)
  const [headerRef, isHeaderVisible] = useScrollAnimation({ threshold: 0.1, resetOnExit: true })
  const intervalRef = useRef(null)

  useEffect(() => {
    getPublicReviews().then(({ reviews: list }) => {
      setReviews(list)
      setLoading(false)
    })
  }, [])

  const chunks = []
  for (let i = 0; i < reviews.length; i += REVIEWS_PER_SLIDE) {
    chunks.push(reviews.slice(i, i + REVIEWS_PER_SLIDE))
  }
  const totalSlides = Math.max(1, chunks.length)
  const currentChunk = chunks[slideIndex % totalSlides] || chunks[0] || []

  const advanceSlide = () => {
    if (totalSlides <= 1) return
    setIsFading(true)
    setTimeout(() => {
      setSlideIndex((prev) => (prev + 1) % totalSlides)
      setIsFading(false)
    }, FADE_DURATION_MS)
  }

  useEffect(() => {
    if (totalSlides <= 1) return
    intervalRef.current = setInterval(advanceSlide, AUTO_ADVANCE_MS)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [totalSlides])

  if (loading) {
    return (
      <section id="reviews" className="relative bg-[#f9fafb] py-16 sm:py-20 overflow-hidden">
        <AbstractBackground variant="subtle" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
          <p className="text-center text-gray-500">{t('common.loading')}</p>
        </div>
      </section>
    )
  }

  if (reviews.length === 0) return null

  return (
    <section id="reviews" className="relative bg-[#f9fafb] py-16 sm:py-20 overflow-hidden">
      <AbstractBackground variant="subtle" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <p
            ref={headerRef}
            className={`text-sm font-semibold uppercase tracking-wider text-[#B87333] mb-2 ${isHeaderVisible ? 'animate-fadeInUp' : 'opacity-0'}`}
          >
            {t('reviewsCarousel.sectionLabel')}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {t('reviewsCarousel.title')}
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            {t('reviewsCarousel.subtitle')}
          </p>
        </div>

        <div className="relative overflow-hidden min-h-[200px]">
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 transition-opacity ease-in-out"
            style={{
              transitionDuration: `${FADE_DURATION_MS}ms`,
              opacity: isFading ? 0 : 1,
            }}
          >
            {currentChunk.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>

        {totalSlides > 1 && (
          <div className="flex justify-center gap-1.5 mt-8" aria-hidden>
            {chunks.map((_, i) => (
              <span
                key={i}
                className={`inline-block h-2 rounded-full transition-all duration-300 ${
                  i === slideIndex % totalSlides ? 'w-8 bg-[#B87333]' : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
