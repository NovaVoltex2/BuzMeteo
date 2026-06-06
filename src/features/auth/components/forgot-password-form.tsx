"use client"

import { useActionState } from "react"
import Link from "next/link"
import { forgotPasswordAction } from "@/features/auth/actions/auth.actions"
import type { ActionResult } from "@/features/auth/types/types"

import "@/styles/auth.css"

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(
    forgotPasswordAction,
    null
  )

  if (state?.success) {
    return (
      <div className="form-wrapper">
        <div className="success-state">
          <div className="success-icon">✉️</div>
          <h2 className="success-title">Check your inbox</h2>
          <p className="success-message">
            We&apos;ve sent a password reset link to your email address. It may take a minute to arrive.
          </p>
          <Link href="/login" className="back-btn">Back to sign in</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="form-wrapper">
      <div className="form-header">
        <div className="form-back">
          <Link href="/login" className="back-link">← Back to sign in</Link>
        </div>
        <h1 className="form-title">Reset password</h1>
        <p className="form-subtitle">
          Enter your email and we&apos;ll send you a reset link.
        </p>
      </div>

      {state && !state.success && (
        <div className="form-error-banner">
          <span>⚠</span>
          <span>{state.error}</span>
        </div>
      )}

      <form action={formAction} className="form-body">
        <div className="field-group">
          <label className="field-label" htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="field-input"
            placeholder="you@business.com"
          />
        </div>

        <button type="submit" disabled={isPending} className="submit-btn">
          {isPending ? (
            <span className="btn-loading">
              <span className="spinner" />
              Sending link…
            </span>
          ) : (
            "Send reset link"
          )}
        </button>
      </form>
    </div>
  )
}
