import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Footer from './Footer'
import AbstractBackground from './AbstractBackground'

const NotFound = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white">
      <main className="relative pt-24 sm:pt-32 pb-24 overflow-hidden">
        <AbstractBackground variant="gradient" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
          <div className="max-w-2xl mx-auto text-center">
            {/* 404 Number */}
            <h1 
              className="text-9xl sm:text-[12rem] font-black text-[#3b82f6] mb-4"
              style={{
                textShadow: '0 0 40px rgba(23, 80, 72, 0.3)',
                lineHeight: '1'
              }}
            >
              404
            </h1>
            
            {/* Error Message */}
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {t('notFound.title')}
            </h2>
            
            <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
              {t('notFound.message')}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/')}
                className="rounded-md bg-[#3b82f6] px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-[#a855f7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b82f6] transition-colors"
              >
                {t('notFound.goToHomepage')}
              </button>
              
              <button
                onClick={() => navigate(-1)}
                className="rounded-md border border-gray-300 bg-white px-8 py-3 text-base font-semibold text-gray-900 shadow-sm hover:bg-gray-50 transition-colors"
              >
                {t('notFound.goBack')}
              </button>
            </div>

            {/* Helpful Links */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-4">{t('notFound.youMightBeLookingFor')}</p>
              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => navigate('/')}
                  className="text-sm text-[#3b82f6] hover:text-[#a855f7] font-medium transition-colors"
                >
                  {t('nav.home')}
                </button>
                <button
                  onClick={() => navigate('/catalogue')}
                  className="text-sm text-[#3b82f6] hover:text-[#a855f7] font-medium transition-colors"
                >
                  {t('nav.catalogue')}
                </button>
                <button
                  onClick={() => navigate('/contact')}
                  className="text-sm text-[#3b82f6] hover:text-[#a855f7] font-medium transition-colors"
                >
                  {t('nav.contact')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}

export default NotFound
