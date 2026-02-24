/**
 * Public Reviews API Service
 * Fetches approved reviews for the landing page reviews carousel.
 * No auth required.
 *
 * GET /api/v1/reviews/public (or /reviews?status=APPROVED&limit=50)
 */

const getApiBaseUrl = () => {
  return import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_CAROUSEL_API_URL || ''
}

function buildUrl(path, search = '') {
  const baseUrl = getApiBaseUrl()
  const base = baseUrl ? `${baseUrl.replace(/\/$/, '')}` : ''
  return base ? `${base}${path}${search}` : `/api/v1${path}${search}`
}

function normalizeReview(raw) {
  if (!raw?.id) return null
  const customerName =
    raw.customerName ||
    [raw.user?.firstName, raw.user?.lastName].filter(Boolean).join(' ') ||
    'Anonymous'
  return {
    id: raw.id,
    customerName,
    rating: raw.rating != null ? Number(raw.rating) : 0,
    title: raw.title != null ? String(raw.title).trim() : '',
    comment: raw.comment != null ? String(raw.comment).trim() : '',
    date: raw.date || raw.createdAt || '',
    verified: !!raw.verified,
    helpful: raw.helpful != null ? Number(raw.helpful) : 0,
    status: raw.status || 'APPROVED',
    imageUrl: raw.imageUrl != null ? String(raw.imageUrl).trim() : null,
    productName: raw.product?.name || raw.productName || null,
  }
}

/**
 * Fetches public (approved) reviews for the carousel.
 * @returns {Promise<{ reviews: Array }>}
 */
export async function getPublicReviews() {
  const url = buildUrl('/reviews/public')
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) return { reviews: [] }
    const data = await response.json()
    const list = Array.isArray(data.reviews) ? data.reviews : (Array.isArray(data.data) ? data.data : [])
    const reviews = list.map(normalizeReview).filter(Boolean)
    return { reviews }
  } catch {
    return { reviews: [] }
  }
}
