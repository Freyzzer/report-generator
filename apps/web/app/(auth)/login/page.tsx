import { LoginForm } from "@/features/auth/components/login-form"

export default function LoginPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold text-card-foreground">
        Sign in
      </h1>
      <LoginForm />
    </>
  )
}
