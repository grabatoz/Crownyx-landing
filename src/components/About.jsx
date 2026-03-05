import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Footer from './Footer'
import AbstractBackground from './AbstractBackground'
import AnimatedCard from './AnimatedCard'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const About = () => {
  const { t } = useTranslation()
  const [headerRef, isHeaderVisible] = useScrollAnimation({ threshold: 0.1, resetOnExit: true })

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <main className="relative pt-8 pb-24 overflow-hidden">
        <AbstractBackground variant="gradient" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
          {/* Hero Section */}
          <div className="text-center mb-16 pt-12">
            <h1 ref={headerRef} className={`text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl mb-6 ${isHeaderVisible ? 'animate-fadeInDown' : 'opacity-0'}`}>
              {t('about.title')}
            </h1>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
              {t('about.subtitle')}
            </p>
          </div>

          {/* Company Story Section */}
          <section className="mb-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  {t('about.story.title')}
                </h2>
                <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                  {t('about.story.paragraph1')}
                </p>
                <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                  {t('about.story.paragraph2')}{' '}
                  <a
                    href="https://crownexcel.ae"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3b82f6] hover:text-[#2563eb] underline"
                  >
                    {t('about.story.paragraph2Link')}
                  </a>
                </p>
                <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                  {t('about.story.paragraph3')}
                </p>
                <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                  {t('about.story.paragraph4')}
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {t('about.story.paragraph5')}
                </p>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=800&fit=crop"
                    alt={t('about.teamCollaboration')}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-[#3b82f6] to-[#a855f7] p-8 rounded-2xl shadow-xl">
                  <div className="text-white">
                    <div className="text-4xl font-bold mb-2">15+</div>
                    <div className="text-lg">{t('about.stats.years')}</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default About
