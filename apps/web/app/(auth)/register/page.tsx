import { RegisterForm } from "@/features/auth/components/register-form"

export default function RegisterPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold text-card-foreground">
        Create your account
      </h1>
      <RegisterForm />
    </>
  )
}
