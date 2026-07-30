import { cache } from "react"
import { createClient } from "@/lib/supabase/server"

export const getCurrentUser = cache(async () => {
  const supabase = await createClient()
  const { data: auth } = await supabase.auth.getUser()

  if (!auth.user) {
    return null
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*, companies(*)")
    .eq("id", auth.user.id)
    .single()

  if (!profile) {
    return null
  }

  return {
    id: auth.user.id,
    email: auth.user.email ?? "",
    name: profile.name,
    role: profile.role,
    companyId: profile.company_id,
    company: profile.companies as { id: string; name: string; slug: string } | null,
  }
})

export type CurrentUser = Awaited<ReturnType<typeof getCurrentUser>>
