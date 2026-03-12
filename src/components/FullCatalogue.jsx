import { useState, useEffect, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Footer from './Footer'
import AbstractBackground from './AbstractBackground'
import CatalogueCard, { useIsMobile } from './CatalogueCard'
import { useCatalogue } from '../contexts/CatalogueContext'

const LIMIT = 8

const FullCatalogue = () => {
  const { t, i18n } = useTranslation()
  const isArabic = i18n.language === 'ar'
  const navigate = useNavigate()
  const { catalogues: allCatalogues, loading } = useCatalogue()
  const [displayedCount, setDisplayedCount] = useState(LIMIT)

  const catalogues = allCatalogues.slice(0, displayedCount)
  const hasMore = displayedCount < allCatalogues.length

  const loadMore = useCallback(() => {
    setDisplayedCount((prev) => prev + LIMIT)
  }, [])

  const loadMoreRef = useRef(null)

  // Reset displayed count when catalogues load
  useEffect(() => {
    setDisplayedCount(LIMIT)
  }, [allCatalogues.length])

  // Infinite scroll: load more when sentinel enters viewport
  useEffect(() => {
    if (!hasMore || loading) return
    const el = loadMoreRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return
        loadMore()
      },
      { rootMargin: '200px', threshold: 0 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [hasMore, loading, loadMore])

  const isMobile = useIsMobile()

  const getTitle = (item) => (isArabic && item.titleAr) ? item.titleAr : item.title
  const getDescription = (item) => (isArabic && item.descriptionAr) ? item.descriptionAr : item.description

  return (
    <div className="min-h-screen bg-white">
      <main className="relative pt-24 sm:pt-32 pb-24 overflow-hidden" dir={isArabic ? 'rtl' : 'ltr'}>
        <AbstractBackground variant="gradient" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
          {/* Header Section */}
          <div className="mb-12 pt-12">
            <button
              onClick={() => navigate(-1)}
              className="mb-6 flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <svg className={`h-5 w-5 ${isArabic ? 'mr-0 ml-2 rotate-180' : 'mr-2'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {t('common.back')}
            </button>

            <div className="mx-auto max-w-2xl text-center mb-12">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                {t('catalogue.fullCatalogue')}
              </h1>
              <p className="mt-4 text-lg text-gray-600">
                {t('catalogue.sectionSubtitle')}
              </p>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className="w-full sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)] h-72 sm:h-80 lg:h-96 rounded-2xl bg-gray-200 animate-pulse"
                />
              ))}
            </div>
          )}

          {/* No Catalogues */}
          {!loading && catalogues.length === 0 && (
            <div className="text-center py-16">
              <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <p className="text-lg text-gray-600">{t('catalogue.noCatalogues')}</p>
            </div>
          )}

          {/* Catalogue Cards Grid */}
          {!loading && catalogues.length > 0 && (
            <>
              <div className="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto">
                {catalogues.map((item, index) => (
                  <CatalogueCard
                    key={item.id}
                    item={item}
                    index={index}
                    isMobile={isMobile}
                    isArabic={isArabic}
                    isExternal={() => false}
                    getTitle={getTitle}
                    getDescription={getDescription}
                    t={t}
                    internalLink={`/catalogue/${item.id}`}
                  />
                ))}
              </div>
              {hasMore && (
                <div ref={loadMoreRef} className="h-4 py-8 flex justify-center" />
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default FullCatalogue
