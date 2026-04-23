import { useForm } from '@tanstack/react-form'
import { useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { supabase } from '~/lib/supabase'
import type { RegisterForm } from '../types'
import { registerSchema } from '../types'
import { useTranslation } from 'react-i18next'
import { getLanguageByCode } from '~/lib/i18n'

/**
 * Hook for user registration
 * Supabase handles user creation and auto-login
 */
export function useRegisterForm() {
  const navigate = useNavigate()
  const { i18n } = useTranslation()
  const currentLang = getLanguageByCode(i18n.language)?.code || 'en'

  // ---------------------------------------------------------------------------
  // REGISTRATION HANDLER
  // ---------------------------------------------------------------------------
  const handleRegister = async (values: RegisterForm) => {
    const { error } = await supabase.auth.signUp({
      email: values.email!,
      password: values.password,
      options: {
        data: {
          full_name: values.name,
          username: values.username,
          phone: values.phone_number,
          avatar_url: values.avatar,
        },
      },
    })

    if (error) throw error

    toast.success(
      'Registration successful! Please check your email for verification.',
    )
    navigate({ to: '/$lang', params: { lang: currentLang } })
  }

  // ---------------------------------------------------------------------------
  // FORM SETUP
  // ---------------------------------------------------------------------------
  const form = useForm({
    defaultValues: {
      username: '',
      name: '',
      phone_number: '',
      email: '',
      emailVisibility: true,
      avatar:
        'https://static.vecteezy.com/system/resources/thumbnails/006/487/917/small_2x/man-avatar-icon-free-vector.jpg',
      password: '',
      passwordConfirm: '',
      status: true,
      verified: true,
    } as RegisterForm,
    validators: {
      onChange: registerSchema,
      onMount: registerSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        await handleRegister(value)
      } catch (error: unknown) {
        const err = error as { data?: { message?: string }; message?: string }
        const message = err.data?.message || err.message || 'Failed to register'
        toast.error(message)
      }
    },
  })

  return { form, handleRegister }
}
