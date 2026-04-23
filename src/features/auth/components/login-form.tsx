import { Link, useParams } from '@tanstack/react-router'
import { Lock } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '~/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '~/components/ui/card'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '~/components/ui/field'
import { Input } from '~/components/ui/input'
import { useLoginForm } from '../hooks/use-login-form'

export function LoginForm() {
  const { t } = useTranslation()
  const { form, loginWithGoogle } = useLoginForm()
  const { lang } = useParams({ from: '/$lang/login' })
  const [PhoneInput, setPhoneInput] = useState<any>(null)

  useEffect(() => {
    // Dynamically import PhoneInput only on client
    import('react-phone-input-2/lib/style.css')
    import('react-phone-input-2').then((mod) => {
      setPhoneInput(() => mod.default)
    })
  }, [])

  return (
    <Card className="w-full max-w-md mx-auto shadow-2xl border-[var(--line)] bg-[var(--header-bg)] backdrop-blur-sm animate-in fade-in zoom-in duration-300">
      <CardHeader className="space-y-1 pb-6">
        <div className="flex justify-center mb-2">
          <div className="p-3 rounded-full bg-primary/10 text-primary">
            <Lock className="w-6 h-6" />
          </div>
        </div>
        <CardTitle className="text-2xl font-bold text-center">
          {t('auth.welcomeBack')}
        </CardTitle>
        <CardDescription className="text-center">
          {t('auth.signIn')}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid grid-cols-1 gap-3">
          <Button
            variant="outline"
            className="w-full font-semibold shadow-none border-[var(--line)] hover:bg-muted/50 transition-all active:scale-95"
            onClick={loginWithGoogle}
          >
            <svg
              className="mr-2 h-4 w-4"
              aria-hidden="true"
              focusable="false"
              data-prefix="fab"
              data-icon="google"
              role="img"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 488 512"
            >
              <path
                fill="currentColor"
                d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"
              ></path>
            </svg>
            Continue with Google
          </Button>
        </div>
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-[var(--line)]" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-[var(--header-bg)] px-2 text-muted-foreground font-medium">
              Or continue with
            </span>
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
          className="space-y-4"
        >
          <FieldGroup>
            <form.Field
              name="phone"
              children={(field) => {
                const isInvalid = !!(
                  field.state.meta.isTouched && field.state.meta.errors.length
                )
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name} className="font-semibold">
                      {t('auth.phone')}
                    </FieldLabel>
                    <div className="phone-input-wrapper relative z-10 rounded-md border border-[var(--line)] bg-background transition-colors focus-within:ring-2 focus-within:ring-[var(--lagoon)]">
                      {PhoneInput ? (
                        <PhoneInput
                          country={'la'}
                          value={field.state.value}
                          onChange={(phone: string) =>
                            field.handleChange(
                              phone.startsWith('+') ? phone : `+${phone}`,
                            )
                          }
                          onKeyDown={(e: React.KeyboardEvent) => {
                            if (e.key === 'Enter') {
                              e.currentTarget.closest('form')?.requestSubmit()
                            }
                          }}
                          inputProps={{
                            name: field.name,
                            id: field.name,
                            required: true,
                          }}
                          containerClass="!w-full"
                          inputClass="!w-full !h-10 !text-sm !bg-transparent !border-none !pl-12 !pr-4 !py-2 !transition-all placeholder:text-muted-foreground focus:!outline-none focus:!ring-0"
                          buttonClass="!bg-transparent !border-none !rounded-l-md hover:!bg-muted !transition-colors !px-2"
                          dropdownClass="!z-[50] !bg-[var(--header-bg)] !border-[var(--line)] !rounded-md !shadow-xl !text-[var(--sea-ink)]"
                          searchClass="!bg-background !text-foreground"
                        />
                      ) : (
                        <Input
                          className="w-full h-10 pl-12"
                          disabled
                          placeholder={t('auth.phone')}
                        />
                      )}
                    </div>
                    <FieldError errors={field.state.meta.errors} />
                  </Field>
                )
              }}
            />
            <form.Field
              name="password"
              children={(field) => {
                const isInvalid = !!(
                  field.state.meta.isTouched && field.state.meta.errors.length
                )
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name} className="font-semibold">
                      {t('auth.password')}
                    </FieldLabel>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        id={field.name}
                        name={field.name}
                        type="password"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="••••••••"
                        className="pl-10"
                        aria-invalid={isInvalid}
                      />
                    </div>
                    <FieldError errors={field.state.meta.errors} />
                  </Field>
                )
              }}
            />

            <form.Subscribe
              selector={(state) => [state.canSubmit, state.isSubmitting]}
              children={([canSubmit, isSubmitting]) => (
                <Button
                  type="submit"
                  className="w-full mt-2 font-bold py-6 text-base shadow-lg transition-all active:scale-95"
                  disabled={!canSubmit || isSubmitting}
                >
                  {isSubmitting ? t('common.loading') : t('auth.signIn')}
                </Button>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="flex justify-center flex-col gap-4 pb-8">
        <p className="text-sm text-muted-foreground text-center">
          {t('auth.noAccount')}{' '}
          <Link
            to="/$lang/register"
            params={{ lang }}
            className="text-primary hover:underline font-bold"
          >
            {t('auth.createAccount')}
          </Link>
        </p>
      </CardFooter>
    </Card>
  )
}
