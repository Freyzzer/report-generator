import { getCurrentUser } from "@/lib/auth/current-user"
import { getCompany, getCompanyStats } from "@/features/company/queries"
import { CompanySettingsForm } from "@/features/company/components/company-settings-form"
import { Building2, Users, FileText } from "lucide-react"

export default async function CompanyPage() {
  const [user, company, stats] = await Promise.all([
    getCurrentUser(),
    getCompany(),
    getCompanyStats(),
  ])

  if (!company) {
    return (
      <div className="rounded-lg border border-border bg-card p-12 text-center">
        <p className="text-sm text-muted-foreground">Company not found.</p>
      </div>
    )
  }

  const isAdmin = user?.role === "super_admin" || user?.role === "admin"

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-foreground">
          Company Settings
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage your organization profile
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Building2 className="size-4" />
            Company
          </div>
          <p className="mt-1 text-2xl font-semibold text-card-foreground">
            {company.name}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="size-4" />
            Team members
          </div>
          <p className="mt-1 text-2xl font-semibold text-card-foreground">
            {stats?.totalUsers ?? 0}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <FileText className="size-4" />
            Reports
          </div>
          <p className="mt-1 text-2xl font-semibold text-card-foreground">
            {stats?.totalReports ?? 0}
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="mb-4 text-sm font-medium text-foreground">
          General Information
        </h3>
        <CompanySettingsForm company={company} isAdmin={isAdmin} />
      </div>
    </div>
  )
}
