"use client"

import * as React from "react"
import { useActionState } from "react"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ROLES } from "@repo/shared"
import { inviteUser } from "../actions"

const initialState: { error?: string; success?: string } = {}

function InviteUserDialog() {
  const [open, setOpen] = React.useState(false)
  const [state, formAction, pending] = useActionState(
    inviteUser,
    initialState
  )

  React.useEffect(() => {
    if (state?.success) {
      const timer = setTimeout(() => setOpen(false), 1500)
      return () => clearTimeout(timer)
    }
  }, [state])

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button>
          <Plus className="mr-2 size-4" />
          Invite user
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Invite user</SheetTitle>
          <SheetDescription>
            Send an invitation to join your company.
          </SheetDescription>
        </SheetHeader>

        <form action={formAction} className="mt-6 space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-foreground"
            >
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="colleague@company.com"
              className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="role"
              className="text-sm font-medium text-foreground"
            >
              Role
            </label>
            <select
              id="role"
              name="role"
              required
              className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value={ROLES.ADMIN}>Admin</option>
              <option value={ROLES.MANAGER}>Manager</option>
              <option value={ROLES.USER}>User</option>
            </select>
          </div>

          {state?.error && (
            <p className="text-sm text-destructive">{state.error}</p>
          )}
          {state?.success && (
            <p className="text-sm text-emerald-600 dark:text-emerald-400">
              {state.success}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={pending}>
            {pending ? "Sending..." : "Send invitation"}
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  )
}

export { InviteUserDialog }
