import { getCurrentUser } from "@/lib/auth/current-user"
import { getUsers, getInvitations } from "@/features/users/queries"
import { UsersTable } from "@/features/users/components/users-table"
import { InviteUserDialog } from "@/features/users/components/invite-user-dialog"

export default async function UsersPage() {
  const [user, users, invitations] = await Promise.all([
    getCurrentUser(),
    getUsers(),
    getInvitations(),
  ])

  const canInvite =
    user?.role === "super_admin" || user?.role === "admin"

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Users</h2>
          <p className="text-sm text-muted-foreground">
            Manage team members and roles
          </p>
        </div>
        {canInvite && <InviteUserDialog />}
      </div>

      <UsersTable
        users={users}
        invitations={invitations}
        currentUserId={user?.id ?? ""}
        currentRole={user?.role ?? ""}
      />
    </div>
  )
}
