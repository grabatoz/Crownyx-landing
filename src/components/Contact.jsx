import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Footer from './Footer'
import AbstractBackground from './AbstractBackground'

const Contact = () => {
  const { t } = useTranslation()
  
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const offices = [
    {
      id: 'head-office',
      name: t('contact.headOffice'),
      address: 'Al Jahra Building, 2nd floor, 18th St – Al Raffa – Dubai',
      phone: '+971 4-354 0566',
      email: 'contact@crownexcel.com',
      hours: 'Sunday - Thursday: 9:00 AM - 6:00 PM',
    },
    {
      id: 'experience-centre',
      name: t('contact.experienceCentre'),
      address: 'Shop No. 2 - Building 716 Khalid Bin Al Waleed Rd - opposite Main Entrance of Admiral Plaza Hotel - Bur Dubai',
      phone: '+971 4-354 0566',
      email: 'contact@crownexcel.com',
      hours: 'Sunday - Thursday: 9:00 AM - 6:00 PM',
    },
    {
      id: 'branch-2',
      name: t('contact.branch2'),
      address: 'Admiral Plaza Hotel Building - 37C Street - Shop 5 - Khalid Bin Al Waleed Rd - Bur Dubai',
      phone: '+971 4-354 0566',
      email: 'contact@crownexcel.com',
      hours: 'Sunday - Thursday: 9:00 AM - 6:00 PM',
    },
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      })
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null)
      }, 5000)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-white">
      <main className="relative pt-8 pb-24 overflow-hidden">
        <AbstractBackground variant="gradient" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
          {/* Header Section */}
          <div className="text-center mb-16 pt-12">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              {t('contact.title')}
            </h1>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              {t('contact.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg ring-1 ring-gray-900/5 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {t('contact.sendMessage')}
              </h2>
              
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-blue-800 text-sm font-medium">
                    ✓ {t('contact.thankYou')}
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.fullName')} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.emailAddress')} *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.phoneNumber')}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] transition-colors"
                    placeholder="+971 XX XXX XXXX"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.subject')} *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] transition-colors"
                    placeholder="How can we help you?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.message')} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] transition-colors resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-md bg-[#3b82f6] px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-[#a855f7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b82f6] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? t('contact.sending') : t('contact.sendMessageButton')}
                </button>
              </form>
            </div>

            {/* Office Locations & Contact Info */}
            <div className="space-y-6">
              {/* Contact Information */}
              <div className="bg-gradient-to-br from-[#3b82f6] to-[#a855f7] rounded-2xl shadow-lg p-8 text-white">
                <h2 className="text-2xl font-bold mb-6">{t('contact.getInTouch')}</h2>
                
                <div className="space-y-4">
                  <div className="flex items-start">
                    <svg className="h-6 w-6 mr-4 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <p className="font-semibold mb-1">{t('contact.phone')}</p>
                      <a href="tel:+97143540566" className="text-white/90 hover:text-white transition-colors">
                        +971 4-354 0566
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <svg className="h-6 w-6 mr-4 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="font-semibold mb-1">{t('contact.email')}</p>
                      <a href="mailto:contact@crownexcel.com" className="text-white/90 hover:text-white transition-colors">
                        contact@crownexcel.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <svg className="h-6 w-6 mr-4 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p className="font-semibold mb-1">{t('contact.location')}</p>
                      <p className="text-white/90">Dubai, UAE</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Office Locations */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('contact.ourOffices')}</h2>
                
                {offices.map((office) => (
                  <div
                    key={office.id}
                    className="bg-white rounded-xl shadow-md ring-1 ring-gray-900/5 p-6 hover:shadow-lg transition-shadow"
                  >
                    <h3 className="text-lg font-bold text-gray-900 mb-3">
                      {office.name}
                    </h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-start">
                        <svg className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0 text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <p className="text-sm text-gray-600">{office.address}</p>
                      </div>

                      <div className="flex items-center">
                        <svg className="h-5 w-5 mr-3 flex-shrink-0 text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="text-sm text-[#3b82f6] hover:text-[#a855f7] transition-colors">
                          {office.phone}
                        </a>
                      </div>

                      <div className="flex items-center">
                        <svg className="h-5 w-5 mr-3 flex-shrink-0 text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-sm text-gray-600">{office.hours}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Contact
