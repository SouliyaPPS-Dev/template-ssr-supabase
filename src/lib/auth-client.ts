import { createAuthClient } from 'better-auth/react'

export const authClient = createAuthClient()

// =============================================================================
// COOKIE HELPERS
// =============================================================================

/** Set auth cookies for persistent session */
export function setAuthCookies(token: string, customerId: string) {
  if (typeof document === 'undefined') return
  const options = 'path=/; max-age=2592000; SameSite=Lax' // 30 days
  document.cookie = `pb_token=${token}; ${options}`
  document.cookie = `customer_id=${customerId}; ${options}`
}

/** Clear auth cookies on logout */
export function clearAuthCookies() {
  if (typeof document === 'undefined') return
  document.cookie = 'pb_token=; path=/; max-age=0'
  document.cookie = 'customer_id=; path=/; max-age=0'
}
