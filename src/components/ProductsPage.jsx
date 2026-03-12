import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Footer from './Footer'
import AbstractBackground from './AbstractBackground'
import AnimatedCard from './AnimatedCard'
import { getProducts } from '../services/productService'

const LIMIT = 20

const ProductsPage = () => {
  const { t, i18n } = useTranslation()
  const isArabic = i18n.language === 'ar'
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('search') || ''

  const [viewMode, setViewMode] = useState('grid')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [meta, setMeta] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    let cancelled = false
    setLoading(true)

    const params = { page: 1, limit: LIMIT }
    if (searchQuery.trim()) params.search = searchQuery.trim()

    getProducts(params)
      .then((result) => {
        if (cancelled) return
        setProducts(result.data)
        setMeta(result.meta)
        setPage(1)
      })
      .catch(() => {
        if (!cancelled) {
          setProducts([])
          setMeta(null)
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => { cancelled = true }
  }, [searchQuery])

  const loadMore = async () => {
    if (!meta || page >= meta.totalPages) return
    const nextPage = page + 1
    try {
      const params = { page: nextPage, limit: LIMIT }
      if (searchQuery.trim()) params.search = searchQuery.trim()
      const result = await getProducts(params)
      setProducts((prev) => [...prev, ...result.data])
      setMeta(result.meta)
      setPage(nextPage)
    } catch {
      // silently fail
    }
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: 'AED',
      minimumFractionDigits: 2,
    }).format(price)
  }

  const getProductUrl = (product) => {
    if (product.hasDetailPage) return `/product/${product.id}`
    if (product.ctaLink) return product.ctaLink
    return 'https://www.crownexcel.ae/'
  }

  const handleProductClick = (e, product) => {
    if (product.hasDetailPage) {
      e.preventDefault()
      navigate(`/product/${product.id}`)
    }
  }

  const getPrimaryImage = (product) => {
    return product.image || product.images?.[0] || ''
  }

  if (loading && products.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#3b82f6] border-r-transparent mb-4" />
            <p className="text-gray-600">{t('common.loading')}</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <main className="relative pt-24 sm:pt-32 pb-24 overflow-hidden" dir={isArabic ? 'rtl' : 'ltr'}>
        <AbstractBackground variant="gradient" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
          {/* Header Section */}
          <div className="mb-8 pt-12">
            <button
              onClick={() => navigate(-1)}
              className={`mb-6 flex items-center text-gray-600 hover:text-gray-900 transition-colors ${isArabic ? 'flex-row-reverse' : ''}`}
            >
              <svg className={`h-5 w-5 ${isArabic ? 'ml-2 rotate-180' : 'mr-2'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {t('common.back')}
            </button>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
              <div>
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                  {t('productsPage.title')}
                </h1>
                {meta && (
                  <p className="mt-2 text-lg text-gray-600">
                    {meta.total} {t('catalogue.products')}
                  </p>
                )}
              </div>

              {/* View Toggle - right-aligned on mobile to match desktop */}
              <div className="flex sm:mt-0 sm:flex-none items-center justify-end sm:justify-start">
                <div className="flex items-center gap-2 bg-white rounded-lg p-1 shadow-sm ring-1 ring-gray-900/5">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-md transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-[#3b82f6] text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                  aria-label={t('catalogue.gridView')}
                >
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-md transition-colors ${
                    viewMode === 'list'
                      ? 'bg-[#3b82f6] text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                  aria-label={t('catalogue.listView')}
                >
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
              </div>
            </div>
          </div>

          {/* No Products */}
          {products.length === 0 && (
            <div className="text-center py-16">
              <p className="text-lg text-gray-600">{t('productsPage.noProducts')}</p>
            </div>
          )}

          {/* Products Grid View */}
          {viewMode === 'grid' && products.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {products.map((product, index) => {
                const isComingSoon = product.status === 'COMING_SOON'
                const hasPrice = product.price != null
                const originalPrice = hasPrice ? product.price : 0
                const discount = product.discount || 0
                const discountedPrice = discount > 0
                  ? originalPrice * (1 - discount / 100)
                  : originalPrice

                const wrapperProps = {
                  href: getProductUrl(product),
                  onClick: (e) => handleProductClick(e, product),
                  className: 'block no-underline text-inherit',
                }

                return (
                  <AnimatedCard
                    key={product.id}
                    index={index}
                    className="group relative overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-gray-900/5 hover:shadow-xl transition-all duration-300 cursor-pointer"
                  >
                    <a {...wrapperProps}>
                      {!isComingSoon && discount > 0 && (
                        <div className="absolute top-4 right-4 z-10">
                          <span className="inline-flex items-center rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white shadow-lg">
                            -{discount}%
                          </span>
                        </div>
                      )}

                      <div className="aspect-square overflow-hidden bg-gray-100">
                        <img
                          src={getPrimaryImage(product)}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>

                      <div className="p-4 sm:p-6">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-semibold text-[#3b82f6] uppercase tracking-wide">
                            {product.catalogue?.title || product.brand || ''}
                          </span>
                        </div>

                        <h3 className="text-sm sm:text-[1.20rem] font-semibold text-gray-900 mb-2 line-clamp-2">
                          {product.name}
                        </h3>

                        <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-4 line-clamp-2">
                          {product.description}
                        </p>

                        <div className="mb-2 sm:mb-4">
                          {isComingSoon ? (
                            <span className="text-lg sm:text-xl font-semibold text-red-600">
                              {t('common.comingSoon')}
                            </span>
                          ) : hasPrice ? (
                              <>
                                {discount > 0 && (
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-xs text-gray-500 line-through">
                                      {formatPrice(originalPrice)}
                                    </span>
                                  </div>
                                )}
                                <div className="flex items-baseline gap-2">
                                  <span className="text-lg sm:text-2xl font-bold text-gray-900">
                                    {formatPrice(discountedPrice)}
                                  </span>
                                  {discount > 0 && (
                                    <span className="text-xs text-blue-600 font-semibold">
                                      Save {formatPrice(originalPrice - discountedPrice)}
                                    </span>
                                  )}
                                </div>
                              </>
                            ) : (
                              <span className="text-sm font-medium text-gray-600">
                                {t('common.contactForPrice')}
                              </span>
                            )
                          }
                        </div>

                        <span className="block w-full rounded-md bg-[#3b82f6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2563eb] transition-colors text-center">
                          {t('catalogue.viewDetails')}
                        </span>
                      </div>
                    </a>
                  </AnimatedCard>
                )
              })}
            </div>
          )}

          {/* Products List View */}
          {viewMode === 'list' && products.length > 0 && (
            <div className="space-y-1.5 sm:space-y-4">
              {products.map((product, index) => {
                const isComingSoon = product.status === 'COMING_SOON'
                const hasPrice = product.price != null
                const originalPrice = hasPrice ? product.price : 0
                const discount = product.discount || 0
                const discountedPrice = discount > 0
                  ? originalPrice * (1 - discount / 100)
                  : originalPrice

                const listWrapperProps = {
                  href: getProductUrl(product),
                  onClick: (e) => handleProductClick(e, product),
                  className: 'block no-underline text-inherit',
                }

                return (
                  <AnimatedCard
                    key={product.id}
                    index={index}
                    className="group relative overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-gray-900/5 hover:shadow-lg transition-all duration-300 cursor-pointer"
                  >
                    <a {...listWrapperProps}>
                      <div className="flex flex-row">
                        <div className="w-36 h-36 sm:w-56 sm:h-56 lg:w-72 lg:h-72 overflow-hidden bg-gray-100 flex-shrink-0 rounded-l-xl">
                          <img
                            src={getPrimaryImage(product)}
                            alt={product.name}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>

                        <div className="flex-1 p-3 sm:p-6 flex flex-col min-w-0 justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-1 sm:mb-2">
                              <span className="text-xs font-semibold text-[#3b82f6] uppercase tracking-wide">
                                {product.catalogue?.title || product.brand || ''}
                              </span>
                              {!isComingSoon && discount > 0 && (
                                <span className="inline-flex items-center rounded-full bg-red-500 px-2 py-1 text-xs font-bold text-white">
                                  -{discount}%
                                </span>
                              )}
                            </div>

                            <h3 className="text-sm sm:text-[1.20rem] font-semibold text-gray-900 mb-1 sm:mb-2 line-clamp-1 sm:line-clamp-2">
                              {product.name}
                            </h3>

                            <p className="hidden sm:block text-sm text-gray-600 mb-3 line-clamp-2">
                              {product.description}
                            </p>
                          </div>

                          <div className="flex flex-col items-start gap-2 sm:gap-3 mt-2 sm:mt-4">
                            <div>
                            {isComingSoon ? (
                              <p className="text-lg sm:text-xl font-semibold text-red-600">
                                {t('common.comingSoon')}
                              </p>
                            ) : hasPrice ? (
                              <>
                                {discount > 0 && (
                                  <p className="text-xs text-gray-500 line-through mb-1">
                                    {formatPrice(originalPrice)}
                                  </p>
                                )}
                                <p className="text-base sm:text-2xl font-bold text-gray-900">
                                  {formatPrice(discountedPrice)}
                                </p>
                              </>
                            ) : (
                              <p className="text-sm font-medium text-gray-600">
                                {t('common.contactForPrice')}
                              </p>
                            )}
                          </div>

                            <span className="inline-block rounded-md bg-[#3b82f6] px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#2563eb] transition-colors w-full sm:w-auto text-center">
                              {t('catalogue.viewDetails')}
                            </span>
                          </div>
                        </div>
                      </div>
                    </a>
                  </AnimatedCard>
                )
              })}
            </div>
          )}

          {/* Load More */}
          {meta && page < meta.totalPages && (
            <div className="mt-12 text-center">
              <button
                onClick={loadMore}
                className="inline-flex items-center rounded-md bg-white px-8 py-3 text-base font-semibold text-gray-900 shadow-sm ring-1 ring-gray-900/10 hover:bg-gray-50 transition-colors"
              >
                {t('productsPage.loadMore')}
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default ProductsPage
