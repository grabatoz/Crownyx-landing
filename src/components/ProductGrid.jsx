import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import AbstractBackground from './AbstractBackground'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import AnimatedCard from './AnimatedCard'
import { getProducts } from '../services/productService'

const ProductGrid = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [headerRef, isHeaderVisible] = useScrollAnimation({ threshold: 0.1, resetOnExit: true })
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    getProducts({ isFeatured: true, limit: 8 })
      .then((result) => {
        if (!cancelled) {
          setProducts(result.data)
        }
      })
      .catch(() => {
        // Silently fail — section won't render if no products
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => { cancelled = true }
  }, [])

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

  if (!loading && products.length === 0) return null

  return (
    <section id="about" className="relative bg-white pt-16 pb-24 sm:pt-20 sm:pb-32 overflow-hidden section-continuity -mt-16">
      <AbstractBackground variant="default" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 ref={headerRef} className={`text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl ${isHeaderVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
            {t('productGrid.title')}
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            {t('productGrid.subtitle')}
          </p>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="rounded-2xl bg-gray-200 animate-pulse h-96" />
            ))}
          </div>
        )}

        {!loading && products.length > 0 && (
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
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
                  className="group relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-900/5 hover:shadow-lg transition-all duration-300 cursor-pointer"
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
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-[#3b82f6] uppercase tracking-wide">
                        {product.catalogue?.title || product.brand || ''}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {product.description}
                    </p>
                    
                    <div className="mb-4">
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
                              <span className="text-2xl font-bold text-gray-900">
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

                    <span className="text-sm font-semibold text-[#3b82f6] hover:text-[#a855f7] transition-colors">
                      {t('productGrid.learnMore')} →
                    </span>
                  </div>
                  </a>
                </AnimatedCard>
              )
            })}
          </div>
        )}

        <div className="mt-12 text-center">
          <button 
            onClick={() => navigate('/products')}
            className="rounded-md bg-[#3b82f6] px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-[#a855f7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b82f6] transition-colors"
          >
            {t('common.viewAllProducts')}
          </button>
        </div>
      </div>
    </section>
  )
}

export default ProductGrid
