import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { BrandingProvider } from './contexts/BrandingContext'
import { CatalogueProvider } from './contexts/CatalogueContext'
import { MenuProvider } from './contexts/MenuContext'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import ProductCatalogue from './components/ProductCatalogue'
import AvailableAt from './components/AvailableAt'
import ReviewsCarousel from './components/ReviewsCarousel'
import ProductGrid from './components/ProductGrid'
import Footer from './components/Footer'
import ProductDetail from './components/ProductDetail'
import Contact from './components/Contact'
import About from './components/About'
import CataloguePage from './components/CataloguePage'
import FullCatalogue from './components/FullCatalogue'
import ProductsPage from './components/ProductsPage'
import NotFound from './components/NotFound'
import ScrollToTop from './components/ScrollToTop'
import BackToTop from './components/BackToTop'
import WhatsAppButton from './components/WhatsAppButton'

function HomePage() {
  return (
    <div className="w-full min-w-0 pt-20 sm:pt-32">
      <div className="w-full min-w-0 -mt-20 sm:-mt-32">
        <Hero />
      </div>
      <ProductCatalogue />
      <Features />
      <ProductGrid />
      <AvailableAt />
      <ReviewsCarousel />
    </div>
  )
}

function App() {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.language === 'ar'

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
    document.documentElement.lang = i18n.language
  }, [i18n.language, isRTL])

  useEffect(() => {
    document.title = t('meta.title')
  }, [t, i18n.language])

  return (
    <Router>
      <BrandingProvider>
          <CatalogueProvider>
          <MenuProvider>
          <div className="min-h-screen w-full min-w-0 overflow-x-clip bg-[#f9fafb]" dir={isRTL ? 'rtl' : 'ltr'}>
          <ScrollToTop />
          <Header />
          <Routes>
            <Route path="/" element={<><HomePage /><Footer /></>} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/catalogue/:category" element={<CataloguePage />} />
            <Route path="/catalogue" element={<FullCatalogue />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <BackToTop />
          <WhatsAppButton />
        </div>
          </MenuProvider>
          </CatalogueProvider>
      </BrandingProvider>
    </Router>
  )
}

export default App
