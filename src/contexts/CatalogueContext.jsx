import { createContext, useContext, useState, useEffect, useMemo } from 'react'
import { getCatalogueItems } from '../services/catalogueService'

const CatalogueContext = createContext({ catalogues: [], loading: true })

export function CatalogueProvider({ children }) {
  const [catalogues, setCatalogues] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getCatalogueItems()
      .then((result) => {
        const data = Array.isArray(result) ? result : (result?.data ?? [])
        setCatalogues(Array.isArray(data) ? data : [])
      })
      .catch(() => setCatalogues([]))
      .finally(() => setLoading(false))
  }, [])

  const value = useMemo(() => ({ catalogues, loading }), [catalogues, loading])

  return (
    <CatalogueContext.Provider value={value}>
      {children}
    </CatalogueContext.Provider>
  )
}

export function useCatalogue() {
  return useContext(CatalogueContext)
}
