"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"
import { getCurrentUser } from "@/lib/auth/current-user"
import { ROLES } from "@repo/shared"

const VALID_ROLES = [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.MANAGER, ROLES.USER] as const

export async function inviteUser(_prev: unknown, formData: FormData) {
  const user = await getCurrentUser()
  if (!user?.companyId) {
    return { error: "Not authorized" }
  }

  if (user.role !== "super_admin" && user.role !== "admin") {
    return { error: "Only admins can invite users" }
  }

  const email = formData.get("email") as string
  const role = formData.get("role") as string

  if (!email || !email.includes("@")) {
    return { error: "Valid email is required" }
  }

  if (!role || !VALID_ROLES.includes(role as typeof VALID_ROLES[number])) {
    return { error: "Valid role is required" }
  }

  const supabase = await createClient()

  const { error } = await supabase.from("company_invitations").insert({
    company_id: user.companyId,
    email: email.toLowerCase(),
    role,
    invited_by: user.id,
    status: "pending",
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/users")
  return { success: `Invitation sent to ${email}` }
}

export async function updateUserRole(_prev: unknown, formData: FormData) {
  const user = await getCurrentUser()
  if (!user?.companyId) {
    return { error: "Not authorized" }
  }

  if (user.role !== "super_admin") {
    return { error: "Only super admins can change roles" }
  }

  const userId = formData.get("userId") as string
  const role = formData.get("role") as string

  if (!userId || !role) {
    return { error: "Missing required fields" }
  }

  if (!VALID_ROLES.includes(role as typeof VALID_ROLES[number])) {
    return { error: "Invalid role" }
  }

  const supabase = await createClient()

  const { error } = await supabase
    .from("profiles")
    .update({ role })
    .eq("id", userId)
    .eq("company_id", user.companyId)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/users")
  return { success: "Role updated" }
}

export async function removeUser(_prev: unknown, formData: FormData) {
  const user = await getCurrentUser()
  if (!user?.companyId) {
    return { error: "Not authorized" }
  }

  if (user.role !== "super_admin") {
    return { error: "Only super admins can remove users" }
  }

  const userId = formData.get("userId") as string

  if (!userId) {
    return { error: "User ID is required" }
  }

  if (userId === user.id) {
    return { error: "You cannot remove yourself" }
  }

  const supabase = await createClient()

  const { error } = await supabase
    .from("profiles")
    .delete()
    .eq("id", userId)
    .eq("company_id", user.companyId)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/users")
  return { success: "User removed" }
}

export async function cancelInvitation(_prev: unknown, formData: FormData) {
  const user = await getCurrentUser()
  if (!user?.companyId) {
    return { error: "Not authorized" }
  }

  if (user.role !== "super_admin" && user.role !== "admin") {
    return { error: "Not authorized" }
  }

  const invitationId = formData.get("invitationId") as string

  if (!invitationId) {
    return { error: "Invitation ID is required" }
  }

  const supabase = await createClient()

  const { error } = await supabase
    .from("company_invitations")
    .update({ status: "cancelled" })
    .eq("id", invitationId)
    .eq("company_id", user.companyId)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/users")
  return { success: "Invitation cancelled" }
}
