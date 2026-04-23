import { Suspense } from 'react'
import { TanStackDevtools } from '@tanstack/react-devtools'
import type { QueryClient } from '@tanstack/react-query'
import {
  createRootRouteWithContext,
  HeadContent,
  Scripts,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import Footer from '~/components/Footer'
import Header from '~/components/Header'
import NotFound from '~/components/NotFound'
import TanStackQueryDevtools from '~/integrations/tanstack-query/devtools'
import { Toaster } from '~/components/ui/sonner'

import DefaultLoading from '~/components/DefaultLoading'

import appCss from '~/styles.css?url'
import type { LanguageCode } from '~/lib/i18n'
import { getDirection, getLanguageFromPath, initI18nSSR } from '~/lib/i18n'

interface MyRouterContext {
  queryClient: QueryClient
  lang?: LanguageCode
}

const THEME_INIT_SCRIPT = `(function(){try{var stored=window.localStorage.getItem('theme');var mode=(stored==='light'||stored==='dark'||stored==='auto')?stored:'auto';var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;var resolved=mode==='auto'?(prefersDark?'dark':'light'):mode;var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(resolved);if(mode==='auto'){root.removeAttribute('data-theme')}else{root.setAttribute('data-theme',mode)}root.style.colorScheme=resolved;}catch(e){}})();`

export const Route = createRootRouteWithContext<MyRouterContext>()({
  // Detect language from URL path and initialize i18n (SSR-safe)
  beforeLoad: async ({ location }) => {
    // Skip language detection for OAuth paths
    if (location.pathname.startsWith('/oauth')) {
      return {
        lang: 'en',
      }
    }

    const lang = getLanguageFromPath(location.pathname)

    // Initialize i18n with detected language (works on both server and client)
    await initI18nSSR(lang)

    return {
      lang,
    }
  },
  head: (ctx) => {
    // Get language from $lang route if available (check matches array)
    const matches = ctx.matches as Array<{
      routeId: string
      context: { lang?: LanguageCode }
    }>
    const langMatch = matches.find((m) => m.routeId === '/$lang')
    const lang = langMatch?.context.lang || matches[0]?.context.lang || 'en'
    const direction = getDirection(lang)

    return {
      htmlAttrs: {
        lang,
        dir: direction,
      },
      meta: [
        {
          charSet: 'utf-8',
        },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1',
        },
        {
          title: 'template-ssr-supabase - Find Your Perfect Property',
        },
      ],
      links: [
        {
          rel: 'stylesheet',
          href: appCss,
        },
        {
          rel: 'icon',
          type: 'image/webp',
          href: '/logo.webp',
        },
        {
          rel: 'apple-touch-icon',
          href: '/logo.webp',
        },
        {
          rel: 'manifest',
          href: '/manifest.json',
        },
      ],
    }
  },
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
  pendingComponent: DefaultLoading,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <HeadContent />
      </head>
      <body
        suppressHydrationWarning
        className="font-sans font-en antialiased [overflow-wrap:anywhere] selection:bg-[rgba(79,184,178,0.24)]"
      >
        <Suspense fallback={<DefaultLoading />}>
          <Header />
          {children}
          <Footer />
          <Toaster />
          <TanStackDevtools
            config={{
              position: 'bottom-right',
            }}
            plugins={[
              {
                name: 'Tanstack Router',
                render: <TanStackRouterDevtoolsPanel />,
              },
              TanStackQueryDevtools,
            ]}
          />
        </Suspense>
        <Scripts />
      </body>
    </html>
  )
}
