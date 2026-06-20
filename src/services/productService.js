/**
 * Product API Service
 * Public endpoints for fetching products on the landing page.
 *
 * GET /products?catalogueId=xxx&page=1&limit=10  — paginated product list
 * GET /products/:id                               — single product detail
 *
 * All public (no auth). Prices/decimals come as strings from Prisma.
 */

const getApiBaseUrl = () => {
  return import.meta.env.VITE_API_BASE_URL || ''
}

function buildUrl(path) {
  const baseUrl = getApiBaseUrl()
  return baseUrl
    ? `${baseUrl.replace(/\/$/, '')}${path}`
    : `/api/v1${path}`
}

/**
 * Fetches paginated products with optional filters.
 *
 * @param {Object} params
 * @param {string} [params.catalogueId]    — filter by catalogue UUID
 * @param {string} [params.subCatalogueId] — filter by sub-catalogue UUID (for sub-catalogue pages)
 * @param {string} [params.status]         — DRAFT or PUBLISHED
 * @param {string} [params.search]       — search name, description, SKU
 * @param {boolean} [params.isFeatured]  — true = featured only
 * @param {number} [params.page=1]
 * @param {number} [params.limit=10]
 * @returns {Promise<{ data: Array, meta: Object }>}
 */
export async function getProducts(params = {}) {
  const query = new URLSearchParams()
  if (params.catalogueId) query.set('catalogueId', params.catalogueId)
  if (params.subCatalogueId) query.set('subCatalogueId', params.subCatalogueId)
  if (params.status) query.set('status', params.status)
  if (params.search) query.set('search', params.search)
  if (params.isFeatured) query.set('isFeatured', 'true')
  if (params.page) query.set('page', String(params.page))
  if (params.limit) query.set('limit', String(params.limit))

  const qs = query.toString()
  const url = buildUrl('/products' + (qs ? '?' + qs : ''))

  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    throw new Error(`Products API error: ${response.status} ${response.statusText}`)
  }

  const json = await response.json()

  return {
    data: Array.isArray(json.data) ? json.data.map(normalizeProduct).filter(Boolean) : [],
    meta: json.meta || { total: 0, page: 1, limit: 10, totalPages: 0 },
  }
}

/**
 * Fetches a single product by ID (full detail with images, specs, features, reviews).
 * Returns null on 404 (product hidden because its catalogue is inactive).
 *
 * @param {string} id — product UUID
 * @returns {Promise<Object|null>}
 */
