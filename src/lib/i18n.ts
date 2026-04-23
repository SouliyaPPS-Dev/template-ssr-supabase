import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import resourcesToBackend from 'i18next-resources-to-backend'

// Supported languages with their metadata (en, la, th, zh only)
export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', dir: 'ltr', flag: '🇺🇸' },
  { code: 'la', name: 'ລາວ', dir: 'ltr', flag: '🇱🇦' },
  { code: 'th', name: 'ไทย', dir: 'ltr', flag: '🇹🇭' },
  { code: 'zh', name: '中文', dir: 'ltr', flag: '🇨🇳' },
] as const

export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number]['code']

export const DEFAULT_LANGUAGE: LanguageCode = 'en'

export function getLanguageByCode(
  code: string,
): (typeof SUPPORTED_LANGUAGES)[number] | undefined {
  return SUPPORTED_LANGUAGES.find((lang) => lang.code === code)
}

export function isValidLanguageCode(code: string): code is LanguageCode {
  return SUPPORTED_LANGUAGES.some((lang) => lang.code === code)
}

export function getDirection(code: string): 'ltr' | 'rtl' {
  const lang = getLanguageByCode(code)
  return lang?.dir || 'ltr'
}

/**
 * Extract language code from URL pathname
 * Supports paths like /en, /en/about, /th/listings
 * Returns the detected language or default
 */
export function getLanguageFromPath(pathname: string): LanguageCode {
  const match = pathname.match(/^\/([a-z]{2})(?:\/|$)/)
  if (match) {
    const langCode = match[1]
    if (isValidLanguageCode(langCode)) {
      return langCode
    }
  }
  return DEFAULT_LANGUAGE
}

/**
 * Normalize a pathname by removing the language prefix
 * e.g., /en/about -> /about, /th -> /
 */
export function removeLanguagePrefix(pathname: string): string {
  const match = pathname.match(/^\/[a-z]{2}(\/|$)/)
  if (match) {
    return pathname.slice(3) || '/'
  }
  return pathname
}

/**
 * Add language prefix to a pathname
 * e.g., /about -> /en/about
 */
export function addLanguagePrefix(
  pathname: string,
  lang: LanguageCode = DEFAULT_LANGUAGE,
): string {
  if (pathname === '/') {
    return `/${lang}`
  }
  const cleanPath = removeLanguagePrefix(pathname)
  return `/${lang}${cleanPath}`
}

// Client-side initialization promise
let clientInitPromise: Promise<any> | null = null

/**
 * Get or create the i18n instance (SSR-safe)
 * On client: returns the default i18n instance (same as useTranslation)
 * On server: creates/isolated instance for SSR
 */
export function getI18n() {
  // Check if running on server
  const isServer = typeof window === 'undefined'

  // On client, use the default i18n instance
  if (!isServer) {
    return i18n
  }

  // On server, always create a fresh instance for each request to avoid state leakage
  // (In a real production app, you might want to cache some resources, but the instance itself should be fresh)
  const instance = i18n.createInstance()

  // Server: use resources-to-backend with bundled translations
  instance.use(
    resourcesToBackend((language: string) => {
      try {
        return import(`../../public/locales/${language}.json`)
      } catch {
        return import(`../../public/locales/${DEFAULT_LANGUAGE}.json`)
      }
    }),
  )

  instance.use(initReactI18next)
  return instance
}

/**
 * Initialize i18n for a specific language (useful for SSR)
 * Call this in your route's beforeLoad or loader
 */
export async function initI18nSSR(lang: LanguageCode) {
  const instance = getI18n()

  if (typeof window !== 'undefined') {
    // On client, ensure full initialization with backends
    await initClientI18n()
  }

  if (!instance.isInitialized) {
    await instance.init({
      lng: lang,
      fallbackLng: DEFAULT_LANGUAGE,
      supportedLngs: SUPPORTED_LANGUAGES.map((l) => l.code),
      interpolation: { escapeValue: false },
      react: { useSuspense: true },
    })
  }

  if (instance.language !== lang) {
    await instance.changeLanguage(lang)
  }

  return instance
}

/**
 * Client-side initialization - lazy load browser packages
 */
export async function initClientI18n() {
  if (typeof window === 'undefined') return
  if (i18n.isInitialized) return

  if (clientInitPromise) return clientInitPromise

  clientInitPromise = (async () => {
    const [backendMod, detectorMod] = await Promise.all([
      import('i18next-http-backend'),
      import('i18next-browser-languagedetector'),
    ])

    const HttpBackend = backendMod.default
    const LanguageDetector = detectorMod.default

    // Get language from URL path for initial render (must match server)
    const initialLang = getLanguageFromPath(window.location.pathname)

    await i18n
      .use(HttpBackend)
      .use(LanguageDetector)
      .use(initReactI18next)
      .init({
        lng: initialLang,
        fallbackLng: DEFAULT_LANGUAGE,
        supportedLngs: SUPPORTED_LANGUAGES.map((l) => l.code),
        detection: {
          order: ['localStorage', 'navigator', 'htmlTag'],
          caches: ['localStorage'],
          lookupLocalStorage: 'i18nextLng',
        },
        backend: {
          loadPath: '/locales/{{lng}}.json',
        },
        interpolation: {
          escapeValue: false,
        },
        react: {
          useSuspense: true,
        },
      })
  })()

  return clientInitPromise
}

// Trigger client initialization (background start)
if (typeof window !== 'undefined') {
  initClientI18n()
}

// Export both the default (legacy) and the new SSR instance
export default i18n
export { i18n }
