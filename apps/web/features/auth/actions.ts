"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { headers } from "next/headers"

import { createClient } from "@/lib/supabase/server"
import { loginSchema, registerSchema, resetPasswordSchema } from "./schemas"

type ActionState = {
  error?: string
  success?: string
}

export async function login(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  })

  if (!parsed.success) {
    return { error: "Invalid email or password format" }
  }

  const supabase = await createClient()

  const { error } = await supabase.auth.signInWithPassword(parsed.data)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/", "layout")
  redirect("/dashboard")
}

export async function register(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = registerSchema.safeParse({
    companyName: formData.get("companyName"),
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  })

  if (!parsed.success) {
    return { error: "Invalid form data" }
  }

  const { companyName, name, email, password } = parsed.data
  const supabase = await createClient()

  const { data: authData, error: signUpError } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: name } },
  })

  if (signUpError) {
    return { error: signUpError.message }
  }

  const userId = authData.user?.id
  if (!userId) {
    return { error: "Failed to create user" }
  }

  const { data: company, error: companyError } = await supabase
    .from("companies")
    .insert({
      name: companyName,
      slug: companyName.toLowerCase().replace(/\s+/g, "-"),
    })
    .select("id")
    .single()

  if (companyError) {
    return { error: "Failed to create company" }
  }

  const { error: profileError } = await supabase.from("profiles").insert({
    id: userId,
    company_id: company.id,
    email,
    name,
    role: "super_admin",
  })

  if (profileError) {
    return { error: "Failed to create profile" }
  }

  revalidatePath("/", "layout")
  redirect("/dashboard")
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath("/", "layout")
  redirect("/login")
}

export async function resetPassword(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = resetPasswordSchema.safeParse({
    email: formData.get("email"),
  })

  if (!parsed.success) {
    return { error: "Invalid email address" }
  }

  const origin = (await headers()).get("origin")
  const supabase = await createClient()

  const { error } = await supabase.auth.resetPasswordForEmail(
    parsed.data.email,
    { redirectTo: `${origin}/reset-password` }
  )

  if (error) {
    return { error: error.message }
  }

  return { success: "Check your email for a reset link" }
}
