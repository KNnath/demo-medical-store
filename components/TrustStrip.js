import React from "react";
import { ShieldCheck, Lock, Truck, Stethoscope } from "lucide-react";
import "./TrustStrip.css";

const pillars = [
  {
    icon: ShieldCheck,
    title: "100% Genuine Products",
    sub: "Direct from licensed manufacturers with batch traceability.",
  },
  {
    icon: Lock,
    title: "Secure Payments",
    sub: "256-bit encrypted checkout via UPI, cards, and netbanking.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    sub: "Temperature-monitored dispatch across major Indian metros.",
  },
  {
    icon: Stethoscope,
    title: "Trusted Healthcare",
    sub: "Every prescription reviewed by registered clinical pharmacists.",
  },
];

export default function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Pharmacy Trust Guarantees">
      <div className="container">
        <div className="trust-grid">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="trust-cell">
                <Icon size={20} strokeWidth={1.6} className="trust-icon" />
                <div>
                  <h2 className="trust-title">{item.title}</h2>
                  <p className="trust-sub">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
