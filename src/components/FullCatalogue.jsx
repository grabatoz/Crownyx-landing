import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Footer from './Footer'
import AbstractBackground from './AbstractBackground'
import AnimatedCard from './AnimatedCard'
import { getProducts } from '../services/productService'
import { getCatalogueItems } from '../services/catalogueService'

const LIMIT = 12

const FullCatalogue = () => {
  const { t, i18n } = useTranslation()
  const isArabic = i18n.language === 'ar'
  const navigate = useNavigate()

  const [viewMode, setViewMode] = useState('grid')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [meta, setMeta] = useState(null)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [catalogues, setCatalogues] = useState([])
  const [selectedCatalogue, setSelectedCatalogue] = useState(null) // null = all

  // Fetch catalogue items for filter pills
  useEffect(() => {
    getCatalogueItems()
      .then((items) => setCatalogues(items))
      .catch(() => {})
  }, [])

  // Fetch products when filters change
  useEffect(() => {
    window.scrollTo(0, 0)
    let cancelled = false
    setLoading(true)
    setPage(1)

    const params = { page: 1, limit: LIMIT }
    if (selectedCatalogue) params.catalogueId = selectedCatalogue
    if (search) params.search = search

    getProducts(params)
      .then((result) => {
        if (cancelled) return
        setProducts(result.data)
        setMeta(result.meta)
      })
      .catch(() => {
        if (!cancelled) setProducts([])
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => { cancelled = true }
  }, [selectedCatalogue, search])

  const loadMore = useCallback(async () => {
    if (!meta || page >= meta.totalPages || loadingMore) return
    setLoadingMore(true)
    const nextPage = page + 1
    try {
      const params = { page: nextPage, limit: LIMIT }
      if (selectedCatalogue) params.catalogueId = selectedCatalogue
      if (search) params.search = search

      const result = await getProducts(params)
      setProducts((prev) => [...prev, ...result.data])
      setMeta(result.meta)
      setPage(nextPage)
    } catch {
      // silently fail
    } finally {
      setLoadingMore(false)
    }
  }, [meta, page, loadingMore, selectedCatalogue, search])

  const handleSearch = (e) => {
    e.preventDefault()
    setSearch(searchInput.trim())
  }

  const getCatalogueName = (catalogue) => {
    return (isArabic && catalogue.titleAr) ? catalogue.titleAr : catalogue.title
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: 'AED',
      minimumFractionDigits: 2,
    }).format(price)
  }

  const handleProductClick = (product) => {
    if (product.hasDetailPage) {
      navigate(`/product/${product.id}`)
    } else {
      window.location.href = 'https://www.crownexcel.ae/'
    }
  }

  const totalProducts = meta?.total || products.length
  const hasMore = meta && page < meta.totalPages

  return (
    <div className="min-h-screen bg-white">
      <main className="relative pt-8 pb-24 overflow-hidden">
        <AbstractBackground variant="gradient" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
          {/* Header Section */}
          <div className="mb-8 pt-12">
            <button
              onClick={() => navigate(-1)}
              className="mb-6 flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {t('common.back')}
            </button>
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
              <div>
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                  {t('catalogue.fullCatalogue')}
                </h1>
                <p className="mt-2 text-lg text-gray-600">
                  {totalProducts} {t('catalogue.products')}
                  {selectedCatalogue && catalogues.length > 0 && (
                    <span> &middot; {getCatalogueName(catalogues.find((c) => c.id === selectedCatalogue) || {})}</span>
                  )}
                  {search && (
                    <span> &middot; &ldquo;{search}&rdquo;</span>
                  )}
                </p>
              </div>
              
              {/* View Toggle */}
              <div className="mt-4 sm:mt-0 flex items-center gap-2 bg-white rounded-lg p-1 shadow-sm ring-1 ring-gray-900/5">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-[#3b82f6] text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                  aria-label={t('catalogue.gridView')}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'list'
                      ? 'bg-[#3b82f6] text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                  aria-label={t('catalogue.listView')}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="mb-6">
              <div className="relative max-w-md">
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder={t('nav.search') || 'Search products...'}
                  className="w-full rounded-lg border border-gray-300 bg-white pl-10 pr-4 py-3 text-sm text-gray-900 placeholder-gray-500 focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 focus:outline-none transition-colors"
                />
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                {search && (
                  <button
                    type="button"
                    onClick={() => { setSearch(''); setSearchInput('') }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </form>

            {/* Catalogue Filter Pills */}
            {catalogues.length > 0 && (
              <div className="flex flex-wrap gap-3 mb-8">
                <button
                  onClick={() => setSelectedCatalogue(null)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                    selectedCatalogue === null
                      ? 'bg-[#3b82f6] text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {t('catalogue.allProducts')}
                </button>
                {catalogues.map((catalogue) => (
                  <button
                    key={catalogue.id}
                    onClick={() => setSelectedCatalogue(
                      selectedCatalogue === catalogue.id ? null : catalogue.id
                    )}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                      selectedCatalogue === catalogue.id
                        ? 'bg-[#3b82f6] text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {getCatalogueName(catalogue)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Loading State */}
          {loading && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="rounded-2xl bg-gray-200 animate-pulse h-96" />
              ))}
            </div>
          )}

          {/* No Products */}
          {!loading && products.length === 0 && (
            <div className="text-center py-16">
              <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <p className="text-lg text-gray-600 mb-2">
                {search ? t('catalogue.noSearchResults') || 'No products found for your search.' : t('catalogue.noProducts') || 'No products found.'}
              </p>
              {(search || selectedCatalogue) && (
                <button
                  onClick={() => { setSearch(''); setSearchInput(''); setSelectedCatalogue(null) }}
                  className="text-sm text-[#3b82f6] hover:text-[#a855f7] font-semibold transition-colors"
                >
                  {t('catalogue.clearFilters') || 'Clear filters'}
                </button>
              )}
            </div>
          )}

          {/* Products Grid View */}
          {!loading && viewMode === 'grid' && products.length > 0 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product, index) => {
                const originalPrice = product.price || 0
                const discount = product.discount || 0
                const discountedPrice = discount > 0 
                  ? originalPrice * (1 - discount / 100) 
                  : originalPrice

                return (
                  <AnimatedCard
                    key={product.id}
                    index={index}
                    className="group relative overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-gray-900/5 hover:shadow-xl transition-all duration-300 cursor-pointer"
                  >
                    <div onClick={() => handleProductClick(product)}>
                    {/* Discount Badge */}
                    {discount > 0 && (
                      <div className="absolute top-4 right-4 z-10">
                        <span className="inline-flex items-center rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white shadow-lg">
                          -{discount}%
                        </span>
                      </div>
                    )}

                    {/* Catalogue Badge */}
                    {product.catalogue?.title && (
                      <div className="absolute top-4 left-4 z-10">
                        <span className="inline-flex items-center rounded-full bg-[#3b82f6]/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-white shadow-lg">
                          {isArabic ? (product.catalogue.titleAr || product.catalogue.title) : product.catalogue.title}
                        </span>
                      </div>
                    )}
                    
                    <div className="aspect-square overflow-hidden bg-gray-100">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-[#3b82f6] uppercase tracking-wide">
                          {product.brand}
                        </span>
                        {product.rating > 0 && (
                          <div className="flex items-center gap-1">
                            <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            <span className="text-xs text-gray-600">{product.rating.toFixed(1)}</span>
                          </div>
                        )}
                      </div>
                      
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {product.name}
                      </h3>
                      
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                        {product.description}
                      </p>
                      
                      {/* Price Section */}
                      <div className="mb-4">
                        {discount > 0 && (
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs text-gray-500 line-through">
                              {formatPrice(originalPrice)}
                            </span>
                          </div>
                        )}
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-gray-900">
                            {formatPrice(discountedPrice)}
                          </span>
                          {discount > 0 && (
                            <span className="text-xs text-blue-600 font-semibold">
                              Save {formatPrice(originalPrice - discountedPrice)}
                            </span>
                          )}
                        </div>
                      </div>

                      <button 
                        onClick={(e) => {
                          e.stopPropagation()
                          handleProductClick(product)
                        }}
                        className="w-full rounded-md bg-[#3b82f6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#a855f7] transition-colors"
                      >
                        {t('catalogue.viewDetails')}
                      </button>
                    </div>
                    </div>
                  </AnimatedCard>
                )
              })}
            </div>
          )}

          {/* Products List View */}
          {!loading && viewMode === 'list' && products.length > 0 && (
            <div className="space-y-4">
              {products.map((product, index) => {
                const originalPrice = product.price || 0
                const discount = product.discount || 0
                const discountedPrice = discount > 0 
                  ? originalPrice * (1 - discount / 100) 
                  : originalPrice

                return (
                  <AnimatedCard
                    key={product.id}
                    index={index}
                    className="group relative overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-gray-900/5 hover:shadow-lg transition-all duration-300 cursor-pointer"
                  >
                    <div onClick={() => handleProductClick(product)}>
                    <div className="flex flex-col sm:flex-row">
                      {/* Image */}
                      <div className="w-full sm:w-48 h-48 sm:h-auto overflow-hidden bg-gray-100 flex-shrink-0 relative">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        {/* Discount Badge (list view) */}
                        {discount > 0 && (
                          <span className="absolute top-3 right-3 inline-flex items-center rounded-full bg-red-500 px-2 py-1 text-xs font-bold text-white">
                            -{discount}%
                          </span>
                        )}
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            {product.brand && (
                              <span className="text-xs font-semibold text-[#3b82f6] uppercase tracking-wide">
                                {product.brand}
                              </span>
                            )}
                            {product.catalogue?.title && (
                              <span className="inline-flex items-center rounded-full bg-[#3b82f6]/10 px-2 py-1 text-xs font-semibold text-[#3b82f6]">
                                {isArabic ? (product.catalogue.titleAr || product.catalogue.title) : product.catalogue.title}
                              </span>
                            )}
                            {product.rating > 0 && (
                              <span className="inline-flex items-center gap-1 text-xs text-gray-600">
                                <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                {product.rating.toFixed(1)} ({product.totalReviews})
                              </span>
                            )}
                          </div>
                          
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            {product.name}
                          </h3>
                          
                          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                            {product.description}
                          </p>
                          
                          {/* Quick specs from specifications */}
                          {product.specifications && product.specifications.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-3">
                              {product.specifications.slice(0, 4).map((spec) => (
                                <span
                                  key={spec.id || spec.label}
                                  className="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700"
                                >
                                  {spec.label}: {spec.value}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        
                        {/* Price and CTA */}
                        <div className="flex flex-col items-start sm:items-end gap-3 mt-4 sm:mt-0 sm:ml-6">
                          <div className="text-right">
                            {discount > 0 && (
                              <p className="text-xs text-gray-500 line-through mb-1">
                                {formatPrice(originalPrice)}
                              </p>
                            )}
                            <p className="text-2xl font-bold text-gray-900">
                              {formatPrice(discountedPrice)}
                            </p>
                            {discount > 0 && (
                              <p className="text-xs text-blue-600 font-semibold mt-1">
                                Save {formatPrice(originalPrice - discountedPrice)}
                              </p>
                            )}
                          </div>
                          
                          <button 
                            onClick={(e) => {
                              e.stopPropagation()
                              handleProductClick(product)
                            }}
                            className="rounded-md bg-[#3b82f6] px-6 py-2 text-sm font-semibold text-white hover:bg-[#a855f7] transition-colors"
                          >
                            {t('catalogue.viewDetails')}
                          </button>
                        </div>
                      </div>
                    </div>
                    </div>
                  </AnimatedCard>
                )
              })}
            </div>
          )}

          {/* Load More */}
          {!loading && hasMore && (
            <div className="mt-12 text-center">
              <button
                onClick={loadMore}
                disabled={loadingMore}
                className="inline-flex items-center rounded-md bg-white px-8 py-3 text-base font-semibold text-gray-900 shadow-sm ring-1 ring-gray-900/10 hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                {loadingMore ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-400 border-r-transparent mr-2" />
                    {t('common.loading') || 'Loading...'}
                  </>
                ) : (
                  t('catalogue.loadMore') || 'Load More Products'
                )}
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default FullCatalogue
