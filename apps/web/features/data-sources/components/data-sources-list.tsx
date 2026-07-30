"use client"

import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { deleteDataSource } from "../actions"

const typeBadge: Record<string, string> = {
  csv: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  excel: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  database: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
}

interface DataSource {
  id: string
  name: string
  type: string
  created_at: string
  config: unknown
}

export function DataSourcesList({
  dataSources,
}: {
  dataSources: DataSource[]
}) {
  return (
    <div className="rounded-lg border border-border">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
              Name
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
              Type
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
              Created
            </th>
            <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {dataSources.map((ds) => (
            <tr key={ds.id}>
              <td className="px-4 py-3 text-sm font-medium text-foreground">
                {ds.name}
              </td>
              <td className="px-4 py-3">
                <Badge
                  variant="secondary"
                  className={`capitalize ${typeBadge[ds.type] ?? ""}`}
                >
                  {ds.type}
                </Badge>
              </td>
              <td className="px-4 py-3 text-sm text-muted-foreground">
                {new Date(ds.created_at).toLocaleDateString()}
              </td>
              <td className="px-4 py-3 text-right">
                <form
                  action={async () => {
                    await deleteDataSource(ds.id)
                  }}
                >
                  <Button
                    type="submit"
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
