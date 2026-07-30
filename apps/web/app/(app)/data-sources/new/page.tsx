import { DataSourceForm } from "@/features/data-sources/components/data-source-form"

export default function NewDataSourcePage() {
  return (
    <div className="max-w-lg space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-foreground">
          Add data source
        </h2>
        <p className="text-sm text-muted-foreground">
          Upload a CSV, Excel file, or configure a database connector.
        </p>
      </div>

      <div className="rounded-lg border border-border bg-card p-6">
        <DataSourceForm />
      </div>
    </div>
  )
}
