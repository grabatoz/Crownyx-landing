# Crown Excel Trading LLC - Landing Page

A modern, responsive landing page for Crown Excel Trading LLC built with React and Tailwind CSS. This landing page showcases in-house products with a CMS-ready API structure.

## Features

- Modern, clean design with i18n (English/Arabic)
- Fully responsive (mobile, tablet, desktop)
- Product catalogue and detail pages
- CMS-ready API integration
- Fast and optimized with Vite
- Smooth animations and transitions

## Tech Stack

- **React 18** - UI library
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **React Router** - Navigation
- **i18next** - Internationalization

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment (see `.env.example` for API URL)

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/       # React components
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── Features.jsx
│   ├── ProductCatalogue.jsx
│   ├── ProductGrid.jsx
│   ├── ProductDetail.jsx
│   └── ...
├── services/         # API services
├── contexts/         # React contexts (Branding, Catalogue)
├── i18n/             # Translations (en, ar)
├── hooks/            # Custom hooks
├── App.jsx
└── main.jsx
```

## Customization

Edit `tailwind.config.js` to customize the color scheme. Content is fetched from the API; configure `VITE_API_BASE_URL` in `.env`.

## License

© 2024 Crown Excel Trading LLC
