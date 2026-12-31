"use client";

import React from "react";
import Image from "next/image";
import {
  ShieldCheck,
  FileBadge2,
  MapPin,
  Phone,
  Mail,
  Award,
  Users,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { FadeReveal } from "./MotionPrimitives";
import "./ClinicOwnerSection.css";

export default function ClinicOwnerSection() {
  const { owner, members } = useStore();

  return (
    <section id="clinic-license" className="clinic-owner-section">
      <div className="container">
        <FadeReveal>
          <div className="section-header">
            <span className="eyebrow">Licensed Clinical Leadership</span>
            <h2 className="section-title" style={{ marginTop: "0.75rem" }}>
              Verified Dispensary &amp; Drug License Credentials.
            </h2>
          </div>
        </FadeReveal>

        <FadeReveal delay={0.06}>
          <div className="owner-card">
            <div className="owner-photo-col">
              <div className="owner-photo-frame">
                <Image
                  src={owner.photo || "/images/clinic-owner.jpg"}
                  alt={owner.name}
                  fill
                  unoptimized={
                    owner.photo?.startsWith("data:") ||
                    owner.photo?.startsWith("http")
                  }
                  sizes="(max-width: 900px) 100vw, 380px"
                  className="owner-photo-img"
                />
                <div className="owner-verified-pill">
                  <ShieldCheck size={14} />
                  <span>Licensed Pharmacist</span>
                </div>
              </div>
            </div>

            <div className="owner-details-col">
              <div className="owner-header">
                <div>
                  <span className="owner-role-tag">{owner.role}</span>
                  <h3 className="owner-name">{owner.name}</h3>
                  <p className="owner-qual">{owner.qualification}</p>
                </div>
                <div className="license-seal">
                  <FileBadge2 size={18} />
                  <div>
                    <span className="license-seal-label">Retail Drug License</span>
                    <strong className="license-seal-num">
                      {owner.drugLicenseNo}
                    </strong>
                  </div>
                </div>
              </div>

              <p className="owner-bio">{owner.bio}</p>

              <div className="license-grid">
                <div className="license-cell">
                  <span className="license-key">License Form</span>
                  <span className="license-val">{owner.formType}</span>
                </div>
                <div className="license-cell">
                  <span className="license-key">Pharmacist Reg. No.</span>
                  <span className="license-val">{owner.pharmacistRegNo}</span>
                </div>
                <div className="license-cell">
                  <span className="license-key">Issuing Authority</span>
                  <span className="license-val">{owner.issuingAuthority}</span>
                </div>
                <div className="license-cell">
                  <span className="license-key">Valid Until</span>
                  <span className="license-val">{owner.validUntil}</span>
                </div>
                {owner.gstin && (
                  <div className="license-cell">
                    <span className="license-key">GSTIN</span>
                    <span className="license-val">{owner.gstin}</span>
                  </div>
                )}
                <div className="license-cell">
                  <span className="license-key">Dispensary Name</span>
                  <span className="license-val">{owner.clinicName}</span>
                </div>
              </div>

              <div className="owner-contact-bar">
                <span>
                  <MapPin size={14} /> {owner.clinicAddress}
                </span>
                <span>
                  <Phone size={14} /> {owner.phone}
                </span>
                <span>
                  <Mail size={14} /> {owner.email}
                </span>
              </div>
            </div>
          </div>
        </FadeReveal>

        {members && members.length > 0 && (
          <FadeReveal delay={0.1}>
            <div className="clinic-members-wrap">
              <div className="clinic-members-head">
                <Users size={16} />
                <h3>Clinic &amp; Pharmacy Team ({members.length})</h3>
              </div>
              <div className="clinic-members-grid">
                {members.map((member) => (
                  <article key={member.id} className="member-card">
                    <div className="member-avatar">
                      <Image
                        src={member.photo || "/images/about-lab.jpg"}
                        alt={member.name}
                        fill
                        unoptimized={
                          member.photo?.startsWith("data:") ||
                          member.photo?.startsWith("http")
                        }
                        sizes="72px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <div className="member-info">
                      <span className="member-role">{member.role}</span>
                      <h4 className="member-name">{member.name}</h4>
                      <p className="member-qual">{member.qualification}</p>
                      {member.licenseNo && (
                        <p className="member-reg">
                          <Award size={12} /> Reg: {member.licenseNo}
                        </p>
                      )}
                      {member.bio && <p className="member-bio">{member.bio}</p>}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </FadeReveal>
        )}
      </div>
    </section>
  );
}
