"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "Pharmacist Consultation",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="contact-form-card">
        <span className="eyebrow">Message Logged</span>
        <h2 style={{ fontSize: "1.5rem", marginTop: "0.75rem" }}>
          Thank you, {form.name || "Valued Patient"}.
        </h2>
        <div className="contact-success">
          <CheckCircle2
            size={18}
            style={{ display: "inline", marginRight: 8, color: "#176B4A" }}
          />
          Our clinical desk has received your inquiry regarding{" "}
          <strong>{form.topic}</strong>. A registered pharmacist will respond
          within 2 business hours.
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          style={{ marginTop: "1.25rem" }}
          onClick={() => {
            setSubmitted(false);
            setForm({
              name: "",
              email: "",
              phone: "",
              topic: "Pharmacist Consultation",
              message: "",
            });
          }}
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form-card" onSubmit={handleSubmit}>
      <span className="eyebrow">Direct Inquiry</span>
      <h2 style={{ fontSize: "1.55rem", marginTop: "0.65rem" }}>
        Speak with our clinical desk.
      </h2>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="c-name" className="form-label">
            Full Name
          </label>
          <input
            id="c-name"
            type="text"
            required
            className="form-input"
            placeholder="Ananya Sharma"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        <div className="form-field">
          <label htmlFor="c-email" className="form-label">
            Email Address
          </label>
          <input
            id="c-email"
            type="email"
            required
            className="form-input"
            placeholder="ananya@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div className="form-field">
          <label htmlFor="c-phone" className="form-label">
            Phone Number
          </label>
          <input
            id="c-phone"
            type="tel"
            className="form-input"
            placeholder="+91 98450 00000"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>

        <div className="form-field">
          <label htmlFor="c-topic" className="form-label">
            Inquiry Topic
          </label>
          <select
            id="c-topic"
            className="form-input"
            value={form.topic}
            onChange={(e) => setForm({ ...form, topic: e.target.value })}
          >
            <option>Pharmacist Consultation</option>
            <option>Prescription Verification (Rx)</option>
            <option>Order &amp; Cold-Chain Delivery</option>
            <option>Supplement Formulation Question</option>
          </select>
        </div>

        <div className="form-field full">
          <label htmlFor="c-message" className="form-label">
            Message
          </label>
          <textarea
            id="c-message"
            required
            className="form-textarea"
            placeholder="Share your question, formulation name, or prescription reference..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </div>
      </div>

      <button
        type="submit"
        className="btn btn-primary"
        style={{ marginTop: "1.5rem", width: "100%" }}
      >
        Submit to Dispensary Desk
      </button>
    </form>
  );
}
