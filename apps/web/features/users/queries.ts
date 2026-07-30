import { cache } from "react"
import { createClient } from "@/lib/supabase/server"
import { getCurrentUser } from "@/lib/auth/current-user"

export const getUsers = cache(async () => {
  const user = await getCurrentUser()
  if (!user?.companyId) return []

  const supabase = await createClient()
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("company_id", user.companyId)
    .order("created_at", { ascending: false })

  return data ?? []
})

export const getInvitations = cache(async () => {
  const user = await getCurrentUser()
  if (!user?.companyId) return []

  const supabase = await createClient()
  const { data } = await supabase
    .from("company_invitations")
    .select("*")
    .eq("company_id", user.companyId)
    .order("created_at", { ascending: false })

  return data ?? []
})
