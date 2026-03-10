# Contact Form API – Backend Specification

The contact form on the landing page submits to the backend. Use your existing SMTP configuration to send the email.

## Endpoint

```
POST /api/v1/contact
```

(Or `POST {VITE_API_BASE_URL}/contact` if the base URL already includes `/api/v1`)

## Request

**Headers:**
- `Content-Type: application/json`
- `Accept: application/json`

**Body (JSON):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+971 50 123 4567",
  "subject": "How can we help you?",
  "message": "Tell us more about your inquiry..."
}
```

| Field   | Type   | Required | Description                    |
|---------|--------|----------|--------------------------------|
| name    | string | Yes      | Full name                      |
| email   | string | Yes      | Email address                  |
| phone   | string | No       | Phone number                   |
| subject | string | Yes      | Subject line                   |
| message | string | Yes      | Message body                   |

## Response

**Success (200):**
```json
{
  "success": true
}
```

**Error (4xx/5xx):**
```json
{
  "message": "Error description",
  "error": "Optional error code"
}
```

## Backend Implementation

1. **Validate**  
   - `name`, `email`, `subject`, `message` are required  
   - `email` must be a valid email format  
   - Optional: basic spam protection (rate limiting, honeypot, etc.)

2. **Send email**  
   Use your existing SMTP setup to send an email:

   - **To:** Your configured contact email (e.g. from branding settings)
   - **From:** The visitor’s email (`email` field)
   - **Reply-To:** The visitor’s email
   - **Subject:** `[Contact Form] {subject}` or similar
   - **Body:** Include the message and optionally name, phone, and timestamp

3. **Optional**  
   - Store submissions in a database
   - Send an auto-reply to the visitor
   - Log for analytics

## Example (Node.js/Express)

```javascript
app.post('/api/v1/contact', async (req, res) => {
  const { name, email, phone, subject, message } = req.body

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: 'Missing required fields' })
  }

  try {
    await sendEmail({
      to: process.env.CONTACT_EMAIL || 'info@crown-excel.ae',
      from: email,
      replyTo: email,
      subject: `[Contact Form] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\n\nMessage:\n${message}`,
    })
    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ message: 'Failed to send message' })
  }
})
```
