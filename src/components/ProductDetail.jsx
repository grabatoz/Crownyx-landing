import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Footer from './Footer'
import AbstractBackground from './AbstractBackground'
import InStoreModal from './InStoreModal'
import { getProductById, getProducts } from '../services/productService'

const MAX_REVIEWS = 20
const INITIAL_REVIEWS = 3

const PlayIconOverlay = ({ size = 'md', className = '' }) => {
  const isSmall = size === 'sm'
  return (
    <div className={`absolute inset-0 flex items-center justify-center bg-gray-500/15 rounded-lg pointer-events-none ${className}`}>
      <div className={`rounded-full bg-white/95 flex items-center justify-center shadow-lg ${isSmall ? 'w-8 h-8' : 'w-10 h-10 sm:w-14 sm:h-14'}`}>
        <svg className={`text-gray-900 ml-0.5 fill-current ${isSmall ? 'w-4 h-4' : 'w-5 h-5 sm:w-6 sm:h-6'}`} viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>
    </div>
  )
}

const ProductDetail = () => {
  const { t } = useTranslation()
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [reviewsToShow, setReviewsToShow] = useState(INITIAL_REVIEWS)
  const [similarProducts, setSimilarProducts] = useState([])
  const [inStoreModalOpen, setInStoreModalOpen] = useState(false)
  const [fullscreenImageOpen, setFullscreenImageOpen] = useState(false)
  const [imageGalleryHovered, setImageGalleryHovered] = useState(false)
  const lastManualChangeRef = useRef(0)
  const thumbnailRefs = useRef([])
  const thumbnailContainerRef = useRef(null)
  const mainVideoRef = useRef(null)
  const fullscreenVideoRef = useRef(null)
  const featureVideoRefs = useRef({})
  const [mainVideoPlaying, setMainVideoPlaying] = useState(false)
  const [fullscreenVideoPlaying, setFullscreenVideoPlaying] = useState(false)
  const [featureVideoPlayingKey, setFeatureVideoPlayingKey] = useState(null)

  // Local Variation States
  const [selectedColor, setSelectedColor] = useState(null)
  const [selectedOS, setSelectedOS] = useState(null)

  // Auto-select first available color/OS when product changes
  useEffect(() => {
    if (product) {
      if (product.colors?.length > 0) {
        const firstInStock = product.colors.find((c) => c.stock > 0)
        setSelectedColor(firstInStock || product.colors[0])
      } else {
        setSelectedColor(null)
      }

      if (product.osOptions?.length > 0) {
        const firstInStock = product.osOptions.find((o) => o.stock > 0)
        setSelectedOS(firstInStock || product.osOptions[0])
      } else {
        setSelectedOS(null)
      }
    }
  }, [product])

  // Pricing override calculations
  const activePrice = (() => {
    if (!product) return null
    if (selectedColor && selectedColor.price !== null && selectedColor.price !== undefined) {
      return selectedColor.price
    }
    if (selectedOS && selectedOS.price !== null && selectedOS.price !== undefined) {
      return selectedOS.price
    }
    return product.price
  })()

  // Handle products — images are already normalized to URL strings by productService
  const getProductImages = () => {
    if (product?.images && product.images.length > 0) {
      return product.images
    }
    return product?.image ? [product.image] : []
  }

  // Image override logic
  const getDisplayedImages = () => {
    const defaultImages = getProductImages()
    if (selectedColor && selectedColor.image) {
      const idx = defaultImages.indexOf(selectedColor.image)
      if (idx !== -1) {
        return defaultImages
      } else {
        return [selectedColor.image, ...defaultImages]
      }
    }
    return defaultImages
  }

  // Stock out calculation
  const isOutOfStock = (() => {
    if (!product) return false
    if (!product.showStockOut) return false
    if (selectedColor && selectedColor.stock <= 0) return true
    if (selectedOS && selectedOS.stock <= 0) return true
    return false
  })()

  const cannotPurchase = !product?.canPurchase || isOutOfStock

  const renderOptionGroup = (title, options, activeId, onSelect, layout = 'BUTTONS', isColor = false, isOS = false) => {
    return (
      <div className="space-y-3">
        <span className="text-sm font-bold text-gray-900 block">
          {title.endsWith(':') || title.includes(':') ? title : `${title}:`}
        </span>
        {layout === 'CARDS' ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {options.map((opt) => {
              const isActive = opt.id === activeId
              const isOptOutOfStock = opt.showStockOut && !opt.inStock
              // Calculate final override or base price with discount
              const finalPrice = opt.price !== null && opt.price !== undefined
                ? (opt.price * (100 - (opt.discount || product?.discount || 0))) / 100
                : (product?.price !== null && product?.price !== undefined
                  ? (product.price * (100 - (product.discount || 0))) / 100
                  : null)
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => !isOptOutOfStock && onSelect(opt)}
                  className={`relative p-4 rounded-xl border transition-all duration-200 flex flex-col items-center justify-center text-center gap-2 w-full min-h-[160px] focus:outline-none ${
                    isActive
                      ? 'border-[#3b82f6] bg-[#3b82f6]/5 ring-1 ring-[#3b82f6]'
                      : 'border-gray-200 bg-white hover:border-gray-300 text-gray-700'
                  } ${isOptOutOfStock ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  {opt.image && (
                    <img src={opt.image} alt={opt.label || opt.color || opt.name} className="w-16 h-16 object-contain rounded-md shrink-0 mb-1" />
                  )}
                  {isColor && !opt.image && (
                    <span
                      className="w-8 h-8 rounded-full border border-gray-300 shadow-inner shrink-0 mb-1"
                      style={{
                        backgroundColor: opt.color.startsWith('#') || ['red', 'blue', 'green', 'black', 'white', 'yellow', 'gray', 'purple', 'pink', 'orange'].includes(opt.color.toLowerCase())
                          ? opt.color
                          : '#ccc'
                      }}
                    ></span>
                  )}
                  <span className="text-sm font-medium text-gray-800 leading-tight">
                    {opt.label || opt.color || opt.name}
                  </span>
                  {finalPrice !== null && (
                    <span className="text-sm font-bold text-gray-950 mt-1 block">
                      AED {finalPrice.toFixed(2)}
                    </span>
                  )}
                  {isOptOutOfStock && (
                    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-xl">
                      <div className="absolute top-1/2 left-1/2 w-[150%] h-[1.5px] bg-gray-400/60 dark:bg-gray-500/60 -translate-x-1/2 -translate-y-1/2 rotate-[25deg]"></div>
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            {options.map((opt) => {
              const isActive = opt.id === activeId
              const isOptOutOfStock = opt.showStockOut && !opt.inStock
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => !isOptOutOfStock && onSelect(opt)}
                  className={`relative px-6 py-3 text-sm font-medium rounded-xl border transition-all duration-200 flex items-center justify-center gap-2 min-w-[90px] focus:outline-none ${
                    isActive
                      ? 'bg-[#3b82f6]/10 border-[#3b82f6] text-[#3b82f6] font-semibold'
                      : 'bg-white border-gray-300 text-gray-800 hover:border-gray-400'
                  } ${isOptOutOfStock ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  {isColor && !opt.image && (
                    <span
                      className="w-4 h-4 rounded-full border border-gray-300 shadow-inner shrink-0"
                      style={{
                        backgroundColor: opt.color.startsWith('#') || ['red', 'blue', 'green', 'black', 'white', 'yellow', 'gray', 'purple', 'pink', 'orange'].includes(opt.color.toLowerCase())
                          ? opt.color
                          : '#ccc'
                      }}
                    ></span>
                  )}
                  <span>
                    {opt.label || opt.color || opt.name}
                  </span>
                  {isOptOutOfStock && (
                    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-xl">
                      <div className="absolute top-1/2 left-1/2 w-[141%] h-[1.5px] bg-gray-400 -translate-x-1/2 -translate-y-1/2 rotate-45 transform origin-center"></div>
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  const PAUSE_AFTER_MANUAL_MS = 10000
  const markManualChange = () => { lastManualChangeRef.current = Date.now() }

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
        setReviewsToShow(INITIAL_REVIEWS)
      })
      .catch(() => {
        if (!cancelled) navigate('/')
      })
    return () => { cancelled = true }
  }, [id, navigate])

  useEffect(() => {
    if (!product?.catalogueId) {
      setSimilarProducts([])
      return
    }
    let cancelled = false
    getProducts({ catalogueId: product.catalogueId, limit: 8 })
      .then(({ data }) => {
        if (cancelled) return
        setSimilarProducts(data.filter((p) => p.id !== product.id))
      })
      .catch(() => {
        if (!cancelled) setSimilarProducts([])
      })
    return () => { cancelled = true }
  }, [product?.id, product?.catalogueId])

  // Auto-rotate main image every 5 seconds (paused when fullscreen, hover, or recent manual change)
  const imageCount = product ? getDisplayedImages().length : 0
  useEffect(() => {
    setMainVideoPlaying(false)
    if (fullscreenImageOpen) setFullscreenVideoPlaying(false)
  }, [selectedImageIndex, fullscreenImageOpen])

  useEffect(() => {
    if (imageCount <= 1 || fullscreenImageOpen) return
    const timer = setInterval(() => {
      if (imageGalleryHovered) return
      if (Date.now() - lastManualChangeRef.current < PAUSE_AFTER_MANUAL_MS) return
      setSelectedImageIndex((prev) => (prev + 1) % imageCount)
    }, 5000)
    return () => clearInterval(timer)
  }, [imageCount, fullscreenImageOpen, imageGalleryHovered])

  useEffect(() => {
    if (!fullscreenImageOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleEsc = (e) => { if (e.key === 'Escape') setFullscreenImageOpen(false) }
    window.addEventListener('keydown', handleEsc)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleEsc)
    }
  }, [fullscreenImageOpen])

  // Handle ArrowUp/ArrowDown to change image and pause auto-rotate
  useEffect(() => {
    if (!product || imageCount <= 1) return
    const handleKey = (e) => {
      const target = document.activeElement
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedImageIndex((prev) => (prev - 1 + imageCount) % imageCount)
        markManualChange()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedImageIndex((prev) => (prev + 1) % imageCount)
        markManualChange()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [product?.id, imageCount])

  const isVideoUrl = (url) => {
    if (!url || typeof url !== 'string') return false
    const u = url.toLowerCase()
    return /\.(mp4|webm|mov|ogg|ogv)(\?|$)/.test(u) || u.includes('/video/')
  }



  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <p className="text-gray-600">{t('common.loadingProductDetails')}</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  const images = getDisplayedImages()

  const isComingSoon = product.status === 'COMING_SOON'

  const variationOptions = product.variations?.length > 0 ? [
    {
      id: product.id,
      label: product.variationLabel || 'Current',
      image: product.image || (product.images && product.images[0]) || '',
      inStock: product.colors?.length > 0 ? product.colors.some(c => c.stock > 0) : (product.osOptions?.length > 0 ? product.osOptions.some(o => o.stock > 0) : true),
      showStockOut: product.showStockOut
    },
    ...product.variations.map(v => ({
      id: v.linkedProductId,
      label: v.label,
      image: v.linkedProduct?.image || '',
      inStock: v.linkedProduct ? (v.linkedProduct.colors?.length > 0 ? v.linkedProduct.colors.some(c => c.stock > 0) : (v.linkedProduct.osOptions?.length > 0 ? v.linkedProduct.osOptions.some(o => o.stock > 0) : true)) : true,
      showStockOut: v.linkedProduct ? v.linkedProduct.showStockOut : true
    }))
  ] : []

  const modelOptions = product.models?.length > 0 ? [
    {
      id: product.id,
      label: product.modelLabel || 'Current',
      image: product.image || (product.images && product.images[0]) || '',
      inStock: product.colors?.length > 0 ? product.colors.some(c => c.stock > 0) : (product.osOptions?.length > 0 ? product.osOptions.some(o => o.stock > 0) : true),
      showStockOut: product.showStockOut
    },
    ...product.models.map(m => ({
      id: m.linkedProductId,
      label: m.label,
      image: m.linkedProduct?.image || '',
      inStock: m.linkedProduct ? (m.linkedProduct.colors?.length > 0 ? m.linkedProduct.colors.some(c => c.stock > 0) : (m.linkedProduct.osOptions?.length > 0 ? m.linkedProduct.osOptions.some(o => o.stock > 0) : true)) : true,
      showStockOut: m.linkedProduct ? m.linkedProduct.showStockOut : true
    }))
  ] : []

  const colorOptions = product.colors?.map(c => ({
    id: c.id,
    color: c.color,
    image: c.image,
    price: c.price,
    inStock: c.stock > 0,
    showStockOut: product.showStockOut
  })) || []

  const osOptions = product.osOptions?.map(o => ({
    id: o.id,
    name: o.name,
    image: o.image,
    price: o.price,
    inStock: o.stock > 0,
    showStockOut: product.showStockOut
  })) || []

  const handleColorSelect = (opt) => {
    setSelectedColor(opt)
    setSelectedImageIndex(0)
    markManualChange()
  }

  const handleOSSelect = (opt) => {
    setSelectedOS(opt)
    markManualChange()
  }

  const handleVariationSelect = (opt) => {
    if (opt.id !== product.id) {
      navigate(`/product/${opt.id}`)
    }
  }

  const formatReviewDate = (value) => {
    if (value == null || value === '') return ''
    const d = new Date(value)
    if (Number.isNaN(d.getTime())) return ''
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="min-h-screen bg-white">
      <main className="relative pt-24 sm:pt-32 pb-24 overflow-hidden">
        <AbstractBackground variant="subtle" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 z-10">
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

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            {/* Left column: Image only */}
            <div>
            {/* Image Gallery - mobile/tablet: main image top, thumbnails below; lg+: thumbnails left, main image right */}
            <div
              className="flex flex-col lg:flex-row gap-3 lg:items-center"
              onMouseEnter={() => setImageGalleryHovered(true)}
              onMouseLeave={() => setImageGalleryHovered(false)}
            >
              {images.length > 1 && (
                <div className="flex flex-row lg:flex-col gap-2 flex-shrink-0 lg:w-20 w-full lg:order-1 order-2 items-center justify-center lg:justify-start">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      markManualChange()
                      const next = (selectedImageIndex - 1 + images.length) % images.length
                      setSelectedImageIndex(next)
                      thumbnailRefs.current[next]?.scrollIntoView?.({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
                    }}
                    className="hidden lg:flex w-8 h-8 rounded-full bg-white shadow-sm border border-gray-200 items-center justify-center hover:bg-gray-50 transition-colors shrink-0"
                    aria-label={t('common.previousImage')}
                  >
                    <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      markManualChange()
                      const prev = (selectedImageIndex - 1 + images.length) % images.length
                      setSelectedImageIndex(prev)
                      thumbnailRefs.current[prev]?.scrollIntoView?.({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
                    }}
                    className="flex lg:hidden w-8 h-8 rounded-full bg-white shadow-sm border border-gray-200 items-center justify-center hover:bg-gray-50 transition-colors shrink-0"
                    aria-label={t('common.previousImage')}
                  >
                    <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l7-7-7-7" />
                    </svg>
                  </button>
                  <div
                    ref={thumbnailContainerRef}
                    className="flex flex-row lg:flex-col gap-2 overflow-x-auto overflow-y-hidden lg:overflow-x-visible lg:overflow-y-auto pr-1 lg:h-[360px] py-2 lg:py-0 shrink-0 lg:max-h-[360px] max-w-full lg:max-w-none"
                  >
                    {images.map((media, index) => {
                      const isVideo = isVideoUrl(media)
                      return (
                        <button
                          key={index}
                          ref={(el) => { thumbnailRefs.current[index] = el }}
                          type="button"
                          onClick={() => {
                            markManualChange()
                            setSelectedImageIndex(index)
                            thumbnailRefs.current[index]?.scrollIntoView?.({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
                          }}
                          className={`h-16 w-16 overflow-hidden rounded-lg border-2 transition-all shrink-0 flex-shrink-0 relative ${
                            selectedImageIndex === index
                              ? 'border-[#3b82f6] ring-2 ring-[#3b82f6]/40'
                              : 'border-gray-200 hover:border-[#3b82f6]/60'
                          }`}
                        >
                          {isVideo ? (
                            <>
                              <video
                                src={media}
                                muted
                                playsInline
                                preload="metadata"
                                className="h-full w-full object-cover"
                              />
                              <PlayIconOverlay size="sm" />
                            </>
                          ) : (
                            <img
                              src={media}
                              alt={t('common.productViewAlt', { name: product.name, num: index + 1 })}
                              className="h-full w-full object-cover"
                            />
                          )}
                        </button>
                      )
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      markManualChange()
                      const next = (selectedImageIndex + 1) % images.length
                      setSelectedImageIndex(next)
                      thumbnailRefs.current[next]?.scrollIntoView?.({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
                    }}
                    className="hidden lg:flex w-8 h-8 rounded-full bg-white shadow-sm border border-gray-200 items-center justify-center hover:bg-gray-50 transition-colors shrink-0"
                    aria-label={t('common.nextImage')}
                  >
                    <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      markManualChange()
                      const next = (selectedImageIndex + 1) % images.length
                      setSelectedImageIndex(next)
                      thumbnailRefs.current[next]?.scrollIntoView?.({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
                    }}
                    className="flex lg:hidden w-8 h-8 rounded-full bg-white shadow-sm border border-gray-200 items-center justify-center hover:bg-gray-50 transition-colors shrink-0"
                    aria-label={t('common.nextImage')}
                  >
                    <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}
              <div
                role="button"
                tabIndex={0}
                onClick={() => {
                  markManualChange()
                  if (!isVideoUrl(images[selectedImageIndex])) setFullscreenImageOpen(true)
                }}
                onKeyDown={(e) => e.key === 'Enter' && !isVideoUrl(images[selectedImageIndex]) && setFullscreenImageOpen(true)}
                className="flex-1 min-w-0 relative w-full max-w-[480px] aspect-[4/3] overflow-hidden rounded-lg bg-gray-100 group cursor-pointer order-1 lg:order-2"
              >
                {isVideoUrl(images[selectedImageIndex]) ? (
                  <>
                    <video
                      key={selectedImageIndex}
                      ref={mainVideoRef}
                      src={images[selectedImageIndex]}
                      controls={mainVideoPlaying}
                      controlsList="nodownload noplaybackrate"
                      disablePictureInPicture
                      playsInline
                      className="h-full w-full object-contain animate-product-image-fade"
                      onPlay={() => setMainVideoPlaying(true)}
                      onPause={() => setMainVideoPlaying(false)}
                      onEnded={() => setMainVideoPlaying(false)}
                    />
                    {!mainVideoPlaying && (
                      <div
                        className="absolute inset-0 cursor-pointer z-10"
                        onClick={(e) => { e.stopPropagation(); mainVideoRef.current?.play() }}
                        aria-hidden
                      >
                        <PlayIconOverlay />
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setFullscreenImageOpen(true) }}
                      className="absolute top-2 right-2 z-10 w-9 h-9 rounded-lg bg-black/50 hover:bg-black/70 flex items-center justify-center text-white transition-colors"
                      aria-label={t('common.imageFullscreenView')}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      </svg>
                    </button>
                  </>
                ) : (
                  <img
                    key={selectedImageIndex}
                    src={images[selectedImageIndex]}
                    alt={product.name}
                    className="h-full w-full object-contain animate-product-image-fade"
                  />
                )}
              </div>
            </div>
            </div>

            {/* Product Information */}
            <div>
              <div className="mb-4">
                <span className="text-xs font-semibold text-[#3b82f6] uppercase tracking-wide">
                  {product.catalogue?.title || product.brand || t('common.premium')}
                </span>
              </div>
              
              <h1 className="text-[1.20rem] font-bold text-gray-900 mb-4">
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

              {/* Pricing Display */}
              {activePrice !== null && activePrice !== undefined && (
                <div className="flex items-baseline gap-3 mb-6">
                  {product.discount > 0 ? (
                    <>
                      <span className="text-2xl font-bold text-[#B87333]">
                        AED {((activePrice * (100 - product.discount)) / 100).toFixed(2)}
                      </span>
                      <span className="text-sm text-gray-500 line-through">
                        AED {activePrice.toFixed(2)}
                      </span>
                      <span className="text-xs font-semibold text-red-600 bg-red-100 px-2 py-0.5 rounded">
                        {product.discount}% OFF
                      </span>
                    </>
                  ) : (
                    <span className="text-2xl font-bold text-gray-900">
                      AED {activePrice.toFixed(2)}
                    </span>
                  )}
                </div>
              )}

              {product.tagline && (
                <p className="text-[1rem] text-gray-600 mb-6">
                  {product.tagline}
                </p>
              )}

              {isComingSoon && (
                <div className="mb-6">
                  <div className="rounded-xl border-2 border-red-200 bg-gradient-to-br from-red-50 to-red-100/80 p-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-200/80">
                        <svg className="h-6 w-6 text-red-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xl font-bold text-red-600">{t('common.comingSoon')}</p>
                        <p className="text-sm text-red-700/90">{t('productDetail.comingSoonHint') || 'Visit our store to learn more about availability.'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                {!isComingSoon && (
                  cannotPurchase ? (
                    <button
                      type="button"
                      disabled
                      className="flex-1 rounded-md bg-gray-100 border border-gray-200 text-gray-400 px-8 py-4 text-base font-semibold text-center cursor-not-allowed"
                    >
                      {!product.canPurchase ? t('common.notAvailable') || 'Not Available' : t('common.outOfStock') || 'Out of Stock'}
                    </button>
                  ) : (
                    <a
                      href={product.ctaLink || 'https://www.crownexcel.ae/'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 rounded-md bg-[#3b82f6] px-8 py-4 text-base font-semibold text-white shadow-sm hover:bg-[#a855f7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b82f6] transition-colors text-center inline-block"
                    >
                      {t('common.buyNow')}
                    </a>
                  )
                )}
                <button
                  type="button"
                  onClick={() => setInStoreModalOpen(true)}
                  className={`rounded-md border border-gray-300 bg-white px-8 py-4 text-base font-semibold text-gray-900 shadow-sm hover:bg-gray-50 transition-colors ${isComingSoon ? 'flex-1 sm:max-w-xs' : 'flex-1'}`}
                >
                  {t('common.inStore')}
                </button>
              </div>

              {/* Variation Selection Groups */}
              {(variationOptions.length > 0 || modelOptions.length > 0 || colorOptions.length > 0 || osOptions.length > 0) && (
                <div className="space-y-6 mb-8 border-t border-b border-gray-100 py-6">
                  {variationOptions.length > 0 &&
                    renderOptionGroup(
                      (t('common.variation') || 'Variation') + ': ' + (product.variationLabel || ''),
                      variationOptions,
                      product.id,
                      handleVariationSelect,
                      product.variationLayout || 'BUTTONS'
                    )}
                  {modelOptions.length > 0 &&
                    renderOptionGroup(
                      (t('common.model') || 'Model') + ': ' + (product.modelLabel || ''),
                      modelOptions,
                      product.id,
                      handleVariationSelect,
                      product.modelLayout || 'BUTTONS'
                    )}
                  {colorOptions.length > 0 &&
                    renderOptionGroup(
                      (t('common.color') || 'Color') + ': ' + (selectedColor?.color || ''),
                      colorOptions,
                      selectedColor?.id,
                      handleColorSelect,
                      product.colorLayout || 'CARDS',
                      true,
                      false
                    )}
                  {osOptions.length > 0 &&
                    renderOptionGroup(
                      (t('common.os') || 'Operating System') + ': ' + (selectedOS?.name || ''),
                      osOptions,
                      selectedOS?.id,
                      handleOSSelect,
                      product.osLayout || 'BUTTONS',
                      false,
                      true
                    )}
                </div>
              )}
            </div>
          </div>

          {/* Product Description | Key Features - side by side */}
          <div className={`mt-12 ${product.keyFeatures?.length > 0 ? 'grid grid-cols-1 gap-8 lg:gap-12 lg:grid-cols-[1.2fr_1fr]' : ''}`}>
            <div className={product.keyFeatures?.length > 0 ? 'lg:pr-8' : ''}>
              <h2 className="text-2xl font-semibold text-gray-900 mb-5">
                {t('productDetail.productDescription')}
              </h2>
              {product.detailedDescription ? (
                <div
                  className="text-base text-gray-600 leading-relaxed prose prose-gray max-w-none prose-p:my-3"
                  dangerouslySetInnerHTML={{ __html: product.detailedDescription }}
                />
              ) : (() => {
                const desc = product.description || ''
                const items = desc
                  .split(/\n|(?:\s+[–—-]\s+)|(?:\s+•\s+)/)
                  .map((s) => s.trim())
                  .filter(Boolean)
                if (items.length > 1) {
                  return (
                    <ul className="space-y-2 text-base text-gray-600 leading-relaxed list-none">
                      {items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#3b82f6] mt-1.5 shrink-0">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )
                }
                return (
                  <p className="text-base text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                )
              })()}
            </div>
            {product.keyFeatures?.length > 0 && (
              <div className="pt-8 mt-4 border-t border-gray-200 lg:pt-0 lg:mt-0 lg:border-t-0 lg:border-l lg:pl-10 lg:border-gray-200">
                <h2 className="text-2xl font-semibold text-gray-900 mb-5">
                  {t('productDetail.keyFeatures')}
                </h2>
                <ul className="space-y-3">
                  {product.keyFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-base text-gray-900">
                      <span className="text-[#B87333] mt-1 shrink-0">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Feature Details with Images (mode: imageOnly | imageText) */}
          {product.featureDetails && product.featureDetails.length > 0 && (
            <div className="mt-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                {t('productDetail.productFeatures')}
              </h2>
              <div className="space-y-10">
                {product.featureDetails
                  .filter((d) => {
                    const url = typeof d.image === 'string' ? d.image : d.image?.url
                    return !!url
                  })
                  .map((detail, index) => {
                    const imageUrl = typeof detail.image === 'string'
                      ? detail.image
                      : detail.image?.url
                    const mediaKey = `${detail.order ?? index}-${imageUrl}`
                    const isVideo = isVideoUrl(imageUrl)
                    const isPlaying = featureVideoPlayingKey === mediaKey
                    const renderFeatureMedia = () => (
                      <div className="relative w-full h-full min-h-0 flex items-center justify-center">
                        {isVideo ? (
                          <>
                            <video
                              ref={(el) => { featureVideoRefs.current[mediaKey] = el }}
                              src={imageUrl}
                              controls={isPlaying}
                              controlsList="nodownload noplaybackrate"
                              disablePictureInPicture
                              playsInline
                              className="w-full h-full object-contain"
                              onPlay={() => setFeatureVideoPlayingKey(mediaKey)}
                              onPause={() => setFeatureVideoPlayingKey(null)}
                              onEnded={() => setFeatureVideoPlayingKey(null)}
                            />
                            {!isPlaying && (
                              <div
                                className="absolute inset-0 cursor-pointer z-10 flex items-center justify-center"
                                onClick={() => featureVideoRefs.current[mediaKey]?.play()}
                                aria-hidden
                              >
                                <PlayIconOverlay />
                              </div>
                            )}
                          </>
                        ) : (
                          <img
                            src={imageUrl}
                            alt={detail.title || ''}
                            className="max-w-full max-h-full object-contain"
                          />
                        )}
                      </div>
                    )
                    if (detail.mode === 'imageOnly') {
                      return (
                        <div key={detail.order ?? imageUrl} className="w-full h-[480px] overflow-hidden rounded-lg shadow-lg bg-gray-50 flex items-center justify-center">
                          {renderFeatureMedia()}
                        </div>
                      )
                    }
                    return (
                      <div
                        key={detail.order ?? imageUrl}
                        className={`flex flex-col gap-6 items-center ${
                          index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                        }`}
                      >
                        <div className="flex-1 w-full min-w-0 h-[480px] overflow-hidden rounded-lg shadow-lg bg-gray-50 flex items-center justify-center">
                          {renderFeatureMedia()}
                        </div>
                        <div className="flex-1">
                          {detail.title && (
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                              {detail.title}
                            </h3>
                          )}
                          {detail.description && (
                            <p className="text-lg text-gray-600 leading-relaxed">
                              {detail.description}
                            </p>
                          )}
                        </div>
                      </div>
                    )
                  })}
              </div>
            </div>
          )}

          {/* Detail Specification - above Customer Reviews (only when specs exist) */}
          {product.specifications?.length > 0 && (
            <div className="mt-12 border-t border-gray-200 pt-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-5">
                {t('productDetail.detailedSpecifications')}
              </h2>
              <dl className="space-y-0">
                {product.specifications.map((spec, index) => (
                  <div key={index} className="grid grid-cols-[10rem_1fr] gap-6 py-4 border-b border-gray-200 items-baseline">
                    <dt className="text-base font-medium text-gray-600 shrink-0">
                      {spec.label}
                    </dt>
                    <dd className="text-base text-gray-900 text-left min-w-0">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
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
                {product.reviews.slice(0, reviewsToShow).map((review) => (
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
                            {formatReviewDate(review.date) || '—'}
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
                  </div>
                ))}
              </div>
              {product.reviews.length > INITIAL_REVIEWS && reviewsToShow < Math.min(product.reviews.length, MAX_REVIEWS) && (
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      const scrollY = window.scrollY
                      setReviewsToShow((prev) => Math.min(product.reviews.length, MAX_REVIEWS))
                      requestAnimationFrame(() => {
                        requestAnimationFrame(() => window.scrollTo(0, scrollY))
                      })
                    }}
                    className="rounded-md bg-[#B87333] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#9a6029] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B87333] transition-colors"
                  >
                    {t('productDetail.viewMoreReviews')}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Similar products from same catalogue */}
          {similarProducts.length > 0 && (
            <div className="mt-16 border-t border-gray-200 pt-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                {t('productDetail.similarProducts')}
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {similarProducts.map((p) => {
                  const pIsComingSoon = p.status === 'COMING_SOON'
                  const primaryImage = p.image || p.images?.[0] || ''
                  return (
                    <Link
                      key={p.id}
                      to={`/product/${p.id}`}
                      className="group relative overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-gray-900/5 hover:shadow-xl transition-all duration-300 block"
                    >
                      <div className="aspect-square overflow-hidden bg-gray-100">
                        <img
                          src={primaryImage}
                          alt={p.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                      <div className="p-4">
                        {p.brand && (
                          <span className="text-xs font-semibold text-[#3b82f6] uppercase tracking-wide">
                            {p.brand}
                          </span>
                        )}
                        <h3 className="text-lg font-semibold text-gray-900 mt-1 mb-2 line-clamp-2">
                          {p.name}
                        </h3>
                        {pIsComingSoon && (
                          <div className="mt-2">
                            <span className="text-lg font-semibold text-red-600">
                              {t('common.comingSoon')}
                            </span>
                          </div>
                        )}
                        <span className="mt-3 inline-block text-sm font-medium text-[#B87333] group-hover:underline">
                          {t('common.viewDetails')}
                        </span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />

      <InStoreModal isOpen={inStoreModalOpen} onClose={() => setInStoreModalOpen(false)} />

      {fullscreenImageOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={() => setFullscreenImageOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t('common.imageFullscreenView')}
        >
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setFullscreenImageOpen(false) }}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label={t('common.close')}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedImageIndex((prev) => (prev - 1 + images.length) % images.length)
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                aria-label={t('common.previousImage')}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedImageIndex((prev) => (prev + 1) % images.length)
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                aria-label={t('common.nextImage')}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
          {isVideoUrl(images[selectedImageIndex]) ? (
            <div className="relative flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <video
                ref={fullscreenVideoRef}
                src={images[selectedImageIndex]}
                controls={fullscreenVideoPlaying}
                controlsList="nodownload noplaybackrate"
                disablePictureInPicture
                playsInline
                className="max-w-[90vw] max-h-[90vh] w-auto h-auto object-contain"
                onPlay={() => setFullscreenVideoPlaying(true)}
                onPause={() => setFullscreenVideoPlaying(false)}
                onEnded={() => setFullscreenVideoPlaying(false)}
              />
              {!fullscreenVideoPlaying && (
                <div
                  className="absolute inset-0 flex items-center justify-center cursor-pointer"
                  onClick={() => fullscreenVideoRef.current?.play()}
                  aria-hidden
                >
                  <PlayIconOverlay className="!bg-gray-500/20" />
                </div>
              )}
            </div>
          ) : (
            <img
              src={images[selectedImageIndex]}
              alt={product.name}
              className="max-w-[90vw] max-h-[90vh] w-auto h-auto object-contain"
              onClick={(e) => e.stopPropagation()}
              draggable={false}
            />
          )}
        </div>
      )}
    </div>
  )
}

export default ProductDetail
