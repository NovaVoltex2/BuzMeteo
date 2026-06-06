import type { ReactNode } from "react"
import Link from "next/link"

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="auth-shell">
      <div className="auth-brand">
        <Link href="/" className="auth-logo">
          <span className="auth-logo-icon">⛅</span>
          <span className="auth-logo-text">Buzmeteo</span>
        </Link>
        <p className="auth-tagline">Turn tomorrow's forecast into today's decisions.</p>

        <div className="auth-weather-strips">
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => (
            <div key={day} className="auth-strip" style={{ animationDelay: `${i * 0.15}s` }}>
              <span className="auth-strip-day">{day}</span>
              <span className="auth-strip-temp">{[22, 18, 25, 20, 24][i]}°</span>
            </div>
          ))}
        </div>

        <div className="auth-features">
          {[
            { icon: "📈", text: "Weather-driven sales forecasting" },
            { icon: "👥", text: "Smart staffing recommendations" },
            { icon: "📦", text: "Inventory impact analysis" },
          ].map(({ icon, text }) => (
            <div key={text} className="auth-feature">
              <span>{icon}</span>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="auth-panel">
        <div className="auth-card">{children}</div>
      </div>

      <style>{`
        .auth-shell {
          display: flex;
          min-height: 100vh;
        }

        .auth-brand {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 4rem;
          background: linear-gradient(135deg, #0d1b3e 0%, #0a0f1e 50%, #0d2a1e 100%);
          position: relative;
          overflow: hidden;
        }

        .auth-brand::before {
          content: '';
          position: absolute;
          top: -20%;
          right: -10%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(56, 189, 248, 0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .auth-brand::after {
          content: '';
          position: absolute;
          bottom: -10%;
          left: 20%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(52, 211, 153, 0.06) 0%, transparent 70%);
          pointer-events: none;
        }

        .auth-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          margin-bottom: 1.5rem;
        }

        .auth-logo-icon {
          font-size: 2rem;
          filter: drop-shadow(0 0 12px rgba(56, 189, 248, 0.6));
        }

        .auth-logo-text {
          font-family: 'Syne', sans-serif;
          font-size: 1.75rem;
          font-weight: 800;
          color: #f8fafc;
          letter-spacing: -0.03em;
        }

        .auth-tagline {
          font-size: 1.05rem;
          color: #94a3b8;
          font-weight: 300;
          margin-bottom: 3rem;
          line-height: 1.6;
          max-width: 340px;
        }

        .auth-weather-strips {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 3rem;
        }

        .auth-strip {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0.75rem 1rem;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          animation: stripFadeIn 0.5s ease forwards;
          opacity: 0;
          transform: translateY(8px);
        }

        @keyframes stripFadeIn {
          to { opacity: 1; transform: translateY(0); }
        }

        .auth-strip-day {
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #64748b;
          font-weight: 500;
        }

        .auth-strip-temp {
          font-family: 'Syne', sans-serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: #38bdf8;
          margin-top: 0.25rem;
        }

        .auth-features {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .auth-feature {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.9rem;
          color: #94a3b8;
        }

        .auth-panel {
          width: 480px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: #070b16;
          border-left: 1px solid rgba(255,255,255,0.05);
        }

        .auth-card {
          width: 100%;
          max-width: 400px;
        }

        @media (max-width: 768px) {
          .auth-shell { flex-direction: column; }
          .auth-brand { padding: 2rem; min-height: auto; }
          .auth-weather-strips { display: none; }
          .auth-features { display: none; }
          .auth-panel { width: 100%; padding: 2rem 1.5rem; border-left: none; border-top: 1px solid rgba(255,255,255,0.05); }
        }
      `}</style>
    </div>
  )
}
