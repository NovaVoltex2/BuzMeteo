import Link from "next/link"

export const metadata = {
  title: "Buzmeteo — Turn Weather Into Business Intelligence",
  description:
    "Buzmeteo helps restaurants, cafés, and retail stores make smarter operational decisions based on weather forecasts. Staffing, inventory, and sales — all weather-aware.",
}

const BUSINESS_TYPES = [
  { icon: "🍽️", label: "Restaurants" },
  { icon: "☕", label: "Cafés" },
  { icon: "🛍️", label: "Retail" },
  { icon: "🎪", label: "Event Venues" },
  { icon: "🚚", label: "Delivery" },
]

const FEATURES = [
  {
    tag: "Demand Forecast",
    icon: "📈",
    title: "Know when customers are coming",
    body:
      "Buzmeteo correlates your historical foot traffic with weather patterns, so you know exactly when a heatwave means a lunch rush — or when rain keeps them home.",
    accent: "#f59e0b",
  },
  {
    tag: "Smart Staffing",
    icon: "👥",
    title: "Staff the right number of people",
    body:
      "Stop overstaffing sunny Sundays and scrambling during unexpected cold snaps. Get shift recommendations 7 days in advance, driven by the forecast.",
    accent: "#38bdf8",
  },
  {
    tag: "Inventory Intelligence",
    icon: "📦",
    title: "Order what will actually sell",
    body:
      "Cold weather drives hot drinks. Sunshine sells salads. Buzmeteo maps your product mix to the forecast so you reduce waste and maximize margins.",
    accent: "#34d399",
  },
  {
    tag: "Daily Playbook",
    icon: "📋",
    title: "One actionable brief, every morning",
    body:
      "Each day starts with a crisp summary: what the weather means for your business today, what to prep, what to flag, and what to expect.",
    accent: "#c084fc",
  },
]

const STATS = [
  { value: "23%", label: "Average reduction in food waste" },
  { value: "18%", label: "Improvement in staff utilisation" },
  { value: "7 days", label: "Forecast planning horizon" },
  { value: "< 2 min", label: "Daily briefing read time" },
]

const TESTIMONIALS = [
  {
    quote:
      "Before Buzmeteo, I was guessing staff rosters every week. Now I schedule based on the 7-day forecast and our waste is down by a fifth.",
    name: "Miriam Osei",
    role: "Owner, The Patio Kitchen",
    avatar: "M",
    color: "#f59e0b",
  },
  {
    quote:
      "The daily briefing is the first thing I read. It tells me whether to push hot drinks promotions or prep for a quiet afternoon — that's pure gold.",
    name: "Tomás Vega",
    role: "Manager, Café Delgado",
    avatar: "T",
    color: "#38bdf8",
  },
  {
    quote:
      "We run three retail locations. Inventory ordering used to be gut feel. Now it's data. Buzmeteo paid for itself inside the first month.",
    name: "Priya Nair",
    role: "Director, Nair Home & Living",
    avatar: "P",
    color: "#34d399",
  },
]

