import { createFileRoute } from '@tanstack/react-router'
import { RegisterForm } from '~/features/auth/components/register-form'

export const Route = createFileRoute('/$lang/register')({
  component: RegisterPage,
})

function RegisterPage() {
  return (
    <div className="relative flex min-h-[calc(100vh-280px)] flex-col items-center justify-center overflow-hidden py-12 px-4">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] bg-primary/10 blur-[120px] rounded-full opacity-50" />
      <div className="relative z-10 w-full">
        <RegisterForm />
      </div>
    </div>
  )
}
