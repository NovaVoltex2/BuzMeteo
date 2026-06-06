"use client"

import { useActionState } from "react"
import Link from "next/link"
import { loginAction } from "@/features/auth/actions/auth.actions"
import type { ActionResult } from "@/features/auth/types/types"
import "@/styles/auth.css"

export function LoginForm() {
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(
    loginAction,
    null
  )

  return (
    <div className="form-wrapper">
      <div className="form-header">
        <h1 className="form-title">Welcome back</h1>
        <p className="form-subtitle">Use your credentials to access your dashboard.</p>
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

        <div className="field-group">
          <div className="field-label-row">
            <label className="field-label" htmlFor="password">Password</label>
            <Link href="/forgot-password" title="Forgot password?" className="field-link">
              Forgot password?
            </Link>
          </div>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="field-input"
            placeholder="••••••••"
          />
        </div>

        <button type="submit" disabled={isPending} className="submit-btn" id="login-button">
          {isPending ? "Signing in…" : "Sign in to Dashboard"}
        </button>
      </form>

      <div className="form-footer">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="footer-link">Create business account</Link>
      </div>
    </div>
  )
}
