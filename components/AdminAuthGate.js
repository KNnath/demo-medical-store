"use client";

import React, { useState } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import "../app/login/auth.css";

export default function AdminAuthGate({ children }) {
  const {
    hydrated: authHydrated,
    isAdmin,
    isLoggedIn,
    currentUser,
    loginAsAdmin,
  } = useAuth();

  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const handleAdminGateLogin = (e) => {
    e.preventDefault();
    setAuthError("");
    const res = loginAsAdmin(adminEmail, adminPassword);
    if (!res.ok) {
      setAuthError(res.error);
    }
  };

  if (!authHydrated) {
    return (
      <div className="container" style={{ paddingBlock: "4rem" }}>
        Verifying administrator session...
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <section className="container auth-page">
        <div className="auth-shell">
          <span className="eyebrow">
            <Lock size={12} /> Protected Area
          </span>
          <h1 style={{ marginTop: "0.65rem", fontSize: "1.7rem" }}>
            Administrator Login Required
          </h1>
          <p
            style={{
              marginTop: "0.45rem",
              color: "var(--text-secondary)",
              fontSize: "0.9rem",
            }}
          >
            {isLoggedIn && currentUser
              ? `You are currently signed in as ${currentUser.name} (Patient/User). Only an authorized Clinic Administrator can access this panel.`
              : "Sign in with your Clinic Administrator credentials to manage products, stock, clinic owner details, and staff."}
          </p>

          <form className="auth-form" onSubmit={handleAdminGateLogin}>
            {authError && (
              <div className="auth-error" role="alert">
                {authError}
              </div>
            )}
            <div className="auth-field">
              <label className="auth-label">Admin Email *</label>
              <input
                required
                type="email"
                suppressHydrationWarning
                className="auth-input"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="admin@verveapothecary.in"
              />
            </div>
            <div className="auth-field">
              <label className="auth-label">Admin Password *</label>
              <input
                required
                type="password"
                className="auth-input"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Enter admin password"
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ marginTop: "0.25rem" }}
            >
              <ShieldCheck size={16} /> Unlock Admin Panel
            </button>
          </form>

          <div className="auth-demo-box">
            <div>
              <strong>Demo Admin:</strong> admin@verveapothecary.in / Admin@123
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setAuthError("");
                setAdminEmail("admin@verveapothecary.in");
                setAdminPassword("Admin@123");
              }}
            >
              Auto-Fill
            </button>
          </div>
        </div>
      </section>
    );
  }

  return <>{children}</>;
}
