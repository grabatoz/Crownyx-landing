/**
 * Retail Partners API Service
 * Fetches the "Available at" store partners (Amazon, Noon, ...) managed
 * from the CMS. Public endpoint, no auth required.
 *
 * GET /api/v1/retail-partners/public
 * Response: { partners: [{ id, name, logoUrl, linkUrl, backgroundColor, logoFit }] }
 */
import { resolveLogoUrl } from './brandingService'

const getApiBaseUrl = () => {
  return import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_CAROUSEL_API_URL || ''
}

function normalizePartner(raw, index) {
  if (!raw || typeof raw !== 'object') return null
  const name = raw.name != null ? String(raw.name).trim() : ''
  const href = raw.linkUrl != null ? String(raw.linkUrl).trim() : ''
  const rawLogo = raw.logoUrl != null ? String(raw.logoUrl).trim() : ''
  if (!name || !/^https?:\/\//i.test(href)) return null
  const backgroundColor =
    raw.backgroundColor != null && /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(String(raw.backgroundColor).trim())
      ? String(raw.backgroundColor).trim()
      : '#ffffff'
  return {
    id: raw.id ?? `partner-${index}`,
    name,
    href,
    logo: rawLogo ? resolveLogoUrl(rawLogo) : '',
    backgroundColor,
    logoFit: raw.logoFit === 'cover' ? 'cover' : 'contain',
  }
}

/**
 * Fetches active retail partners in display order.
 * @returns {Promise<Array>} Normalized partners, or [] when the API is
 * unavailable/empty so the caller can fall back to the built-in defaults.
 */
export async function getRetailPartners() {
  const baseUrl = getApiBaseUrl()
  const url = baseUrl
    ? `${baseUrl.replace(/\/$/, '')}/retail-partners/public`
    : '/api/v1/retail-partners/public'

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) return []
    const data = await response.json()
    const list = Array.isArray(data?.partners) ? data.partners : []
    return list.map(normalizePartner).filter(Boolean)
  } catch {
    return []
  }
}
