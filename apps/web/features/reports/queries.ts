import { cache } from "react"
import { createClient } from "@/lib/supabase/server"
import { getCurrentUser } from "@/lib/auth/current-user"

export const getReports = cache(async () => {
  const user = await getCurrentUser()
  if (!user?.companyId) return []

  const supabase = await createClient()
  const { data } = await supabase
    .from("reports")
    .select("*, templates(name)")
    .eq("company_id", user.companyId)
    .order("created_at", { ascending: false })

  return data ?? []
})

export const getReport = cache(async (id: string) => {
  const user = await getCurrentUser()
  if (!user?.companyId) return null

  const supabase = await createClient()
  const { data } = await supabase
    .from("reports")
    .select("*, templates(name)")
    .eq("id", id)
    .eq("company_id", user.companyId)
    .single()

  return data
})

export const getReportRuns = cache(async (reportId: string) => {
  const user = await getCurrentUser()
  if (!user?.companyId) return []

  const supabase = await createClient()
  const { data } = await supabase
    .from("report_runs")
    .select("*")
    .eq("report_id", reportId)
    .eq("company_id", user.companyId)
    .order("created_at", { ascending: false })
    .limit(50)

  return data ?? []
})

export const getTemplates = cache(async () => {
  const user = await getCurrentUser()
  if (!user?.companyId) return []

  const supabase = await createClient()
  const { data } = await supabase
    .from("templates")
    .select("*")
    .eq("company_id", user.companyId)
    .order("name")

  return data ?? []
})
