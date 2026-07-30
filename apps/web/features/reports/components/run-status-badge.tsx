import { Badge } from "@/components/ui/badge"

const statusStyles: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
  pending: "outline",
  running: "secondary",
  completed: "default",
  failed: "destructive",
  cancelled: "outline",
}

const statusLabels: Record<string, string> = {
  pending: "Pending",
  running: "Running",
  completed: "Completed",
  failed: "Failed",
  cancelled: "Cancelled",
}

function RunStatusBadge({ status }: { status: string }) {
  return (
    <Badge variant={statusStyles[status] ?? "outline"}>
      {statusLabels[status] ?? status}
    </Badge>
  )
}

export { RunStatusBadge }
