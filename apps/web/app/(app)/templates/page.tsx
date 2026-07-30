import { FileSpreadsheet } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { getCurrentUser } from "@/lib/auth/current-user"

export default async function TemplatesPage() {
  const user = await getCurrentUser()
  if (!user?.companyId) {
    return null
  }

  const supabase = await createClient()
  const { data: templates } = await supabase
    .from("templates")
    .select("*")
    .eq("company_id", user.companyId)
    .order("name")

  if (!templates || templates.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Templates</h2>
            <p className="text-sm text-muted-foreground">
              Design and manage report templates
            </p>
          </div>
        </div>
        <div className="rounded-lg border border-border bg-card p-12 text-center">
          <FileSpreadsheet className="mx-auto mb-4 size-12 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            No templates yet. Create a template to define your report layout.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Templates</h2>
          <p className="text-sm text-muted-foreground">
            Design and manage report templates
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-border">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                Name
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                Description
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                Created
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {templates.map((t) => (
              <tr key={t.id}>
                <td className="px-4 py-3 text-sm font-medium text-foreground">
                  {t.name}
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {t.description ?? "—"}
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {new Date(t.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
