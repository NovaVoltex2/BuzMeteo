import "server-only"
import type { LoginCredentials, RegisterCredentials, ActionResult, AuthUser } from "../types/types"
import { createSupabaseServerClient } from "@/server/db/server"

export async function signInWithEmail(
  credentials: LoginCredentials
): Promise<ActionResult<AuthUser>> {
  const supabase = await createSupabaseServerClient()

  const { data, error } = await supabase.auth.signInWithPassword({
    email: credentials.email,
    password: credentials.password,
  })

  if (error) {
    return { success: false, error: error.message }
  }

  if (!data.user) {
    return { success: false, error: "Sign in failed. Please try again." }
  }

  return {
    success: true,
    data: {
      id: data.user.id,
      email: data.user.email!,
      created_at: data.user.created_at,
    },
  }
}

export async function signUpWithEmail(
  credentials: RegisterCredentials
): Promise<ActionResult<AuthUser>> {
  const supabase = await createSupabaseServerClient()

  const { data, error } = await supabase.auth.signUp({
    email: credentials.email,
    password: credentials.password,
    options: {
      data: {
        business_name: credentials.businessName,
      },
    },
  })

  if (error) {
    return { success: false, error: error.message }
  }

  if (!data.user) {
    return { success: false, error: "Registration failed. Please try again." }
  }

  return {
    success: true,
    data: {
      id: data.user.id,
      email: data.user.email!,
      created_at: data.user.created_at,
    },
  }
}

export async function signOut(): Promise<ActionResult> {
  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.auth.signOut()

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true, data: undefined }
}

export async function sendPasswordResetEmail(
  email: string
): Promise<ActionResult> {
  const supabase = await createSupabaseServerClient()

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/reset-password`,
  })

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true, data: undefined }
}

export async function updatePassword(
  newPassword: string
): Promise<ActionResult> {
  const supabase = await createSupabaseServerClient()

  const { error } = await supabase.auth.updateUser({
    password: newPassword,
  })

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true, data: undefined }
}

export async function getServerSession(): Promise<AuthUser | null> {
  const supabase = await createSupabaseServerClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) return null

  return {
    id: user.id,
    email: user.email!,
    created_at: user.created_at,
  }
}
