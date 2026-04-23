import { Link, useParams } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from './LanguageSwitcher'
import MobileNav from './MobileNav'
import ThemeToggle from './ThemeToggle'
import UserHeader from './UserHeader'

export default function Header() {
  const { t } = useTranslation()

  // Try to get lang from $lang route, fallback to 'en' if not available (e.g., on OAuth routes)
  let lang = 'en'
  try {
    const params = useParams({ from: '/$lang' })
    lang = params.lang
  } catch {
    // Not on a $lang route, use default
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--line)] bg-[var(--header-bg)]/80 backdrop-blur-md dark:bg-[var(--header-bg)]/90 transition-all duration-300">
      <div className="page-wrap flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu & Logo */}
        <div className="flex items-center gap-2 lg:flex-1">
          <MobileNav />
          <Link
            to="/$lang"
            params={{ lang }}
            className="flex items-center gap-2 group transition-all duration-300"
          >
            <div className="relative">
              <img
                src="/logo.webp"
                alt="Logo"
                className="h-10 w-10 object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute -inset-1 blur-lg bg-primary/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span
              suppressHydrationWarning
              className="hidden text-lg font-bold tracking-tight text-[var(--sea-ink)] lg:block"
            >
              template-ssr-supabase
            </span>
          </Link>
        </div>

        {/* Center: Navigation Menu (Desktop & Tablet) */}
        <nav className="hidden lg:flex items-center justify-center gap-8">
          <Link
            to="/$lang"
            params={{ lang }}
            className="nav-link text-sm font-medium transition-colors hover:text-primary"
            activeProps={{ className: 'nav-link is-active text-primary' }}
          >
            <span suppressHydrationWarning>{t('nav.home')}</span>
          </Link>
          <Link
            to="/$lang/about"
            params={{ lang }}
            className="nav-link text-sm font-medium transition-colors hover:text-primary"
            activeProps={{ className: 'nav-link is-active text-primary' }}
          >
            <span suppressHydrationWarning>{t('nav.about')}</span>
          </Link>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center justify-end gap-2 sm:gap-4 lg:flex-1">
          <div className="hidden sm:flex items-center gap-2">
            <LanguageSwitcher />
            <div className="h-4 w-px bg-[var(--line)] mx-1" />
          </div>
          <UserHeader />
          <div className="hidden sm:block h-4 w-px bg-[var(--line)] mx-1" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
