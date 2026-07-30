import "server-only"

import { createClient } from "@/lib/supabase/server"
import { getCurrentUser } from "@/lib/auth/current-user"

export async function getDataSources() {
  const user = await getCurrentUser()
  if (!user?.companyId) return []

  const supabase = await createClient()
  const { data } = await supabase
    .from("data_sources")
    .select("*")
    .eq("company_id", user.companyId)
    .order("name")

  return data ?? []
}

export async function getDataSource(id: string) {
  const user = await getCurrentUser()
  if (!user?.companyId) return null

  const supabase = await createClient()
  const { data } = await supabase
    .from("data_sources")
    .select("*")
    .eq("id", id)
    .eq("company_id", user.companyId)
    .single()

  return data
}
