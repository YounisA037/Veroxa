import "./WhyChoose.css";

const features = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8l4 4-4 4M8 12h8" />
      </svg>
    ),
    title: "Strategy First Approach",
    desc: "We focus on business outcomes, not just deliverables.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="3" rx="1" />
        <rect x="4" y="12" width="16" height="3" rx="1" />
        <rect x="6" y="17" width="12" height="3" rx="1" />
      </svg>
    ),
    title: "Full Stack Expertise",
    desc: "Technology, automation, and marketing in one place.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l4-8 4 4 3-6 4 10" />
        <path d="M3 21h18" />
      </svg>
    ),
    title: "Scalable Systems",
    desc: "Built for long-term growth and expansion.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 1 0 10 10H12V2z" />
        <path d="M12 2a10 10 0 0 1 10 10" />
      </svg>
    ),
    title: "Data Driven Decisions",
    desc: "Every strategy is backed by measurable insights.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="7" r="3" />
        <circle cx="15" cy="7" r="3" />
        <path d="M3 21v-1a6 6 0 0 1 6-6h6a6 6 0 0 1 6 6v1" />
      </svg>
    ),
    title: "Dedicated Team",
    desc: "Experienced specialists focused on your success.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why-section">
      {/* Top Button */}
      <a href="#services" className="explore-btn">
        Explore All Services <span>→</span>
      </a>

      {/* Heading */}
      <p className="why-eyebrow">Why Choose Us</p>
      <h2 className="why-title">We Deliver More Than Code</h2>

      {/* Features Grid */}
      <div className="features-grid">
        {features.map((f, i) => (
          <div className="feature-item" key={i}>
            <div className="feature-icon">{f.icon}</div>
            <h3 className="feature-title">{f.title}</h3>
            <p className="feature-desc">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
