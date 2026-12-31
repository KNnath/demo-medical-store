"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import ProductGrid from "./ProductGrid";
import { FadeReveal } from "./MotionPrimitives";
import "./HomeSections.css";

export function FeaturedProductsSection() {
  const { products } = useStore();
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const displayProducts = featured.length > 0 ? featured : products.slice(0, 8);

  return (
    <section className="featured-section">
      <div className="container">
        <FadeReveal>
          <div className="section-header section-header-row">
            <div>
              <span className="eyebrow">Apothecary Selection</span>
              <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
                Formulations trusted daily.
              </h2>
            </div>
            <Link href="/shop" className="btn btn-secondary btn-sm">
              Shop All {products.length} Products <ArrowRight size={15} />
            </Link>
          </div>
        </FadeReveal>

        <ProductGrid products={displayProducts} columns={4} />
      </div>
    </section>
  );
}

export function EditorialHealthSection() {
  return (
    <section id="wellness" className="editorial-section">
      <div className="container editorial-grid">
        <FadeReveal>
          <div className="editorial-media">
            <Image
              src="/images/editorial-health.jpg"
              alt="Calm morning wellness routine with herbal tea and supplement bottle"
              fill
              sizes="(max-width: 960px) 100vw, 50vw"
              className="editorial-img"
            />
          </div>
        </FadeReveal>

        <FadeReveal delay={0.08}>
          <div className="editorial-body">
            <span className="eyebrow">Health &amp; Wellness Journal</span>
            <h2 className="editorial-title">Small Steps. Healthier Living.</h2>
            <p className="editorial-copy">
              Preventive care rarely happens overnight. It lives in consistent
              morning hydration, bioavailable micronutrients, gentle skin
              barrier maintenance, and timely clinical check-ins. Our
              pharmacists publish evidence-led guides to help you build calm,
              sustainable routines.
            </p>

            <div className="editorial-notes">
              <div className="editorial-note-row">
                <span className="editorial-note-label">
                  Why Vitamin D3 needs K2 for calcium direction
                </span>
                <span className="editorial-note-meta">4 min read</span>
              </div>
              <div className="editorial-note-row">
                <span className="editorial-note-label">
                  Magnesium Bisglycinate vs. Citrate: Clinical comparison
                </span>
                <span className="editorial-note-meta">5 min read</span>
              </div>
              <div className="editorial-note-row">
                <span className="editorial-note-label">
                  Building a travel-ready sterile first-aid kit
                </span>
                <span className="editorial-note-meta">3 min read</span>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem", flexWrap: "wrap", alignItems: "center" }}>
              <Link href="/about" className="btn btn-primary">
                Read Our Clinical Approach <ArrowRight size={15} />
              </Link>
              <Link href="/shop?category=vitamins-supplements" className="btn btn-ghost">
                Explore Daily Nutrition
              </Link>
            </div>
          </div>
        </FadeReveal>
      </div>
    </section>
  );
}

const reasons = [
  {
    num: "01",
    title: "Authentic Medicines",
    desc: "Every prescription and OTC formulation is procured directly from authorized pharmaceutical distributors with verifiable batch numbers and expiry transparency.",
  },
  {
    num: "02",
    title: "Carefully Sourced Products",
    desc: "Our formulary team audits ingredient bioavailability, NABL lab potency certificates, and excipient purity before any supplement reaches our shelves.",
  },
  {
    num: "03",
    title: "Expert Assistance",
    desc: "Registered clinical pharmacists review every Rx order and remain available by phone or dispensary desk for dosage and interaction guidance.",
  },
  {
    num: "04",
    title: "Reliable Delivery",
    desc: "Insulated, tamper-evident packaging with temperature-controlled handling ensures delicate biologics, probiotics, and serums arrive uncompromised.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="why-section">
      <div className="container why-layout">
        <FadeReveal>
          <div>
            <span className="eyebrow">The Verve Standard</span>
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              Pharmacy rigor, without the clinical coldness.
            </h2>
            <p className="section-subtitle" style={{ marginTop: "1rem" }}>
              We operate as an independent, licensed dispensary — combining
              strict regulatory compliance with thoughtful patient care.
            </p>
            <div style={{ marginTop: "1.75rem" }}>
              <Link href="/contact" className="btn btn-secondary btn-sm">
                Speak With a Pharmacist
              </Link>
            </div>
          </div>
        </FadeReveal>

        <FadeReveal delay={0.08}>
          <div className="why-list">
            {reasons.map((r) => (
              <div key={r.num} className="why-item">
                <span className="why-num">{r.num}</span>
                <h3 className="why-item-title">{r.title}</h3>
                <p className="why-item-desc">{r.desc}</p>
              </div>
            ))}
          </div>
        </FadeReveal>
      </div>
    </section>
  );
}

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="newsletter-section">
      <div className="container newsletter-inner">
        <div>
          <span className="eyebrow">Clinical Dispatch</span>
          <h2 className="newsletter-title">
            Seasonal health notes from our pharmacists.
          </h2>
          <p className="newsletter-desc">
            A calm monthly letter covering evidence-based nutrition, new
            formulations, and preventive care. No promotional clutter.
          </p>
        </div>

        <div>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              suppressHydrationWarning
              className="newsletter-input"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              Subscribe
            </button>
          </form>
          {submitted && (
            <p className="newsletter-status">
              <Check size={14} style={{ display: "inline", marginRight: 6 }} />
              Thank you. You are subscribed to the monthly Clinical Dispatch.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
