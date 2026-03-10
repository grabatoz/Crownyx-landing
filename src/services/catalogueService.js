/**
 * Catalogue API Service
 *
 * GET /catalogue/public              — top-level catalogues
 * GET /catalogue/public?parentId=xxx  — sub-catalogues for that catalogue (Option C)
 * GET /catalogue/public/:id          — single catalogue with children[] (Option B)
 * GET /catalogue/:id/products        — products from catalogue + all sub-catalogues (single call)
 */

const getApiBaseUrl = () => {
  return import.meta.env.VITE_API_BASE_URL || ''
}

/**
 * Fetches active catalogue items from the public endpoint.
 *
 * @param {Object} [options]
 * @param {number} [options.limit]   — page size
 * @param {number} [options.offset] — number of items to skip
 * @returns {Promise<Array>|Promise<{ data: Array, meta: Object }>}
 *   When limit/offset provided: { data, meta }. Otherwise: array (backward compatible).
 */
export async function getCatalogueItems(options = {}) {
  const baseUrl = getApiBaseUrl()
  const hasPagination = options.limit != null || options.offset != null
  const query = new URLSearchParams()
  if (options.limit != null) query.set('limit', String(options.limit))
  if (options.offset != null) query.set('offset', String(options.offset))
  if (options.parentId != null && options.parentId !== '') query.set('parentId', String(options.parentId))
  const queryStr = query.toString()

  const path = `/catalogue/public${queryStr ? '?' + queryStr : ''}`
  const url = baseUrl
    ? `${baseUrl.replace(/\/$/, '')}${path}`
    : `/api/v1${path}`

  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    throw new Error(`Catalogue API error: ${response.status} ${response.statusText}`)
  }

  const json = await response.json()

  // Paginated response: { data: [...], meta: { total, limit, offset } }
  if (hasPagination && json && typeof json === 'object' && Array.isArray(json.data)) {
    return {
      data: json.data.map(normalizeCatalogueItem).filter(Boolean),
      meta: json.meta || { total: 0, limit: options.limit || 0, offset: options.offset || 0 },
    }
  }

  // Legacy: plain array (no pagination params)
  const arr = Array.isArray(json) ? json : (json?.data && Array.isArray(json.data) ? json.data : [])
  return arr.map(normalizeCatalogueItem).filter(Boolean)
}

/**
 * Fetches sub-catalogues for a parent (Option C).
 * GET /catalogue/public?parentId=xxx
 * @param {string} parentId
 * @returns {Promise<Array>}
 */
export async function getSubCataloguesByParentId(parentId) {
  const result = await getCatalogueItems({ parentId })
  return Array.isArray(result) ? result : (result?.data ?? [])
}

/**
 * Fetches a single sub-catalogue by ID.
 * GET /sub-catalogue/public/:id
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
export async function getSubCatalogueById(id) {
  const baseUrl = getApiBaseUrl()
  const url = baseUrl
    ? `${baseUrl.replace(/\/$/, '')}/sub-catalogue/public/${id}`
    : `/api/v1/sub-catalogue/public/${id}`

  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  })

  if (response.status === 404) return null
  if (!response.ok) {
    throw new Error(`Sub-catalogue API error: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()
  return normalizeCatalogueItem(data)
}

/**
 * Fetches a single catalogue item by ID (includes children[] per Option B).
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
export async function getCatalogueItemById(id) {
  const baseUrl = getApiBaseUrl()
  const url = baseUrl
    ? `${baseUrl.replace(/\/$/, '')}/catalogue/public/${id}`
    : `/api/v1/catalogue/public/${id}`

  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  })

  if (response.status === 404) return null
  if (!response.ok) {
    throw new Error(`Catalogue API error: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()
  return normalizeCatalogueItem(data)
}

/**
 * Fetches products for a catalogue (includes products from all sub-catalogues).
 * GET /catalogue/:id/products
 *
 * @param {string} catalogueId
 * @param {Object} [options]
 * @param {number} [options.page=1]
 * @param {number} [options.limit=20]
 * @returns {Promise<{ data: Array, meta: Object }>}
 */
export async function getCatalogueProducts(catalogueId, options = {}) {
  const baseUrl = getApiBaseUrl()
  const page = options.page || 1
  const limit = options.limit || 20
  const query = new URLSearchParams()
  query.set('page', String(page))
  query.set('limit', String(limit))

  const queryStr = query.toString()
  const url = baseUrl
    ? `${baseUrl.replace(/\/$/, '')}/catalogue/${catalogueId}/products${queryStr ? '?' + queryStr : ''}`
    : `/api/v1/catalogue/${catalogueId}/products${queryStr ? '?' + queryStr : ''}`

  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    throw new Error(`Catalogue products API error: ${response.status} ${response.statusText}`)
  }

  const json = await response.json()

  // Reuse product normalization from productService
  const { normalizeProduct } = await import('./productService')
  return {
    data: Array.isArray(json.data) ? json.data.map(normalizeProduct).filter(Boolean) : [],
    meta: json.meta || { total: 0, page: 1, limit, totalPages: 0 },
  }
}

/** Infer media type from API field or URL extension */
function inferMediaType(apiMediaType, url) {
  if (apiMediaType?.toUpperCase() === 'VIDEO') return 'video'
  if (!url || typeof url !== 'string') return 'image'
  const ext = url.split('?')[0].toLowerCase().match(/\.(mp4|webm|mov|ogg|m4v)$/)?.[1]
  return ext ? 'video' : 'image'
}

/**
 * Normalizes a raw catalogue item from the API.
 */
function normalizeCatalogueItem(raw) {
  if (!raw?.id) return null

  const item = {
    id: String(raw.id),
    title: String(raw.title ?? ''),
    titleAr: raw.titleAr ? String(raw.titleAr) : '',
    description: String(raw.description ?? ''),
    descriptionAr: raw.descriptionAr ? String(raw.descriptionAr) : '',
    coverImage: raw.coverImage ? String(raw.coverImage).trim() : '',
    mediaType: inferMediaType(raw.mediaType, raw.coverImage),
    ctaLink: String(raw.ctaLink ?? ''),
    // API uses catalogueId on children for parent ref; parentId for list filter
    parentId: raw.parentId ? String(raw.parentId) : (raw.catalogueId ? String(raw.catalogueId) : null),
  }
  if (Array.isArray(raw.children) && raw.children.length > 0) {
    item.children = raw.children.map(normalizeCatalogueItem).filter(Boolean)
  }
  return item
}
