import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./CaseStudy.css";

const cases = [
  {
    id: 1,
    tag: "SaaS Development",
    title: "SaaS Growth Platform",
    client: "TechFlow Inc.",
    industry: "B2B SaaS",
    duration: "4 Months",
    year: "2024",
    shortDesc: "Custom SaaS platform developed for operational automation and customer management.",
    challenge: "TechFlow Inc. was managing their entire business through spreadsheets and disconnected tools. They needed a centralized SaaS platform to automate operations, manage customers, and track performance in real-time.",
    solution: "We designed and built a full multi-tenant SaaS platform with role-based access control, automated billing via Stripe, a real-time analytics dashboard, customer portal, and API integrations with their existing tools.",
    results: [
      { metric: "3x", label: "Faster Operations" },
      { metric: "60%", label: "Cost Reduction" },
      { metric: "100+", label: "Active Users" },
      { metric: "4 Months", label: "Time to Launch" },
    ],
    stack: ["React", "Next.js", "Node.js", "PostgreSQL", "Stripe", "AWS"],
  },
  {
    id: 2,
    tag: "CRM & Automation",
    title: "Lead Generation Automation",
    client: "ScaleUp Agency",
    industry: "Digital Agency",
    duration: "6 Weeks",
    year: "2024",
    shortDesc: "Automated CRM and marketing workflows increasing conversion efficiency by 240%.",
    challenge: "ScaleUp Agency was losing leads due to slow follow-ups and manual processes. Their sales team spent 70% of their time on repetitive tasks instead of closing deals.",
    solution: "We implemented a complete GoHighLevel CRM setup with automated lead nurturing sequences, SMS & email workflows, pipeline management, appointment booking, and AI-powered lead qualification.",
    results: [
      { metric: "+240%", label: "Conversion Rate" },
      { metric: "70%", label: "Less Manual Work" },
      { metric: "5x", label: "More Follow-ups" },
      { metric: "6 Weeks", label: "Implementation" },
    ],
    stack: ["GoHighLevel", "Zapier", "OpenAI", "Twilio", "HubSpot"],
  },
  {
    id: 3,
    tag: "Performance Marketing",
    title: "Performance Marketing Success",
    client: "GrowthBase eCommerce",
    industry: "eCommerce",
    duration: "3 Months",
    year: "2024",
    shortDesc: "Multi-channel advertising campaigns delivering 4.8x ROAS and $1M+ revenue.",
    challenge: "GrowthBase was spending $30K/month on ads with poor targeting and a 1.2x ROAS. Their campaigns lacked proper tracking, audience segmentation, and conversion optimization.",
    solution: "We rebuilt their entire ad strategy across Google, Meta, and LinkedIn. Set up GA4, conversion tracking, and Tag Manager. Launched retargeting campaigns, lookalike audiences, and A/B tested creatives weekly.",
    results: [
      { metric: "4.8x", label: "ROAS Achieved" },
      { metric: "$1M+", label: "Revenue Generated" },
      { metric: "-42%", label: "Cost Per Lead" },
      { metric: "3 Months", label: "Campaign Period" },
    ],
    stack: ["Google Ads", "Meta Ads", "GA4", "Tag Manager", "LinkedIn Ads"],
  },
];

const filters = ["All", "SaaS Development", "CRM & Automation", "Performance Marketing"];

function CaseModal({ c, onClose }) {
  if (!c) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="modal-overlay"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="modal-box"
        >
          <button className="modal-close" onClick={onClose}>✕</button>

          <span className="modal-tag">{c.tag}</span>
          <h3 className="modal-title">{c.title}</h3>
          <div className="modal-meta">
            <span>🏢 {c.client}</span>
            <span>🏷️ {c.industry}</span>
            <span>⏱️ {c.duration}</span>
            <span>📅 {c.year}</span>
          </div>

          <div className="modal-metrics">
            {c.results.map((r) => (
              <div key={r.label} className="modal-metric-box">
                <span className="modal-metric-value">{r.metric}</span>
                <span className="modal-metric-label">{r.label}</span>
              </div>
            ))}
          </div>

          <span className="modal-section-label">The Challenge</span>
          <p className="modal-section-text">{c.challenge}</p>

          <span className="modal-section-label">Our Solution</span>
          <p className="modal-section-text">{c.solution}</p>

          <span className="modal-section-label">Tech Stack Used</span>
          <div className="modal-stack">
            {c.stack.map((s) => (
              <span key={s} className="modal-stack-pill">{s}</span>
            ))}
          </div>

          <a href="#contact" onClick={onClose} className="modal-cta">
            Start a Similar Project →
          </a>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function CaseStudies() {
  const [selected, setSelected] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All" ? cases : cases.filter((c) => c.tag === activeFilter);

  return (
    <section id="cases" className="cases-section">
      <div className="cases-container">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="cases-eyebrow">Case Studies</p>
          <h2 className="cases-title-white">Real Results,</h2>
          <h2 className="cases-title-gray">Real Growth</h2>
          <p className="cases-subtitle">
            Here's how we've helped businesses transform their operations and accelerate growth.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="cases-filters"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`filter-btn ${activeFilter === f ? "active" : ""}`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Cards Grid */}
        <div className="cases-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((c, i) => (
              <motion.div
                key={c.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                onClick={() => setSelected(c)}
                className="case-card"
              >
                <div className="card-top-row">
                  <span className="card-tag">{c.tag}</span>
                  <span className="card-year">{c.year}</span>
                </div>

                <h3 className="card-title">{c.title}</h3>
                <p className="card-client">{c.client} · {c.industry}</p>
                <p className="card-desc">{c.shortDesc}</p>

                <div className="card-metrics">
                  {c.results.slice(0, 2).map((r) => (
                    <div key={r.label} className="metric-box">
                      <span className="metric-value">{r.metric}</span>
                      <span className="metric-label">{r.label}</span>
                    </div>
                  ))}
                </div>

                <div className="card-stack">
                  {c.stack.slice(0, 3).map((s) => (
                    <span key={s} className="stack-pill">{s}</span>
                  ))}
                  {c.stack.length > 3 && (
                    <span className="stack-pill">+{c.stack.length - 3}</span>
                  )}
                </div>

                <div className="card-footer">
                  <span className="card-footer-text">View Case Study</span>
                  <span className="card-arrow">→</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="cases-bottom-cta"
        >
          <p>Ready to become our next success story?</p>
          <a href="#contact" className="cases-cta-btn">
            Start Your Project →
          </a>
        </motion.div>
      </div>

      <CaseModal c={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
