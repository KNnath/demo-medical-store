import React from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ContactForm from "./ContactForm";
import "./contact.css";

export const metadata = {
  title: "Contact",
  description:
    "Reach Verve Apothecary's licensed pharmacists in Bengaluru for prescription verification, dosage guidance, or dispensary visits.",
};

export default function ContactPage() {
  return (
    <>
      <section className="contact-header">
        <div className="container">
          <span className="eyebrow">Patient &amp; Practitioner Support</span>
          <h1 className="contact-title">Dispensary &amp; Consultation</h1>
        </div>
      </section>

      <section className="container contact-grid">
        <div>
          <p className="section-subtitle" style={{ marginBottom: "2rem" }}>
            Whether you need help verifying a prescription, checking an active
            ingredient interaction, or arranging same-day cold-chain delivery,
            our registered pharmacists are available six days a week.
          </p>

          <div className="contact-info-list">
            <div className="contact-info-row">
              <MapPin size={20} strokeWidth={1.6} className="contact-info-icon" />
              <div>
                <div className="contact-info-label">Flagship Dispensary</div>
                <div className="contact-info-val">
                  42 Lavelle Road, Shanthala Nagar
                  <br />
                  Bengaluru, Karnataka 560001
                </div>
              </div>
            </div>

            <div className="contact-info-row">
              <Clock size={20} strokeWidth={1.6} className="contact-info-icon" />
              <div>
                <div className="contact-info-label">Business Hours</div>
                <div className="contact-info-val">
                  Monday – Saturday: 08:00 AM – 09:30 PM
                  <br />
                  Sunday: 09:30 AM – 06:00 PM
                </div>
              </div>
            </div>

            <div className="contact-info-row">
              <Phone size={20} strokeWidth={1.6} className="contact-info-icon" />
              <div>
                <div className="contact-info-label">Pharmacist Desk</div>
                <div className="contact-info-val">
                  <a href="tel:+918041289400">+91 80 4128 9400</a>
                </div>
              </div>
            </div>

            <div className="contact-info-row">
              <Mail size={20} strokeWidth={1.6} className="contact-info-icon" />
              <div>
                <div className="contact-info-label">Clinical &amp; Order Support</div>
                <div className="contact-info-val">
                  <a href="mailto:care@verveapothecary.in">
                    care@verveapothecary.in
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ContactForm />
      </section>

      <section className="container map-section">
        <div className="map-placeholder" role="region" aria-label="Dispensary location map">
          <div className="map-pin-badge">
            <MapPin size={16} />
            <span>Verve Apothecary · 42 Lavelle Road, Bengaluru</span>
          </div>
          <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", maxWidth: "42ch" }}>
            Located 200 meters from Cubbon Park Gate 3, with dedicated
            15-minute patient pickup parking.
          </p>
          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            12.9716° N, 77.5946° E · Interactive Map Placeholder
          </span>
        </div>
      </section>
    </>
  );
}