export async function getProductById(id) {
  const url = buildUrl(`/products/${id}`)

  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  })

  if (response.status === 404) return null

  if (!response.ok) {
    throw new Error(`Product API error: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()
  return normalizeProduct(data)
}

/**
 * Normalizes a product from the API into the shape the UI expects.
 * Handles string decimals from Prisma (price, discount, rating).
 * @internal Exported for use by catalogueService.getCatalogueProducts
 */
export function normalizeProduct(raw) {
  if (!raw?.id) return null

  // Images: sorted by order, extract primary
  const images = Array.isArray(raw.images) ? raw.images : []
  const sortedImages = [...images].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  const primaryImage = sortedImages.find((img) => img.isPrimary)?.url
    || sortedImages[0]?.url
    || ''

  return {
    id: String(raw.id),
    name: String(raw.name ?? ''),
    slug: raw.slug ? String(raw.slug) : '',
    sku: raw.sku ? String(raw.sku) : '',
    price: (() => {
      if (raw.price == null || raw.price === '') return null
      const p = Number.parseFloat(raw.price)
      return Number.isNaN(p) ? null : p
    })(),
    discount: Number.parseFloat(raw.discount) || 0,
    brand: raw.brand ? String(raw.brand) : '',
    tagline: raw.tagline ? String(raw.tagline) : '',
    description: String(raw.description ?? ''),
    detailedDescription: raw.detailedDescription ? String(raw.detailedDescription) : '',
    image: primaryImage,
    images: sortedImages.map((img) => img.url),
    imageObjects: sortedImages,
    catalogueId: raw.catalogueId ? String(raw.catalogueId) : '',
    catalogue: raw.catalogue ? {
      id: raw.catalogue.id,
      title: raw.catalogue.title || '',
      titleAr: raw.catalogue.titleAr || '',
    } : null,
    ctaLink: raw.ctaLink ? String(raw.ctaLink).trim() : '',
    isFeatured: !!raw.isFeatured,
    hasDetailPage: raw.hasDetailPage !== false,
    status: raw.status || 'PUBLISHED',
    rating: raw.rating ? Number.parseFloat(raw.rating) : null,
    totalReviews: raw.totalReviews || raw._count?.reviews || 0,
    canPurchase: raw.canPurchase !== false,
    showStockOut: raw.showStockOut !== false,
    hideFromShop: !!raw.hideFromShop,
    variationLabel: raw.variationLabel || '',
    variationLayout: raw.variationLayout || 'BUTTONS',
    modelLabel: raw.modelLabel || '',
    modelLayout: raw.modelLayout || 'BUTTONS',
    colorLayout: raw.colorLayout || 'CARDS',
    osLayout: raw.osLayout || 'BUTTONS',
    variations: Array.isArray(raw.variations) ? raw.variations.map(v => {
      if (!v) return null;
      return {
        id: v.id,
        label: v.label,
        linkedProductId: v.linkedProductId,
        linkedProduct: v.linkedProduct ? normalizeProduct(v.linkedProduct) : null
      };
    }).filter(Boolean) : [],
    models: Array.isArray(raw.models) ? raw.models.map(m => {
      if (!m) return null;
      return {
        id: m.id,
        label: m.label,
        linkedProductId: m.linkedProductId,
        linkedProduct: m.linkedProduct ? normalizeProduct(m.linkedProduct) : null
      };
    }).filter(Boolean) : [],
    colors: Array.isArray(raw.colors) ? raw.colors.map(c => {
      if (!c) return null;
      return {
        id: c.id,
        color: c.color,
        image: c.image || null,
        price: c.price != null ? Number(c.price) : null,
        stock: c.stock ?? 0
      };
    }).filter(Boolean) : [],
    osOptions: Array.isArray(raw.osOptions) ? raw.osOptions.map(o => {
      if (!o) return null;
      return {
        id: o.id,
        name: o.name,
        image: o.image || null,
        price: o.price != null ? Number(o.price) : null,
        stock: o.stock ?? 0
      };
    }).filter(Boolean) : [],
    // Detail-only fields (present on GET /products/:id)
    attributes: Array.isArray(raw.attributes) ? raw.attributes : [],
    specifications: Array.isArray(raw.specifications)
      ? [...raw.specifications].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      : [],
    keyFeatures: (() => {
      if (!Array.isArray(raw.keyFeatures)) return []
      return raw.keyFeatures
        .map((item) => (typeof item === 'string' ? item : item?.value))
        .filter(Boolean)
    })(),
    features: Array.isArray(raw.features)
      ? [...raw.features].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      : [],
    featureDetails: Array.isArray(raw.featureDetails)
      ? [...raw.featureDetails].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      : [],
    reviews: Array.isArray(raw.reviews) ? raw.reviews.map(normalizeReview) : [],
    createdAt: raw.createdAt || '',
    updatedAt: raw.updatedAt || '',
  }
}

/**
 * Normalizes a review object.
 */
function normalizeReview(raw) {
  if (!raw?.id) return null

  // Use user firstName/lastName if customerName is missing
  const customerName = raw.customerName
    || [raw.user?.firstName, raw.user?.lastName].filter(Boolean).join(' ')
    || 'Anonymous'

  return {
    id: raw.id,
    customerName,
    rating: raw.rating || 0,
    title: raw.title || '',
    comment: raw.comment || '',
    date: raw.date || raw.createdAt || '',
    verified: !!raw.verified,
    helpful: raw.helpful || 0,
    status: raw.status || 'APPROVED',
  }
}
