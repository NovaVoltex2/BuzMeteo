import Link from "next/link"

export const metadata = {
  title: "Pricing — Buzmeteo",
  description:
    "Simple, transparent pricing for local businesses. Start free, upgrade when you grow.",
}

const PLANS = [
  {
    name: "Starter",
    price: 0,
    period: "forever",
    tagline: "Perfect for trying Buzmeteo",
    accent: "#64748b",
    cta: "Get started free",
    ctaHref: "/register",
    featured: false,
    features: [
      "3-day weather forecast",
      "Basic business impact summary",
      "1 business location",
      "Email briefing (weekly)",
      "Community support",
    ],
    missing: [
      "7-day forecast",
      "Staffing recommendations",
      "Inventory insights",
      "Daily briefing",
      "Priority support",
    ],
  },
  {
    name: "Growth",
    price: 29,
    period: "month",
    tagline: "For businesses ready to act on data",
    accent: "#f59e0b",
    cta: "Start 14-day free trial",
    ctaHref: "/register?plan=growth",
    featured: true,
    features: [
      "7-day weather forecast",
      "Full business impact analysis",
      "1 business location",
      "Daily operational briefing",
      "Staffing recommendations",
      "Inventory demand signals",
      "Email + dashboard alerts",
      "Email support (24h response)",
    ],
    missing: [
      "Multi-location",
      "API access",
      "Dedicated support",
    ],
  },
  {
    name: "Pro",
    price: 79,
    period: "month",
    tagline: "For multi-location operators",
    accent: "#38bdf8",
    cta: "Start 14-day free trial",
    ctaHref: "/register?plan=pro",
    featured: false,
    features: [
      "Everything in Growth",
      "Up to 5 business locations",
      "Cross-location analytics",
      "API access",
      "Custom alert thresholds",
      "Priority email support",
      "Onboarding call",
      "Monthly strategy review",
    ],
    missing: [],
  },
]

const FAQS = [
  {
    q: "Is the free plan actually free forever?",
    a: "Yes. The Starter plan has no time limit. You can use the 3-day forecast and weekly email summary indefinitely. We only ask you to upgrade when you need more features.",
  },
  {
    q: "What happens after my 14-day trial?",
    a: "Your account automatically moves to the Starter (free) plan. You won't be charged unless you explicitly add a payment method and confirm an upgrade.",
  },
  {
    q: "Can I change plans later?",
    a: "Absolutely. You can upgrade or downgrade at any time from your account settings. Upgrades take effect immediately; downgrades at the end of your billing cycle.",
  },
  {
    q: "What's a 'business location'?",
    a: "Each physical address where you operate is one location. A single café is one location. If you run three shops, you'd need the Pro plan to manage all three under one account.",
  },
  {
    q: "Which weather data source do you use?",
    a: "We use the WeatherAI API, which provides hyper-local hourly forecasts with up to 7 days of reliable data. We continuously monitor forecast accuracy and will expand providers as we grow.",
  },
  {
    q: "Is my business data private?",
    a: "Yes. Your business profile, location data, and usage patterns are never sold or shared with third parties. All data is encrypted at rest and in transit.",
  },
]

