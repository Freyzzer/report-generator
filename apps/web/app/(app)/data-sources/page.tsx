import Link from "next/link"
import { Plus, Database } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getDataSources } from "@/features/data-sources/queries"
import { DataSourcesList } from "@/features/data-sources/components/data-sources-list"

export default async function DataSourcesPage() {
  const dataSources = await getDataSources()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Data Sources
          </h2>
          <p className="text-sm text-muted-foreground">
            Manage your data sources (CSV, Excel, databases)
          </p>
        </div>
        <Button asChild>
          <Link href="/data-sources/new">
            <Plus className="mr-2 size-4" />
            Add source
          </Link>
        </Button>
      </div>

      {dataSources.length === 0 ? (
        <div className="rounded-lg border border-border bg-card p-12 text-center">
          <Database className="mx-auto mb-4 size-12 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            No data sources yet. Add a CSV, Excel file, or connect a database.
          </p>
        </div>
      ) : (
        <DataSourcesList dataSources={dataSources} />
      )}
    </div>
  )
}
