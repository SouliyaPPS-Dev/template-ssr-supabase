import { createFileRoute, notFound, Outlet } from '@tanstack/react-router'
import { initI18nSSR, isValidLanguageCode } from '~/lib/i18n'

export const Route = createFileRoute('/$lang')({
  // Validate lang parameter and initialize i18n
  beforeLoad: async ({ params }) => {
    const { lang } = params

    // Validate language code
    if (!isValidLanguageCode(lang)) {
      throw notFound()
    }

    // Initialize i18n with the requested language (SSR-safe)
    await initI18nSSR(lang)

    return {
      lang,
    }
  },
  component: LangLayout,
})

function LangLayout() {
  // This outlet renders the child routes (index, about, login, register, etc.)
  return <Outlet />
}