export default function LandingPage() {
  return (
    <div className="page">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg-grid" aria-hidden />
        <div className="hero-glow hero-glow-1" aria-hidden />
        <div className="hero-glow hero-glow-2" aria-hidden />

        <div className="hero-inner">
          <div className="hero-badge">
            <span className="badge-dot" />
            Weather intelligence for local business
          </div>

          <h1 className="hero-headline">
            The forecast tells you
            <br />
            <em className="hero-highlight">what your day will cost</em>
          </h1>

          <p className="hero-sub">
            Buzmeteo turns weather data into staffing decisions, inventory orders,
            and daily operational briefs — built for restaurants, cafés, and retail.
          </p>

          <div className="hero-actions">
            <Link href="/register" className="btn-primary">Start free — no credit card</Link>
            <Link href="/pricing" className="btn-ghost">See pricing →</Link>
          </div>

          <div className="hero-business-types">
            {BUSINESS_TYPES.map(({ icon, label }) => (
              <span key={label} className="biz-chip">
                {icon} {label}
              </span>
            ))}
          </div>
        </div>

        {/* Animated weather card */}
        <div className="hero-card-wrap">
          <div className="hero-card">
            <div className="hcard-header">
              <div>
                <div className="hcard-location">📍 Your Location</div>
                <div className="hcard-date">Today · Mon 6 Jun</div>
              </div>
              <div className="hcard-temp">24°</div>
            </div>

            <div className="hcard-divider" />

            <div className="hcard-insight">
              <span className="hcard-insight-icon">📈</span>
              <div>
                <div className="hcard-insight-label">Business Impact</div>
                <div className="hcard-insight-value">+34% foot traffic expected</div>
              </div>
            </div>

            <div className="hcard-tags">
              <span className="hcard-tag hcard-tag-green">↑ Staff by 2</span>
              <span className="hcard-tag hcard-tag-amber">Stock cold drinks</span>
              <span className="hcard-tag hcard-tag-sky">Open patio</span>
            </div>

            <div className="hcard-week">
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                <div key={i} className="hcard-day" style={{ animationDelay: `${i * 0.08}s` }}>
                  <span className="hcard-day-label">{d}</span>
                  <span className="hcard-day-icon">
                    {["☀️","⛅","🌧️","🌤️","☀️","☀️","⛅"][i]}
                  </span>
                  <span className="hcard-day-temp">{[24,21,17,22,25,26,23][i]}°</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="stats-bar">
        <div className="stats-inner">
          {STATS.map(({ value, label }) => (
            <div key={label} className="stat-item">
              <span className="stat-value">{value}</span>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="features">
        <div className="section-inner">
          <div className="section-header">
            <p className="section-eyebrow">How it works</p>
            <h2 className="section-title">Weather as a business layer</h2>
            <p className="section-sub">
              Every operational decision your business makes is weather-sensitive.
              Buzmeteo makes that connection explicit, automated, and actionable.
            </p>
          </div>

          <div className="features-grid">
            {FEATURES.map(({ tag, icon, title, body, accent }) => (
              <div key={tag} className="feature-card" style={{ "--accent": accent } as React.CSSProperties}>
                <div className="feature-card-top">
                  <span className="feature-tag">{tag}</span>
                  <span className="feature-icon">{icon}</span>
                </div>
                <h3 className="feature-title">{title}</h3>
                <p className="feature-body">{body}</p>
                <div className="feature-accent-bar" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="testimonials">
        <div className="section-inner">
          <div className="section-header">
            <p className="section-eyebrow">From real businesses</p>
            <h2 className="section-title">What operators say</h2>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map(({ quote, name, role, avatar, color }) => (
              <div key={name} className="testimonial-card">
                <div className="quote-mark" style={{ color }}>"</div>
                <p className="quote-body">{quote}</p>
                <div className="quote-author">
                  <div className="quote-avatar" style={{ background: `${color}22`, color }}>
                    {avatar}
                  </div>
                  <div>
                    <div className="quote-name">{name}</div>
                    <div className="quote-role">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="cta-glow" aria-hidden />
        <div className="section-inner cta-inner">
          <h2 className="cta-title">Your forecast is ready.</h2>
          <p className="cta-sub">
            Join hundreds of local businesses making weather-smart decisions every day.
            Set up takes under 5 minutes.
          </p>
          <div className="cta-actions">
            <Link href="/register" className="btn-primary btn-primary-lg">
              Create your free account
            </Link>
            <Link href="/pricing" className="btn-ghost">
              Compare plans →
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@400;500;700;800;900&family=Instrument+Sans:wght@300;400;500&display=swap');

        :root {
          --bg: #080c18;
          --bg-2: #0d1124;
          --surface: rgba(255,255,255,0.04);
          --surface-2: rgba(255,255,255,0.07);
          --border: rgba(255,255,255,0.07);
          --amber: #f59e0b;
          --amber-light: #fbbf24;
          --sky: #38bdf8;
          --green: #34d399;
          --text: #f1f5f9;
          --text-muted: #64748b;
          --text-sub: #94a3b8;
          --font-display: 'Cabinet Grotesk', sans-serif;
          --font-body: 'Instrument Sans', sans-serif;
        }

        .page {
          font-family: var(--font-body);
          background: var(--bg);
          color: var(--text);
          overflow-x: hidden;
        }

        /* ── HERO ── */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          gap: 4rem;
          padding: 8rem 2rem 6rem;
          max-width: 1200px;
          margin: 0 auto;
          overflow: hidden;
        }

        .hero-bg-grid {
          position: fixed;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
          z-index: 0;
        }

        .hero-glow {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
          filter: blur(80px);
        }

        .hero-glow-1 {
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%);
          top: -10%;
          left: -5%;
        }

        .hero-glow-2 {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%);
          bottom: 10%;
          right: 10%;
        }

        .hero-inner {
          flex: 1;
          position: relative;
          z-index: 1;
          animation: heroFadeUp 0.8s ease both;
        }

        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.375rem 0.875rem;
          background: rgba(245,158,11,0.1);
          border: 1px solid rgba(245,158,11,0.25);
          border-radius: 999px;
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--amber);
          letter-spacing: 0.02em;
          margin-bottom: 2rem;
        }

        .badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--amber);
          animation: pulse 2s ease infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        .hero-headline {
          font-family: var(--font-display);
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 900;
          line-height: 1.1;
          letter-spacing: -0.04em;
          color: var(--text);
          margin-bottom: 1.5rem;
        }

        .hero-highlight {
          font-style: normal;
          color: var(--amber);
          position: relative;
        }

        .hero-sub {
          font-size: 1.1rem;
          color: var(--text-sub);
          line-height: 1.7;
          font-weight: 300;
          max-width: 500px;
          margin-bottom: 2.5rem;
        }

        .hero-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 2.5rem;
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          padding: 0.875rem 1.75rem;
          background: var(--amber);
          color: #0a0a0a;
          font-family: var(--font-display);
          font-size: 0.95rem;
          font-weight: 800;
          text-decoration: none;
          border-radius: 10px;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 0 0 0 rgba(245,158,11,0);
        }

        .btn-primary:hover {
          background: var(--amber-light);
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(245,158,11,0.25);
        }

        .btn-primary-lg { padding: 1rem 2.25rem; font-size: 1rem; }

        .btn-ghost {
          display: inline-flex;
          align-items: center;
          padding: 0.875rem 1.25rem;
          color: var(--text-sub);
          font-size: 0.95rem;
          font-weight: 400;
          text-decoration: none;
          border-radius: 10px;
          transition: color 0.2s;
        }
        .btn-ghost:hover { color: var(--text); }

        .hero-business-types {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .biz-chip {
          padding: 0.375rem 0.75rem;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 999px;
          font-size: 0.8rem;
          color: var(--text-sub);
        }

        /* Hero card */
        .hero-card-wrap {
          flex: 0 0 380px;
          position: relative;
          z-index: 1;
          animation: heroCardIn 1s ease 0.2s both;
        }

        @keyframes heroCardIn {
          from { opacity: 0; transform: translateX(32px) rotateY(8deg); }
          to { opacity: 1; transform: translateX(0) rotateY(0); }
        }

        .hero-card {
          background: var(--bg-2);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 1.75rem;
          box-shadow: 0 32px 80px rgba(0,0,0,0.5);
        }

        .hcard-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.25rem;
        }

        .hcard-location { font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.25rem; }

        .hcard-date {
          font-family: var(--font-display);
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text);
        }

        .hcard-temp {
          font-family: var(--font-display);
          font-size: 3rem;
          font-weight: 900;
          color: var(--amber);
          letter-spacing: -0.05em;
          line-height: 1;
        }

        .hcard-divider {
          height: 1px;
          background: var(--border);
          margin-bottom: 1.25rem;
        }

        .hcard-insight {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
          padding: 0.875rem;
          background: rgba(245,158,11,0.06);
          border: 1px solid rgba(245,158,11,0.15);
          border-radius: 12px;
        }

        .hcard-insight-icon { font-size: 1.4rem; }

        .hcard-insight-label { font-size: 0.7rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.08em; }

        .hcard-insight-value {
          font-family: var(--font-display);
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--amber);
        }

        .hcard-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-bottom: 1.25rem;
        }

        .hcard-tag {
          padding: 0.3rem 0.7rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 500;
        }

        .hcard-tag-green { background: rgba(52,211,153,0.1); color: var(--green); border: 1px solid rgba(52,211,153,0.2); }
        .hcard-tag-amber { background: rgba(245,158,11,0.1); color: var(--amber); border: 1px solid rgba(245,158,11,0.2); }
        .hcard-tag-sky { background: rgba(56,189,248,0.1); color: var(--sky); border: 1px solid rgba(56,189,248,0.2); }

        .hcard-week {
          display: flex;
          justify-content: space-between;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
        }

        .hcard-day {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.3rem;
          opacity: 0;
          animation: dayFadeIn 0.4s ease forwards;
        }

        @keyframes dayFadeIn { to { opacity: 1; } }

        .hcard-day-label { font-size: 0.65rem; color: var(--text-muted); text-transform: uppercase; font-weight: 500; }
        .hcard-day-icon { font-size: 1rem; }
        .hcard-day-temp { font-family: var(--font-display); font-size: 0.8rem; font-weight: 700; color: var(--text-sub); }

        /* ── STATS ── */
        .stats-bar {
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          background: var(--bg-2);
        }

        .stats-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2.5rem 2rem;
          display: flex;
          justify-content: space-around;
          flex-wrap: wrap;
          gap: 2rem;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.4rem;
          text-align: center;
        }

        .stat-value {
          font-family: var(--font-display);
          font-size: 2.25rem;
          font-weight: 900;
          color: var(--amber);
          letter-spacing: -0.04em;
          line-height: 1;
        }

        .stat-label {
          font-size: 0.825rem;
          color: var(--text-muted);
          max-width: 160px;
          text-align: center;
          line-height: 1.4;
        }

        /* ── SHARED SECTION ── */
        .section-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 6rem 2rem;
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-eyebrow {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--amber);
          margin-bottom: 1rem;
        }

        .section-title {
          font-family: var(--font-display);
          font-size: clamp(1.75rem, 4vw, 3rem);
          font-weight: 900;
          letter-spacing: -0.04em;
          color: var(--text);
          margin-bottom: 1rem;
          line-height: 1.1;
        }

        .section-sub {
          font-size: 1rem;
          color: var(--text-sub);
          line-height: 1.7;
          font-weight: 300;
          max-width: 540px;
          margin: 0 auto;
        }

        /* ── FEATURES ── */
        .features { background: var(--bg); }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .feature-card {
          position: relative;
          padding: 2rem;
          background: var(--bg-2);
          border: 1px solid var(--border);
          border-radius: 16px;
          overflow: hidden;
          transition: border-color 0.25s, transform 0.2s;
        }

        .feature-card:hover {
          border-color: var(--accent, var(--amber));
          transform: translateY(-2px);
        }

        .feature-accent-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--accent, var(--amber));
          opacity: 0;
          transition: opacity 0.25s;
        }

        .feature-card:hover .feature-accent-bar { opacity: 1; }

        .feature-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.25rem;
        }

        .feature-tag {
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--accent, var(--amber));
          opacity: 0.85;
        }

        .feature-icon { font-size: 1.75rem; }

        .feature-title {
          font-family: var(--font-display);
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--text);
          letter-spacing: -0.025em;
          margin-bottom: 0.75rem;
          line-height: 1.3;
        }

        .feature-body {
          font-size: 0.9rem;
          color: var(--text-sub);
          line-height: 1.7;
          font-weight: 300;
        }

        /* ── TESTIMONIALS ── */
        .testimonials { background: var(--bg-2); border-top: 1px solid var(--border); }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .testimonial-card {
          padding: 2rem;
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 16px;
        }

        .quote-mark {
          font-family: var(--font-display);
          font-size: 4rem;
          font-weight: 900;
          line-height: 1;
          margin-bottom: 0.5rem;
          opacity: 0.6;
        }

        .quote-body {
          font-size: 0.9rem;
          color: var(--text-sub);
          line-height: 1.7;
          font-weight: 300;
          margin-bottom: 1.5rem;
        }

        .quote-author { display: flex; align-items: center; gap: 0.75rem; }

        .quote-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 0.9rem;
          flex-shrink: 0;
        }

        .quote-name {
          font-family: var(--font-display);
          font-size: 0.875rem;
          font-weight: 700;
          color: var(--text);
        }

        .quote-role { font-size: 0.775rem; color: var(--text-muted); }

        /* ── CTA ── */
        .cta-section {
          position: relative;
          overflow: hidden;
          border-top: 1px solid var(--border);
          text-align: center;
        }

        .cta-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 600px;
          height: 400px;
          background: radial-gradient(ellipse, rgba(245,158,11,0.1) 0%, transparent 70%);
          pointer-events: none;
        }

        .cta-inner { position: relative; z-index: 1; }

        .cta-title {
          font-family: var(--font-display);
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 900;
          letter-spacing: -0.04em;
          color: var(--text);
          margin-bottom: 1rem;
          line-height: 1.1;
        }

        .cta-sub {
          font-size: 1rem;
          color: var(--text-sub);
          line-height: 1.7;
          font-weight: 300;
          max-width: 480px;
          margin: 0 auto 2.5rem;
        }

        .cta-actions { display: flex; justify-content: center; align-items: center; gap: 1rem; flex-wrap: wrap; }

        @media (max-width: 900px) {
          .hero { flex-direction: column; padding-top: 6rem; }
          .hero-card-wrap { flex: none; width: 100%; max-width: 400px; }
          .features-grid { grid-template-columns: 1fr; }
          .testimonials-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}
