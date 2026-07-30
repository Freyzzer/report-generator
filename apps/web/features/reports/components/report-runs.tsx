import { RunStatusBadge } from "./run-status-badge"
import { Play } from "lucide-react"
import { runReport } from "../actions"
import { Button } from "@/components/ui/button"

function ReportRuns({
  reportId,
  runs,
}: {
  reportId: string
  runs: Array<{
    id: string
    status: string
    started_at: string | null
    completed_at: string | null
    error: string | null
    created_at: string
  }>
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-foreground">
          Run History ({runs.length})
        </h3>
        <form
          action={async () => {
            "use server"
            await runReport(reportId)
          }}
        >
          <Button type="submit" size="sm">
            <Play className="mr-2 size-4" />
            Run now
          </Button>
        </form>
      </div>

      {runs.length === 0 ? (
        <p className="text-sm text-muted-foreground py-8 text-center">
          No runs yet. Click &quot;Run now&quot; to generate this report.
        </p>
      ) : (
        <div className="rounded-lg border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                  Started
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                  Completed
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                  Error
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {runs.map((run) => (
                <tr key={run.id}>
                  <td className="px-4 py-3 text-sm text-foreground">
                    {new Date(run.created_at).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">
                    {run.completed_at
                      ? new Date(run.completed_at).toLocaleString()
                      : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <RunStatusBadge status={run.status} />
                  </td>
                  <td className="px-4 py-3 text-sm text-destructive max-w-xs truncate">
                    {run.error ?? "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export { ReportRuns }
