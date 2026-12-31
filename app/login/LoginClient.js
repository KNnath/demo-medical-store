"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { User, ShieldCheck, ArrowRight, LogIn, UserPlus } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import "./auth.css";

export default function LoginClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") === "admin" ? "admin" : "user";
  const redirectPath = searchParams.get("redirect");

  const {
    isLoggedIn,
    currentUser,
    isAdmin,
    loginAsAdmin,
    loginAsUser,
    registerUser,
    logout,
  } = useAuth();

  const [roleTab, setRoleTab] = useState(initialRole);
  const [isSignUp, setIsSignUp] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");

  const handleRoleSwitch = (nextRole) => {
    setRoleTab(nextRole);
    setIsSignUp(false);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (roleTab === "admin") {
      const res = loginAsAdmin(email, password);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      router.push(redirectPath || "/admin");
      return;
    }

    if (isSignUp) {
      const res = registerUser({ name, email, password, phone, address });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      router.push(redirectPath || "/profile");
      return;
    }

    const res = loginAsUser(email, password);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    router.push(redirectPath || "/profile");
  };

  const fillDemoCredentials = () => {
    setError("");
    if (roleTab === "admin") {
      setEmail("admin@verveapothecary.in");
      setPassword("Admin@123");
    } else {
      setIsSignUp(false);
      setEmail("patient@verveapothecary.in");
      setPassword("User@123");
    }
  };

  if (isLoggedIn && currentUser) {
    return (
      <section className="container auth-page">
        <div className="auth-shell">
          <span className="eyebrow">Active Session</span>
          <h1 style={{ marginTop: "0.65rem", fontSize: "1.65rem" }}>
            Signed in as {currentUser.name}
          </h1>
          <p style={{ marginTop: "0.5rem", color: "var(--text-secondary)", fontSize: "0.92rem" }}>
            Account type:{" "}
            <strong>
              {isAdmin ? "Clinic Administrator" : "Patient / Customer"}
            </strong>{" "}
            ({currentUser.email})
          </p>

          <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem", flexWrap: "wrap" }}>
            <Link href="/profile" className="btn btn-primary btn-sm">
              Go to Profile <ArrowRight size={15} />
            </Link>
            {isAdmin && (
              <Link href="/admin" className="btn btn-secondary btn-sm">
                Open Admin Panel
              </Link>
            )}
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={logout}
            >
              Sign Out
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="container auth-page">
      <div className="auth-shell">
        <span className="eyebrow">Account Access</span>
        <h1 style={{ marginTop: "0.6rem", fontSize: "1.75rem" }}>
          {roleTab === "admin"
            ? "Clinic Admin Sign In"
            : isSignUp
            ? "Create Patient Account"
            : "Patient & User Sign In"}
        </h1>
        <p style={{ marginTop: "0.4rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
          {roleTab === "admin"
            ? "Authorized access for clinic inventory, drug license, and staff management."
            : "Access your patient profile, delivery details, and prescription orders."}
        </p>

        <div className="auth-role-tabs" role="tablist" aria-label="Login account type">
          <button
            type="button"
            role="tab"
            aria-selected={roleTab === "user"}
            className={`auth-role-tab ${roleTab === "user" ? "active" : ""}`}
            onClick={() => handleRoleSwitch("user")}
          >
            <User size={15} /> User Login
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={roleTab === "admin"}
            className={`auth-role-tab ${roleTab === "admin" ? "active" : ""}`}
            onClick={() => handleRoleSwitch("admin")}
          >
            <ShieldCheck size={15} /> Admin Login
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          {roleTab === "user" && isSignUp && (
            <div className="auth-field">
              <label className="auth-label">Full Name *</label>
              <input
                required
                className="auth-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ananya Sharma"
              />
            </div>
          )}

          <div className="auth-field">
            <label className="auth-label">Email Address *</label>
            <input
              required
              type="email"
              suppressHydrationWarning
              className="auth-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={
                roleTab === "admin"
                  ? "admin@verveapothecary.in"
                  : "patient@verveapothecary.in"
              }
            />
          </div>

          <div className="auth-field">
            <label className="auth-label">Password *</label>
            <input
              required
              type="password"
              className="auth-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>

          {roleTab === "user" && isSignUp && (
            <>
              <div className="auth-field">
                <label className="auth-label">Phone Number</label>
                <input
                  className="auth-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98450 11223"
                />
              </div>
              <div className="auth-field">
                <label className="auth-label">Delivery Address</label>
                <input
                  className="auth-input"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street, Area, City, PIN"
                />
              </div>
            </>
          )}

          <button type="submit" className="btn btn-primary" style={{ marginTop: "0.35rem" }}>
            {roleTab === "user" && isSignUp ? (
              <>
                <UserPlus size={16} /> Create Patient Account
              </>
            ) : (
              <>
                <LogIn size={16} />{" "}
                {roleTab === "admin" ? "Sign In as Admin" : "Sign In as User"}
              </>
            )}
          </button>
        </form>

        {roleTab === "user" && (
          <p className="auth-switch-mode">
            {isSignUp ? "Already have a patient account?" : "New to Verve Apothecary?"}
            <button type="button" onClick={() => { setIsSignUp((v) => !v); setError(""); }}>
              {isSignUp ? "Sign In" : "Create Account"}
            </button>
          </p>
        )}

        <div className="auth-demo-box">
          <div>
            <strong>Demo {roleTab === "admin" ? "Admin" : "User"}:</strong>{" "}
            {roleTab === "admin"
              ? "admin@verveapothecary.in / Admin@123"
              : "patient@verveapothecary.in / User@123"}
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={fillDemoCredentials}
          >
            Auto-Fill
          </button>
        </div>
      </div>
    </section>
  );
}
