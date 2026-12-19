import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import AbstractBackground from './AbstractBackground'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { getRetailPartners } from '../services/retailPartnerService'
import amazonLogo from '../assets/images/amazon-logo.png'
import noonLogo from '../assets/images/noon-logo.png'
import microlessLogo from '../assets/images/microless-logo.svg'

// Built-in defaults, shown until the CMS-managed partners load
// (and if the API is unavailable or has no partners yet).
const DEFAULT_PARTNERS = [
  {
    id: 'amazon',
    name: 'Amazon',
    href: 'https://www.amazon.ae/stores/CROWNYX/page/D39BB82E-DD09-42C5-BB73-C9822545CE83?lp_asin=B0GZW6LXXC&ref_=ast_bln',
    logo: amazonLogo,
    backgroundColor: '#ffffff',
    logoFit: 'contain',
  },
  {
    id: 'noon',
    name: 'Noon',
    href: 'https://www.noon.com/uae-en/~crownyx/',
    logo: noonLogo,
    backgroundColor: '#fcec00',
    logoFit: 'cover',
  },
  {
    id: 'microless',
    name: 'Microless',
    href: 'https://uae.microless.com/search/?query=CROWNYX',
    logo: microlessLogo,
    backgroundColor: '#ffffff',
    logoFit: 'contain',
  },
]

function PartnerLogo({ partner, buyAtLabel }) {
  const [imgError, setImgError] = useState(false)

  return (
    <a
      href={partner.href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center h-14 sm:h-16 px-8 py-4 rounded-xl shadow-sm ring-1 ring-gray-900/5 hover:shadow-md hover:ring-[#B87333]/30 transition-all"
      style={{ backgroundColor: partner.backgroundColor || '#ffffff' }}
      aria-label={buyAtLabel}
    >
      {imgError || !partner.logo ? (
        <span className="text-xl font-bold text-gray-800">{partner.name}</span>
      ) : (
        <img
          src={partner.logo}
          alt={partner.name}
          className={`h-12 sm:h-14 w-24 sm:w-28 ${partner.logoFit === 'cover' ? 'object-cover' : 'object-contain'}`}
          onError={() => setImgError(true)}
        />
      )}
    </a>
  )
}

export default function AvailableAt() {
  const { t } = useTranslation()
  const [headerRef, isHeaderVisible] = useScrollAnimation({ threshold: 0.1, resetOnExit: true })
  const [partners, setPartners] = useState(DEFAULT_PARTNERS)

  useEffect(() => {
    let cancelled = false
    getRetailPartners().then((apiPartners) => {
      if (!cancelled && apiPartners.length > 0) {
        setPartners(apiPartners)
      }
    })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section id="available-at" className="relative bg-[#f9fafb] py-16 sm:py-20 overflow-hidden">
      <AbstractBackground variant="subtle" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2
            ref={headerRef}
            className={`text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl ${isHeaderVisible ? 'animate-fadeInUp' : 'opacity-0'}`}
          >
            {t('availableAt.title')}
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-12 sm:gap-16 lg:gap-20">
          {partners.map((partner) => (
            <PartnerLogo
              key={partner.id}
              partner={partner}
              buyAtLabel={t('availableAt.buyAt', { store: partner.name })}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
