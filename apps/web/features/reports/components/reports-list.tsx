import Link from "next/link"
import { FileText, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RunStatusBadge } from "./run-status-badge"

function ReportsList({
  reports,
  latestRuns,
}: {
  reports: Array<{
    id: string
    name: string
    description: string | null
    frequency: string | null
    created_at: string
    templates: { name: string } | null
  }>
  latestRuns: Record<string, { status: string; created_at: string } | undefined>
}) {
  if (reports.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-12 text-center">
        <FileText className="mx-auto mb-4 size-12 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">
          No reports yet. Create your first report to get started.
        </p>
        <Button asChild className="mt-4">
          <Link href="/reports/new">
            <Plus className="mr-2 size-4" />
            Create report
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
              Name
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
              Template
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
              Frequency
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
              Last run
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {reports.map((report) => {
            const latest = latestRuns[report.id]

            return (
              <tr
                key={report.id}
                className="hover:bg-muted/50 transition-colors"
              >
                <td className="px-4 py-3">
                  <Link
                    href={`/reports/${report.id}`}
                    className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                  >
                    {report.name}
                  </Link>
                  {report.description && (
                    <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
                      {report.description}
                    </p>
                  )}
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {report.templates?.name ?? "—"}
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground capitalize">
                  {report.frequency ?? "Manual"}
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {latest
                    ? new Date(latest.created_at).toLocaleDateString()
                    : "Never"}
                </td>
                <td className="px-4 py-3">
                  {latest && <RunStatusBadge status={latest.status} />}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export { ReportsList }
