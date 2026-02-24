/**
 * Branding API Service
 * Fetches public branding for the landing page: logo, navbar, and "Why choose our products" section.
 * No auth required. Call once on load and use for header, footer, and features section.
 *
 * GET /api/v1/settings/branding/public
 */

const getApiBaseUrl = () => {
  return import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_CAROUSEL_API_URL || ''
}

/**
 * Resolves asset URL: if path (e.g. /uploads/logo.png), prepend API origin.
 * @param {string} urlOrPath - From API: "/uploads/logo.png" or full URL
 * @returns {string}
 */
export function resolveLogoUrl(urlOrPath) {
  if (!urlOrPath || typeof urlOrPath !== 'string') return ''
  const trimmed = String(urlOrPath).trim()
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  const baseUrl = getApiBaseUrl()
  if (!baseUrl) return trimmed
  try {
    const origin = new URL(baseUrl).origin
    return `${origin}${trimmed.startsWith('/') ? '' : '/'}${trimmed}`
  } catch {
    return trimmed
  }
}

function normalizeFeature(raw, index) {
  if (!raw || typeof raw !== 'object') return null
  const title = raw.title != null ? String(raw.title).trim() : ''
  const description = raw.description != null ? String(raw.description).trim() : ''
  return { title, description, icon: raw.icon != null ? String(raw.icon).trim() : '' }
}

/**
 * Fetches public branding config (logo, navbar, features section).
 * @returns {Promise<BrandingConfig|null>} Resolved config or null on failure
 */
export async function getPublicBranding() {
  const baseUrl = getApiBaseUrl()
  const url = baseUrl
    ? `${baseUrl.replace(/\/$/, '')}/settings/branding/public`
    : '/api/v1/settings/branding/public'

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) return null
    const data = await response.json()
    if (!data || typeof data !== 'object') return null

    const rawFeatures = Array.isArray(data.whyChooseFeatures)
      ? data.whyChooseFeatures
      : Array.isArray(data.features)
        ? data.features
        : []
    const features = rawFeatures
      .slice(0, 4)
      .map(normalizeFeature)
      .filter((f) => f && (f.title || f.description))

    const featuresTitle =
      (data.whyChooseTitle != null ? String(data.whyChooseTitle).trim() : '') ||
      (data.featuresTitle != null ? String(data.featuresTitle).trim() : '')
    const featuresSubtitle =
      (data.whyChooseSubtitle != null ? String(data.whyChooseSubtitle).trim() : '') ||
      (data.featuresSubtitle != null ? String(data.featuresSubtitle).trim() : '')

    return {
      logo: data.logo != null ? String(data.logo).trim() : '',
      navbarBackgroundType: data.navbarBackgroundType === 'gradient' ? 'gradient' : data.navbarBackgroundType === 'image' ? 'image' : 'solid',
      navbarBackgroundImage: data.navbarBackgroundImage != null ? String(data.navbarBackgroundImage).trim() : null,
      navbarBackgroundSolid: data.navbarBackgroundSolid != null ? String(data.navbarBackgroundSolid).trim() : '#ffffff',
      navbarBackgroundGradient: data.navbarBackgroundGradient != null ? String(data.navbarBackgroundGradient).trim() : '',
      navbarIconColor: data.navbarIconColor != null ? String(data.navbarIconColor).trim() : '#1f2937',
      featuresTitle,
      featuresSubtitle,
      features,
    }
  } catch {
    return null
  }
}
