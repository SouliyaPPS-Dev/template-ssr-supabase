import { Link, useParams } from '@tanstack/react-router'
import { LogOut, User as UserIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Avatar, AvatarFallback, AvatarImage } from '~/components/ui/avatar'
import { Button } from '~/components/ui/button'
import { useAuth } from '~/features/auth/hooks/use-auth'

export default function UserHeader() {
  const { user, isAuthenticated, isLoaded, logout } = useAuth()
  const { t } = useTranslation()

  // Try to get lang from $lang route, fallback to 'en' if not available (e.g., on OAuth routes)
  let lang = 'en'
  try {
    const params = useParams({ from: '/$lang' })
    lang = params.lang
  } catch {
    // Not on a $lang route, use default
  }

  // Avoid hydration mismatch by not rendering anything auth-specific until loaded on client
  if (!isLoaded) {
    return (
      <div className="flex items-center gap-2 sm:gap-4">
        <div className="h-9 w-20 animate-pulse rounded-full bg-primary/5" />
        <div className="h-9 w-24 animate-pulse rounded-full bg-primary/5" />
      </div>
    )
  }

  if (isAuthenticated && user) {
    const avatarUrl =
      user.user_metadata?.avatar_url || user.avatar_url
        ? user.user_metadata?.avatar_url || user.avatar_url
        : 'https://static.vecteezy.com/system/resources/thumbnails/006/487/917/small_2x/man-avatar-icon-free-vector.jpg'

    return (
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="flex items-center gap-2 px-2 py-1.5 rounded-full hover:bg-primary/5 transition-colors cursor-pointer group">
          <Avatar className="h-8 w-8 ring-2 ring-primary/20 ring-offset-2 ring-offset-[var(--header-bg)] transition-transform group-hover:scale-105">
            <AvatarImage
              src={avatarUrl}
              alt={user.user_metadata?.full_name || user.email}
            />
            <AvatarFallback className="bg-primary/10 text-primary">
              <UserIcon className="h-4 w-4" />
            </AvatarFallback>
          </Avatar>
          <div className="hidden flex-col text-xs lg:flex">
            <span className="font-bold leading-tight line-clamp-1 text-[var(--sea-ink)]">
              {user.user_metadata?.full_name || user.email?.split('@')[0]}
            </span>
            <span className="text-muted-foreground leading-tight line-clamp-1">
              {user.email}
            </span>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={logout}
          className="h-9 w-9 rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"
          title="Sign out"
        >
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-1 sm:gap-2">
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="h-9 font-semibold hover:bg-primary/10"
      >
        <Link to="/$lang/login" params={{ lang }}>
          {t('auth.login')}
        </Link>
      </Button>
      <Button
        asChild
        size="sm"
        className="h-9 px-4 sm:px-6 font-bold transition-all duration-300 bg-transparent text-primary border border-[#256F76] hover:bg-primary/10 hover:scale-105 active:scale-95 rounded-full"
      >
        <Link to="/$lang/register" params={{ lang }}>
          {t('auth.register')}
        </Link>
      </Button>
    </div>
  )
}
