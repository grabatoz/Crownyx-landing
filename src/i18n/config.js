import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import enTranslations from './locales/en.json'

async function loadArTranslations() {
  try {
    const mod = await import('./locales/ar.json')
    return mod.default
  } catch {
    return enTranslations
  }
}

const i18nReady = loadArTranslations().then((arTranslations) => {
  return i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources: {
        en: { translation: enTranslations },
        ar: { translation: arTranslations },
      },
      fallbackLng: {
        ar: ['en'],
        default: ['en'],
      },
      debug: false,
      interpolation: {
        escapeValue: false,
      },
      detection: {
        order: ['localStorage', 'navigator'],
        caches: ['localStorage'],
      },
    })
})

export { i18nReady }
export default i18n
