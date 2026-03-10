/**
 * Contact Form API Service
 * Submits contact form to backend; backend uses existing SMTP to send email.
 *
 * POST /api/v1/contact (or /contact)
 */

const getApiBaseUrl = () => {
  return import.meta.env.VITE_API_BASE_URL || ''
}

/**
 * Submits the contact form to the backend.
 * Backend should use existing SMTP config to send the email.
 *
 * @param {Object} data
 * @param {string} data.name - Full name
 * @param {string} data.email - Email address
 * @param {string} [data.phone] - Phone number (optional)
 * @param {string} data.subject - Subject
 * @param {string} data.message - Message body
 * @returns {Promise<{ success: boolean, error?: string }>}
 */
export async function submitContactForm(data) {
  const baseUrl = getApiBaseUrl()
  const url = baseUrl
    ? `${baseUrl.replace(/\/$/, '')}/contact`
    : '/api/v1/contact'

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: data.name?.trim() || '',
      email: data.email?.trim() || '',
      phone: data.phone?.trim() || '',
      subject: data.subject?.trim() || '',
      message: data.message?.trim() || '',
    }),
  })

  if (!response.ok) {
    const errText = await response.text()
    let errMsg = `Contact API error: ${response.status}`
    try {
      const errJson = JSON.parse(errText)
      errMsg = errJson.message || errJson.error || errMsg
    } catch {
      if (errText) errMsg = errText
    }
    throw new Error(errMsg)
  }

  const json = await response.json().catch(() => ({}))
  return { success: true, ...json }
}
