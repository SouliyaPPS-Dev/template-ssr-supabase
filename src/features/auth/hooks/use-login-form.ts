import { useForm } from '@tanstack/react-form'
import { useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { supabase } from '~/lib/supabase'
import type { LoginForm } from '../types'
import { loginSchema } from '../types'
import { useTranslation } from 'react-i18next'
import { getLanguageByCode } from '~/lib/i18n'

/**
 * Hook for email/password login
 * Supabase handles auth and session management
 */
export function useLoginForm() {
  const navigate = useNavigate()
  const { i18n } = useTranslation()
  const currentLang = getLanguageByCode(i18n.language)?.code || 'en'

  // ---------------------------------------------------------------------------
  // EMAIL LOGIN
  // ---------------------------------------------------------------------------
  const handleEmailLogin = async (values: LoginForm) => {
    const { error } = await supabase.auth.signInWithPassword({
      email: values.phone, // Assuming phone field is used for email for now, or update types
      password: values.password,
    })

    if (error) throw error

    toast.success('Login successful!')
    navigate({ to: '/$lang', params: { lang: currentLang } })
  }

  // ---------------------------------------------------------------------------
  // GOOGLE OAUTH
  // ---------------------------------------------------------------------------
  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/${currentLang}`,
        skipBrowserRedirect: false,
      },
    })

    if (error) throw error
  }

  // ---------------------------------------------------------------------------
  // FORM SETUP
  // ---------------------------------------------------------------------------
  const form = useForm({
    defaultValues: { phone: '', password: '' } as LoginForm,
    validators: {
      onChange: loginSchema,
      onMount: loginSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        await handleEmailLogin(value)
      } catch (error: unknown) {
        const message = (error as Error).message || 'Login failed'
        toast.error(message)
      }
    },
  })

  return {
    form,
    loginWithGoogle: handleGoogleLogin,
  }
}
