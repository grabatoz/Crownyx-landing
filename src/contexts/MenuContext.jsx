import { createContext, useContext, useState } from 'react'

const MenuContext = createContext(null)

export function MenuProvider({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  return (
    <MenuContext.Provider value={{ isMenuOpen, setIsMenuOpen }}>
      {children}
    </MenuContext.Provider>
  )
}

export function useMenu() {
  const ctx = useContext(MenuContext)
  if (!ctx) return { isMenuOpen: false, setIsMenuOpen: () => {} }
  return ctx
}
