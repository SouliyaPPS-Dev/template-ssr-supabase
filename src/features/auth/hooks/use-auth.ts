import { useState, useEffect } from 'react'
import { supabase } from '~/lib/supabase'

/** Clear auth cookies (Better Auth handles most of this) */
function clearAuthCookies() {
  if (typeof document === 'undefined') return
  // These were PocketBase specific, but keeping the function for any other cleanup
  document.cookie = 'customer_id=; path=/; max-age=0'
}

export function useAuth() {
  const [user, setUser] = useState<any>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Initialize from current session
    const initAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setUser(session?.user ?? null)
      setIsAuthenticated(!!session)
      setIsLoaded(true)
    }

    initAuth()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setIsAuthenticated(!!session)
    })

    return () => subscription.unsubscribe()
  }, [])

  const logout = async () => {
    await supabase.auth.signOut()
    clearAuthCookies()
    if (typeof window !== 'undefined') {
      // Preserve current language from localStorage
      const currentLang = localStorage.getItem('i18nextLng') || 'en'
      window.location.href = `/${currentLang}`
    }
  }

  return {
    user,
    isAuthenticated,
    isLoaded,
    logout,
  }
}
