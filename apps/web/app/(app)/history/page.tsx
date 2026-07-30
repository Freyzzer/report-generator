export default function HistoryPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Execution History
          </h2>
          <p className="text-sm text-muted-foreground">
            View past report generation runs
          </p>
        </div>
      </div>
      <div className="rounded-lg border border-border bg-card p-12 text-center">
        <p className="text-sm text-muted-foreground">
          No execution history yet.
        </p>
      </div>
    </div>
  )
}
