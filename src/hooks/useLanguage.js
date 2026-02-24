import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

export const useLanguage = () => {
  const { i18n } = useTranslation()
  const [isRTL, setIsRTL] = useState(i18n.language === 'ar')

  useEffect(() => {
    const currentLang = i18n.language
    const rtl = currentLang === 'ar'
    setIsRTL(rtl)
    
    // Set document direction
    document.documentElement.dir = rtl ? 'rtl' : 'ltr'
    document.documentElement.lang = currentLang
    
    // Add/remove RTL class
    if (rtl) {
      document.documentElement.classList.add('rtl')
      document.documentElement.classList.remove('ltr')
    } else {
      document.documentElement.classList.add('ltr')
      document.documentElement.classList.remove('rtl')
    }
  }, [i18n.language])

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang)
  }

  return {
    currentLanguage: i18n.language,
    isRTL,
    changeLanguage,
  }
}
