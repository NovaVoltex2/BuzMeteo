"use client"

import { useActionState } from "react"
import Link from "next/link"
import { registerAction } from "@/features/auth/actions/auth.actions"
import type { ActionResult } from "@/features/auth/types/types"
import "@/styles/auth.css"

export function RegisterForm() {
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(
    registerAction,
    null
  )

  return (
    <div className="form-wrapper">
      <div className="form-header">
        <h1 className="form-title">Scale your business</h1>
        <p className="form-subtitle">Create an account to start getting weather-driven insights.</p>
      </div>

      {state && !state.success && (
        <div className="form-error-banner">
          <span>⚠</span>
          <span>{state.error}</span>
        </div>
      )}

      <form action={formAction} className="form-body">
        <div className="field-group">
          <label className="field-label" htmlFor="businessName">Business Name</label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            required
            className="field-input"
            placeholder="e.g. Sunny Coast Cafe"
          />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="email">Work Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="field-input"
            placeholder="name@company.com"
          />
        </div>

        <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="field-group">
            <label className="field-label" htmlFor="password">Password</label>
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
            <label className="field-label" htmlFor="confirmPassword">Confirm</label>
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
        </div>

        <button type="submit" disabled={isPending} className="submit-btn">
          {isPending ? "Creating account…" : "Get Started Free"}
        </button>
      </form>

      <div className="form-footer">
        Already using Buzmeteo?{" "}
        <Link href="/login" className="footer-link">Sign in here</Link>
      </div>
    </div>
  )
}
