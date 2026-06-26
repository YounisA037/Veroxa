import "./Hero.css";
import { Link } from "react-router-dom";
import { useState } from "react";


const barHeights = [25, 40, 30, 55, 35, 65, 45, 70, 50, 80, 60, 75, 55, 90, 65, 100, 70, 85, 60, 95];

export default function Hero() {
  return (
    <section className="hero">
   
      {/* ===== LEFT CONTENT ===== */}
      <div className="hero__content">

        {/* Badge */}
        <div className="hero__badge">
          <span className="hero__badge-dot"></span>
          <span className="hero__badge-text">We Build Systems That Scale Businesses.</span>
        </div>

        {/* Heading */}
        <h1 className="hero__heading">
          Building Scalable<br />
          Digital Systems For<br />
          Modern Businesses
        </h1>

        {/* Description */}
        <p className="hero__description">
          From custom software and SaaS platforms to CRM automation, AI
          workflows, and performance marketing, we help businesses grow
          faster with technology-driven solutions.
        </p>

        {/* CTA Buttons */}
        <div className="hero__buttons">
         <Link to="/Consultation" className="navbar__cta">
          Book A Free Consultation 
          <span className="navbar__cta-arrow">→</span>
        </Link>
          <Link to="/services" className="hero__btn-secondary">
            View Our Services
            <span className="hero__btn-arrow">→</span>
          </Link>
        </div>
      </div>

      {/* ===== RIGHT DASHBOARD VISUAL ===== */}
      <div className="hero__visual">

        {/* Performance Overview — top overlay card */}
        <div className="dashboard-perf">
          <div className="perf-title">Performance Overview</div>
          <div className="perf-chart">
            <svg viewBox="0 0 200 55" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="perfGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 45 C20 42, 40 30, 60 28 C80 26, 100 35, 120 22 C140 10, 160 18, 180 12 L200 8" stroke="#ffffff" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              <path d="M0 45 C20 42, 40 30, 60 28 C80 26, 100 35, 120 22 C140 10, 160 18, 180 12 L200 8 L200 55 L0 55 Z" fill="url(#perfGrad)" />
            </svg>
          </div>
        </div>

        {/* Main Revenue Card */}
        <div className="dashboard-main">
          <div className="dash-header">
            <span className="dash-title">Revenue Overview</span>
            <div className="dash-dots">
              <div className="dash-dot"></div>
              <div className="dash-dot"></div>
              <div className="dash-dot"></div>
            </div>
          </div>

          <div className="dash-metric">
            <div className="dash-metric-label">Total Revenue</div>
            <div className="dash-metric-value">
              $104,890
              <span className="dash-badge-green">+11.2%</span>
            </div>
            <div className="dash-sub">vs last month</div>
          </div>

          <div className="dash-chart">
            <svg viewBox="0 0 440 80" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 65 C30 60, 60 50, 90 45 C120 40, 150 55, 180 38 C210 22, 240 30, 270 20 C300 10, 330 25, 360 15 L440 8" stroke="#ffffff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              <path d="M0 65 C30 60, 60 50, 90 45 C120 40, 150 55, 180 38 C210 22, 240 30, 270 20 C300 10, 330 25, 360 15 L440 8 L440 80 L0 80 Z" fill="url(#revGrad)" />
              {/* Grid lines */}
              {[0.25, 0.5, 0.75].map((y, i) => (
                <line key={i} x1="0" y1={y * 80} x2="440" y2={y * 80} stroke="#2a2a2a" strokeWidth="0.5" />
              ))}
            </svg>
          </div>
        </div>

        {/* New Leads Card — bottom left overlay */}
        <div className="dashboard-leads">
          <div className="leads-label">
            <div className="leads-icon">↑</div>
            New Leads
          </div>
          <div className="leads-value">
            3,456
            <span className="leads-badge">+2.1%</span>
          </div>
          <div className="leads-sub">vs last month</div>
          <div className="leads-bars">
            {barHeights.map((h, i) => (
              <div
                key={i}
                className={`leads-bar ${i >= 14 ? "active" : ""}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        {/* Growth Rate Card — bottom right */}
        <div className="dashboard-growth">
          <div className="growth-label">Growth Rate</div>
          <div className="growth-ring">
            <svg viewBox="0 0 70 70" width="70" height="70">
              {/* Background circle */}
              <circle cx="35" cy="35" r="28" fill="none" stroke="#2a2a2a" strokeWidth="6" />
              {/* Progress arc — 72% of circumference */}
              <circle
                cx="35" cy="35" r="28"
                fill="none"
                stroke="#ffffff"
                strokeWidth="6"
                strokeDasharray={`${2 * Math.PI * 28 * 0.72} ${2 * Math.PI * 28 * 0.28}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="growth-percent">72%</div>
          </div>
          <div className="growth-title">Growth Rate</div>
          <div className="growth-change">-14.2% vs last month</div>
        </div>

      </div>
    </section>
  );
}
