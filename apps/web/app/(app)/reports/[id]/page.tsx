import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Trash2, Calculator } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getReport, getReportRuns } from "@/features/reports/queries"
import { deleteReport } from "@/features/reports/actions"
import { ReportRuns } from "@/features/reports/components/report-runs"
import { getMetrics } from "@/features/metrics/queries"
import { MetricsList } from "@/features/metrics/components/metrics-list"
import { MetricForm } from "@/features/metrics/components/metric-form"

export default async function ReportDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const [report, runs, metrics] = await Promise.all([
    getReport(id),
    getReportRuns(id),
    getMetrics(id),
  ])

  if (!report) notFound()

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/reports">
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold text-foreground">
              {report.name}
            </h2>
            {report.frequency && (
              <Badge variant="secondary" className="capitalize">
                {report.frequency}
              </Badge>
            )}
          </div>
          {report.description && (
            <p className="text-sm text-muted-foreground mt-1">
              {report.description}
            </p>
          )}
        </div>
        <form
          action={async () => {
            "use server"
            await deleteReport(id)
          }}
        >
          <Button
            type="submit"
            variant="destructive"
            size="sm"
          >
            <Trash2 className="mr-2 size-4" />
            Delete
          </Button>
        </form>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">Template</p>
          <p className="mt-1 text-sm font-medium text-card-foreground">
            {(report.templates as { name: string } | null)?.name ?? "None"}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">Frequency</p>
          <p className="mt-1 text-sm font-medium text-card-foreground capitalize">
            {report.frequency ?? "Manual"}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">Total runs</p>
          <p className="mt-1 text-sm font-medium text-card-foreground">
            {runs.length}
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-2">
            <Calculator className="size-4 text-muted-foreground" />
            <h3 className="text-sm font-semibold text-foreground">
              Metrics & KPIs
            </h3>
          </div>
        </div>
        <div className="px-6 py-4">
          <MetricsList metrics={metrics} reportId={report.id} />
        </div>
        <div className="border-t border-border px-6 py-4">
          <MetricForm reportId={report.id} />
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-6">
        <ReportRuns reportId={report.id} runs={runs} />
      </div>
    </div>
  )
}
