"use client";

import React, { useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { categories } from "@/data/categories";
import ProductGrid from "@/components/ProductGrid";
import "./shop.css";

const priceRanges = [
  { id: "all", label: "All Prices", min: 0, max: Infinity },
  { id: "under-1000", label: "Under ₹1,000", min: 0, max: 999 },
  { id: "1000-1500", label: "₹1,000 – ₹1,500", min: 1000, max: 1500 },
  { id: "above-1500", label: "Above ₹1,500", min: 1501, max: Infinity },
];

export default function ShopClient() {
  const { products } = useStore();
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCat = searchParams.get("category") || "all";
  const initialQuery = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [priceRange, setPriceRange] = useState("all");
  const [rxFilter, setRxFilter] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const activeRange = priceRanges.find((r) => r.id === priceRange) || priceRanges[0];
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (selectedCategory !== "all" && p.categorySlug !== selectedCategory) {
        return false;
      }
      if (p.price < activeRange.min || p.price > activeRange.max) {
        return false;
      }
      if (rxFilter === "otc" && p.prescriptionRequired) return false;
      if (rxFilter === "rx" && !p.prescriptionRequired) return false;

      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.category} ${p.description} ${p.ingredients.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "rating") {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [products, selectedCategory, searchQuery, priceRange, rxFilter, sortBy]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setPriceRange("all");
    setRxFilter("all");
    setSortBy("featured");
    router.push("/shop");
  };

  return (
    <>
      <section className="shop-header">
        <div className="container shop-header-inner">
          <div>
            <span className="eyebrow">Dispensary Catalogue</span>
            <h1 className="shop-title">Clinical Formulations &amp; Care</h1>
          </div>
          <p className="section-subtitle">
            Browse verified prescription therapies, daily micronutrients,
            dermatological serums, and calibrated home diagnostics.
          </p>
        </div>
      </section>

      <section className="container shop-layout">
        <aside
          className={`shop-sidebar ${mobileFiltersOpen ? "open" : ""}`}
          aria-label="Product Filters"
        >
          <div>
            <h2 className="filter-group-title">Search</h2>
            <div className="filter-search-box">
              <Search size={15} color="#78827C" />
              <input
                type="search"
                className="filter-search-input"
                placeholder="Name or ingredient..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <X size={14} color="#78827C" />
                </button>
              )}
            </div>
          </div>

          <div>
            <h2 className="filter-group-title">Department</h2>
            <ul className="filter-list">
              <li>
                <button
                  type="button"
                  className={`filter-btn ${selectedCategory === "all" ? "active" : ""}`}
                  onClick={() => setSelectedCategory("all")}
                >
                  <span>All Departments</span>
                  <span>{products.length}</span>
                </button>
              </li>
              {categories.map((cat) => {
                const count = products.filter((p) => p.categorySlug === cat.slug).length;
                return (
                  <li key={cat.id}>
                    <button
                      type="button"
                      className={`filter-btn ${selectedCategory === cat.slug ? "active" : ""}`}
                      onClick={() => setSelectedCategory(cat.slug)}
                    >
                      <span>{cat.name}</span>
                      <span>{count}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h2 className="filter-group-title">Price Range</h2>
            <ul className="filter-list">
              {priceRanges.map((range) => (
                <li key={range.id}>
                  <button
                    type="button"
                    className={`filter-btn ${priceRange === range.id ? "active" : ""}`}
                    onClick={() => setPriceRange(range.id)}
                  >
                    <span>{range.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="filter-group-title">Dispensing Type</h2>
            <ul className="filter-list">
              <li>
                <button
                  type="button"
                  className={`filter-btn ${rxFilter === "all" ? "active" : ""}`}
                  onClick={() => setRxFilter("all")}
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={`filter-btn ${rxFilter === "otc" ? "active" : ""}`}
                  onClick={() => setRxFilter("otc")}
                >
                  Over-the-Counter (OTC)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={`filter-btn ${rxFilter === "rx" ? "active" : ""}`}
                  onClick={() => setRxFilter("rx")}
                >
                  Prescription Required (Rx)
                </button>
              </li>
            </ul>
          </div>

          <button type="button" className="btn btn-secondary btn-sm" onClick={resetFilters}>
            Reset All Filters
          </button>
        </aside>

        <div>
          <div className="shop-toolbar">
            <span className="shop-count">
              Showing <strong>{filteredProducts.length}</strong>{" "}
              {filteredProducts.length === 1 ? "formulation" : "formulations"}
            </span>

            <div className="shop-controls">
              <button
                type="button"
                className="btn btn-secondary btn-sm mobile-filter-toggle"
                onClick={() => setMobileFiltersOpen((v) => !v)}
              >
                <SlidersHorizontal size={14} />
                {mobileFiltersOpen ? "Hide Filters" : "Filters"}
              </button>

              <label htmlFor="sort-select" className="sr-only">
                Sort products
              </label>
              <select
                id="sort-select"
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Sort: Curated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="shop-empty">
              <h3>No matching formulations found</h3>
              <p>
                Try adjusting your search terms, price range, or department
                filter to explore our full dispensary catalogue.
              </p>
              <button type="button" className="btn btn-primary btn-sm" onClick={resetFilters}>
                Reset Filters
              </button>
            </div>
          ) : (
            <ProductGrid products={filteredProducts} columns={3} />
          )}
        </div>
      </section>
    </>
  );
}