export default function PricingPage() {
  return (
    <div className="page">

      {/* ── HEADER ── */}
      <section className="pricing-header">
        <div className="header-glow" aria-hidden />
        <div className="header-inner">
          <p className="section-eyebrow">Pricing</p>
          <h1 className="page-title">
            Simple pricing,
            <br />
            <span className="title-accent">serious returns</span>
          </h1>
          <p className="page-sub">
            Start free. Upgrade when the forecast pays off.
            No annual lock-ins, no hidden fees.
          </p>
          <div className="billing-toggle">
            <span className="billing-active">Monthly</span>
            <span className="billing-coming">Annual (coming soon — save 20%)</span>
          </div>
        </div>
      </section>

      {/* ── PLANS ── */}
      <section className="plans-section">
        <div className="plans-inner">
          <div className="plans-grid">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`plan-card ${plan.featured ? "plan-card-featured" : ""}`}
                style={{ "--accent": plan.accent } as React.CSSProperties}
              >
                {plan.featured && (
                  <div className="plan-badge">Most popular</div>
                )}

                <div className="plan-header">
                  <h2 className="plan-name">{plan.name}</h2>
                  <p className="plan-tagline">{plan.tagline}</p>
                </div>

                <div className="plan-price-wrap">
                  {plan.price === 0 ? (
                    <div className="plan-price-free">Free</div>
                  ) : (
                    <div className="plan-price">
                      <span className="price-currency">$</span>
                      <span className="price-amount">{plan.price}</span>
                      <span className="price-period">/{plan.period}</span>
                    </div>
                  )}
                  {plan.period === "forever" && (
                    <span className="plan-price-note">No credit card needed</span>
                  )}
                </div>

                <Link
                  href={plan.ctaHref}
                  className={`plan-cta ${plan.featured ? "plan-cta-featured" : ""}`}
                >
                  {plan.cta}
                </Link>

                <div className="plan-divider" />

                <ul className="plan-features">
                  {plan.features.map((f) => (
                    <li key={f} className="plan-feature plan-feature-yes">
                      <span className="feature-check">✓</span>
                      {f}
                    </li>
                  ))}
                  {plan.missing.map((f) => (
                    <li key={f} className="plan-feature plan-feature-no">
                      <span className="feature-cross">—</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="plans-note">
            All plans include SSL encryption, GDPR-compliant data handling, and 99.9% uptime SLA.
          </p>
        </div>
      </section>

      {/* ── COMPARISON TABLE ── */}
      <section className="comparison">
        <div className="comparison-inner">
          <h2 className="comp-title">Feature comparison</h2>

          <div className="comp-table-wrap">
            <table className="comp-table">
              <thead>
                <tr>
                  <th className="comp-th comp-th-feature">Feature</th>
                  <th className="comp-th">Starter</th>
                  <th className="comp-th comp-th-featured">Growth</th>
                  <th className="comp-th">Pro</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Forecast horizon", "3 days", "7 days", "7 days"],
                  ["Business locations", "1", "1", "Up to 5"],
                  ["Business impact analysis", "Basic", "Full", "Full + cross-location"],
                  ["Daily briefing", "—", "✓", "✓"],
                  ["Staffing recommendations", "—", "✓", "✓"],
                  ["Inventory demand signals", "—", "✓", "✓"],
                  ["Custom alert thresholds", "—", "—", "✓"],
                  ["API access", "—", "—", "✓"],
                  ["Support", "Community", "Email 24h", "Priority + onboarding"],
                ].map(([feature, ...cols]) => (
                  <tr key={feature} className="comp-row">
                    <td className="comp-td comp-td-feature">{feature}</td>
                    {cols.map((val, i) => (
                      <td key={i} className={`comp-td ${i === 1 ? "comp-td-featured" : ""}`}>
                        {val === "✓" ? (
                          <span className="comp-yes">✓</span>
                        ) : val === "—" ? (
                          <span className="comp-no">—</span>
                        ) : (
                          val
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="faq-section">
        <div className="faq-inner">
          <div className="section-header">
            <p className="section-eyebrow">FAQ</p>
            <h2 className="comp-title">Common questions</h2>
          </div>

          <div className="faq-grid">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="faq-item">
                <h3 className="faq-q">{q}</h3>
                <p className="faq-a">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="bottom-cta">
        <div className="bottom-cta-glow" aria-hidden />
        <div className="bottom-cta-inner">
          <h2 className="cta-title">Ready to start?</h2>
          <p className="cta-sub">No credit card. Set up in under 5 minutes.</p>
          <Link href="/register" className="btn-primary">Create free account →</Link>
        </div>
      </section>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@400;500;700;800;900&family=Instrument+Sans:wght@300;400;500&display=swap');

        :root {
          --bg: #080c18;
          --bg-2: #0d1124;
          --surface: rgba(255,255,255,0.04);
          --border: rgba(255,255,255,0.07);
          --amber: #f59e0b;
          --amber-light: #fbbf24;
          --sky: #38bdf8;
          --text: #f1f5f9;
          --text-muted: #64748b;
          --text-sub: #94a3b8;
          --font-display: 'Cabinet Grotesk', sans-serif;
          --font-body: 'Instrument Sans', sans-serif;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .page {
          font-family: var(--font-body);
          background: var(--bg);
          color: var(--text);
        }

        /* ── HEADER ── */
        .pricing-header {
          position: relative;
          text-align: center;
          padding: 8rem 2rem 6rem;
          overflow: hidden;
        }

        .header-glow {
          position: absolute;
          top: 0; left: 50%;
          transform: translateX(-50%);
          width: 600px; height: 400px;
          background: radial-gradient(ellipse, rgba(245,158,11,0.1) 0%, transparent 70%);
          pointer-events: none;
        }

        .header-inner { position: relative; z-index: 1; }

        .section-eyebrow {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--amber);
          margin-bottom: 1rem;
        }

        .page-title {
          font-family: var(--font-display);
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 900;
          letter-spacing: -0.04em;
          color: var(--text);
          line-height: 1.1;
          margin-bottom: 1.25rem;
        }

        .title-accent { color: var(--amber); }

        .page-sub {
          font-size: 1rem;
          color: var(--text-sub);
          line-height: 1.7;
          font-weight: 300;
          max-width: 440px;
          margin: 0 auto 2rem;
        }

        .billing-toggle {
          display: inline-flex;
          align-items: center;
          gap: 1rem;
          padding: 0.5rem 1rem;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 999px;
          font-size: 0.825rem;
        }

        .billing-active {
          color: var(--text);
          font-weight: 600;
          padding: 0.25rem 0.75rem;
          background: rgba(245,158,11,0.12);
          border-radius: 999px;
          color: var(--amber);
        }

        .billing-coming { color: var(--text-muted); }

        /* ── PLANS ── */
        .plans-section { padding: 0 2rem 6rem; }

        .plans-inner { max-width: 1100px; margin: 0 auto; }

        .plans-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
          align-items: start;
          margin-bottom: 2rem;
        }

        .plan-card {
          position: relative;
          padding: 2rem;
          background: var(--bg-2);
          border: 1px solid var(--border);
          border-radius: 20px;
          transition: border-color 0.25s;
        }

        .plan-card:hover { border-color: var(--accent); }

        .plan-card-featured {
          border-color: var(--amber);
          background: linear-gradient(160deg, rgba(245,158,11,0.06) 0%, var(--bg-2) 60%);
          transform: scale(1.02);
        }

        .plan-badge {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          padding: 0.3rem 1rem;
          background: var(--amber);
          color: #0a0a0a;
          font-family: var(--font-display);
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.05em;
          border-radius: 999px;
          white-space: nowrap;
        }

        .plan-header { margin-bottom: 1.5rem; }

        .plan-name {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 900;
          color: var(--text);
          letter-spacing: -0.03em;
          margin-bottom: 0.375rem;
        }

        .plan-tagline { font-size: 0.825rem; color: var(--text-muted); line-height: 1.5; }

        .plan-price-wrap { margin-bottom: 1.5rem; }

        .plan-price-free {
          font-family: var(--font-display);
          font-size: 2.5rem;
          font-weight: 900;
          color: var(--text);
          letter-spacing: -0.05em;
          line-height: 1;
          margin-bottom: 0.25rem;
        }

        .plan-price {
          display: flex;
          align-items: baseline;
          gap: 0.15rem;
          line-height: 1;
          margin-bottom: 0.25rem;
        }

        .price-currency { font-family: var(--font-display); font-size: 1.25rem; font-weight: 700; color: var(--text-sub); }
        .price-amount { font-family: var(--font-display); font-size: 3rem; font-weight: 900; color: var(--text); letter-spacing: -0.05em; }
        .price-period { font-size: 0.875rem; color: var(--text-muted); margin-left: 0.15rem; }
        .plan-price-note { font-size: 0.75rem; color: var(--text-muted); }

        .plan-cta {
          display: block;
          text-align: center;
          padding: 0.75rem;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text-sub);
          text-decoration: none;
          font-family: var(--font-display);
          font-size: 0.875rem;
          font-weight: 700;
          transition: background 0.2s, color 0.2s, border-color 0.2s;
          margin-bottom: 1.5rem;
        }

        .plan-cta:hover { background: rgba(255,255,255,0.1); color: var(--text); }

        .plan-cta-featured {
          background: var(--amber);
          border-color: var(--amber);
          color: #0a0a0a;
        }
        .plan-cta-featured:hover { background: var(--amber-light); border-color: var(--amber-light); color: #0a0a0a; }

        .plan-divider {
          height: 1px;
          background: var(--border);
          margin-bottom: 1.5rem;
        }

        .plan-features { list-style: none; display: flex; flex-direction: column; gap: 0.7rem; }

        .plan-feature {
          display: flex;
          align-items: center;
          gap: 0.625rem;
          font-size: 0.875rem;
          line-height: 1.4;
        }

        .plan-feature-yes { color: var(--text-sub); }
        .plan-feature-no { color: var(--text-muted); text-decoration: line-through; opacity: 0.5; }

        .feature-check {
          font-size: 0.75rem;
          color: var(--accent, var(--amber));
          flex-shrink: 0;
          font-weight: 700;
        }

        .feature-cross { font-size: 0.75rem; color: var(--text-muted); flex-shrink: 0; }

        .plans-note {
          text-align: center;
          font-size: 0.8rem;
          color: var(--text-muted);
          line-height: 1.6;
        }

        /* ── COMPARISON ── */
        .comparison {
          background: var(--bg-2);
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 5rem 2rem;
        }

        .comparison-inner { max-width: 1000px; margin: 0 auto; }

        .comp-title {
          font-family: var(--font-display);
          font-size: 1.75rem;
          font-weight: 900;
          letter-spacing: -0.03em;
          color: var(--text);
          margin-bottom: 2.5rem;
          text-align: center;
        }

        .comp-table-wrap { overflow-x: auto; }

        .comp-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.875rem;
        }

        .comp-th {
          padding: 0.875rem 1rem;
          text-align: center;
          font-family: var(--font-display);
          font-size: 0.875rem;
          font-weight: 800;
          color: var(--text-sub);
          border-bottom: 1px solid var(--border);
          white-space: nowrap;
        }

        .comp-th-feature { text-align: left; color: var(--text-muted); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.08em; }
        .comp-th-featured { color: var(--amber); }

        .comp-row:hover { background: rgba(255,255,255,0.02); }

        .comp-td {
          padding: 0.875rem 1rem;
          text-align: center;
          color: var(--text-sub);
          border-bottom: 1px solid var(--border);
          line-height: 1.4;
        }

        .comp-td-feature { text-align: left; color: var(--text); font-weight: 400; }
        .comp-td-featured { color: var(--text); }

        .comp-yes { color: var(--amber); font-weight: 700; }
        .comp-no { color: var(--text-muted); }

        /* ── FAQ ── */
        .faq-section { padding: 5rem 2rem; }
        .faq-inner { max-width: 900px; margin: 0 auto; }

        .section-header { text-align: center; margin-bottom: 3rem; }

        .faq-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .faq-item {
          padding: 1.75rem;
          background: var(--bg-2);
          border: 1px solid var(--border);
          border-radius: 14px;
        }

        .faq-q {
          font-family: var(--font-display);
          font-size: 0.975rem;
          font-weight: 800;
          color: var(--text);
          letter-spacing: -0.02em;
          margin-bottom: 0.75rem;
          line-height: 1.4;
        }

        .faq-a {
          font-size: 0.875rem;
          color: var(--text-sub);
          line-height: 1.7;
          font-weight: 300;
        }

        /* ── BOTTOM CTA ── */
        .bottom-cta {
          position: relative;
          text-align: center;
          padding: 6rem 2rem;
          border-top: 1px solid var(--border);
          overflow: hidden;
        }

        .bottom-cta-glow {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 500px; height: 300px;
          background: radial-gradient(ellipse, rgba(245,158,11,0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .bottom-cta-inner { position: relative; z-index: 1; }

        .cta-title {
          font-family: var(--font-display);
          font-size: clamp(1.75rem, 4vw, 3rem);
          font-weight: 900;
          letter-spacing: -0.04em;
          color: var(--text);
          margin-bottom: 0.75rem;
        }

        .cta-sub {
          font-size: 0.95rem;
          color: var(--text-sub);
          font-weight: 300;
          margin-bottom: 2rem;
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          padding: 0.875rem 2rem;
          background: var(--amber);
          color: #0a0a0a;
          font-family: var(--font-display);
          font-size: 0.95rem;
          font-weight: 800;
          text-decoration: none;
          border-radius: 10px;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
        }

        .btn-primary:hover {
          background: var(--amber-light);
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(245,158,11,0.25);
        }

        @media (max-width: 900px) {
          .plans-grid { grid-template-columns: 1fr; }
          .plan-card-featured { transform: none; }
          .faq-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}
