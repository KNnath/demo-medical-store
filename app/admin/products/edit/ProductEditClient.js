"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Check, Upload, Trash2 } from "lucide-react";
import AdminAuthGate from "@/components/AdminAuthGate";
import { useStore } from "@/context/StoreContext";
import { categories } from "@/data/categories";
import "../../admin.css";

const presetProductImages = [
  "/images/prod-vitamin-d3.jpg",
  "/images/prod-magnesium.jpg",
  "/images/prod-serum.jpg",
  "/images/prod-firstaid.jpg",
  "/images/prod-thermometer.jpg",
  "/images/prod-baby-balm.jpg",
  "/images/prod-rx-inhaler.jpg",
  "/images/prod-omega3.jpg",
];

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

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

export default function ProductEditClient() {
  return (
    <AdminAuthGate>
      <ProductEditInner />
    </AdminAuthGate>
  );
}

function ProductEditInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const productId = searchParams.get("id");

  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const existingProduct = productId
    ? products.find((p) => p.id === productId)
    : null;

  const [form, setForm] = useState(() => {
    if (existingProduct) {
      return {
        name: existingProduct.name || "",
        subtitle: existingProduct.subtitle || "",
        slug: existingProduct.slug || "",
        categorySlug: existingProduct.categorySlug || "vitamins-supplements",
        price: existingProduct.price ?? "",
        previousPrice: existingProduct.previousPrice ?? "",
        stock: existingProduct.stock ?? 0,
        volume: existingProduct.volume || "",
        sku: existingProduct.sku || "",
        manufacturer: existingProduct.manufacturer || "",
        badge: existingProduct.badge || "",
        prescriptionRequired: Boolean(existingProduct.prescriptionRequired),
        featured: Boolean(existingProduct.featured),
        image: existingProduct.image || "/images/prod-vitamin-d3.jpg",
        description: existingProduct.description || "",
        ingredientsText: (existingProduct.ingredients || []).join("\n"),
        usage: existingProduct.usage || "",
        highlightsText: (existingProduct.highlights || []).join("\n"),
      };
    }
    return {
      name: "",
      subtitle: "",
      slug: "",
      categorySlug: "vitamins-supplements",
      price: "",
      previousPrice: "",
      stock: 25,
      volume: "",
      sku: `VA-NEW-${Math.floor(100 + Math.random() * 900)}`,
      manufacturer: "",
      badge: "",
      prescriptionRequired: false,
      featured: true,
      image: "/images/prod-vitamin-d3.jpg",
      description: "",
      ingredientsText: "",
      usage: "",
      highlightsText: "",
    };
  });

  if (productId && !existingProduct) {
    return (
      <section className="container" style={{ paddingBlock: "4rem" }}>
        <h1 style={{ fontSize: "1.6rem" }}>Product not found</h1>
        <p style={{ marginTop: "0.5rem", color: "var(--text-secondary)" }}>
          The requested product could not be found in the dispensary catalog.
        </p>
        <Link href="/admin" className="btn btn-primary btn-sm" style={{ marginTop: "1.25rem" }}>
          <ArrowLeft size={15} /> Back to Admin Panel
        </Link>
      </section>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const cat = categories.find((c) => c.slug === form.categorySlug);
    const computedSlug =
      form.slug.trim() ||
      `${slugify(form.name)}-${Date.now().toString().slice(-4)}`;

    const payload = {
      name: form.name.trim(),
      subtitle: form.subtitle.trim(),
      slug: computedSlug,
      category: cat ? cat.name : "Vitamins & Supplements",
      categorySlug: form.categorySlug,
      price: Number(form.price) || 0,
      previousPrice: form.previousPrice ? Number(form.previousPrice) : null,
      stock: Math.max(0, Number(form.stock) || 0),
      volume: form.volume.trim() || "1 Unit",
      sku: form.sku.trim() || `VA-${Date.now().toString().slice(-5)}`,
      manufacturer: form.manufacturer.trim() || "Verve Formulations",
      badge: form.badge.trim() || null,
      prescriptionRequired: Boolean(form.prescriptionRequired),
      featured: Boolean(form.featured),
      image: form.image.trim() || "/images/prod-vitamin-d3.jpg",
      gallery: [form.image.trim() || "/images/prod-vitamin-d3.jpg"],
      description: form.description.trim(),
      ingredients: form.ingredientsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      usage: form.usage.trim(),
      highlights: form.highlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    if (existingProduct) {
      updateProduct(existingProduct.id, payload);
    } else {
      addProduct(payload);
    }
    router.push("/admin?tab=products");
  };

  const handleDelete = () => {
    if (!existingProduct) return;
    deleteProduct(existingProduct.id);
    router.push("/admin?tab=products");
  };

  return (
    <>
      <section className="admin-header">
        <div className="container admin-header-inner">
          <div>
            <Link
              href="/admin?tab=products"
              className="eyebrow"
              style={{ textDecoration: "none" }}
            >
              <ArrowLeft size={13} /> Back to Admin Panel
            </Link>
            <h1 className="admin-title">
              {existingProduct
                ? `Edit Product: ${existingProduct.name}`
                : "Add New Product"}
            </h1>
          </div>
          {existingProduct && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleDelete}
              style={{ color: "#9b2c2c", borderColor: "#e6c6c6" }}
            >
              <Trash2 size={14} /> Delete Product
            </button>
          )}
        </div>
      </section>

      <section className="container admin-body">
        <form className="admin-panel" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label className="admin-label">Product Name *</label>
              <input
                required
                className="admin-input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Solis D3 + K2 Liposomal Drops"
              />
            </div>

            <div className="admin-field">
              <label className="admin-label">Subtitle / Strength</label>
              <input
                className="admin-input"
                value={form.subtitle}
                onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                placeholder="e.g. 2000 IU Cholecalciferol + MK-7"
              />
            </div>

            <div className="admin-field">
              <label className="admin-label">Category *</label>
              <select
                className="admin-select"
                value={form.categorySlug}
                onChange={(e) =>
                  setForm({ ...form, categorySlug: e.target.value })
                }
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-field">
              <label className="admin-label">Available Stock (Units) *</label>
              <input
                required
                type="number"
                min="0"
                className="admin-input"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
              />
            </div>

            <div className="admin-field">
              <label className="admin-label">Price (₹) *</label>
              <input
                required
                type="number"
                min="1"
                className="admin-input"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>

            <div className="admin-field">
              <label className="admin-label">MRP / Previous Price (₹)</label>
              <input
                type="number"
                min="0"
                className="admin-input"
                value={form.previousPrice}
                onChange={(e) =>
                  setForm({ ...form, previousPrice: e.target.value })
                }
                placeholder="Optional"
              />
            </div>

            <div className="admin-field">
              <label className="admin-label">Pack Size / Volume</label>
              <input
                className="admin-input"
                value={form.volume}
                onChange={(e) => setForm({ ...form, volume: e.target.value })}
                placeholder="e.g. 30 ml / 60 Capsules"
              />
            </div>

            <div className="admin-field">
              <label className="admin-label">SKU</label>
              <input
                className="admin-input"
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
              />
            </div>

            <div className="admin-field">
              <label className="admin-label">Manufacturer</label>
              <input
                className="admin-input"
                value={form.manufacturer}
                onChange={(e) =>
                  setForm({ ...form, manufacturer: e.target.value })
                }
              />
            </div>

            <div className="admin-field">
              <label className="admin-label">Badge Label (Optional)</label>
              <input
                className="admin-input"
                value={form.badge}
                onChange={(e) => setForm({ ...form, badge: e.target.value })}
                placeholder="e.g. Bestseller, Pharmacist Pick"
              />
            </div>

            <div className="admin-field full">
              <label className="admin-label">Product Image URL or Upload</label>
              <div className="admin-image-upload-row">
                <div className="admin-image-preview">
                  <Image
                    src={form.image || "/images/prod-vitamin-d3.jpg"}
                    alt="Preview"
                    fill
                    unoptimized
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <input
                  className="admin-input"
                  style={{ flex: 1, minWidth: "220px" }}
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="/images/prod-vitamin-d3.jpg or https://..."
                />
                <label
                  className="btn btn-secondary btn-sm"
                  style={{ cursor: "pointer" }}
                >
                  <Upload size={14} /> Upload Image
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) =>
                      fileToDataUrl(e.target.files?.[0], (url) =>
                        setForm((prev) => ({ ...prev, image: url }))
                      )
                    }
                  />
                </label>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "0.4rem",
                  marginTop: "0.5rem",
                  flexWrap: "wrap",
                }}
              >
                {presetProductImages.map((img) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setForm({ ...form, image: img })}
                    style={{
                      fontSize: "0.72rem",
                      padding: "0.2rem 0.45rem",
                      border: "1px solid var(--border)",
                      backgroundColor:
                        form.image === img
                          ? "var(--light-green)"
                          : "var(--bg-primary)",
                    }}
                  >
                    {img.replace("/images/", "")}
                  </button>
                ))}
              </div>
            </div>

            <div className="admin-field full">
              <label className="admin-label">Description</label>
              <textarea
                className="admin-textarea"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Clinical description of the product..."
              />
            </div>

            <div className="admin-field">
              <label className="admin-label">Ingredients (one per line)</label>
              <textarea
                className="admin-textarea"
                value={form.ingredientsText}
                onChange={(e) =>
                  setForm({ ...form, ingredientsText: e.target.value })
                }
                placeholder="Vitamin D3 — 2000 IU"
              />
            </div>

            <div className="admin-field">
              <label className="admin-label">
                Clinical Highlights (one per line)
              </label>
              <textarea
                className="admin-textarea"
                value={form.highlightsText}
                onChange={(e) =>
                  setForm({ ...form, highlightsText: e.target.value })
                }
                placeholder="NABL-accredited lab assayed"
              />
            </div>

            <div className="admin-field full">
              <label className="admin-label">Usage Instructions</label>
              <textarea
                className="admin-textarea"
                value={form.usage}
                onChange={(e) => setForm({ ...form, usage: e.target.value })}
                placeholder="Dosage and administration instructions..."
              />
            </div>

            <div className="admin-field full">
              <div className="admin-checkbox-row">
                <label className="admin-checkbox">
                  <input
                    type="checkbox"
                    checked={form.prescriptionRequired}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        prescriptionRequired: e.target.checked,
                      })
                    }
                  />
                  <span>Prescription Required (Rx)</span>
                </label>
                <label className="admin-checkbox">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm({ ...form, featured: e.target.checked })
                    }
                  />
                  <span>Show on Home Page</span>
                </label>
              </div>
            </div>
          </div>

          <div className="admin-form-actions">
            <Link href="/admin?tab=products" className="btn btn-secondary btn-sm">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary btn-sm">
              <Check size={15} />
              {existingProduct ? "Save Product Changes" : "Add Product"}
            </button>
          </div>
        </form>
      </section>
    </>
  );
}
