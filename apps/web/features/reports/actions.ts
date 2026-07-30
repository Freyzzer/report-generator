"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { getCurrentUser } from "@/lib/auth/current-user"
import { reportSchema } from "@repo/validation"

type ActionState = { error?: string; success?: string }

export async function createReport(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await getCurrentUser()
  if (!user?.companyId) return { error: "Not authorized" }

  const parsed = reportSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description") || undefined,
    template_id: formData.get("template_id") || undefined,
    data_source_id: formData.get("data_source_id") || undefined,
    frequency: formData.get("frequency") || undefined,
  })

  if (!parsed.success) {
    return { error: "Invalid form data" }
  }

  const supabase = await createClient()
  const { data, error } = await supabase
    .from("reports")
    .insert({ ...parsed.data, company_id: user.companyId })
    .select("id")
    .single()

  if (error) return { error: error.message }

  revalidatePath("/reports")
  redirect(`/reports/${data.id}`)
}

export async function updateReport(id: string, _prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await getCurrentUser()
  if (!user?.companyId) return { error: "Not authorized" }

  const parsed = reportSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description") || undefined,
    template_id: formData.get("template_id") || undefined,
    data_source_id: formData.get("data_source_id") || undefined,
    frequency: formData.get("frequency") || undefined,
  })

  if (!parsed.success) {
    return { error: "Invalid form data" }
  }

  const supabase = await createClient()
  const { error } = await supabase
    .from("reports")
    .update(parsed.data)
    .eq("id", id)
    .eq("company_id", user.companyId)

  if (error) return { error: error.message }

  revalidatePath(`/reports/${id}`)
  revalidatePath("/reports")
  return { success: "Report updated" }
}

export async function deleteReport(id: string) {
  const user = await getCurrentUser()
  if (!user?.companyId) return { error: "Not authorized" }

  const supabase = await createClient()
  const { error } = await supabase
    .from("reports")
    .delete()
    .eq("id", id)
    .eq("company_id", user.companyId)

  if (error) return { error: error.message }

  revalidatePath("/reports")
  redirect("/reports")
}

export async function runReport(id: string) {
  const user = await getCurrentUser()
  if (!user?.companyId) return { error: "Not authorized" }

  const supabase = await createClient()
  const { error } = await supabase.from("report_runs").insert({
    report_id: id,
    company_id: user.companyId,
    status: "pending",
  })

  if (error) return { error: error.message }

  revalidatePath(`/reports/${id}`)
  return { success: "Report run started" }
}
