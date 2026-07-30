"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"
import { getCurrentUser } from "@/lib/auth/current-user"

export async function updateCompany(_prev: unknown, formData: FormData) {
  const user = await getCurrentUser()
  if (!user?.companyId) {
    return { error: "Not authorized" }
  }

  if (user.role !== "super_admin") {
    return { error: "Only super admins can update company settings" }
  }

  const name = formData.get("name") as string
  if (!name || name.trim().length === 0) {
    return { error: "Company name is required" }
  }

  const supabase = await createClient()
  const slug = name.trim().toLowerCase().replace(/\s+/g, "-")

  const { error } = await supabase
    .from("companies")
    .update({ name: name.trim(), slug })
    .eq("id", user.companyId)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/company")
  return { success: "Company updated successfully" }
}
