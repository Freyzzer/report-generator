"use client"

import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { updateCompany } from "../actions"

const initialState: { error?: string; success?: string } = {}

function CompanySettingsForm({
  company,
  isAdmin,
}: {
  company: { id: string; name: string; slug: string }
  isAdmin: boolean
}) {
  const [state, formAction, pending] = useActionState(
    updateCompany,
    initialState
  )

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <label
          htmlFor="name"
          className="text-sm font-medium text-foreground"
        >
          Company name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          defaultValue={company.name}
          disabled={!isAdmin}
          required
          className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="slug"
          className="text-sm font-medium text-foreground"
        >
          Slug
        </label>
        <input
          id="slug"
          name="slug"
          type="text"
          value={company.slug}
          disabled
          className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        />
        <p className="text-xs text-muted-foreground">
          Slug is automatically generated from the company name.
        </p>
      </div>

      {state?.error && (
        <p className="text-sm text-destructive">{state.error}</p>
      )}
      {state?.success && (
        <p className="text-sm text-emerald-600 dark:text-emerald-400">
          {state.success}
        </p>
      )}

      {isAdmin && (
        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : "Save changes"}
        </Button>
      )}
    </form>
  )
}

export { CompanySettingsForm }
