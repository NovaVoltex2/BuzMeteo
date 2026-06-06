import Link from "next/link"
import "@/styles/marketing.css"

export default function AboutPage() {
  return (
    <div className="about-container">
      <section className="hero-section">
        <div className="glow-top" />
        <h1 className="hero-title">
          Turning forecasts into <span className="text-gradient-about">business success</span>.
        </h1>
        <p className="hero-subtitle">
          Buzmeteo was built to bridge the gap between weather data and operational excellence. 
          We help local businesses anticipate consumer behavior and optimize daily decisions.
        </p>
      </section>

      <section className="mission-section">
        <div className="mission-grid">
          <div className="mission-content">
            <h2 className="section-label">Our Mission</h2>
            <h3 className="section-title">Empowering Local Commerce</h3>
            <p className="section-text">
              Every day, weather impacts millions of business decisions. From staffing levels to inventory orders, 
              the climate is the most significant external factor influencing retail and hospitality. 
              Our mission is to make high-precision weather intelligence accessible and actionable for every local business.
            </p>
          </div>
          <div className="mission-image-wrapper">
            <div className="image-placeholder animate-float" />
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number">25%</span>
            <span className="stat-label">Average Sales Increase</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">15h</span>
            <span className="stat-label">Weekly Time Saved</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">99%</span>
            <span className="stat-label">Forecast Accuracy</span>
          </div>
        </div>
      </section>

      <section className="values-section">
        <h2 className="values-title text-center">Core Values</h2>
        <div className="values-grid">
          {[
            { title: "Precision", desc: "Hyper-local data that reflects the reality on your street, not just your city." },
            { title: "Action", desc: "Data is useless without direction. We provide clear, actionable insights every morning." },
            { title: "Simplicity", desc: "Enterprise-grade intelligence delivered in a package that takes 30 seconds to read." }
          ].map((v, i) => (
            <div key={i} className="value-card">
              <h4 className="value-name">{v.title}</h4>
              <p className="value-desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="cta-section">
        <h2 className="cta-title">Ready to weather-proof your business?</h2>
        <Link href="/register" className="cta-button">Get Started Now</Link>
      </div>
    </div>
  )
}
