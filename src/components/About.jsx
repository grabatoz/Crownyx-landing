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

  const timeline = [
    {
      year: '2010',
      title: t('about.timeline.founded.title'),
      description: t('about.timeline.founded.description'),
      icon: '🚀',
    },
    {
      year: '2015',
      title: t('about.timeline.expansion.title'),
      description: t('about.timeline.expansion.description'),
      icon: '🌍',
    },
    {
      year: '2018',
      title: t('about.timeline.innovation.title'),
      description: t('about.timeline.innovation.description'),
      icon: '💡',
    },
    {
      year: '2020',
      title: t('about.timeline.digital.title'),
      description: t('about.timeline.digital.description'),
      icon: '📱',
    },
    {
      year: '2023',
      title: t('about.timeline.leadership.title'),
      description: t('about.timeline.leadership.description'),
      icon: '🏆',
    },
    {
      year: '2024',
      title: t('about.timeline.future.title'),
      description: t('about.timeline.future.description'),
      icon: '✨',
    },
  ]

  const values = [
    {
      icon: '🎯',
      title: t('about.values.excellence.title'),
      description: t('about.values.excellence.description'),
    },
    {
      icon: '🤝',
      title: t('about.values.integrity.title'),
      description: t('about.values.integrity.description'),
    },
    {
      icon: '💼',
      title: t('about.values.innovation.title'),
      description: t('about.values.innovation.description'),
    },
    {
      icon: '❤️',
      title: t('about.values.customer.title'),
      description: t('about.values.customer.description'),
    },
  ]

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
                  {t('about.story.paragraph2')}
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {t('about.story.paragraph3')}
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
                    <div className="text-4xl font-bold mb-2">14+</div>
                    <div className="text-lg">{t('about.stats.years')}</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Timeline Section */}
          <section className="mb-24">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {t('about.timeline.title')}
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                {t('about.timeline.subtitle')}
              </p>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#3b82f6] via-[#a855f7] to-[#B87333] hidden lg:block"></div>

              {/* Timeline Items */}
              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <AnimatedCard key={index} index={index}>
                    <div className={`flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                      {/* Content */}
                      <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right lg:pr-8' : 'lg:text-left lg:pl-8'}`}>
                        <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                          <div className="flex items-center gap-4 mb-4">
                            <span className="text-4xl">{item.icon}</span>
                            <div>
                              <div className="text-2xl font-bold text-[#3b82f6] mb-1">
                                {item.year}
                              </div>
                              <h3 className="text-xl font-semibold text-gray-900">
                                {item.title}
                              </h3>
                            </div>
                          </div>
                          <p className="text-gray-600 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      {/* Timeline Dot */}
                      <div className="relative z-10 flex-shrink-0">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#a855f7] flex items-center justify-center shadow-lg border-4 border-white">
                          <span className="text-2xl">{item.icon}</span>
                        </div>
                      </div>

                      {/* Spacer for alternating layout */}
                      <div className="flex-1 hidden lg:block"></div>
                    </div>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          </section>

          {/* Values Section */}
          <section className="mb-24">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {t('about.values.title')}
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                {t('about.values.subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <AnimatedCard key={index} index={index}>
                  <div className="bg-gradient-to-br from-[#f9fafb] to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
                    <div className="text-5xl mb-4">{value.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </section>

          {/* Mission & Vision Section */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
            <AnimatedCard index={0}>
              <div className="bg-gradient-to-br from-[#3b82f6] to-[#a855f7] rounded-2xl p-8 text-white shadow-xl h-full">
                <div className="text-5xl mb-4">🎯</div>
                <h2 className="text-2xl font-bold mb-4">
                  {t('about.mission.title')}
                </h2>
                <p className="text-lg leading-relaxed text-white/90">
                  {t('about.mission.description')}
                </p>
              </div>
            </AnimatedCard>

            <AnimatedCard index={1}>
              <div className="bg-gradient-to-br from-[#B87333] to-[#9a6029] rounded-2xl p-8 text-white shadow-xl h-full">
                <div className="text-5xl mb-4">👁️</div>
                <h2 className="text-2xl font-bold mb-4">
                  {t('about.vision.title')}
                </h2>
                <p className="text-lg leading-relaxed text-white/90">
                  {t('about.vision.description')}
                </p>
              </div>
            </AnimatedCard>
          </section>

          {/* CTA Section */}
          <section className="text-center">
            <div className="bg-gradient-to-r from-[#3b82f6] to-[#a855f7] rounded-2xl p-12 shadow-xl">
              <h2 className="text-3xl font-bold text-white mb-4">
                {t('about.cta.title')}
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                {t('about.cta.description')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md bg-[#B87333] px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-[#9a6029] transition-colors"
                >
                  {t('about.cta.contact')}
                </a>
                <a
                  href="/catalogue"
                  className="inline-flex items-center justify-center rounded-md bg-white/10 backdrop-blur-sm px-8 py-3 text-base font-semibold text-white border-2 border-white/30 hover:bg-white/20 transition-colors"
                >
                  {t('about.cta.explore')}
                </a>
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
