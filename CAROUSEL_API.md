# Carousel API – Backend Contract

The frontend expects this API to be available when the home page loads. Use it to drive the hero carousel (title, sub-title, description, and image or video per slide).

---

## Endpoint

- **Method:** `GET`
- **URL:** `{API_BASE_URL}/carousel/slides`  
  (e.g. `http://localhost:3000/api/v1/carousel/slides` when backend runs on that base)

The frontend uses `VITE_API_BASE_URL` or `VITE_CAROUSEL_API_URL` from env. If both are missing, it falls back to `/api/carousel/slides`.

---

## Response shape

Return **JSON** with a single key `slides`: an **array of slide objects**.  
Each slide must have at least `mediaType` and `mediaUrl`. Title, subtitle, and description are the main text content (with optional Arabic variants).

### Root

| Field   | Type  | Required | Description                    |
|---------|-------|----------|--------------------------------|
| `slides` | array | Yes      | List of carousel slide objects |

### Slide object (body of each item)

| Field       | Type   | Required | Description |
|------------|--------|----------|-------------|
| `id`       | string | No       | Unique id for the slide (e.g. UUID). Frontend can generate one if omitted. |
| `title`    | string | No       | Main heading (e.g. "Premium Marble Collection"). |
| `titleAr`  | string | No       | Arabic title. Shown when site language is Arabic. |
| `subTitle` | string | No       | Sub-heading / tagline (e.g. "Explore the finest quality"). Accepted as `subtitle` too. |
| `subTitleAr` | string | No     | Arabic sub-title. |
| `description` | string | No    | Body text below the sub-title (e.g. "Hand-selected premium marble tiles"). |
| `descriptionAr` | string | No   | Arabic description. |
| `primaryCtaText` | string | No   | Primary button label (e.g. "Explore Product"). |
| `primaryCtaTextAr` | string | No | Arabic primary button label. |
| `primaryCtaLink` | string | No   | Primary button URL (relative path or full URL). |
| `secondaryCtaText` | string | No | Secondary button label (e.g. "Learn More"). |
| `secondaryCtaTextAr` | string | No | Arabic secondary button label. |
| `secondaryCtaLink` | string | No | Secondary button URL. |
| `mediaType` | string | Yes     | Either `"image"` or `"video"`. |
| `mediaUrl` | string | Yes      | Full URL or path to the image or video (e.g. `"/uploads/file-xxx.png"` or `"https://..."`). |

---

## Example response (each slide body)

```json
{
  "slides": [
    {
      "title": "Premium Marble Collection",
      "titleAr": "مجموعة الرخام الفاخرة",
      "subTitle": "Explore the finest quality",
      "subTitleAr": "اكتشف أعلى جودة",
      "description": "Hand-selected premium marble tiles",
      "descriptionAr": "بلاط رخامي فاخر مختار يدوياً",
      "primaryCtaText": "Explore Product",
      "primaryCtaTextAr": "استكشف المنتج",
      "primaryCtaLink": "/products/premium-marble",
      "secondaryCtaText": "Learn More",
      "secondaryCtaTextAr": "اعرف المزيد",
      "secondaryCtaLink": "/about",
      "mediaType": "image",
      "mediaUrl": "/uploads/file-xxx.png"
    }
  ]
}
```

---

## Environment (frontend)

The frontend reads:

- `VITE_API_BASE_URL` – base URL for the API (e.g. `https://api.example.com`). Carousel is requested at `{VITE_API_BASE_URL}/carousel/slides`.
- `VITE_CAROUSEL_API_URL` – optional override for the carousel base (defaults to `VITE_API_BASE_URL`).

If neither is set, the app calls `/api/carousel/slides` (same-origin). On failure or empty response, the hero falls back to mock/featured product data.

See `.env.example` in the project root.

---

## Notes for backend

- **CORS:** If the API is on a different domain than the frontend, allow the frontend origin and `GET` for the carousel endpoint.
- **Order:** Slides are shown in the order they appear in `slides`.
- **Media:**  
  - `mediaType: "image"` → frontend uses `<img src={mediaUrl} />`.  
  - `mediaType: "video"` → frontend uses `<video src={mediaUrl} />` (muted, loop, plays inline).
- **Empty list:** If `slides` is `[]`, the hero carousel will not show any slide content (handled by the frontend).
- **Invalid slides:** Slides missing `mediaType`/`mediaUrl` or with invalid `mediaType` are skipped by the frontend; the rest are still used.
