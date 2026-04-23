/**
 * Server-only authentication module
 * All Supabase calls run exclusively on the server
 */
import { supabase } from '~/lib/supabase'
import type { AuthResult, CustomerRecord, RegisterForm } from './types'

// =============================================================================
// AUTH OPERATIONS
// =============================================================================

/**
 * Authenticate user with email and password
 * @throws Error if credentials are invalid
 */
export async function loginWithEmail(
  email: string,
  password: string,
): Promise<AuthResult> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    throw new Error(error.message || 'Invalid credentials')
  }

  return {
    token: data.session.access_token,
    record: data.session.user as unknown as CustomerRecord,
  }
}

/**
 * Register new customer and auto-login
 * @throws Error if registration or auto-login fails
 */
export async function registerAndLogin(
  data: RegisterForm,
): Promise<AuthResult> {
  const { data: authData, error } = await supabase.auth.signUp({
    email: data.email!,
    password: data.password,
    options: {
      data: {
        full_name: data.name,
        username: data.username,
        phone: data.phone_number,
        avatar_url: data.avatar,
      },
    },
  })

  if (error || !authData.session) {
    throw new Error(error?.message || 'Registration failed')
  }

  return {
    token: authData.session.access_token,
    record: authData.session.user as unknown as CustomerRecord,
  }
}
