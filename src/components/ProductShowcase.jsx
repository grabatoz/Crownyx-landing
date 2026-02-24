import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import AbstractBackground from './AbstractBackground'
import SectionDivider from './SectionDivider'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const ProductShowcase = ({ product }) => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [headerRef, isHeaderVisible] = useScrollAnimation({ threshold: 0.1, resetOnExit: true })

  if (!product) return null

  const images = product.images || [product.image]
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

  const handleViewDetails = () => {
    if (product.hasDetailPage) {
      navigate(`/product/${product.id}`)
    } else {
      window.location.href = 'https://www.crownexcel.ae/'
    }
  }

  return (
    <section id="products" className="relative bg-white pt-16 pb-24 sm:pt-20 sm:pb-32 overflow-hidden section-continuity -mt-24">
      <AbstractBackground variant="gradient" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 ref={headerRef} className={`text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl ${isHeaderVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
            {product.name}
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            {product.description}
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-auto lg:max-w-5xl lg:grid-cols-2">
          {/* Image Gallery */}
          <div className="lg:pr-8">
            <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
              <img
                src={images[selectedImageIndex]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-4">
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

          {/* Product Details */}
          <div className="lg:pl-8">
            <div className="lg:max-w-lg">
              {/* Price Section */}
              <div className="mb-6">
                {discount > 0 && (
                  <div className="flex items-center gap-3 mb-2">
                    <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-800">
                      {discount}% OFF
                    </span>
                    <span className="text-sm text-gray-500 line-through">
                      {formatPrice(originalPrice)}
                    </span>
                  </div>
                )}
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-gray-900">
                    {formatPrice(discountedPrice)}
                  </span>
                  {discount > 0 && (
                    <span className="text-sm text-blue-600 font-semibold">
                      {t('common.save')} {formatPrice(originalPrice - discountedPrice)}
                    </span>
                  )}
                </div>
              </div>

              <h3 className="text-2xl font-semibold text-gray-900">
                {t('productShowcase.productSpecifications')}
              </h3>
              
              {product.specifications && (
                <dl className="mt-6 space-y-4">
                  {product.specifications.map((spec, index) => (
                    <div key={index} className="flex justify-between border-b border-gray-200 pb-4">
                      <dt className="text-sm font-medium text-gray-600">
                        {spec.label}
                      </dt>
                      <dd className="text-sm text-gray-900">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">
                  {t('productShowcase.keyHighlights')}
                </h4>
                <ul className="space-y-3">
                  {product.features?.slice(0, 4).map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-2xl mr-3">{feature.icon}</span>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {feature.title}
                        </p>
                        <p className="text-sm text-gray-600">
                          {feature.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 flex gap-4">
                <button 
                  onClick={handleViewDetails}
                  className="flex-1 rounded-md bg-[#3b82f6] px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-[#a855f7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b82f6] transition-colors"
                >
                  {t('productShowcase.viewFullDetails')}
                </button>
                <button className="rounded-md border border-gray-300 bg-white px-6 py-3 text-base font-semibold text-gray-900 shadow-sm hover:bg-gray-50 transition-colors">
                  {t('common.downloadBrochure')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section Divider for Continuity */}
      <SectionDivider variant="gradient" fromColor="rgba(255, 255, 255, 0)" toColor="rgba(249, 250, 251, 1)" />
    </section>
  )
}

export default ProductShowcase
