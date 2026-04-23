import { createFileRoute, redirect } from '@tanstack/react-router'
import { getI18n, getLanguageByCode } from '~/lib/i18n'

export const Route = createFileRoute('/')({
  // Redirect to language route based on current i18n language
  // Skip redirect for OAuth paths to allow Supabase OAuth Server to work
  beforeLoad: async ({ location }) => {
    // Don't redirect OAuth paths
    if (location.pathname.startsWith('/oauth')) {
      return
    }

    const i18n = getI18n()
    const currentLang = getLanguageByCode(i18n.language)?.code || 'en'
    throw redirect({ to: '/$lang', params: { lang: currentLang } })
  },
})
