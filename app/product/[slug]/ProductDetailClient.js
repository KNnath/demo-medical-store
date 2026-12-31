"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Star,
  Plus,
  Minus,
  Check,
  FileCheck2,
  ChevronRight,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";
import ProductGrid from "@/components/ProductGrid";
import "./product.css";

export default function ProductDetailClient({
  slug,
  initialProduct,
  initialRelated = [],
}) {
  const { addItem } = useCart();
  const { hydrated, getProductBySlug, getRelatedProducts } = useStore();

  const liveProduct = getProductBySlug(slug);
  const product = liveProduct || initialProduct;
  const related = liveProduct
    ? getRelatedProducts(liveProduct, 4)
    : initialRelated;

  if (!product && hydrated) {
    return (
      <div className="container" style={{ paddingBlock: "5rem", textAlign: "center" }}>
        <h1 className="section-title" style={{ marginInline: "auto" }}>
          Formulation not found
        </h1>
        <p style={{ marginTop: "0.75rem", color: "var(--text-secondary)" }}>
          This product may have been removed or its slug was updated.
        </p>
        <Link href="/shop" className="btn btn-primary" style={{ marginTop: "1.5rem" }}>
          Browse Dispensary Catalogue
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container" style={{ paddingBlock: "5rem" }}>
        Loading formulation...
      </div>
    );
  }

  return (
    <ProductDetailInner
      key={product.id}
      product={product}
      related={related}
      addItem={addItem}
    />
  );
}

