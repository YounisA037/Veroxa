import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const navLinks = [
  { label: "Home", href: "/hero" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/Services" },
  { label: "Case Studies", href: "/CaseStudy" },
  { label: "Blog", href: "/Blog" },
  { label: "Contact", href: "/Contact" },
];

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (label) => {
    setActiveLink(label);
    setMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        {/* Logo */}
        <a className="navbar__logo" href="#">
          <span className="navbar__logo-text">VEROXA</span>
          <sup className="navbar__logo-sup">io</sup>
        </a>

        {/* Desktop Nav Links */}
        <ul className="navbar__links">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={activeLink === link.label ? "active" : ""}
                onClick={() => handleLinkClick(link.label)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Link to="/Consultation" className="navbar__cta">
          Book A Free Consultation 
          <span className="navbar__cta-arrow">→</span>
        </Link>

        {/* Hamburger (Mobile) */}
        <button
          className="navbar__hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      {/* Mobile Menu */}
      <ul className={`navbar__mobile-menu ${menuOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className={activeLink === link.label ? "active" : ""}
              onClick={() => handleLinkClick(link.label)}
            >
              {link.label}
            </a>
          </li>
        ))}
         <Link to="/Consultation" className="navbar__cta">
          Book A Free Consultation 
          <span className="navbar__cta-arrow">→</span>
        </Link>
      </ul>
    </>
  );
}
