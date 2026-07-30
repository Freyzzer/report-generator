import Link from "next/link"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getReports } from "@/features/reports/queries"
import { ReportsList } from "@/features/reports/components/reports-list"
import { createClient } from "@/lib/supabase/server"
import { getCurrentUser } from "@/lib/auth/current-user"

export default async function ReportsPage() {
  const [reports, user] = await Promise.all([
    getReports(),
    getCurrentUser(),
  ])

  const supabase = await createClient()

  const reportIds = reports.map((r) => r.id)
  const runs: Record<string, { status: string; created_at: string } | undefined> = {}

  if (reportIds.length > 0) {
    const { data: latestRuns } = await supabase
      .from("report_runs")
      .select("report_id, status, created_at")
      .in("report_id", reportIds)
      .eq("company_id", user?.companyId ?? "")
      .order("created_at", { ascending: false })

    const seen = new Set<string>()
    for (const run of latestRuns ?? []) {
      if (!seen.has(run.report_id)) {
        seen.add(run.report_id)
        runs[run.report_id] = { status: run.status, created_at: run.created_at }
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Reports</h2>
          <p className="text-sm text-muted-foreground">
            Manage your report configurations
          </p>
        </div>
        <Button asChild>
          <Link href="/reports/new">
            <Plus className="mr-2 size-4" />
            New report
          </Link>
        </Button>
      </div>

      <ReportsList reports={reports} latestRuns={runs} />
    </div>
  )
}
