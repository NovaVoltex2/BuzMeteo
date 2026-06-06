"use client"

import { useActionState } from "react"
import { resetPasswordAction } from "@/features/auth/actions/auth.actions"
import type { ActionResult } from "@/features/auth/types/types"
import "@/styles/auth.css"

export function ResetPasswordForm() {
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(
    resetPasswordAction,
    null
  )

  if (state?.success) {
    return (
      <div className="form-wrapper">
        <div className="success-state">
          <div className="success-icon">✅</div>
          <h2 className="success-title">Password updated</h2>
          <p className="success-message">Your password has been successfully reset. You can now sign in with your new credentials.</p>
          <a href="/login" className="back-btn">Go to sign in</a>
        </div>
      </div>
    )
  }

  return (
    <div className="form-wrapper">
      <div className="form-header">
        <h1 className="form-title">Create new password</h1>
        <p className="form-subtitle">Choose a strong password to protect your business data.</p>
      </div>

      {state && !state.success && (
        <div className="form-error-banner">
          <span>⚠</span>
          <span>{state.error}</span>
        </div>
      )}

      <form action={formAction} className="form-body">
        <div className="field-group">
          <label className="field-label" htmlFor="password">New Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            className="field-input"
            placeholder="••••••••"
          />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="confirmPassword">Confirm New Password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            className="field-input"
            placeholder="••••••••"
          />
        </div>

        <button type="submit" disabled={isPending} className="submit-btn">
          {isPending ? "Updating password…" : "Update Password"}
        </button>
      </form>
    </div>
  )
}
