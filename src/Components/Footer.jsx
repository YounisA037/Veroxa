import {
    FaFacebook,
    FaInstagram,
    FaLinkedin,
    FaXTwitter
} from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Case Studies", href: "#case-studies" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
];

const serviceLinks = [
    { label: "Software Development", href: "#services" },
    { label: "SaaS Development", href: "#services" },
    { label: "CRM Automation", href: "#services" },
    { label: "AI Automation", href: "#services" },
    { label: "Performance Marketing", href: "#services" },
    { label: "Website Development", href: "#services" },
];

const socials = [
    { icon: FaLinkedin, href: "#", label: "LinkedIn" },
    { icon: FaXTwitter, href: "#", label: "Twitter" },
    { icon: FaInstagram, href: "#", label: "Instagram" },
    { icon: FaFacebook, href: "#", label: "Facebook" },
];

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-container">

                {/* Top */}
                <div className="footer-top">

                    {/* Brand column */}
                    <div className="footer-brand">
                        <h3 className="footer-logo">VEROXA<span>.IO</span></h3>
                        <p className="footer-tagline">
                            We Build Systems That Scale Businesses.
                        </p>
                        <div className="footer-socials">
                            {socials.map(({ icon: Icon, href, label }) => (
                                <a key={label} href={href} aria-label={label} className="footer-social-link">
                                    <Icon size={16} strokeWidth={1.75} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <nav className="footer-col" aria-label="Quick links">
                        <span className="footer-col-title">Quick Links</span>
                        <ul className="footer-list">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href} className="footer-link">{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Services */}
                    <nav className="footer-col" aria-label="Services">
                        <span className="footer-col-title">Services</span>
                        <ul className="footer-list">
                            {serviceLinks.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href} className="footer-link">{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Contact / CTA */}
                    <div className="footer-col footer-contact">
                        <span className="footer-col-title">Contact</span>
                        <a href="mailto:hello@veroxa.io" className="footer-email">
                            hello@veroxa.io
                        </a>
                        <a href="/contact" className="footer-cta">
                            Book A Free Consultation
                            <ArrowUpRight size={16} strokeWidth={1.75} />
                        </a>
                    </div>

                </div>

                {/* Divider */}
                <div className="footer-divider" />

                {/* Bottom */}
                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {year} VEROXA.IO. All rights reserved.
                    </p>
                    <div className="footer-legal">
                        <a href="#" className="footer-legal-link">Privacy Policy</a>
                        <a href="#" className="footer-legal-link">Terms of Service</a>
                    </div>
                </div>

            </div>
        </footer>
    );
}