function ProductDetailInner({ product, related, addItem }) {
  const images = product.gallery?.length ? product.gallery : [product.image];
  const [activeImage, setActiveImage] = useState(images[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("ingredients");
  const stockCount = product.stock ?? 0;
  const isOutOfStock = stockCount <= 0;

  return (
    <>
      <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
        <div className="container pdp-breadcrumb-list">
          <Link href="/" className="pdp-breadcrumb-link">
            Home
          </Link>
          <ChevronRight size={13} />
          <Link href="/shop" className="pdp-breadcrumb-link">
            Shop
          </Link>
          <ChevronRight size={13} />
          <Link
            href={`/shop?category=${product.categorySlug}`}
            className="pdp-breadcrumb-link"
          >
            {product.category}
          </Link>
          <ChevronRight size={13} />
          <span style={{ color: "var(--text-primary)" }}>{product.name}</span>
        </div>
      </nav>

      <section className="container pdp-main">
        <div className="pdp-gallery">
          <div className="pdp-stage">
            <Image
              src={activeImage}
              alt={product.name}
              fill
              priority
              unoptimized={activeImage?.startsWith("data:") || activeImage?.startsWith("http")}
              sizes="(max-width: 960px) 100vw, 50vw"
              className="pdp-stage-img"
            />
          </div>

          {images.length > 1 && (
            <div className="pdp-thumbs">
              {images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  className={`pdp-thumb ${activeImage === img ? "active" : ""}`}
                  onClick={() => setActiveImage(img)}
                  aria-label={`View image ${i + 1}`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    fill
                    unoptimized={img?.startsWith("data:") || img?.startsWith("http")}
                    sizes="78px"
                    style={{ objectFit: "cover" }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pdp-info">
          <div className="pdp-meta-top">
            <span className="eyebrow">{product.category}</span>
            <span className="pdp-rating">
              <Star size={14} fill="#176B4A" stroke="#176B4A" />
              <strong style={{ color: "var(--text-primary)" }}>
                {product.rating.toFixed(1)}
              </strong>
              <span>({product.reviewCount} verified reviews)</span>
            </span>
          </div>

          <h1 className="pdp-title">{product.name}</h1>
          <p className="pdp-subtitle">{product.subtitle}</p>

          <div className="pdp-price-block">
            <span className="pdp-price price-num">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </span>
            {product.previousPrice && (
              <span className="pdp-prev-price price-num">
                ₹{Number(product.previousPrice).toLocaleString("en-IN")}
              </span>
            )}
            <span className="pdp-tax-tag">
              {product.volume} · Incl. of all taxes
            </span>
          </div>

          <div style={{ marginTop: "-0.35rem" }}>
            <span
              className={`product-stock-badge ${
                isOutOfStock ? "out" : stockCount <= 8 ? "low" : "in"
              }`}
              style={{ fontSize: "0.8rem", padding: "0.28rem 0.7rem" }}
            >
              <span className="stock-dot" aria-hidden="true" />
              {isOutOfStock
                ? "Currently Out of Stock"
                : stockCount <= 8
                ? `Low Stock · Only ${stockCount} units available`
                : `Available Stock: ${stockCount} units ready to dispatch`}
            </span>
          </div>

          {product.prescriptionRequired && (
            <div className="pdp-rx-box" role="note">
              <FileCheck2 size={20} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Valid Prescription Required (Schedule H)</strong>
                <p style={{ marginTop: "0.2rem" }}>
                  This medicine cannot be dispensed without a valid prescription
                  from a registered medical practitioner. Adding to bag initiates
                  pharmacist Rx verification prior to dispatch.
                </p>
              </div>
            </div>
          )}

          <p className="pdp-desc">{product.description}</p>

          <ul className="pdp-highlights">
            {product.highlights.map((h) => (
              <li key={h}>
                <Check size={16} strokeWidth={2} />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="pdp-purchase-row">
            <div className="pdp-qty">
              <button
                type="button"
                className="pdp-qty-btn"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>
              <span className="pdp-qty-val">{quantity}</span>
              <button
                type="button"
                className="pdp-qty-btn"
                disabled={isOutOfStock || quantity >= stockCount}
                onClick={() => setQuantity((q) => Math.min(stockCount, q + 1))}
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary pdp-add-btn"
              disabled={isOutOfStock}
              onClick={() => addItem(product, quantity)}
            >
              <ShoppingBag size={16} />
              {isOutOfStock
                ? "Out of Stock"
                : product.prescriptionRequired
                ? "Add for Rx Verification"
                : "Add to Bag"}
            </button>
          </div>

          <div className="pdp-details-tabs">
            <div className="pdp-tab-headers" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "ingredients"}
                className={`pdp-tab-btn ${activeTab === "ingredients" ? "active" : ""}`}
                onClick={() => setActiveTab("ingredients")}
              >
                Ingredients
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "usage"}
                className={`pdp-tab-btn ${activeTab === "usage" ? "active" : ""}`}
                onClick={() => setActiveTab("usage")}
              >
                Usage Instructions
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "info"}
                className={`pdp-tab-btn ${activeTab === "info" ? "active" : ""}`}
                onClick={() => setActiveTab("info")}
              >
                Product Information
              </button>
            </div>

            <div className="pdp-tab-panel" role="tabpanel">
              {activeTab === "ingredients" && (
                <ul className="pdp-ingredients-list">
                  {product.ingredients.map((ing) => (
                    <li key={ing}>{ing}</li>
                  ))}
                </ul>
              )}
              {activeTab === "usage" && <p>{product.usage}</p>}
              {activeTab === "info" && (
                <div className="pdp-meta-table">
                  <span className="pdp-meta-key">SKU</span>
                  <span className="pdp-meta-val">{product.sku}</span>
                  <span className="pdp-meta-key">Pack Size</span>
                  <span className="pdp-meta-val">{product.volume}</span>
                  <span className="pdp-meta-key">Manufacturer</span>
                  <span className="pdp-meta-val">{product.manufacturer}</span>
                  <span className="pdp-meta-key">Dispensing</span>
                  <span className="pdp-meta-val">
                    {product.prescriptionRequired
                      ? "Prescription Required"
                      : "Over-the-Counter (OTC)"}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="pdp-related">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Complementary Care</span>
            <h2 className="section-title">Related formulations.</h2>
          </div>
          <ProductGrid products={related} columns={4} />
        </div>
      </section>
    </>
  );
}
