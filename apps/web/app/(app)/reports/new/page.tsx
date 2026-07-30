import { ReportForm } from "@/features/reports/components/report-form"
import { getTemplates } from "@/features/reports/queries"

export default async function NewReportPage() {
  const templates = await getTemplates()

  return (
    <div className="max-w-lg space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-foreground">
          Create report
        </h2>
        <p className="text-sm text-muted-foreground">
          Configure a new report for your company.
        </p>
      </div>

      <div className="rounded-lg border border-border bg-card p-6">
        <ReportForm templates={templates} />
      </div>
    </div>
  )
}
