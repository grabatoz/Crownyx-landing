import { useTranslation } from 'react-i18next'
import { useBranding } from '../contexts/BrandingContext'
import AbstractBackground from './AbstractBackground'
import SectionDivider from './SectionDivider'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const DEFAULT_FEATURES = [
  { title: 'Advanced Technology', description: 'Cutting-edge innovation for superior performance', titleAr: 'تقنية متقدمة', descriptionAr: 'ابتكار متطور لأداءٍ فائق', icon: '⚡' },
  { title: 'Premium Quality', description: 'Built with the finest materials and craftsmanship', titleAr: 'جودة متميزة', descriptionAr: 'مصنوع من أفضل المواد والحرفية', icon: '✨' },
  { title: 'Expert Support', description: '24/7 dedicated customer service and technical assistance', titleAr: 'دعم خبراء', descriptionAr: 'خدمة عملاء ودعم فني على مدار الساعة', icon: '🛡️' },
  { title: 'Global Warranty', description: 'Comprehensive warranty coverage worldwide', titleAr: 'ضمان عالمي', descriptionAr: 'تغطية ضمان شاملة في جميع أنحاء العالم', icon: '🌍' },
]

const ICON_MAP = {
  headphones: '🎧',
  sparkles: '✨',
  shield: '🛡️',
  globe: '🌍',
  lightning: '⚡',
  bolt: '⚡',
}
function featureIcon(icon) {
  if (!icon) return ''
  const key = String(icon).trim().toLowerCase()
  return ICON_MAP[key] || (key.length <= 2 ? icon : '')
}

const Features = () => {
  const { t, i18n } = useTranslation()
  const branding = useBranding()
  const [headerRef, isHeaderVisible] = useScrollAnimation({ threshold: 0.1, resetOnExit: true })

  const isAr = i18n?.language === 'ar'
  const sectionTitle =
    (isAr && branding?.featuresTitleAr && branding.featuresTitleAr) ||
    (branding?.featuresTitle && branding.featuresTitle) ||
    t('features.title')
  const sectionSubtitle =
    (isAr && branding?.featuresSubtitleAr && branding.featuresSubtitleAr) ||
    (branding?.featuresSubtitle && branding.featuresSubtitle) ||
    t('features.subtitle')
  const features = (branding?.features && branding.features.length > 0)
    ? branding.features
    : DEFAULT_FEATURES

  const getFeatureTitle = (f) => (isAr && f.titleAr) ? f.titleAr : f.title
  const getFeatureDescription = (f) => (isAr && f.descriptionAr) ? f.descriptionAr : f.description

  return (
    <section id="features" className="relative bg-[#f9fafb] pt-16 pb-24 sm:pt-20 sm:pb-32 overflow-hidden section-continuity -mt-16">
      <AbstractBackground variant="subtle" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 ref={headerRef} className={`text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl ${isHeaderVisible ? 'animate-fadeInLeft' : 'opacity-0'}`}>
            {sectionTitle}
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            {sectionSubtitle}
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
          {features.slice(0, 4).map((feature, index) => (
            <div
              key={index}
              className="flex flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-900/5 hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-4" aria-hidden>
                {featureIcon(feature.icon) || '✨'}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {getFeatureTitle(feature)}
              </h3>
              <p className="text-sm text-gray-600 flex-grow">
                {getFeatureDescription(feature)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Section Divider for Continuity */}
      <SectionDivider variant="gradient" fromColor="rgba(249, 250, 251, 0)" toColor="rgba(255, 255, 255, 1)" />
    </section>
  )
}

export default Features
