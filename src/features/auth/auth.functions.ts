/**
 * Server Functions - SSR-safe RPC endpoints
 * These functions run on the server but can be called from client code
 */
import { createServerFn } from '@tanstack/react-start'
import { loginWithEmail, registerAndLogin } from './auth.server'
import { loginSchema, registerSchema } from './types'

// =============================================================================
// LOGIN
// =============================================================================

/**
 * Authenticate user with email/password
 * Usage: const auth = await loginUser({ data: { phone, password } })
 */
export const loginUser = createServerFn({ method: 'POST' })
  .inputValidator(loginSchema)
  .handler(async ({ data }) => {
    return loginWithEmail(data.phone, data.password)
  })

// =============================================================================
// REGISTER
// =============================================================================

/**
 * Register new customer and auto-login
 * Usage: const auth = await registerUser({ data: formData })
 */
export const registerUser = createServerFn({ method: 'POST' })
  .inputValidator(registerSchema)
  .handler(async ({ data }) => {
    return registerAndLogin(data)
  })
