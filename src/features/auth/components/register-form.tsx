import { useEffect, useState } from 'react'
import { Link, useParams } from '@tanstack/react-router'
import { Lock, User, UserPlus } from 'lucide-react'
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
import { useRegisterForm } from '../hooks/use-register-form'

export function RegisterForm() {
  const { t } = useTranslation()
  const { form } = useRegisterForm()
  const { lang } = useParams({ from: '/$lang/register' })
  const [PhoneInput, setPhoneInput] = useState<any>(null)

  useEffect(() => {
    // Dynamically import PhoneInput only on client
    import('react-phone-input-2/lib/style.css')
    import('react-phone-input-2').then((mod) => {
      setPhoneInput(() => mod.default)
    })
  }, [])

  return (
    <Card className="w-full max-w-lg mx-auto shadow-2xl border-[var(--line)] bg-[var(--header-bg)] backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
      <CardHeader className="space-y-1 pb-6">
        <div className="flex justify-center mb-2">
          <div className="p-3 rounded-full bg-primary/10 text-primary">
            <UserPlus className="w-6 h-6" />
          </div>
        </div>
        <CardTitle className="text-2xl font-bold text-center">
          {t('auth.createAccount')}
        </CardTitle>
        <CardDescription className="text-center">
          {t('auth.signUp')}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
        >
          <FieldGroup className="gap-5">
            <form.Field
              name="username"
              children={(field) => {
                const isInvalid = !!(
                  field.state.meta.isTouched && field.state.meta.errors.length
                )
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name} className="font-semibold">
                      {t('auth.username')}
                    </FieldLabel>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="johndoe"
                        className="pl-10"
                        aria-invalid={isInvalid}
                      />
                    </div>
                    <FieldError errors={field.state.meta.errors} />
                  </Field>
                )
              }}
            />

            <form.Field
              name="phone_number"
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <form.Field
                name="password"
                children={(field) => {
                  const isInvalid = !!(
                    field.state.meta.isTouched && field.state.meta.errors.length
                  )
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel
                        htmlFor={field.name}
                        className="font-semibold"
                      >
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

              <form.Field
                name="passwordConfirm"
                children={(field) => {
                  const isInvalid = !!(
                    field.state.meta.isTouched && field.state.meta.errors.length
                  )
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel
                        htmlFor={field.name}
                        className="font-semibold"
                      >
                        {t('auth.confirmPassword')}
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
            </div>

            <form.Subscribe
              selector={(state) => [state.canSubmit, state.isSubmitting]}
              children={([canSubmit, isSubmitting]) => (
                <Button
                  type="submit"
                  className="w-full mt-4 font-bold py-6 text-base shadow-lg transition-all active:scale-95"
                  disabled={!canSubmit || isSubmitting}
                >
                  {isSubmitting ? t('common.loading') : t('auth.createAccount')}
                </Button>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="flex justify-center flex-col gap-2 pb-8">
        <p className="text-sm text-muted-foreground text-center">
          {t('auth.hasAccount')}{' '}
          <Link
            to="/$lang/login"
            params={{ lang }}
            className="text-primary hover:underline font-bold"
          >
            {t('auth.signIn')}
          </Link>
        </p>
      </CardFooter>
    </Card>
  )
}
