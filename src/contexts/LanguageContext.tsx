import { DirectionProvider } from '@radix-ui/react-direction'
import { createContext, useContext, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { LanguageCode } from '~/lib/i18n'
import {
  addLanguagePrefix,
  DEFAULT_LANGUAGE,
  getDirection,
  getLanguageByCode,
  removeLanguagePrefix,
  SUPPORTED_LANGUAGES,
} from '~/lib/i18n'

interface LanguageContextType {
  currentLanguage: LanguageCode
  direction: 'ltr' | 'rtl'
  changeLanguage: (code: LanguageCode) => Promise<void>
  supportedLanguages: typeof SUPPORTED_LANGUAGES
  isLoading: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const { i18n } = useTranslation()

  // Get initial language from i18n instance (initialized in root route beforeLoad)
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>(
    getLanguageByCode(i18n.language)?.code ?? DEFAULT_LANGUAGE,
  )
  const [direction, setDirection] = useState<'ltr' | 'rtl'>('ltr')
  const [isLoading, setIsLoading] = useState(false)

  // Sync with i18n when language changes (SSR-safe: i18n is initialized in beforeLoad)
  useEffect(() => {
    const languageCode =
      getLanguageByCode(i18n.language)?.code ?? DEFAULT_LANGUAGE
    if (languageCode !== currentLanguage) {
      setCurrentLanguage(languageCode)
      setDirection(getDirection(languageCode))
    }
  }, [i18n.language, currentLanguage])

  // Update html lang, dir attributes and body font class when language changes
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = currentLanguage
      document.documentElement.dir = direction

      // Apply font class to body
      const body = document.body
      const fontClasses = ['font-en', 'font-la', 'font-th', 'font-zh']
      fontClasses.forEach((cls) => body.classList.remove(cls))
      body.classList.add(`font-${currentLanguage}`)
    }
  }, [currentLanguage, direction])

  const changeLanguage = async (code: LanguageCode) => {
    if (code === currentLanguage) return

    setIsLoading(true)
    try {
      await i18n.changeLanguage(code)
      setCurrentLanguage(code)
      setDirection(getDirection(code))

      // Navigate to the same page with new language prefix (client-side only)
      if (typeof window !== 'undefined') {
        const currentPath = window.location.pathname
        const pathWithoutLang = removeLanguagePrefix(currentPath)
        const newPath = addLanguagePrefix(pathWithoutLang, code)

        if (currentPath !== newPath) {
          window.location.href = newPath
        }
      }
    } catch (error) {
      console.error('Failed to change language:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        direction,
        changeLanguage,
        supportedLanguages: SUPPORTED_LANGUAGES,
        isLoading,
      }}
    >
      <DirectionProvider dir={direction}>{children}</DirectionProvider>
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
