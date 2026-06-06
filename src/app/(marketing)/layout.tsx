import type { ReactNode } from "react"
import Link from "next/link"

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <nav className="site-nav">
        <div className="nav-inner">
          <Link href="/" className="nav-logo">
            <span className="nav-logo-icon">⛅</span>
            <span className="nav-logo-text">Buzmeteo</span>
          </Link>

          <div className="nav-links">
            <Link href="/pricing" className="nav-link">Pricing</Link>
            <Link href="/about" className="nav-link">About</Link>
            <Link href="/contact" className="nav-link">Contact</Link>
          </div>

          <div className="nav-actions">
            <Link href="/login" className="nav-signin">Sign in</Link>
            <Link href="/register" className="nav-cta">Start free</Link>
          </div>
        </div>
      </nav>

      <main className="site-main">{children}</main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              <span>⛅</span>
              <span>Buzmeteo</span>
            </Link>
            <p className="footer-tagline">Turn tomorrow's forecast into today's business decisions.</p>
          </div>

          <div className="footer-links-grid">
            <div className="footer-col">
              <span className="footer-col-title">Product</span>
              <Link href="/pricing" className="footer-link">Pricing</Link>
              <Link href="/dashboard" className="footer-link">Dashboard</Link>
              <Link href="/register" className="footer-link">Get started</Link>
            </div>
            <div className="footer-col">
              <span className="footer-col-title">Company</span>
              <Link href="/about" className="footer-link">About</Link>
              <Link href="/contact" className="footer-link">Contact</Link>
            </div>
            <div className="footer-col">
              <span className="footer-col-title">Legal</span>
              <Link href="/terms" className="footer-link">Terms</Link>
              <Link href="/privacy" className="footer-link">Privacy</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Buzmeteo. All rights reserved.</span>
        </div>
      </footer>

      <style>{`
        .site-shell {
          min-height: 100vh;
          background: var(--bg);
          color: var(--text);
          display: flex;
          flex-direction: column;
        }

        /* NAV */
        .site-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          background: rgba(8, 12, 24, 0.85);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border);
        }

        .nav-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          height: 64px;
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          text-decoration: none;
          margin-right: auto;
        }

        .nav-logo-icon { font-size: 1.4rem; }

        .nav-logo-text {
          font-family: var(--font-display);
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--text);
          letter-spacing: -0.02em;
        }

        .nav-links {
          display: flex;
          gap: 0.25rem;
        }

        .nav-link {
          padding: 0.5rem 0.875rem;
          color: var(--text-sub);
          text-decoration: none;
          font-size: 0.875rem;
          font-weight: 400;
          border-radius: 8px;
          transition: color 0.2s, background 0.2s;
        }
        .nav-link:hover { color: var(--text); background: var(--surface); }

        .nav-actions { display: flex; align-items: center; gap: 0.75rem; }

        .nav-signin {
          padding: 0.5rem 1rem;
          color: var(--text-sub);
          text-decoration: none;
          font-size: 0.875rem;
          font-weight: 400;
          transition: color 0.2s;
        }
        .nav-signin:hover { color: var(--text); }

        .nav-cta {
          padding: 0.5rem 1.25rem;
          background: var(--amber);
          color: #0a0a0a;
          text-decoration: none;
          font-family: var(--font-display);
          font-size: 0.875rem;
          font-weight: 700;
          border-radius: 8px;
          transition: background 0.2s, transform 0.15s;
        }
        .nav-cta:hover { background: var(--amber-light); transform: translateY(-1px); }

        /* MAIN */
        .site-main { flex: 1; padding-top: 64px; }

        /* FOOTER */
        .site-footer {
          border-top: 1px solid var(--border);
          background: var(--bg-2);
        }

        .footer-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 4rem 2rem;
          display: flex;
          gap: 4rem;
          justify-content: space-between;
          flex-wrap: wrap;
        }

        .footer-brand { max-width: 280px; }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          font-family: var(--font-display);
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--text);
          margin-bottom: 0.75rem;
          letter-spacing: -0.02em;
        }

        .footer-tagline {
          font-size: 0.875rem;
          color: var(--text-muted);
          line-height: 1.6;
          font-weight: 300;
        }

        .footer-links-grid {
          display: flex;
          gap: 4rem;
        }

        .footer-col {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-col-title {
          font-family: var(--font-display);
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          margin-bottom: 0.25rem;
        }

        .footer-link {
          font-size: 0.875rem;
          color: var(--text-sub);
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer-link:hover { color: var(--text); }

        .footer-bottom {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1.5rem 2rem;
          border-top: 1px solid var(--border);
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        @media (max-width: 768px) {
          .nav-links { display: none; }
          .footer-inner { flex-direction: column; gap: 2rem; }
          .footer-links-grid { gap: 2rem; flex-wrap: wrap; }
        }
      `}</style>
    </div>
  )
}
