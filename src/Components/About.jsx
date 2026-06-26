
import { ArrowRight } from "lucide-react";
import "./About.css";
import Build from "../assets/Ai.jpg"
const stats = [
  { value: "5+", label: "Years Of Experience" },
  { value: "100+", label: "Projects Delivered" },
  { value: "50+", label: "Happy Clients" },
  { value: "10+", label: "Countries Served" },
];

export default function AboutVeroxa() {
  return (
    <section className="about-section">
      <div className="about-container">

        {/* Left Side */}
        <div className="about-text">
          <p className="about-eyebrow">ABOUT VEROXA.IO</p>

          <h2 className="about-heading">
            Technology Meets Growth
          </h2>

          <p className="about-paragraph about-paragraph--light">
            VEROXA.IO helps startups, agencies, eCommerce brands,
            and enterprises build powerful digital ecosystems.
          </p>

          <p className="about-paragraph about-paragraph--muted">
            Our team specializes in software engineering,
            SaaS development, CRM automation, AI integration,
            and performance marketing to create sustainable
            growth for modern businesses.
          </p>

          <button className="about-button">
            Learn More About Us
            <ArrowRight className="about-button-icon" />
          </button>
        </div>

        {/* Right Side */}
        <div className="about-panel">

          <img
            src={Build}
            alt="Error"
            className="about-panel-bg"
          />

          <div className="about-panel-overlay"></div>

          <div className="about-stats">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="about-stat-card"
              >
                <h3 className="about-stat-value">
                  {stat.value}
                </h3>

                <p className="about-stat-label">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
