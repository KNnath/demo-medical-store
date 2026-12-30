"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, FlaskConical, Truck } from "lucide-react";
import { motion } from "framer-motion";
import "./Hero.css";

const ThreeDHero = dynamic(() => import("./ThreeDHero"), {
  ssr: false,
  loading: () => (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <Image
        src="/images/hero-fallback.jpg"
        alt="Verve Apothecary curated pharmaceutical formulations"
        fill
        priority
        sizes="(max-width: 960px) 100vw, 50vw"
        style={{ objectFit: "cover" }}
      />
    </div>
  ),
});

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">Your Health, Our Priority</span>

          <h1 className="hero-title">
            Better Health Starts With Better Care.
          </h1>

          <p className="hero-desc">
            Licensed prescription dispensing, NABL-assayed daily micronutrients,
            and clinical dermatology — curated by registered pharmacists for
            modern households.
          </p>

          <div className="hero-ctas">
            <Link href="/shop" className="btn btn-primary">
              Explore Products <ArrowRight size={16} />
            </Link>
            <Link href="/about" className="btn btn-secondary">
              Discover Our Story
            </Link>
          </div>

          <div className="hero-trust-row">
            <div className="hero-trust-item">
              <ShieldCheck size={16} strokeWidth={1.7} />
              <span>CDSCO Licensed</span>
            </div>
            <div className="hero-trust-item">
              <FlaskConical size={16} strokeWidth={1.7} />
              <span>Batch Assayed</span>
            </div>
            <div className="hero-trust-item">
              <Truck size={16} strokeWidth={1.7} />
              <span>Same-Day Dispatch</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-stage"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <ThreeDHero fallbackSrc="/images/hero-fallback.jpg" />
          <div className="hero-stage-caption">
            <span>Bio-Molecular Helix</span>
            <span>Drag to rotate · Click to pulse</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
