import React from "react";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand-link">
              <span className="brand-mark" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3V21M3 12H21"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="square"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    fill="#FFFFFF"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </span>
              <span className="brand-wordmark">
                <span className="brand-name">Verve</span>
                <span className="brand-sub">Apothecary</span>
              </span>
            </Link>
            <p className="footer-brand-desc">
              A modern clinical pharmacy and apothecary dedicated to verified
              medicines, bioavailable nutrition, and unhurried patient guidance.
            </p>
            <p className="footer-license">
              Retail Drug License No. KA-BNG-2025-44190 · CDSCO Compliant
            </p>
          </div>

          <div>
            <h3 className="footer-col-title">Navigation</h3>
            <ul className="footer-links">
              <li>
                <Link href="/shop" className="footer-link">
                  All Formulations
                </Link>
              </li>
              <li>
                <Link href="/shop?category=prescription-medicines" className="footer-link">
                  Prescription Care
                </Link>
              </li>
              <li>
                <Link href="/shop?category=vitamins-supplements" className="footer-link">
                  Vitamins &amp; Supplements
                </Link>
              </li>
              <li>
                <Link href="/about" className="footer-link">
                  Our Philosophy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="footer-link">
                  Pharmacist Desk
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Customer Support</h3>
            <ul className="footer-links">
              <li>
                <Link href="/contact" className="footer-link">
                  Prescription Verification
                </Link>
              </li>
              <li>
                <Link href="/cart" className="footer-link">
                  Your Bag &amp; Delivery
                </Link>
              </li>
              <li>
                <a href="tel:+918041289400" className="footer-link">
                  <Phone size={13} style={{ display: "inline", marginRight: 6 }} />
                  +91 80 4128 9400
                </a>
              </li>
              <li>
                <a href="mailto:care@verveapothecary.in" className="footer-link">
                  <Mail size={13} style={{ display: "inline", marginRight: 6 }} />
                  care@verveapothecary.in
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Dispensary</h3>
            <p className="footer-link" style={{ lineHeight: 1.6 }}>
              42 Lavelle Road, Shanthala Nagar
              <br />
              Bengaluru, Karnataka 560001
            </p>
            <p className="footer-link" style={{ marginTop: "0.65rem", fontSize: "0.84rem" }}>
              Mon – Sat: 08:00 AM – 09:30 PM
              <br />
              Sun: 09:30 AM – 06:00 PM
            </p>
            <div className="footer-social-row">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="social-icon-link"
                aria-label="Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="social-icon-link"
                aria-label="LinkedIn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="social-icon-link"
                aria-label="X (Twitter)"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal">
            <span>© 2026 Verve Apothecary Pvt. Ltd.</span>
            <Link href="/about" className="footer-link">
              Privacy Policy
            </Link>
            <Link href="/about" className="footer-link">
              Terms of Dispensing
            </Link>
            <Link href="/contact" className="footer-link">
              Grievance Officer
            </Link>
          </div>

          <div className="footer-payments" aria-label="Accepted payment methods">
            <span className="payment-pill">UPI</span>
            <span className="payment-pill">VISA</span>
            <span className="payment-pill">MASTERCARD</span>
            <span className="payment-pill">RUPAY</span>
            <span className="payment-pill">NETBANKING</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
