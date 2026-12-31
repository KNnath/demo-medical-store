"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Check, Upload, Trash2 } from "lucide-react";
import AdminAuthGate from "@/components/AdminAuthGate";
import { useStore } from "@/context/StoreContext";
import "../../admin.css";

function fileToDataUrl(file, callback) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === "string") {
      callback(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

export default function MemberEditClient() {
  return (
    <AdminAuthGate>
      <MemberEditInner />
    </AdminAuthGate>
  );
}

function MemberEditInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const memberId = searchParams.get("id");

  const { members, addMember, updateMember, removeMember } = useStore();
  const existingMember = memberId
    ? members.find((m) => m.id === memberId)
    : null;

  const [form, setForm] = useState(() => {
    if (existingMember) {
      return {
        name: existingMember.name || "",
        role: existingMember.role || "",
        qualification: existingMember.qualification || "",
        licenseNo: existingMember.licenseNo || "",
        photo: existingMember.photo || "/images/about-lab.jpg",
        bio: existingMember.bio || "",
      };
    }
    return {
      name: "",
      role: "",
      qualification: "",
      licenseNo: "",
      photo: "/images/about-lab.jpg",
      bio: "",
    };
  });

  if (memberId && !existingMember) {
    return (
      <section className="container" style={{ paddingBlock: "4rem" }}>
        <h1 style={{ fontSize: "1.6rem" }}>Clinic member not found</h1>
        <p style={{ marginTop: "0.5rem", color: "var(--text-secondary)" }}>
          The requested clinic team member could not be found.
        </p>
        <Link
          href="/admin?tab=clinic"
          className="btn btn-primary btn-sm"
          style={{ marginTop: "1.25rem" }}
        >
          <ArrowLeft size={15} /> Back to Admin Panel
        </Link>
      </section>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      role: form.role.trim(),
      qualification: form.qualification.trim(),
      licenseNo: form.licenseNo.trim(),
      photo: form.photo.trim() || "/images/about-lab.jpg",
      bio: form.bio.trim(),
    };
    if (existingMember) {
      updateMember(existingMember.id, payload);
    } else {
      addMember(payload);
    }
    router.push("/admin?tab=clinic");
  };

  const handleDelete = () => {
    if (!existingMember) return;
    removeMember(existingMember.id);
    router.push("/admin?tab=clinic");
  };

  return (
    <>
      <section className="admin-header">
        <div className="container admin-header-inner">
          <div>
            <Link
              href="/admin?tab=clinic"
              className="eyebrow"
              style={{ textDecoration: "none" }}
            >
              <ArrowLeft size={13} /> Back to Admin Panel
            </Link>
            <h1 className="admin-title">
              {existingMember
                ? `Edit Member: ${existingMember.name}`
                : "Add Clinic Member"}
            </h1>
          </div>
          {existingMember && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleDelete}
              style={{ color: "#9b2c2c", borderColor: "#e6c6c6" }}
            >
              <Trash2 size={14} /> Remove Member
            </button>
          )}
        </div>
      </section>

      <section className="container admin-body">
        <form className="admin-panel" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label className="admin-label">Member Name *</label>
              <input
                required
                className="admin-input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Meera Nair"
              />
            </div>

            <div className="admin-field">
              <label className="admin-label">Role / Designation *</label>
              <input
                required
                className="admin-input"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                placeholder="e.g. Duty Pharmacist"
              />
            </div>

            <div className="admin-field">
              <label className="admin-label">Qualification</label>
              <input
                className="admin-input"
                value={form.qualification}
                onChange={(e) =>
                  setForm({ ...form, qualification: e.target.value })
                }
                placeholder="e.g. B.Pharm, Registered Pharmacist"
              />
            </div>

            <div className="admin-field">
              <label className="admin-label">Registration / License No.</label>
              <input
                className="admin-input"
                value={form.licenseNo}
                onChange={(e) => setForm({ ...form, licenseNo: e.target.value })}
                placeholder="e.g. KSPC-34109-B"
              />
            </div>

            <div className="admin-field full">
              <label className="admin-label">Member Photo URL or Upload</label>
              <div className="admin-image-upload-row">
                <div className="admin-image-preview">
                  <Image
                    src={form.photo || "/images/about-lab.jpg"}
                    alt="Member preview"
                    fill
                    unoptimized
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <input
                  className="admin-input"
                  style={{ flex: 1, minWidth: "220px" }}
                  value={form.photo}
                  onChange={(e) => setForm({ ...form, photo: e.target.value })}
                />
                <label
                  className="btn btn-secondary btn-sm"
                  style={{ cursor: "pointer" }}
                >
                  <Upload size={14} /> Upload Photo
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) =>
                      fileToDataUrl(e.target.files?.[0], (url) =>
                        setForm((prev) => ({ ...prev, photo: url }))
                      )
                    }
                  />
                </label>
              </div>
            </div>

            <div className="admin-field full">
              <label className="admin-label">Short Bio</label>
              <textarea
                className="admin-textarea"
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
              />
            </div>
          </div>

          <div className="admin-form-actions">
            <Link href="/admin?tab=clinic" className="btn btn-secondary btn-sm">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary btn-sm">
              <Check size={15} />
              {existingMember ? "Save Member Changes" : "Add Member"}
            </button>
          </div>
        </form>
      </section>
    </>
  );
}
