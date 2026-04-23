import { authClient } from '~/lib/auth-client'
import { Link } from '@tanstack/react-router'
import { Avatar, AvatarFallback, AvatarImage } from '~/components/ui/avatar'
import { Button } from '~/components/ui/button'
import { Skeleton } from '~/components/ui/skeleton'

export default function BetterAuthHeader() {
  const { data: session, isPending } = authClient.useSession()

  if (isPending) {
    return <Skeleton className="h-8 w-8 rounded-full" />
  }

  if (session?.user) {
    return (
      <div className="flex items-center gap-3">
        <Avatar className="h-8 w-8">
          <AvatarImage
            src={session.user.image ?? undefined}
            alt={session.user.name}
          />
          <AvatarFallback>
            {session.user.name.charAt(0).toUpperCase() || 'U'}
          </AvatarFallback>
        </Avatar>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            void authClient.signOut()
          }}
          className="h-8 shadow-none"
        >
          Sign out
        </Button>
      </div>
    )
  }

  return (
    <Button asChild variant="outline" size="sm" className="h-8 shadow-none">
      <Link to="/login">Login</Link>
    </Button>
  )
}
