import { useState } from "react";
import { motion } from "framer-motion";
import "./Contact.css";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

const services = [
  "Custom Software Development",
  "SaaS Development",
  "Website Development",
  "Mobile App Development",
  "CRM & Automation",
  "AI Automation",
  "Performance Marketing",
  "Branding & Creative",
];

const budgets = [
  "Under $1,000",
  "$1,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
];

const infoCards = [
  {
    icon: "✉️",
    label: "Email Us",
    value: "hello@veroxa.io",
    href: "mailto:hello@veroxa.io",
    sub: "We reply within 24 hours",
  },
  {
    icon: "📞",
    label: "Call Us",
    value: "+1 (800) VEROXA",
    href: "tel:+18008376920",
    sub: "Mon – Fri, 9am – 6pm",
  },
  {
    icon: "📍",
    label: "Location",
    value: "Remote & Worldwide",
    href: null,
    sub: "Serving 10+ countries",
  },
  {
    icon: "💬",
    label: "Live Chat",
    value: "Start a Conversation",
    href: "#contact",
    sub: "Available on website",
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    details: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "http://localhost:5000/api/contact",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      }
    );

    const data = await response.json();

    if (data.success) {
      setSubmitted(true);

      setForm({
        fullName: "",
        company: "",
        email: "",
        phone: "",
        service: "",
        budget: "",
        details: "",
      });
    }
  } catch (error) {
    console.log(error);
  }
};

  return (
    <section id="contact" className="contact-page">
      <div className="contact-container">

        {/* Heading */}
        <motion.div {...fadeUp(0)}>
          <p className="contact-eyebrow">Contact Us</p>
          <h2 className="contact-title">
            Let's Build Something
            <br />
            <span>Great Together</span>
          </h2>
          <p className="contact-subtitle">
            Whether you need software development, SaaS solutions, CRM automation,
            AI systems, or performance marketing — our team is ready to help you scale.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="contact-grid">

          {/* Left — Info Cards */}
          <motion.div {...fadeUp(0.1)} className="contact-info">
            {infoCards.map((card) => (
              <div key={card.label} className="contact-info-card">
                <span className="info-icon">{card.icon}</span>
                <span className="info-label">{card.label}</span>
                {card.href ? (
                  <a href={card.href} className="info-value">{card.value}</a>
                ) : (
                  <span className="info-value" style={{ cursor: "default" }}>{card.value}</span>
                )}
                <span className="info-sub">{card.sub}</span>
              </div>
            ))}

            {/* Response time */}
            <div className="response-badge">
              <span className="response-dot" />
              Average response time: under 24 hours
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div {...fadeUp(0.15)}>
            {submitted ? (
              <div className="contact-success">
                <span className="success-icon">✅</span>
                <h3 className="success-title">Message Received!</h3>
                <p className="success-text">
                  Thank you for reaching out. Our team will get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form className="contact-form-box" onSubmit={handleSubmit}>

                {/* Row 1 */}
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input
                      className="form-input"
                      name="fullName"
                      required
                      placeholder="John Smith"
                      value={form.fullName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Company Name</label>
                    <input
                      className="form-input"
                      name="company"
                      placeholder="Acme Inc."
                      value={form.company}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input
                      className="form-input"
                      name="email"
                      type="email"
                      required
                      placeholder="john@company.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      className="form-input"
                      name="phone"
                      placeholder="+1 234 567 8900"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Row 3 */}
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Service Required *</label>
                    <select
                      className="form-select"
                      name="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                    >
                      <option value="" disabled>Select a service</option>
                      {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Budget Range</label>
                    <select
                      className="form-select"
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                    >
                      <option value="" disabled>Select budget</option>
                      {budgets.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Project Details */}
                <div className="form-group">
                  <label className="form-label">Project Details *</label>
                  <textarea
                    className="form-textarea"
                    name="details"
                    required
                    placeholder="Tell us about your project, goals, and timeline..."
                    value={form.details}
                    onChange={handleChange}
                  />
                </div>

                {/* Buttons */}
                <div className="form-bottom">
                  <button type="submit" className="form-submit-btn">
                    Send Message →
                  </button>
                  <a href="mailto:hello@veroxa.io" className="form-email-btn">
                    hello@veroxa.io
                  </a>
                </div>

              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
