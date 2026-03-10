import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useBranding } from '../contexts/BrandingContext'
import storeLogo from '../assets/images/crownyx.svg'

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
  const [expandedIndex, setExpandedIndex] = useState(null)
  const selectedStore = stores[selectedIndex] ?? null

  useEffect(() => {
    if (isOpen) {
      setSelectedIndex(0)
      setExpandedIndex(null)
    }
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
              {/* Mobile: Accordion */}
              <div className="sm:hidden flex-1 overflow-y-auto p-4 space-y-2">
                {stores.map((store, index) => {
                  const isExpanded = expandedIndex === index
                  return (
                    <div
                      key={`${store.brandName}-${store.locationName}-${index}`}
                      className="rounded-xl border border-gray-200 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedIndex(isExpanded ? null : index)}
                        className={`w-full text-left p-4 flex items-center justify-between gap-3 transition-colors ${
                          isExpanded ? 'bg-[#3b82f6]/10' : 'bg-gray-50 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <img
                            src={storeLogo}
                            alt={store.brandName}
                            className="w-10 h-10 rounded-lg object-contain flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-semibold text-gray-900 truncate">
                              {store.brandName || store.locationName}
                            </p>
                            <p className="text-xs text-gray-600 truncate">
                              {store.locationName}
                            </p>
                          </div>
                        </div>
                        <svg
                          className={`w-5 h-5 flex-shrink-0 text-gray-500 transition-transform duration-200 ease-out`}
                          style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                          isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="border-t border-gray-200 bg-white p-4 space-y-4">
                            {store.address && (
                              <p className="text-sm text-gray-600">{store.address}</p>
                            )}
                            {store.directionsLink && (
                              <a
                                href={store.directionsLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[#3b82f6] hover:underline font-medium text-sm"
                              >
                                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                {t('productDetail.getDirections')}
                              </a>
                            )}
                            {store.workingHours && Object.keys(store.workingHours).length > 0 && (
                              <div>
                                <h4 className="font-bold text-gray-900 mb-1.5 text-sm">{t('productDetail.workingHours')}</h4>
                                <ul className="space-y-1 text-sm text-gray-600">
                                  {Object.entries(store.workingHours).map(([day, hours]) => (
                                    <li key={day} className="flex justify-between gap-4">
                                      <span className="capitalize">{t(DAY_LABELS[day] || day)}</span>
                                      <span>{hours || '—'}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            {store.phone && (
                              <div>
                                <h4 className="font-bold text-gray-900 mb-1.5 text-sm">{t('productDetail.contactUs')}</h4>
                                <a
                                  href={`tel:${store.phone.replace(/\s/g, '')}`}
                                  className="text-[#3b82f6] hover:underline font-medium text-sm"
                                >
                                  {t('productDetail.phone')}: {store.phone}
                                </a>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Desktop: Two-panel layout */}
              <>
                <div className="hidden sm:block w-80 flex-shrink-0 border-e border-gray-200 overflow-y-auto">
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
                          <img
                            src={storeLogo}
                            alt={store.brandName}
                            className="w-12 h-12 rounded-lg object-contain flex-shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-gray-900 truncate">
                              {store.brandName || store.locationName}
                            </p>
                            <p className="text-sm text-gray-600 truncate">
                              {store.locationName}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="hidden sm:block flex-1 overflow-y-auto p-6">
                  {selectedStore && (
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <img
                          src={storeLogo}
                          alt={selectedStore.brandName}
                          className="w-14 h-14 rounded-lg object-contain flex-shrink-0"
                        />
                        <div className="min-w-0 flex-1">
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
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default InStoreModal
