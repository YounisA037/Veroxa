import { useState } from "react";
import "./Services.css";

const services = [
  {
    icon: "💻",
    title: "Custom Software Development",
    short: "Custom web apps, enterprise systems, internal tools, dashboards, and business platforms.",
    detail: "We build tailor-made web applications, enterprise-grade systems, internal tools, dashboards, and full business platforms — designed around your exact workflow and scaled for growth.",
  },
  {
    icon: "☁️",
    title: "SaaS Development",
    short: "Complete SaaS product design, architecture, development, deployment, and scaling.",
    detail: "From zero to SaaS: we handle product architecture, UI design, backend development, cloud deployment, and ongoing scaling — so you can focus on your customers.",
  },
  {
    icon: "🖥️",
    title: "Website Development",
    short: "Modern high-performance websites built for speed, conversion, and user experience.",
    detail: "High-performance, SEO-optimized websites crafted for maximum conversions. We combine great design with lightning-fast code to make your first impression count.",
  },
  {
    icon: "📱",
    title: "Mobile App Development",
    short: "iOS and Android applications designed for growth-focused businesses.",
    detail: "Native and cross-platform iOS & Android apps built with modern frameworks. Smooth UX, fast performance, and App Store-ready from day one.",
  },
  {
    icon: "👥",
    title: "CRM & Automation",
    short: "CRM implementation, workflow automation, lead nurturing, pipeline management.",
    detail: "We implement and customize CRMs like HubSpot and Salesforce, automate your lead nurturing, and optimize your sales pipeline so no opportunity slips through the cracks.",
  },
  {
    icon: "✨",
    title: "AI Automation",
    short: "AI-powered workflows, chatbots, customer support automation, and intelligent systems.",
    detail: "Integrate AI into your business: intelligent chatbots, automated customer support, smart document processing, and custom AI workflows that save your team hours every day.",
  },
  {
    icon: "📊",
    title: "Performance Marketing",
    short: "Data-driven advertising campaigns designed to generate qualified leads and measurable ROI.",
    detail: "We run data-driven paid campaigns across Google, Meta, and LinkedIn — continuously optimized to bring you qualified leads and the highest possible return on ad spend.",
  },
  {
    icon: "🎨",
    title: "Branding & Creative",
    short: "Brand identity, UI/UX design, marketing assets, and digital experiences.",
    detail: "From logo and brand identity to full UI/UX design systems and marketing collateral — we craft visual identities that are distinctive, consistent, and built to convert.",
  },
];

function Modal({ service, onClose }) {
  if (!service) return null;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <button className="modal-close" onClick={onClose} aria-label="Close modal">✕</button>
        <div className="modal-icon">{service.icon}</div>
        <h3 className="modal-title">{service.title}</h3>
        <p className="modal-body">{service.detail}</p>
        <button className="modal-cta" onClick={onClose}>Get a free quote →</button>
      </div>
    </div>
  );
}

function ServiceCard({ service, onClick }) {
  return (
    <div className="service-card" onClick={() => onClick(service)}>
      <div className="card-icon">{service.icon}</div>
      <h3 className="card-title">{service.title}</h3>
      <p className="card-desc">{service.short}</p>
    </div>
  );
}

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section className="services-section">
      <p className="services-eyebrow">What we do</p>
      <h2 className="services-title">Our Services</h2>

      <div className="services-grid">
        {services.map((service, i) => (
          <ServiceCard key={i} service={service} onClick={setSelectedService} />
        ))}
      </div>

      <Modal service={selectedService} onClose={() => setSelectedService(null)} />
    </section>
  );
}
