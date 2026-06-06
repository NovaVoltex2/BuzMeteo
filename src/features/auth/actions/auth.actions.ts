"use server"

import { redirect } from "next/navigation"
import {
  signInWithEmail,
  signUpWithEmail,
  signOut as authSignOut,
  sendPasswordResetEmail,
  updatePassword,
} from "../services/auth.service"
import { loginSchema,registerSchema, forgotPasswordSchema, resetPasswordSchema } from "../schemas/schemas"
import { ActionResult } from "../types/types"

export async function loginAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    email: formData.get("email"),
    password: formData.get("password"),
  }

  const parsed = loginSchema.safeParse(raw)

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid input",
    }
  }

  const result = await signInWithEmail(parsed.data)

  if (!result.success) {
    return { success: false, error: result.error }
  }

  redirect("/dashboard")
}

export async function registerAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    businessName: formData.get("businessName"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  }

  const parsed = registerSchema.safeParse(raw)

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid input",
    }
  }

  const result = await signUpWithEmail(parsed.data)

  if (!result.success) {
    return { success: false, error: result.error }
  }

  redirect("/dashboard")
}

export async function forgotPasswordAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const raw = { email: formData.get("email") }

  const parsed = forgotPasswordSchema.safeParse(raw)

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid input",
    }
  }

  const result = await sendPasswordResetEmail(parsed.data.email)

  if (!result.success) {
    return { success: false, error: result.error }
  }

  return { success: true, data: undefined }
}

export async function resetPasswordAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  }

  const parsed = resetPasswordSchema.safeParse(raw)

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid input",
    }
  }

  const result = await updatePassword(parsed.data.password)

  if (!result.success) {
    return { success: false, error: result.error }
  }

  redirect("/login?reset=success")
}

export async function signOutAction(): Promise<void> {
  await authSignOut()
  redirect("/login")
}
