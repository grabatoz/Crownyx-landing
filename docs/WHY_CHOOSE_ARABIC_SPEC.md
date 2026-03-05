# Why Choose Our Products – Arabic Fields Spec

Spec for adding Arabic support to the "Why Choose Our Products" section in the CMS and landing page.

---

## Backend / CMS Message

### API schema

The public branding endpoint (`GET /api/v1/settings/branding/public` or equivalent) should include Arabic versions of the "Why Choose" content. Add these fields:

#### Section-level fields

| Field | Type | Description |
|-------|------|-------------|
| `whyChooseTitleAr` | string | Section title in Arabic (e.g. "لماذا تختار منتجاتنا") |
| `whyChooseSubtitleAr` | string | Section subtitle in Arabic |

#### Feature cards (`whyChooseFeatures` array)

Each feature card can include Arabic content:

| Field | Type | Description |
|-------|------|-------------|
| `titleAr` | string | Card title in Arabic |
| `descriptionAr` | string | Card description in Arabic |

Existing fields (`icon`, `title`, `description`) are unchanged. The same icon is used for both languages.

### Example response shape

```json
{
  "whyChooseTitle": "Why Choose Our Products",
  "whyChooseSubtitle": "Discover what makes our products stand out from the competition.",
  "whyChooseTitleAr": "لماذا تختار منتجاتنا",
  "whyChooseSubtitleAr": "اكتشف ما يجعل منتجاتنا مميزة عن المنافسة",
  "whyChooseFeatures": [
    {
      "icon": "headphones",
      "title": "Advanced Technology",
      "description": "Cutting-edge innovation for superior performance.",
      "titleAr": "تقنية متقدمة",
      "descriptionAr": "ابتكار متطور لأداءٍ فائق."
    },
    {
      "icon": "sparkles",
      "title": "Premium Quality",
      "description": "Built with the finest materials and craftsmanship.",
      "titleAr": "جودة متميزة",
      "descriptionAr": "مصنوع من أفضل المواد والحرفية."
    }
  ]
}
```

### CMS UI

In the "Why Choose" / Site Settings tab:

- Add a **Section title (Arabic)** input field
- Add a **Section subtitle (Arabic)** input field
- For each feature card, add:
  - **Title (Arabic)** input
  - **Description (Arabic)** textarea

Icons are shared between languages, so no Arabic-specific icon field is needed.

---

## Landing Page Message

### Changes implemented

The landing page already supports Arabic content from the API:

1. **brandingService.js**
   - Reads `whyChooseTitleAr`, `whyChooseSubtitleAr` from the API
   - Reads `titleAr`, `descriptionAr` for each item in `whyChooseFeatures`
   - Exposes `featuresTitleAr`, `featuresSubtitleAr` and `titleAr` / `descriptionAr` on each feature

2. **Features.jsx**
   - When the user’s language is Arabic (`i18n.language === 'ar'`), it uses the Arabic fields when present
   - Fallback order:
     - Section: `featuresTitleAr` / `featuresSubtitleAr` → `featuresTitle` / `featuresSubtitle` → i18n `features.title` / `features.subtitle`
     - Each card: `titleAr` / `descriptionAr` → `title` / `description`

3. **i18n**
   - `ar.json` already has `features.title` and `features.subtitle` for fallbacks when the API does not return Arabic content

### Behavior

- **English locale**: Always uses English fields (`whyChooseTitle`, `whyChooseSubtitle`, `title`, `description`).
- **Arabic locale**: Uses Arabic fields when provided; otherwise falls back to English, then to i18n keys (`features.title`, `features.subtitle`).

---

## Summary for Teams

| Team | Action |
|------|--------|
| **Backend/CMS** | Add `whyChooseTitleAr`, `whyChooseSubtitleAr`, and per-feature `titleAr`, `descriptionAr` to branding API and CMS admin UI |
| **Landing** | Already updated to consume and display these fields based on the current language |
