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

function normalizeFeature(raw) {
  if (!raw || typeof raw !== 'object') return null
  const title = raw.title != null ? String(raw.title).trim() : ''
  const description = raw.description != null ? String(raw.description).trim() : ''
  const titleAr = raw.titleAr != null ? String(raw.titleAr).trim() : ''
  const descriptionAr = raw.descriptionAr != null ? String(raw.descriptionAr).trim() : ''
  return { title, description, titleAr, descriptionAr, icon: raw.icon != null ? String(raw.icon).trim() : '' }
}

const DAY_KEYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']

function normalizeStore(raw) {
  if (!raw || typeof raw !== 'object') return null
  const workingHours = raw.workingHours && typeof raw.workingHours === 'object'
    ? Object.fromEntries(
        DAY_KEYS.map((day) => [day, raw.workingHours[day] != null ? String(raw.workingHours[day]).trim() : '—'])
      )
    : {}
  const rawLogo = raw.logoUrl != null ? String(raw.logoUrl).trim() : ''
  return {
    brandName: raw.brandName != null ? String(raw.brandName).trim() : '',
    logoUrl: rawLogo ? resolveLogoUrl(rawLogo) : '',
    locationName: raw.locationName != null ? String(raw.locationName).trim() : '',
    address: raw.address != null ? String(raw.address).trim() : '',
    directionsLink: raw.directionsLink != null ? String(raw.directionsLink).trim() : '',
    phone: raw.phone != null ? String(raw.phone).trim() : '',
    workingHours,
  }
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
    const featuresTitleAr =
      (data.whyChooseTitleAr != null ? String(data.whyChooseTitleAr).trim() : '') ||
      (data.featuresTitleAr != null ? String(data.featuresTitleAr).trim() : '')
    const featuresSubtitleAr =
      (data.whyChooseSubtitleAr != null ? String(data.whyChooseSubtitleAr).trim() : '') ||
      (data.featuresSubtitleAr != null ? String(data.featuresSubtitleAr).trim() : '')

    const rawStores = Array.isArray(data.stores) ? data.stores : []
    const stores = rawStores.map(normalizeStore).filter((s) => s && (s.brandName || s.locationName))

    const brochure = data.brochure != null ? String(data.brochure).trim() : ''
    const contactAddress = (data.contactAddress != null ? String(data.contactAddress).trim() : '') ||
      (data.address != null ? String(data.address).trim() : '') || null
    const contactPhone = data.contactPhone != null ? String(data.contactPhone).trim() : null
    const contactEmail = data.contactEmail != null ? String(data.contactEmail).trim() : null
    const rawSocial = data.socialMedia && typeof data.socialMedia === 'object' ? data.socialMedia : {}
    const socialMedia = {
      facebook: rawSocial.facebook != null ? String(rawSocial.facebook).trim() : null,
      linkedin: rawSocial.linkedin != null ? String(rawSocial.linkedin).trim() : null,
      twitter: rawSocial.twitter != null ? String(rawSocial.twitter).trim() : null,
    }
    return {
      logo: data.logo != null ? String(data.logo).trim() : '',
      brochure: brochure ? brochure : null,
      contactAddress,
      contactPhone,
      contactEmail,
      socialMedia,
      navbarBackgroundType: data.navbarBackgroundType === 'gradient' ? 'gradient' : data.navbarBackgroundType === 'image' ? 'image' : 'solid',
      navbarBackgroundImage: data.navbarBackgroundImage != null ? String(data.navbarBackgroundImage).trim() : null,
      navbarBackgroundSolid: data.navbarBackgroundSolid != null ? String(data.navbarBackgroundSolid).trim() : '#ffffff',
      navbarBackgroundGradient: data.navbarBackgroundGradient != null ? String(data.navbarBackgroundGradient).trim() : '',
      navbarIconColor: data.navbarIconColor != null ? String(data.navbarIconColor).trim() : '#1f2937',
      featuresTitle,
      featuresSubtitle,
      featuresTitleAr,
      featuresSubtitleAr,
      features,
      stores,
    }
  } catch {
    return null
  }
}
