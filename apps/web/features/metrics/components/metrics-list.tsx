"use client"

import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { deleteMetric } from "../actions"

interface Metric {
  id: string
  name: string
  field: string | null
  aggregation: string | null
  formula: string | null
}

export function MetricsList({
  metrics,
  reportId,
}: {
  metrics: Metric[]
  reportId: string
}) {
  if (metrics.length === 0) {
    return (
      <p className="text-sm text-muted-foreground py-4 text-center">
        No metrics defined. Add a metric to start tracking KPIs.
      </p>
    )
  }

  return (
    <table className="w-full">
      <thead>
        <tr className="border-b border-border">
          <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
            Name
          </th>
          <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
            Field
          </th>
          <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
            Aggregation
          </th>
          <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase">
            Actions
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {metrics.map((m) => (
          <tr key={m.id}>
            <td className="px-4 py-3 text-sm font-medium text-foreground">
              {m.name}
            </td>
            <td className="px-4 py-3 text-sm text-muted-foreground">
              {m.field ?? m.formula ?? "—"}
            </td>
            <td className="px-4 py-3">
              {m.aggregation && (
                <Badge variant="secondary" className="capitalize">
                  {m.aggregation}
                </Badge>
              )}
            </td>
            <td className="px-4 py-3 text-right">
              <form
                action={async () => {
                  await deleteMetric(m.id, reportId)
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
  )
}
