"use server"

import { revalidatePath } from "next/cache"

import { createClient } from "@/lib/supabase/server"
import { getCurrentUser } from "@/lib/auth/current-user"
import { metricSchema } from "@repo/validation"

type ActionState = { error?: string; success?: string }

export async function createMetric(
  reportId: string,
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const user = await getCurrentUser()
  if (!user?.companyId) return { error: "Not authorized" }

  const parsed = metricSchema.safeParse({
    name: formData.get("name"),
    field: formData.get("field") || undefined,
    aggregation: formData.get("aggregation") || undefined,
    formula: formData.get("formula") || undefined,
  })

  if (!parsed.success) {
    return { error: "Invalid form data" }
  }

  const supabase = await createClient()
  const { error } = await supabase.from("metrics").insert({
    report_id: reportId,
    company_id: user.companyId,
    ...parsed.data,
  })

  if (error) return { error: error.message }

  revalidatePath(`/reports/${reportId}`)
  return { success: "Metric added" }
}

export async function deleteMetric(
  id: string,
  reportId: string
): Promise<ActionState> {
  const user = await getCurrentUser()
  if (!user?.companyId) return { error: "Not authorized" }

  const supabase = await createClient()
  const { error } = await supabase
    .from("metrics")
    .delete()
    .eq("id", id)
    .eq("company_id", user.companyId)

  if (error) return { error: error.message }

  revalidatePath(`/reports/${reportId}`)
  return { success: "Metric deleted" }
}
