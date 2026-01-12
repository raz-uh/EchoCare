import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type AccessibilityContextType = {
  largeText: boolean
  toggleLargeText: () => void
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined)

export const AccessibilityProvider = ({ children }: { children: ReactNode }) => {
  const [largeText, setLargeText] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('largeText')
    if (saved) setLargeText(JSON.parse(saved))
  }, [])

  useEffect(() => {
    if (largeText) {
      document.body.classList.add('large-text')
    } else {
      document.body.classList.remove('large-text')
    }
  }, [largeText])

  const toggleLargeText = () => {
    setLargeText(prev => {
      const newValue = !prev
      localStorage.setItem('largeText', JSON.stringify(newValue))
      return newValue
    })
  }

  return (
    <AccessibilityContext.Provider value={{ largeText, toggleLargeText }}>
      {children}
    </AccessibilityContext.Provider>
  )
}

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext)
  if (!context) throw new Error('useAccessibility must be used within AccessibilityProvider')
  return context
}