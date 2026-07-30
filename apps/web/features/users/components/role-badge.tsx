import { Badge } from "@/components/ui/badge"

const roleStyles: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
  super_admin: "default",
  admin: "secondary",
  manager: "outline",
  user: "outline",
}

const roleLabels: Record<string, string> = {
  super_admin: "Super Admin",
  admin: "Admin",
  manager: "Manager",
  user: "User",
}

function RoleBadge({ role }: { role: string }) {
  return (
    <Badge variant={roleStyles[role] ?? "outline"}>
      {roleLabels[role] ?? role}
    </Badge>
  )
}

export { RoleBadge }
