import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { supabase } from '~/lib/supabase'
import { Button } from '~/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '~/components/ui/card'
import { Lock, CheckCircle, XCircle } from 'lucide-react'

export const Route = createFileRoute('/oauth/consent')({
  component: OAuthConsent,
})

function OAuthConsent() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [authDetails, setAuthDetails] = useState<any>(null)

  useEffect(() => {
    const handleAuthorization = async () => {
      try {
        // Get authorization_id from query parameters
        const params = new URLSearchParams(window.location.search)
        const authorizationId = params.get('authorization_id')

        if (!authorizationId) {
          setError(
            'Missing authorization_id parameter. This page should only be accessed via the Supabase OAuth flow.',
          )
          setLoading(false)
          return
        }

        // Fetch authorization details from Supabase
        const { data, error: authError } =
          await supabase.auth.oauth.getAuthorizationDetails(authorizationId)

        if (authError) {
          setError(`Failed to load authorization details: ${authError.message}`)
          setLoading(false)
          return
        }

        setAuthDetails(data)
        setLoading(false)
      } catch (err) {
        setError(
          'Failed to load authorization details. Please try again or contact support.',
        )
        setLoading(false)
      }
    }

    handleAuthorization()
  }, [])

  const handleApprove = async () => {
    try {
      const params = new URLSearchParams(window.location.search)
      const authorizationId = params.get('authorization_id')

      if (!authorizationId) return

      const { error: approveError } =
        await supabase.auth.oauth.approveAuthorization(authorizationId)

      if (approveError) {
        setError(approveError.message)
        return
      }

      // Supabase will handle the redirect after approval
    } catch (err) {
      setError('Failed to approve authorization')
    }
  }

  const handleDeny = async () => {
    try {
      const params = new URLSearchParams(window.location.search)
      const authorizationId = params.get('authorization_id')

      if (!authorizationId) return

      const { error: denyError } =
        await supabase.auth.oauth.denyAuthorization(authorizationId)

      if (denyError) {
        setError(denyError.message)
        return
      }

      // Supabase will handle the redirect after denial
    } catch (err) {
      setError('Failed to deny authorization')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">
            Loading authorization details...
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-red-600 flex items-center gap-2">
              <XCircle className="w-6 h-6" />
              Authorization Error
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{error}</p>
            <Button
              onClick={() => window.close()}
              className="mt-4 w-full"
              variant="outline"
            >
              Close
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!authDetails) {
    return null
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md mx-auto shadow-2xl">
        <CardHeader className="space-y-4 pb-6">
          <div className="flex justify-center mb-4">
            <div className="p-3 rounded-full bg-primary/10 text-primary">
              <Lock className="w-8 h-8" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-center">
            Authorize Access
          </CardTitle>
          <CardDescription className="text-center">
            <strong>{authDetails.client?.name || 'An application'}</strong> is
            requesting access to your account
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">
              This application will be able to:
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {authDetails.scopes?.map((scope: string) => (
                <li key={scope} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-green-500 flex-shrink-0" />
                  <span>{getScopeDescription(scope)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-muted/50 p-4 rounded-lg space-y-2">
            <div className="text-sm">
              <span className="font-semibold">Application:</span>{' '}
              {authDetails.client?.name || 'Unknown'}
            </div>
            {authDetails.client?.website && (
              <div className="text-sm">
                <span className="font-semibold">Website:</span>{' '}
                <a
                  href={authDetails.client.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {authDetails.client.website}
                </a>
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              onClick={handleDeny}
              variant="outline"
              className="flex-1"
              disabled={!!error}
            >
              Deny
            </Button>
            <Button
              onClick={handleApprove}
              className="flex-1"
              disabled={!!error}
            >
              Authorize
            </Button>
          </div>

          {error && <p className="text-sm text-red-600 text-center">{error}</p>}
        </CardContent>
      </Card>
    </div>
  )
}

function getScopeDescription(scope: string): string {
  const scopeDescriptions: Record<string, string> = {
    openid: 'Verify your identity',
    email: 'Access your email address',
    profile: 'Access your basic profile information',
    phone: 'Access your phone number',
  }
  return scopeDescriptions[scope] || scope
}
