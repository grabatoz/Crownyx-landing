import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { BrandingProvider } from './contexts/BrandingContext'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import ProductCatalogue from './components/ProductCatalogue'
import ReviewsCarousel from './components/ReviewsCarousel'
import ProductGrid from './components/ProductGrid'
import Footer from './components/Footer'
import ProductDetail from './components/ProductDetail'
import Contact from './components/Contact'
import About from './components/About'
import CataloguePage from './components/CataloguePage'
import FullCatalogue from './components/FullCatalogue'
import NotFound from './components/NotFound'
import ScrollToTop from './components/ScrollToTop'
import BackToTop from './components/BackToTop'

function HomePage() {
  return (
    <>
      <Hero />
      <ProductCatalogue />
      <Features />
      <ProductGrid />
      <ReviewsCarousel />
    </>
  )
}

function App() {
  const { i18n } = useTranslation()
  const isRTL = i18n.language === 'ar'

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
    document.documentElement.lang = i18n.language
  }, [i18n.language, isRTL])

  return (
    <Router>
      <BrandingProvider>
        <div className="min-h-screen bg-[#f9fafb]" dir={isRTL ? 'rtl' : 'ltr'}>
          <ScrollToTop />
          <Header />
          <Routes>
            <Route path="/" element={<><HomePage /><Footer /></>} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/catalogue/:category" element={<CataloguePage />} />
            <Route path="/catalogue" element={<FullCatalogue />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <BackToTop />
        </div>
      </BrandingProvider>
    </Router>
  )
}

export default App
