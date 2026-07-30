import { cache } from "react"
import { createClient } from "@/lib/supabase/server"
import { getCurrentUser } from "@/lib/auth/current-user"

export const getCompany = cache(async () => {
  const user = await getCurrentUser()
  if (!user?.companyId) return null

  const supabase = await createClient()
  const { data } = await supabase
    .from("companies")
    .select("*")
    .eq("id", user.companyId)
    .single()

  return data
})

export const getCompanyStats = cache(async () => {
  const user = await getCurrentUser()
  if (!user?.companyId) return null

  const supabase = await createClient()

  const [{ count: totalUsers }, { count: totalReports }] = await Promise.all([
    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .eq("company_id", user.companyId),
    supabase
      .from("reports")
      .select("*", { count: "exact", head: true })
      .eq("company_id", user.companyId),
  ])

  return {
    totalUsers: totalUsers ?? 0,
    totalReports: totalReports ?? 0,
  }
})
