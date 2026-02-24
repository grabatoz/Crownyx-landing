import { createContext, useContext, useState, useEffect } from 'react'
import { getPublicBranding } from '../services/brandingService'

const BrandingContext = createContext(null)

export function BrandingProvider({ children }) {
  const [branding, setBranding] = useState(null)

  useEffect(() => {
    getPublicBranding().then(setBranding)
  }, [])

  return (
    <BrandingContext.Provider value={branding}>
      {children}
    </BrandingContext.Provider>
  )
}

export function useBranding() {
  return useContext(BrandingContext)
}
