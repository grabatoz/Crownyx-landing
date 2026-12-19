import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import AbstractBackground from './AbstractBackground'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import CatalogueCard, { useIsMobile } from './CatalogueCard'
import { useCatalogue } from '../contexts/CatalogueContext'

const ProductCatalogue = () => {
  const { t, i18n } = useTranslation()
  const isArabic = i18n.language === 'ar'
  const { catalogues: items, loading } = useCatalogue()
  const [headerRef, isHeaderVisible] = useScrollAnimation({ threshold: 0.1, resetOnExit: true })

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
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2
            ref={headerRef}
            className={`text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl ${isHeaderVisible ? 'animate-fadeInRight' : 'opacity-0'}`}
          >
            {t('catalogue.sectionTitle')}
          </h2>
          <p className="mt-4 text-base text-gray-600 sm:text-lg">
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
          <>
            <div className="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto">
              {items.slice(0, 8).map((item, index) => (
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
            {items.length > 8 && (
              <div className="mt-12 flex justify-center">
                <Link
                  to="/catalogue"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#B87333] px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-[#9a6029] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B87333] transition-colors"
                >
                  {t('catalogue.viewMore')}
                  <svg
                    className={`w-5 h-5 ${isArabic ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}

export default ProductCatalogue
