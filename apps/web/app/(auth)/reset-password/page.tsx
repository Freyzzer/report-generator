import { ResetPasswordForm } from "@/features/auth/components/reset-password-form"

export default function ResetPasswordPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold text-card-foreground">
        Reset password
      </h1>
      <ResetPasswordForm />
    </>
  )
}
