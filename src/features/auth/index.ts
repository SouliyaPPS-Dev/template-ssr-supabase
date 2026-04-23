/**
 * Authentication feature - public API exports
 * Import from: ~/features/auth
 */

// =============================================================================
// TYPES
// =============================================================================
export type {
  LoginForm,
  RegisterForm,
  LoginPhoneForm,
  CustomerRecord,
  AuthResult,
} from './types'

// =============================================================================
// HOOKS (Client-side)
// =============================================================================
export { useLoginForm } from './hooks/use-login-form'
export { useRegisterForm } from './hooks/use-register-form'
export { useAuth } from './hooks/use-auth'

// =============================================================================
// SERVER FUNCTIONS (SSR-safe RPC)
// =============================================================================
// These run on server but can be called from client components/hooks
export { loginUser, registerUser } from './auth.functions'
