# Reviews API – Landing page carousel

The landing page shows a **reviews carousel** below the Products section: 3 reviews per slide, auto-advancing every 6 seconds, no prev/next buttons.

- **URL:** `GET {API_BASE_URL}/reviews/public`  
  Example: `https://your-backend.com/api/v1/reviews/public`
- **Auth:** None (public). Only approved reviews should be returned.

## Expected response

```json
{
  "reviews": [
    {
      "id": "uuid",
      "customerName": "John Doe",
      "rating": 5,
      "title": "Great product",
      "comment": "Excellent quality and fast delivery.",
      "date": "2025-01-15T10:00:00.000Z",
      "verified": true,
      "imageUrl": "https://your-backend.com/uploads/avatar.jpg",
      "productName": "Product A"
    }
  ]
}
```

- **reviews** – Array of review objects (approved only).
- **id** – Required.
- **customerName** – Display name (fallback: user firstName/lastName or "Anonymous").
- **rating** – 0–5.
- **title** – Optional review title.
- **comment** – Review text.
- **date** / **createdAt** – For display date.
- **verified** – Optional boolean.
- **imageUrl** – Optional; reviewer avatar or attached image URL.
- **productName** – Optional; product name for context.

The frontend uses `VITE_API_BASE_URL`. If the request fails or returns no reviews, the section is hidden.
