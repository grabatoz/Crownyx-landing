# Crown Excel Trading LLC - Landing Page

A modern, responsive landing page for Crown Excel Trading LLC built with React and Tailwind CSS. This landing page showcases in-house products with a CMS-ready structure.

## Features

- 🎨 Modern, clean design inspired by Acer's website
- 📱 Fully responsive (mobile, tablet, desktop)
- 🖼️ Product showcase with image gallery
- 🎯 CMS-ready data structure
- ⚡ Fast and optimized with Vite
- 🎭 Smooth animations and transitions

## Tech Stack

- **React 18** - UI library
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **React Router** - Navigation (ready for multi-page expansion)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.jsx      # Navigation header
│   ├── Hero.jsx        # Hero section with featured product
│   ├── ProductShowcase.jsx  # Main product display
│   ├── Features.jsx    # Product features section
│   ├── ProductGrid.jsx # Grid of all products
│   └── Footer.jsx      # Footer with contact info
├── data/
│   └── mockData.js     # Mock data structure (CMS-ready)
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## CMS Integration

The mock data structure in `src/data/mockData.js` is designed to be easily replaced with CMS data. The structure includes:

- Product information (name, description, images)
- Features and specifications
- Product categories
- Image galleries

### Example CMS Integration

Replace the mock data import in `App.jsx` with your CMS data:

```jsx
// Instead of:
import { mockProducts, mockFeaturedProduct } from './data/mockData'

// Use:
import { fetchProducts, fetchFeaturedProduct } from './services/cms'
```

## Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme:

```js
colors: {
  primary: {
    // Your brand colors
  }
}
```

### Content

All content is currently in the mock data file. When integrating with a CMS, update the components to fetch data from your CMS API.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2024 Crown Excel Trading LLC
