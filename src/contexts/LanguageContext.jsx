import { createContext, useContext, useState, useEffect } from 'react'
import translationsMr from '../translations/mr.json'
import translationsEn from '../translations/en.json'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('mr') // Default to Marathi
  const [translations, setTranslations] = useState(translationsMr)

  // Load language preference from localStorage on mount
  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem('language')
      if (savedLanguage && (savedLanguage === 'mr' || savedLanguage === 'en')) {
        setLanguage(savedLanguage)
        setTranslations(savedLanguage === 'mr' ? translationsMr : translationsEn)
      }
    } catch (error) {
      console.error('Error loading language preference:', error)
    }
  }, [])

  // Save language preference to localStorage when it changes
  const changeLanguage = (newLanguage) => {
    if (newLanguage === 'mr' || newLanguage === 'en') {
      setLanguage(newLanguage)
      setTranslations(newLanguage === 'mr' ? translationsMr : translationsEn)
      try {
        localStorage.setItem('language', newLanguage)
      } catch (error) {
        console.error('Error saving language preference:', error)
      }
    }
  }

  // Translation function
  const t = (key) => {
    const keys = key.split('.')
    let value = translations
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        console.warn(`Translation key not found: ${key}`)
        return key
      }
    }
    
    return value
  }

  const value = {
    language,
    setLanguage: changeLanguage,
    isMarathi: language === 'mr',
    isEnglish: language === 'en',
    t, // Translation function
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}
