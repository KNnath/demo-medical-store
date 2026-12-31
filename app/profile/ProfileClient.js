"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  ShieldCheck,
  LogOut,
  Check,
  ShoppingBag,
  Settings,
  ArrowRight,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";
import "../login/auth.css";

export default function ProfileClient() {
  const router = useRouter();
  const {
    hydrated,
    currentUser,
    isLoggedIn,
    isAdmin,
    updateCurrentProfile,
    logout,
  } = useAuth();
  const { itemCount, subtotal } = useCart();
  const { products, members, owner } = useStore();

  const [draft, setDraft] = useState(null);
  const [savedMsg, setSavedMsg] = useState("");

  if (!hydrated) {
    return (
      <div className="container" style={{ paddingBlock: "4rem" }}>
        Loading profile...
      </div>
    );
  }

  if (!isLoggedIn || !currentUser) {
    return (
      <section className="container auth-page">
        <div className="auth-shell" style={{ textAlign: "center" }}>
          <span className="eyebrow">Profile Access</span>
          <h1 style={{ marginTop: "0.75rem", fontSize: "1.65rem" }}>
            You are not signed in
          </h1>
          <p style={{ marginTop: "0.5rem", color: "var(--text-secondary)", fontSize: "0.92rem" }}>
            Please sign in with your Patient/User or Clinic Admin account to view your profile.
          </p>
          <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "center", gap: "0.75rem" }}>
            <Link href="/login" className="btn btn-primary">
              Go to Login <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const form = draft || currentUser;

  const handleSave = (e) => {
    e.preventDefault();
    updateCurrentProfile(form);
    setDraft(null);
    setSavedMsg("Profile updated successfully.");
    setTimeout(() => setSavedMsg(""), 3000);
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const lowStockCount = products.filter((p) => (p.stock ?? 0) <= 8).length;

  return (
    <section className="container profile-section">
      <div className="profile-header">
        <div>
          <span className="profile-badge">
            {isAdmin ? <ShieldCheck size={14} /> : <User size={14} />}
            {isAdmin ? "Admin Profile" : "Patient / User Profile"}
          </span>
          <h1 style={{ marginTop: "0.65rem", fontSize: "clamp(1.75rem, 3vw, 2.35rem)" }}>
            {currentUser.name}
          </h1>
          <p style={{ marginTop: "0.25rem", color: "var(--text-secondary)", fontSize: "0.92rem" }}>
            {currentUser.email}
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          {isAdmin && (
            <Link href="/admin" className="btn btn-primary btn-sm">
              <Settings size={15} /> Open Protected Admin Panel
            </Link>
          )}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleLogout}
          >
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </div>

      <div className="profile-grid">
        <form className="profile-card" onSubmit={handleSave}>
          <h2 className="profile-card-title">
            {isAdmin ? "Administrator Details" : "Personal & Delivery Information"}
          </h2>

          <div className="profile-form-grid">
            <div className="auth-field">
              <label className="auth-label">Full Name</label>
              <input
                required
                className="auth-input"
                value={form.name || ""}
                onChange={(e) => setDraft({ ...form, name: e.target.value })}
              />
            </div>

            <div className="auth-field">
              <label className="auth-label">Phone Number</label>
              <input
                className="auth-input"
                value={form.phone || ""}
                onChange={(e) => setDraft({ ...form, phone: e.target.value })}
              />
            </div>

            {isAdmin ? (
              <>
                <div className="auth-field">
                  <label className="auth-label">Designation</label>
                  <input
                    className="auth-input"
                    value={form.designation || ""}
                    onChange={(e) =>
                      setDraft({ ...form, designation: e.target.value })
                    }
                  />
                </div>
                <div className="auth-field">
                  <label className="auth-label">Department</label>
                  <input
                    className="auth-input"
                    value={form.department || ""}
                    onChange={(e) =>
                      setDraft({ ...form, department: e.target.value })
                    }
                  />
                </div>
                <div className="auth-field full">
                  <label className="auth-label">Admin Bio / Notes</label>
                  <textarea
                    className="auth-input"
                    rows={3}
                    value={form.bio || ""}
                    onChange={(e) => setDraft({ ...form, bio: e.target.value })}
                  />
                </div>
              </>
            ) : (
              <>
                <div className="auth-field">
                  <label className="auth-label">Blood Group</label>
                  <input
                    className="auth-input"
                    value={form.bloodGroup || ""}
                    onChange={(e) =>
                      setDraft({ ...form, bloodGroup: e.target.value })
                    }
                  />
                </div>
                <div className="auth-field">
                  <label className="auth-label">Known Allergies</label>
                  <input
                    className="auth-input"
                    value={form.allergies || ""}
                    onChange={(e) =>
                      setDraft({ ...form, allergies: e.target.value })
                    }
                  />
                </div>
                <div className="auth-field full">
                  <label className="auth-label">Default Delivery Address</label>
                  <input
                    className="auth-input"
                    value={form.address || ""}
                    onChange={(e) =>
                      setDraft({ ...form, address: e.target.value })
                    }
                  />
                </div>
              </>
            )}
          </div>

          <div style={{ marginTop: "1.25rem", display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
            <button type="submit" className="btn btn-primary btn-sm">
              <Check size={15} /> Save Profile
            </button>
            {savedMsg && (
              <span style={{ fontSize: "0.85rem", color: "var(--brand-green)", fontWeight: 500 }}>
                {savedMsg}
              </span>
            )}
          </div>
        </form>

        <aside className="profile-card">
          <h2 className="profile-card-title">
            {isAdmin ? "Dispensary Overview" : "Your Shopping Bag"}
          </h2>

          {isAdmin ? (
            <div className="profile-stat-list">
              <div className="profile-stat-row">
                <span>Total Products</span>
                <strong>{products.length}</strong>
              </div>
              <div className="profile-stat-row">
                <span>Low / Out of Stock</span>
                <strong>{lowStockCount}</strong>
              </div>
              <div className="profile-stat-row">
                <span>Clinic Team Members</span>
                <strong>{members.length + 1}</strong>
              </div>
              <div className="profile-stat-row">
                <span>Drug License</span>
                <strong>{owner.drugLicenseNo}</strong>
              </div>
              <Link
                href="/admin"
                className="btn btn-primary btn-sm"
                style={{ marginTop: "0.5rem", justifyContent: "center" }}
              >
                Manage Products &amp; Clinic
              </Link>
            </div>
          ) : (
            <div className="profile-stat-list">
              <div className="profile-stat-row">
                <span>Items in Bag</span>
                <strong>{itemCount}</strong>
              </div>
              <div className="profile-stat-row">
                <span>Bag Subtotal</span>
                <strong className="price-num">
                  ₹{subtotal.toLocaleString("en-IN")}
                </strong>
              </div>
              <Link
                href="/cart"
                className="btn btn-primary btn-sm"
                style={{ marginTop: "0.5rem", justifyContent: "center" }}
              >
                <ShoppingBag size={15} /> View Bag &amp; Checkout
              </Link>
              <Link
                href="/shop"
                className="btn btn-secondary btn-sm"
                style={{ justifyContent: "center" }}
              >
                Browse Medicines
              </Link>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
