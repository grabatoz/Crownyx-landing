import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useMenu } from '../contexts/MenuContext'

const BackToTop = () => {
  const { t, i18n } = useTranslation()
  const { isMenuOpen } = useMenu()
  const [isVisible, setIsVisible] = useState(false)
  const isRTL = i18n.language === 'ar'

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button when page is scrolled down 300px
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)

    return () => {
      window.removeEventListener('scroll', toggleVisibility)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <>
      {isVisible && !isMenuOpen && (
        <button
          onClick={scrollToTop}
          className={`fixed bottom-28 z-50 p-4 rounded-full bg-[#3b82f6] text-white shadow-lg hover:bg-[#a855f7] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:ring-offset-2 transition-all duration-300 hover:scale-110 active:scale-95 group ${
            isRTL ? 'left-8' : 'right-8'
          }`}
          aria-label={t('common.backToTop')}
        >
          <svg
            className="w-6 h-6 transform group-hover:-translate-y-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </button>
      )}
    </>
  )
}

export default BackToTop
