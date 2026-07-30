import "server-only"

import { cache } from "react"
import { createClient } from "@/lib/supabase/server"
import { getCurrentUser } from "@/lib/auth/current-user"

export const getMetrics = cache(async (reportId: string) => {
  const user = await getCurrentUser()
  if (!user?.companyId) return []

  const supabase = await createClient()
  const { data } = await supabase
    .from("metrics")
    .select("*")
    .eq("report_id", reportId)
    .eq("company_id", user.companyId)
    .order("name")

  return data ?? []
})
