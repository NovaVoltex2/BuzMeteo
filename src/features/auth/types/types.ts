export type AuthUser = {
  id: string
  email: string
  created_at: string
}

export type AuthSession = {
  user: AuthUser
  access_token: string
  refresh_token: string
}

export type AuthError = {
  message: string
  code?: string
}

export type LoginCredentials = {
  email: string
  password: string
}

export type RegisterCredentials = {
  email: string
  password: string
  confirmPassword: string
  businessName: string
}

export type ForgotPasswordPayload = {
  email: string
}

export type ResetPasswordPayload = {
  password: string
  confirmPassword: string
}

export type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string }
