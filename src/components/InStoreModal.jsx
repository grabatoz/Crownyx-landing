import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useBranding } from '../contexts/BrandingContext'

const DAY_LABELS = {
  monday: 'common.days.monday',
  tuesday: 'common.days.tuesday',
  wednesday: 'common.days.wednesday',
  thursday: 'common.days.thursday',
  friday: 'common.days.friday',
  saturday: 'common.days.saturday',
  sunday: 'common.days.sunday',
}

const InStoreModal = ({ isOpen, onClose }) => {
  const { t, i18n } = useTranslation()
  const branding = useBranding()
  const modalRef = useRef(null)

  const stores = branding?.stores ?? []
  const [selectedIndex, setSelectedIndex] = useState(0)
  const selectedStore = stores[selectedIndex] ?? null

  useEffect(() => {
    if (isOpen) setSelectedIndex(0)
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  const handleBackdropClick = (e) => {
    if (e.target === modalRef.current) onClose()
  }

  if (!isOpen) return null

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="in-store-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onClick={handleBackdropClick}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
        dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 id="in-store-modal-title" className="text-xl font-bold text-gray-900">
            {t('productDetail.inStoreAvailability')}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
            aria-label={t('common.close')}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden flex flex-col sm:flex-row min-h-0">
          {stores.length === 0 ? (
            <div className="flex items-center justify-center py-16 text-gray-500">
              {t('productDetail.noStoresAvailable')}
            </div>
          ) : (
            <>
              {/* Left panel - store list */}
              <div className="w-full sm:w-80 flex-shrink-0 border-b sm:border-b-0 sm:border-e border-gray-200 overflow-y-auto">
                <div className="p-4 space-y-3">
                  {stores.map((store, index) => (
                    <button
                      key={`${store.brandName}-${store.locationName}-${index}`}
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      className={`w-full text-left rounded-xl p-4 transition-colors ${
                        selectedIndex === index
                          ? 'bg-[#3b82f6]/10 ring-2 ring-[#3b82f6]'
                          : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {store.logoUrl ? (
                          <img
                            src={store.logoUrl}
                            alt={store.brandName}
                            className="w-12 h-12 rounded-lg object-contain flex-shrink-0"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-gray-200 flex items-center justify-center flex-shrink-0">
                            <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-gray-900 truncate">
                            {store.brandName || store.locationName}
                          </p>
                          <p className="text-sm text-gray-600 truncate">
                            {store.locationName}
                          </p>
                          {store.directionsLink && (
                            <a
                              href={store.directionsLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-[#3b82f6] hover:underline mt-1 inline-block"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {t('productDetail.experienceInStore')}
                            </a>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right panel - selected store details */}
              <div className="flex-1 overflow-y-auto p-6">
                {selectedStore && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">
                        {selectedStore.brandName}
                        {selectedStore.locationName && `, ${selectedStore.locationName}`}
                      </h3>
                      {selectedStore.address && (
                        <p className="text-gray-600 text-sm">{selectedStore.address}</p>
                      )}
                      {selectedStore.directionsLink && (
                        <a
                          href={selectedStore.directionsLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 mt-2 text-[#3b82f6] hover:underline font-medium"
                        >
                          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {t('productDetail.getDirections')}
                        </a>
                      )}
                    </div>

                    {selectedStore.workingHours && Object.keys(selectedStore.workingHours).length > 0 && (
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">{t('productDetail.workingHours')}</h4>
                        <ul className="space-y-1 text-sm text-gray-600">
                          {Object.entries(selectedStore.workingHours).map(([day, hours]) => (
                            <li key={day} className="flex justify-between gap-4">
                              <span className="capitalize">{t(DAY_LABELS[day] || day)}</span>
                              <span>{hours || '—'}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {selectedStore.phone && (
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">{t('productDetail.contactUs')}</h4>
                        <a
                          href={`tel:${selectedStore.phone.replace(/\s/g, '')}`}
                          className="text-[#3b82f6] hover:underline font-medium"
                        >
                          {t('productDetail.phone')}: {selectedStore.phone}
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default InStoreModal
