# Branding API – Backend Contract

The landing page calls this API **once on load** and uses the response for the **header**, **footer**, and **"Why choose our products"** (features) section.

- **URL:** `GET {API_BASE_URL}/settings/branding/public`  
  Example: `https://your-backend.com/api/v1/settings/branding/public`
- **Auth:** None (public)

## Response shape

The frontend expects JSON in this shape (all fields optional; missing values fall back to defaults):

```json
{
  "logo": "/uploads/logo.png",
  "navbarBackgroundType": "solid",
  "navbarBackgroundImage": null,
  "navbarBackgroundSolid": "#ffffff",
  "navbarBackgroundGradient": "linear-gradient(90deg, #ffffff 0%, #f3f4f6 100%)",
  "navbarIconColor": "#1f2937",
  "featuresTitle": "Why choose our products",
  "featuresSubtitle": "We deliver excellence and innovation.",
  "features": [
    { "title": "Advanced Technology", "description": "Cutting-edge innovation.", "icon": "⚡" },
    { "title": "Premium Quality", "description": "Finest materials.", "icon": "✨" },
    { "title": "Expert Support", "description": "24/7 assistance.", "icon": "🛡️" },
    { "title": "Global Warranty", "description": "Coverage worldwide.", "icon": "🌍" }
  ]
}
```

- **logo** – Used in header and footer. Path (e.g. `/uploads/logo.png`) or full URL.
- **navbarBackgroundType** – `"solid"` | `"gradient"` | `"image"`.
- **navbarBackgroundSolid** – Used when `navbarBackgroundType === "solid"` (e.g. `#ffffff`).
- **navbarBackgroundGradient** – CSS gradient string when type is `"gradient"`.
- **navbarBackgroundImage** – Image path or URL when type is `"image"`.
- **navbarIconColor** – Color for navbar icons and links (e.g. `#1f2937`).
- **whyChooseTitle** or **featuresTitle** – Section heading for "Why choose our products".
- **whyChooseSubtitle** or **featuresSubtitle** – Section subheading.
- **whyChooseFeatures** or **features** – Array of up to 4 items: `{ title, description, icon? }`. `icon` can be a name (e.g. `headphones`, `sparkles`, `shield`, `globe`) or emoji.

## Env

- `VITE_API_BASE_URL` – Base URL for the API (e.g. `https://your-backend.com/api/v1`). Branding is requested at `{VITE_API_BASE_URL}/settings/branding/public`.

If the request fails or returns invalid data, the site uses default logo, navbar styling, and feature copy.
