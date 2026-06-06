"use client"

import { useState } from "react"
import "@/styles/marketing.css"

export default function ContactPage() {
  const [pending, setPending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setPending(true)
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500))
    setPending(false)
    setSent(true)
  }

  return (
    <div className="contact-container">
      <div className="contact-grid">
        <div className="contact-info">
          <h1 className="contact-title">Let&apos;s talk about <span className="text-gradient-contact">your growth</span>.</h1>
          <p className="contact-subtitle">
            Have questions about how Buzmeteo can help your specific business? 
            Our team is here to help you navigate the weather.
          </p>

          <div className="info-items">
            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <h4 className="info-label">Office</h4>
                <p className="info-value">123 Meteor Way, Sky City</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">📧</span>
              <div>
                <h4 className="info-label">Email</h4>
                <p className="info-value">hello@buzmeteo.ai</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">💬</span>
              <div>
                <h4 className="info-label">Support</h4>
                <p className="info-value">Available 24/7 via dashboard</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          {sent ? (
            <div className="success-message animate-in">
              <div className="success-icon">✨</div>
              <h2 className="success-title">Message Sent!</h2>
              <p className="success-text">
                Thank you for reaching out. A strategy expert will get back to you within 24 hours.
              </p>
              <button onClick={() => setSent(false)} className="reset-btn">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="input-group">
                  <label>First Name</label>
                  <input type="text" placeholder="John" required />
                </div>
                <div className="input-group">
                  <label>Last Name</label>
                  <input type="text" placeholder="Doe" required />
                </div>
              </div>
              <div className="input-group">
                <label>Email Address</label>
                <input type="email" placeholder="john@example.com" required />
              </div>
              <div className="input-group">
                <label>Business Type</label>
                <select required>
                  <option value="">Select a category</option>
                  <option value="restaurant">Restaurant / Cafe</option>
                  <option value="retail">Retail Store</option>
                  <option value="delivery">Delivery Service</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="input-group">
                <label>How can we help?</label>
                <textarea placeholder="Tell us about your business goals..." rows={4} required />
              </div>
              <button type="submit" disabled={pending} className="submit-btn">
                {pending ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
