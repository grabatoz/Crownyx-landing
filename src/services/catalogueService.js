/**
 * Catalogue API Service
 * Fetches active catalogue items from the public backend endpoint.
 *
 * GET /catalogue/public         — all active items (ordered by displayOrder ASC)
 * GET /catalogue/public/:id     — single catalogue item
 *
 * Response (list): plain array
 * [{ id, title, titleAr, description, descriptionAr, coverImage, mediaType, ctaLink }]
 */

const getApiBaseUrl = () => {
  return import.meta.env.VITE_API_BASE_URL || ''
}

/**
 * Fetches all active catalogue items from the public endpoint.
 * @returns {Promise<Array>}
 */
export async function getCatalogueItems() {
  const baseUrl = getApiBaseUrl()
  const url = baseUrl
    ? `${baseUrl.replace(/\/$/, '')}/catalogue/public`
    : '/api/v1/catalogue/public'

  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    throw new Error(`Catalogue API error: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()

  if (!Array.isArray(data)) {
    throw new Error('Invalid catalogue response: expected an array')
  }

  return data.map(normalizeCatalogueItem).filter(Boolean)
}

/**
 * Fetches a single catalogue item by ID.
 * @param {string} id
 * @returns {Promise<Object>}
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

  if (!response.ok) {
    throw new Error(`Catalogue API error: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()
  return normalizeCatalogueItem(data)
}

/**
 * Normalizes a raw catalogue item from the API.
 */
function normalizeCatalogueItem(raw) {
  if (!raw?.id) return null

  return {
    id: String(raw.id),
    title: String(raw.title ?? ''),
    titleAr: raw.titleAr ? String(raw.titleAr) : '',
    description: String(raw.description ?? ''),
    descriptionAr: raw.descriptionAr ? String(raw.descriptionAr) : '',
    coverImage: raw.coverImage ? String(raw.coverImage).trim() : '',
    mediaType: raw.mediaType?.toUpperCase() === 'VIDEO' ? 'video' : 'image',
    ctaLink: String(raw.ctaLink ?? ''),
  }
}
