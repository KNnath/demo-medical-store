import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import "./about.css";

export const metadata = {
  title: "About Us",
  description:
    "Discover Verve Apothecary — our clinical philosophy, quality assurance standards, and commitment to accessible, authentic healthcare.",
};

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div>
            <span className="eyebrow">Brand Philosophy</span>
            <h1 className="about-title">
              Restoring calm, rigor, and trust to the neighborhood pharmacy.
            </h1>
            <p className="about-lead">
              Founded in Bengaluru by clinical pharmacists and formulation
              chemists, Verve Apothecary was built on a straightforward premise:
              purchasing medicines and daily supplements should feel as
              reassuring and transparent as speaking with your family physician.
            </p>
            <div style={{ marginTop: "2rem", display: "flex", gap: "1rem" }}>
              <Link href="/shop" className="btn btn-primary">
                Explore Dispensary <ArrowRight size={15} />
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Visit Lavelle Road
              </Link>
            </div>
          </div>

          <div className="about-media">
            <Image
              src="/images/about-lab.jpg"
              alt="Verve Apothecary modern European-style pharmacy interior"
              fill
              priority
              sizes="(max-width: 960px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      <section className="about-pillars">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Mission &amp; Commitment</span>
            <h2 className="section-title">Three principles guiding every shelf.</h2>
          </div>

          <div className="about-pillars-grid">
            <div className="about-pillar-card">
              <span className="why-num">01 · PHILOSOPHY</span>
              <h3 className="about-pillar-title">Evidence Before Trends</h3>
              <p className="about-pillar-desc">
                We stock only active ingredients and dosages supported by
                peer-reviewed clinical literature — never proprietary blends
                hiding sub-therapeutic quantities.
              </p>
            </div>

            <div className="about-pillar-card">
              <span className="why-num">02 · MISSION</span>
              <h3 className="about-pillar-title">Unhurried Pharmacist Access</h3>
              <p className="about-pillar-desc">
                Every prescription order is personally audited by a registered
                pharmacist for drug-to-drug interactions, clear dosing schedules,
                and storage guidance.
              </p>
            </div>

            <div className="about-pillar-card">
              <span className="why-num">03 · COMMITMENT</span>
              <h3 className="about-pillar-title">Zero Compromise Supply Chain</h3>
              <p className="about-pillar-desc">
                From climate-controlled warehousing in Bengaluru to tamper-evident
                dispatch pouches, we protect potency from manufacturer to bedside.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-qa">
        <div className="container about-qa-grid">
          <div>
            <span className="eyebrow">Quality Assurance</span>
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              How we verify every batch.
            </h2>
            <p className="section-subtitle" style={{ marginTop: "1rem" }}>
              Counterfeit and degraded formulations are a silent risk in modern
              healthcare. Our three-stage verification protocol eliminates
              uncertainty.
            </p>
          </div>

          <div className="qa-steps">
            <div className="qa-step">
              <span className="qa-step-num">STAGE 01</span>
              <div>
                <h3 style={{ fontSize: "1.12rem", marginBottom: "0.35rem" }}>
                  Authorized Direct Procurement
                </h3>
                <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)" }}>
                  We source exclusively from CDSCO-licensed manufacturers and
                  primary institutional stockists with unbroken GST and batch
                  documentation.
                </p>
              </div>
            </div>

            <div className="qa-step">
              <span className="qa-step-num">STAGE 02</span>
              <div>
                <h3 style={{ fontSize: "1.12rem", marginBottom: "0.35rem" }}>
                  NABL Third-Party Potency Assay
                </h3>
                <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)" }}>
                  House supplements undergo independent heavy-metal, microbial,
                  and active-assay verification before release to our dispensary.
                </p>
              </div>
            </div>

            <div className="qa-step">
              <span className="qa-step-num">STAGE 03</span>
              <div>
                <h3 style={{ fontSize: "1.12rem", marginBottom: "0.35rem" }}>
                  Continuous Cold-Chain Telemetry
                </h3>
                <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)" }}>
                  Storage zones are logged 24/7 at 18°C–22°C (and 2°C–8°C for
                  biologics) to preserve full therapeutic efficacy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
