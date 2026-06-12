/**
 * Carousel API Service
 * Fetches hero carousel slides from the backend when the home page loads.
 *
 * Expected API response structure (for backend):
 * @see CAROUSEL_API.md in project root
 */

const getApiBaseUrl = () => {
  return import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_CAROUSEL_API_URL || ''
}

/**
 * Fetches carousel slides from the backend.
 * @returns {Promise<{ slides: Array<CarouselSlide> }>}
 * @throws {Error} When the request fails or response is invalid
 */
export async function getCarouselSlides() {
  const baseUrl = getApiBaseUrl()
  const url = baseUrl ? `${baseUrl.replace(/\/$/, '')}/carousel/slides` : '/api/v1/carousel/slides'

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error(`Carousel API error: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()

  if (!data || !Array.isArray(data.slides)) {
    throw new Error('Invalid carousel response: expected { slides: [...] }')
  }

  const slides = data.slides.map(normalizeSlide).filter(Boolean)
  return { slides }
}

/**
 * Normalizes a raw slide from the API into the shape the UI expects.
 * @param {object} raw
 * @returns {CarouselSlide|null}
 */
function normalizeSlide(raw, index) {
  if (!raw || (raw.mediaType !== 'image' && raw.mediaType !== 'video') || !raw.mediaUrl) {
    return null
  }
  return {
    id: raw.id ?? `slide-${index}`,
    title: String(raw.title ?? ''),
    titleAr: raw.titleAr != null ? String(raw.titleAr) : '',
    subTitle: String(raw.subTitle ?? raw.subtitle ?? ''),
    subTitleAr: raw.subTitleAr != null ? String(raw.subTitleAr) : '',
    description: String(raw.description ?? ''),
    descriptionAr: raw.descriptionAr != null ? String(raw.descriptionAr) : '',
    primaryCtaText: raw.primaryCtaText != null ? String(raw.primaryCtaText) : '',
    primaryCtaTextAr: raw.primaryCtaTextAr != null ? String(raw.primaryCtaTextAr) : '',
    primaryCtaLink: raw.primaryCtaLink != null ? String(raw.primaryCtaLink) : '',
    secondaryCtaText: raw.secondaryCtaText != null ? String(raw.secondaryCtaText) : '',
    secondaryCtaTextAr: raw.secondaryCtaTextAr != null ? String(raw.secondaryCtaTextAr) : '',
    secondaryCtaLink: raw.secondaryCtaLink != null ? String(raw.secondaryCtaLink) : '',
    mediaType: raw.mediaType === 'video' ? 'video' : 'image',
    mediaUrl: String(raw.mediaUrl).trim(),
  }
}
