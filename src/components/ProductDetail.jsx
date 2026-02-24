import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Footer from './Footer'
import AbstractBackground from './AbstractBackground'
import { getProductById } from '../services/productService'

const ProductDetail = () => {
  const { t } = useTranslation()
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  useEffect(() => {
    window.scrollTo(0, 0)
    let cancelled = false
    getProductById(id)
      .then((foundProduct) => {
        if (cancelled) return
        if (!foundProduct) {
          navigate('/')
          return
        }
        setProduct(foundProduct)
      })
      .catch(() => {
        if (!cancelled) navigate('/')
      })
    return () => { cancelled = true }
  }, [id, navigate])

  // Handle products — images are already normalized to URL strings by productService
  const getProductImages = () => {
    if (product?.images && product.images.length > 0) {
      return product.images
    }
    return product?.image ? [product.image] : []
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <p className="text-gray-600">Loading product details...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  const images = getProductImages()
  const originalPrice = product.price || 0
  const discount = product.discount || 0
  const discountedPrice = discount > 0 
    ? originalPrice * (1 - discount / 100) 
    : originalPrice

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: 'AED',
      minimumFractionDigits: 2,
    }).format(price)
  }

  return (
    <div className="min-h-screen bg-white">
      <main className="relative pt-8 pb-24 overflow-hidden">
        <AbstractBackground variant="subtle" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="mb-6 flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t('common.backToProducts')}
          </button>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Image Gallery */}
            <div>
              <div className="aspect-square overflow-hidden rounded-lg bg-gray-100 mb-4">
                <img
                  src={images[selectedImageIndex]}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`aspect-square overflow-hidden rounded-lg border-2 transition-all ${
                        selectedImageIndex === index
                        ? 'border-[#3b82f6] ring-2 ring-[#a855f7]/30'
                        : 'border-gray-200 hover:border-[#3b82f6]/50'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} view ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Information */}
            <div>
              <div className="mb-4">
                <span className="text-xs font-semibold text-[#3b82f6] uppercase tracking-wide">
                  {product.catalogue?.title || product.brand || 'Premium'}
                </span>
              </div>
              
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>

              {/* Rating Display */}
              {product.rating && (
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400'
                            : i < product.rating
                            ? 'text-yellow-400'
                            : 'text-gray-300'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-lg font-semibold text-gray-900">
                    {product.rating.toFixed(1)}
                  </span>
                  {product.totalReviews && (
                    <span className="text-sm text-gray-600">
                      ({product.totalReviews} {t('common.reviews')})
                    </span>
                  )}
                </div>
              )}

              {product.tagline && (
                <p className="text-xl text-gray-600 mb-6">
                  {product.tagline}
                </p>
              )}

              {/* Price Section */}
              <div className="mb-8 p-6 bg-gray-50 rounded-lg">
                {discount > 0 && (
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-flex items-center rounded-full bg-red-100 px-4 py-2 text-base font-semibold text-red-800">
                      {discount}% {t('common.off')}
                    </span>
                    <span className="text-lg text-gray-500 line-through">
                      {formatPrice(originalPrice)}
                    </span>
                  </div>
                )}
                <div className="flex items-baseline gap-3">
                  <span className="text-5xl font-bold text-gray-900">
                    {formatPrice(discountedPrice)}
                  </span>
                  {discount > 0 && (
                    <span className="text-lg text-blue-600 font-semibold">
                      {t('common.save')} {formatPrice(originalPrice - discountedPrice)}
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  {t('productDetail.productDescription')}
                </h2>
                {product.detailedDescription ? (
                  <div
                    className="text-lg text-gray-600 leading-relaxed mb-4 prose prose-gray max-w-none"
                    dangerouslySetInnerHTML={{ __html: product.detailedDescription }}
                  />
                ) : (
                  <p className="text-lg text-gray-600 leading-relaxed mb-4">
                    {product.description}
                  </p>
                )}
                {/* Attributes as quick tags */}
                {product.attributes && product.attributes.length > 0 && (
                  <div className="mt-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {t('productDetail.keySpecifications')}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {product.attributes.map((attr) => (
                        <span
                          key={attr.id || attr.name}
                          className="inline-flex items-center rounded-md bg-[#3b82f6]/10 px-3 py-1 text-sm font-medium text-[#3b82f6]"
                        >
                          {attr.name}: {attr.value}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Specifications */}
              {product.specifications && product.specifications.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    {t('productDetail.detailedSpecifications')}
                  </h2>
                  <dl className="space-y-4">
                    {product.specifications.map((spec, index) => (
                      <div key={index} className="flex justify-between border-b border-gray-200 pb-4">
                        <dt className="text-base font-medium text-gray-600">
                          {spec.label}
                        </dt>
                        <dd className="text-base text-gray-900">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* Features */}
              {product.features && product.features.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    {t('productDetail.keyFeatures')}
                  </h2>
                  <ul className="space-y-4">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        {feature.icon ? (
                          <span className="text-3xl mr-4">{feature.icon}</span>
                        ) : (
                          <svg className="w-6 h-6 text-[#3b82f6] mr-4 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                        <div>
                          <p className="text-lg font-medium text-gray-900 mb-1">
                            {feature.title}
                          </p>
                          <p className="text-base text-gray-600">
                            {feature.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => window.location.href = 'https://www.grabatoz.ae/'}
                  className="flex-1 rounded-md bg-[#3b82f6] px-8 py-4 text-base font-semibold text-white shadow-sm hover:bg-[#a855f7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b82f6] transition-colors"
                >
                  {t('common.buyNow')}
                </button>
                <button className="rounded-md border border-gray-300 bg-white px-8 py-4 text-base font-semibold text-gray-900 shadow-sm hover:bg-gray-50 transition-colors">
                  {t('common.downloadBrochure')}
                </button>
              </div>
            </div>
          </div>

          {/* Amazon-Style Feature Details with Images */}
          {product.featureDetails && product.featureDetails.length > 0 && (
            <div className="mt-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                {t('productDetail.productFeatures')}
              </h2>
              <div className="space-y-16">
                {product.featureDetails.map((feature, index) => (
                  <div
                    key={index}
                    className={`flex flex-col gap-8 ${
                      index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    } items-center`}
                  >
                    <div className="flex-1">
                      <img
                        src={feature.image}
                        alt={feature.title}
                        className="w-full h-auto rounded-lg shadow-lg"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        {feature.title}
                      </h3>
                      <p className="text-lg text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Customer Reviews Section */}
          {product.reviews && product.reviews.length > 0 && (
            <div className="mt-16 border-t border-gray-200 pt-16">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {t('productDetail.customerReviews')}
                </h2>
                {product.rating && (
                  <div className="flex items-center gap-4 mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-6 h-6 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400'
                              : i < product.rating
                              ? 'text-yellow-400'
                              : 'text-gray-300'
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-2xl font-bold text-gray-900">
                      {product.rating.toFixed(1)} {t('common.outOf')} 5
                    </span>
                    {product.totalReviews && (
                      <span className="text-lg text-gray-600">
                        {t('common.basedOn')} {product.totalReviews} {t('common.reviews')}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {product.reviews.map((review) => (
                  <div
                    key={review.id}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-lg font-semibold text-gray-900">
                            {review.customerName}
                          </h4>
                          {review.verified && (
                            <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                              {t('productDetail.verifiedPurchase')}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating
                                    ? 'text-yellow-400'
                                    : 'text-gray-300'
                                }`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                          <span className="text-sm text-gray-600">
                            {new Date(review.date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </span>
                        </div>
                        <h5 className="text-base font-semibold text-gray-900 mb-2">
                          {review.title}
                        </h5>
                        <p className="text-base text-gray-600 leading-relaxed">
                          {review.comment}
                        </p>
                      </div>
                    </div>
                    {review.helpful !== undefined && (
                      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100">
                        <span className="text-sm text-gray-600">
                          {t('productDetail.helpful')} ({review.helpful})
                        </span>
                        <button className="text-sm text-[#3b82f6] hover:text-[#a855f7] font-medium">
                          {t('productDetail.report')}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default ProductDetail
