"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import { createClient } from "@/lib/supabase/server"
import { getCurrentUser } from "@/lib/auth/current-user"
import { dataSourceSchema } from "@repo/validation"

type ActionState = { error?: string; success?: string }

export async function createDataSource(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const user = await getCurrentUser()
  if (!user?.companyId) return { error: "Not authorized" }

  const parsed = dataSourceSchema.safeParse({
    name: formData.get("name"),
    type: formData.get("type"),
  })

  if (!parsed.success) {
    return { error: "Invalid form data" }
  }

  const supabase = await createClient()
  const file = formData.get("file") as File | null

  let filePath: string | null = null

  if (file && file.size > 0) {
    if (parsed.data.type === "csv" && !file.name.endsWith(".csv")) {
      return { error: "File must be a CSV" }
    }
    if (
      parsed.data.type === "excel" &&
      !file.name.endsWith(".xlsx") &&
      !file.name.endsWith(".xls")
    ) {
      return { error: "File must be an Excel file (.xlsx or .xls)" }
    }

    const ext = file.name.split(".").pop()
    const key = `${user.companyId}/${crypto.randomUUID()}.${ext}`
    const { error: uploadError } = await supabase.storage
      .from("data-sources")
      .upload(key, file)

    if (uploadError) return { error: uploadError.message }
    filePath = key
  }

  const config = filePath ? { file_path: filePath, original_name: file?.name } : null

  const { error } = await supabase.from("data_sources").insert({
    company_id: user.companyId,
    name: parsed.data.name,
    type: parsed.data.type,
    config: config as Record<string, unknown> | null,
  })

  if (error) return { error: error.message }

  revalidatePath("/data-sources")
  redirect("/data-sources")
}

export async function deleteDataSource(
  id: string
): Promise<ActionState> {
  const user = await getCurrentUser()
  if (!user?.companyId) return { error: "Not authorized" }

  const supabase = await createClient()

  const { data: ds, error: fetchError } = await supabase
    .from("data_sources")
    .select("config")
    .eq("id", id)
    .eq("company_id", user.companyId)
    .single()

  if (fetchError) return { error: fetchError.message }

  const filePath = (ds.config as { file_path?: string } | null)?.file_path
  if (filePath) {
    await supabase.storage.from("data-sources").remove([filePath])
  }

  const { error } = await supabase
    .from("data_sources")
    .delete()
    .eq("id", id)
    .eq("company_id", user.companyId)

  if (error) return { error: error.message }

  revalidatePath("/data-sources")
  return { success: "Data source deleted" }
}
