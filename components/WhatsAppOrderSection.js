"use client";

import React from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  MessageCircle,
  ExternalLink,
  Clock,
  FileText,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { FadeReveal } from "./MotionPrimitives";
import "./WhatsAppOrderSection.css";

export default function WhatsAppOrderSection() {
  const { whatsapp, owner } = useStore();

  const cleanPhone = (whatsapp.phone || "918041289400").replace(/\D/g, "");
  const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    whatsapp.message || "Hello, I would like to order medicines."
  )}`;

  return (
    <section id="whatsapp-order" className="whatsapp-section">
      <div className="container">
        <FadeReveal>
          <div className="whatsapp-card">
            <div className="whatsapp-content">
              <span className="eyebrow">Instant Pharmacy Desk</span>
              <h2 className="whatsapp-title">
                Order Medicines Directly on WhatsApp.
              </h2>
              <p className="whatsapp-desc">
                Scan the QR code with your phone camera or tap the button below
                to chat directly with {owner.clinicName}. Share your
                prescription photo, check live stock, and schedule doorstep
                delivery.
              </p>

              <div className="whatsapp-steps">
                <div className="wa-step">
                  <FileText size={16} />
                  <span>Send medicine list or Rx photo</span>
                </div>
                <div className="wa-step">
                  <MessageCircle size={16} />
                  <span>Pharmacist confirms stock &amp; bill</span>
                </div>
                <div className="wa-step">
                  <Truck size={16} />
                  <span>Same-day clinic dispatch</span>
                </div>
              </div>

              <div className="whatsapp-actions">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <MessageCircle size={16} />
                  Chat on WhatsApp ({whatsapp.displayPhone})
                  <ExternalLink size={14} />
                </a>
                <span className="wa-hours">
                  <Clock size={14} /> {whatsapp.hours}
                </span>
              </div>
            </div>

            <div className="whatsapp-qr-panel">
              <div className="qr-frame">
                <QRCodeSVG
                  value={waUrl}
                  size={184}
                  bgColor="#FFFFFF"
                  fgColor="#17251F"
                  level="M"
                  includeMargin={false}
                />
              </div>
              <p className="qr-caption">
                Scan to open WhatsApp chat
              </p>
              <span className="qr-subcaption">{whatsapp.displayPhone}</span>
            </div>
          </div>
        </FadeReveal>
      </div>
    </section>
  );
}
