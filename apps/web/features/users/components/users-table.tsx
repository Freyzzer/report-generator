"use client"

import { useActionState } from "react"
import { Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { RoleBadge } from "./role-badge"
import { updateUserRole, removeUser, cancelInvitation } from "../actions"
import { ROLES } from "@repo/shared"

const initialState: { error?: string; success?: string } = {}

function UsersTable({
  users,
  invitations,
  currentUserId,
  currentRole,
}: {
  users: Array<{
    id: string
    name: string
    email: string
    role: string
    created_at: string
  }>
  invitations: Array<{
    id: string
    email: string
    role: string
    status: string
    created_at: string
  }>
  currentUserId: string
  currentRole: string
}) {
  const isSuperAdmin = currentRole === "super_admin"

  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-4 text-sm font-medium text-foreground">
          Team members ({users.length})
        </h3>
        <div className="rounded-lg border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                  Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                  Email
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                  Role
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                  Joined
                </th>
                {isSuperAdmin && (
                  <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((u) => (
                <UserRow
                  key={u.id}
                  user={u}
                  isSelf={u.id === currentUserId}
                  isSuperAdmin={isSuperAdmin}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {invitations.length > 0 && (
        <div>
          <h3 className="mb-4 text-sm font-medium text-foreground">
            Pending invitations ({invitations.length})
          </h3>
          <div className="rounded-lg border border-border">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Email
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Role
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                    Sent
                  </th>
                  {isSuperAdmin && (
                    <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {invitations.map((inv) => (
                  <InvitationRow
                    key={inv.id}
                    invitation={inv}
                    isSuperAdmin={isSuperAdmin}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

function UserRow({
  user,
  isSelf,
  isSuperAdmin,
}: {
  user: { id: string; name: string; email: string; role: string; created_at: string }
  isSelf: boolean
  isSuperAdmin: boolean
}) {
  const [, formAction, pending] = useActionState(updateUserRole, initialState)
  const [, removeAction, removePending] = useActionState(removeUser, initialState)

  return (
    <tr>
      <td className="px-4 py-3 text-sm text-foreground">
        {user.name}
        {isSelf && (
          <span className="ml-2 text-xs text-muted-foreground">(you)</span>
        )}
      </td>
      <td className="px-4 py-3 text-sm text-muted-foreground">
        {user.email}
      </td>
      <td className="px-4 py-3">
        {isSuperAdmin && !isSelf ? (
          <form action={formAction} className="flex items-center gap-2">
            <input type="hidden" name="userId" value={user.id} />
            <select
              name="role"
              defaultValue={user.role}
              onChange={(e) => {
                const form = e.currentTarget.form
                if (form) {
                  const formData = new FormData(form)
                  formData.set("role", e.currentTarget.value)
                  // Auto-submit on change via hidden button
                }
              }}
              className="h-7 rounded-md border border-input bg-background px-2 text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              {Object.entries(ROLES).map(([key, val]) => (
                <option key={key} value={val}>
                  {key.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                </option>
              ))}
            </select>
            <Button type="submit" size="xs" variant="ghost" disabled={pending}>
              Save
            </Button>
          </form>
        ) : (
          <RoleBadge role={user.role} />
        )}
      </td>
      <td className="px-4 py-3 text-sm text-muted-foreground">
        {new Date(user.created_at).toLocaleDateString()}
      </td>
      {isSuperAdmin && (
        <td className="px-4 py-3 text-right">
          {!isSelf && (
            <form action={removeAction}>
              <input type="hidden" name="userId" value={user.id} />
              <Button
                type="submit"
                size="icon-xs"
                variant="ghost"
                disabled={removePending}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="size-4" />
              </Button>
            </form>
          )}
        </td>
      )}
    </tr>
  )
}

function InvitationRow({
  invitation,
  isSuperAdmin,
}: {
  invitation: { id: string; email: string; role: string; status: string; created_at: string }
  isSuperAdmin: boolean
}) {
  const [, formAction, pending] = useActionState(cancelInvitation, initialState)

  return (
    <tr>
      <td className="px-4 py-3 text-sm text-foreground">{invitation.email}</td>
      <td className="px-4 py-3">
        <RoleBadge role={invitation.role} />
      </td>
      <td className="px-4 py-3">
        <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-950 dark:text-amber-300">
          {invitation.status}
        </span>
      </td>
      <td className="px-4 py-3 text-sm text-muted-foreground">
        {new Date(invitation.created_at).toLocaleDateString()}
      </td>
      {isSuperAdmin && invitation.status === "pending" && (
        <td className="px-4 py-3 text-right">
          <form action={formAction}>
            <input type="hidden" name="invitationId" value={invitation.id} />
            <Button
              type="submit"
              size="xs"
              variant="ghost"
              disabled={pending}
              className="text-muted-foreground hover:text-destructive"
            >
              Cancel
            </Button>
          </form>
        </td>
      )}
    </tr>
  )
}

export { UsersTable }
