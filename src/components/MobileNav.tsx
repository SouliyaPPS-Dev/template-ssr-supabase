import { Link } from '@tanstack/react-router'
import { Home, Info, Menu, Monitor, Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '~/components/ui/button'
import { Separator } from '~/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '~/components/ui/sheet'
import { useLanguage } from '~/contexts/LanguageContext'

type ThemeMode = 'light' | 'dark' | 'auto'

export default function MobileNav() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const { currentLanguage, changeLanguage, supportedLanguages } = useLanguage()
  const [themeMode, setThemeMode] = useState<ThemeMode>('auto')

  // Theme logic (mirrored from ThemeToggle for consistency)
  useEffect(() => {
    if (typeof window === 'undefined') return
    const stored = window.localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark' || stored === 'auto') {
      setThemeMode(stored)
    }
  }, [])

  const applyTheme = (mode: ThemeMode) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return
    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)',
    ).matches
    const resolved = mode === 'auto' ? (prefersDark ? 'dark' : 'light') : mode
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.classList.add(resolved)
    document.documentElement.style.colorScheme = resolved
    if (mode === 'auto') document.documentElement.removeAttribute('data-theme')
    else document.documentElement.setAttribute('data-theme', mode)
    window.localStorage.setItem('theme', mode)
    setThemeMode(mode)
  }

  const toggleTheme = () => {
    const next: ThemeMode =
      themeMode === 'light' ? 'dark' : themeMode === 'dark' ? 'auto' : 'light'
    applyTheme(next)
  }

  const toggleLanguage = () => {
    const currentIndex = supportedLanguages.findIndex(
      (l) => l.code === currentLanguage,
    )
    const nextIndex = (currentIndex + 1) % supportedLanguages.length
    changeLanguage(supportedLanguages[nextIndex].code)
  }

  const currentLang = supportedLanguages.find((l) => l.code === currentLanguage)

  const links = [
    { to: '/', label: t('nav.home'), icon: <Home className="w-5 h-5" /> },
    { to: '/about', label: t('nav.about'), icon: <Info className="w-5 h-5" /> },
  ]

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden -ml-2 h-10 w-10 text-[var(--sea-ink)] hover:bg-primary/10 transition-all hover:scale-105 active:scale-95 rounded-full"
        >
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-[300px] border-r border-[var(--line)] bg-[var(--header-bg)]/95 backdrop-blur-2xl p-0 flex flex-col"
      >
        <SheetHeader className="p-6 text-left border-b border-[var(--line)]">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2 font-bold text-[var(--sea-ink)]">
              <div className="bg-primary/10 p-1.5 rounded-xl">
                <img
                  src="/logo.webp"
                  alt="Logo"
                  className="h-7 w-7 object-contain"
                />
              </div>
              <span suppressHydrationWarning className="text-xl tracking-tight">
                {t('app.name')}
              </span>
            </SheetTitle>
            <SheetDescription className="sr-only">
              Mobile navigation menu and quick actions for language and theme
              settings.
            </SheetDescription>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-6">
          <nav className="space-y-1">
            <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">
              Menu
            </p>
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="flex items-center gap-4 px-4 py-3.5 rounded-2xl text-base font-semibold text-[var(--sea-ink-soft)] transition-all hover:bg-primary/10 hover:text-primary active:scale-95"
                activeProps={{
                  className:
                    'bg-primary/10 text-primary border-l-4 border-primary rounded-l-none',
                }}
              >
                {link.icon}
                <span suppressHydrationWarning>{link.label}</span>
              </Link>
            ))}
          </nav>

          <Separator className="bg-[var(--line)]/50 mx-4" />

          <div className="space-y-4 px-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Quick Actions
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={toggleLanguage}
                className="h-24 rounded-2xl flex flex-col gap-2 font-semibold transition-all hover:border-primary/50 hover:bg-primary/5 active:scale-95"
              >
                <div className="text-2xl">{currentLang?.flag}</div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] text-muted-foreground uppercase">
                    Language
                  </span>
                  <span className="text-xs">{currentLang?.name}</span>
                </div>
              </Button>
              <Button
                variant="outline"
                onClick={toggleTheme}
                className="h-24 rounded-2xl flex flex-col gap-2 font-semibold transition-all hover:border-primary/50 hover:bg-primary/5 active:scale-95"
              >
                <div className="p-2 bg-primary/10 rounded-full text-primary">
                  {themeMode === 'light' ? (
                    <Sun className="h-5 w-5" />
                  ) : themeMode === 'dark' ? (
                    <Moon className="h-5 w-5" />
                  ) : (
                    <Monitor className="h-5 w-5" />
                  )}
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] text-muted-foreground uppercase">
                    Theme
                  </span>
                  <span className="text-xs capitalize">{themeMode}</span>
                </div>
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
