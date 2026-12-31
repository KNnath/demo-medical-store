"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, User, ShoppingBag, Menu, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import "./Navbar.css";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/#categories" },
  { label: "Health & Wellness", href: "/#wellness" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, openCart, hydrated } = useCart();
  const {
    hydrated: authHydrated,
    isLoggedIn,
    currentUser,
    isAdmin,
  } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    if (trimmed) {
      router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/shop");
    }
  };

  return (
    <>
      <header className="site-header">
        <div className="container nav-inner">
          <Link href="/" className="brand-link" aria-label="Verve Apothecary Home">
            <span className="brand-mark" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 3V21M3 12H21"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  fill="#F8FAF7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </span>
            <span className="brand-wordmark">
              <span className="brand-name">Verve</span>
              <span className="brand-sub">Apothecary</span>
            </span>
          </Link>

          <nav aria-label="Primary Navigation">
            <ul className="nav-links">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : !item.href.includes("#") && pathname.startsWith(item.href);
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={`nav-link ${isActive ? "active" : ""}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="Search medicines and supplements"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((v) => !v)}
            >
              {searchOpen ? <X size={19} strokeWidth={1.6} /> : <Search size={19} strokeWidth={1.6} />}
            </button>

            <Link
              href={authHydrated && isLoggedIn ? "/profile" : "/login"}
              className={`icon-btn profile-nav-btn ${
                authHydrated && isLoggedIn ? "logged-in" : ""
              }`}
              aria-label={
                authHydrated && isLoggedIn && currentUser
                  ? `Profile: ${currentUser.name}`
                  : "Sign in to your account"
              }
              title={
                authHydrated && isLoggedIn && currentUser
                  ? `${currentUser.name} (${isAdmin ? "Admin" : "User"})`
                  : "Sign In / Register"
              }
            >
              {authHydrated && isLoggedIn && currentUser ? (
                <span className="profile-initials-pill">
                  {currentUser.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </span>
              ) : (
                <User size={19} strokeWidth={1.6} />
              )}
            </Link>

            <button
              type="button"
              className="icon-btn cart-btn"
              aria-label={`Shopping bag with ${hydrated ? itemCount : 0} items`}
              onClick={openCart}
            >
              <ShoppingBag size={19} strokeWidth={1.6} />
              <span className="cart-badge">{hydrated ? itemCount : 0}</span>
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="search-drawer"
          >
            <div className="container">
              <form className="search-form" onSubmit={handleSearchSubmit}>
                <Search size={20} strokeWidth={1.6} color="#78827C" />
                <input
                  type="search"
                  className="search-input"
                  placeholder="Search formulations, vitamins, diagnostics, or active ingredients..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Search <ArrowRight size={15} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mobile-nav-panel"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/cart"
              className="mobile-nav-link"
              onClick={() => setMobileOpen(false)}
            >
              Shopping Bag ({hydrated ? itemCount : 0})
            </Link>
            <Link
              href={authHydrated && isLoggedIn ? "/profile" : "/login"}
              className="mobile-nav-link"
              onClick={() => setMobileOpen(false)}
            >
              {authHydrated && isLoggedIn && currentUser
                ? `Profile (${currentUser.name})`
                : "Sign In / Register"}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
