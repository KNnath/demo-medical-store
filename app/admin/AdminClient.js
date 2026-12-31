"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import {
  Package,
  ShieldCheck,
  MessageCircle,
  Plus,
  Pencil,
  Trash2,
  Search,
  Check,
  RotateCcw,
  Upload,
  ExternalLink,
  LogOut,
  User,
} from "lucide-react";
import AdminAuthGate from "@/components/AdminAuthGate";
import { useStore } from "@/context/StoreContext";
import { useAuth } from "@/context/AuthContext";
import "../../components/WhatsAppOrderSection.css";
import "./admin.css";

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

export default function AdminClient() {
  return (
    <AdminAuthGate>
      <AdminDashboardInner />
    </AdminAuthGate>
  );
}

function AdminDashboardInner() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "products";

  const {
    products,
    owner,
    members,
    whatsapp,
    updateProduct,
    deleteProduct,
    updateOwner,
    removeMember,
    updateWhatsapp,
    resetStoreToDefaults,
  } = useStore();

  const { currentUser, logout } = useAuth();

  const [activeTab, setActiveTab] = useState(
    ["products", "clinic", "whatsapp"].includes(initialTab)
      ? initialTab
      : "products"
  );
  const [toast, setToast] = useState("");
  const [prodSearch, setProdSearch] = useState("");

  const [ownerDraft, setOwnerDraft] = useState(null);
  const ownerForm = ownerDraft || owner;

  const [waDraft, setWaDraft] = useState(null);
  const waForm = waDraft || whatsapp;

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? "" : curr));
    }, 3200);
  };

  const filteredProducts = useMemo(() => {
    const q = prodSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) =>
      `${p.name} ${p.sku} ${p.category} ${p.subtitle}`.toLowerCase().includes(q)
    );
  }, [products, prodSearch]);

  const handleOwnerSubmit = (e) => {
    e.preventDefault();
    updateOwner(ownerForm);
    setOwnerDraft(null);
    showToast("Clinic owner & drug license details saved");
  };

  const handleWhatsappSubmit = (e) => {
    e.preventDefault();
    updateWhatsapp(waForm);
    setWaDraft(null);
    showToast("WhatsApp order settings saved");
  };

  const cleanWaPhone = (waForm.phone || "918041289400").replace(/\D/g, "");
  const previewWaUrl = `https://wa.me/${cleanWaPhone}?text=${encodeURIComponent(
    waForm.message || ""
  )}`;

  return (
    <>
      <section className="admin-header">
        <div className="container admin-header-inner">
          <div>
            <span className="eyebrow">Protected Dispensary Management</span>
            <h1 className="admin-title">Clinic &amp; Inventory Admin Panel</h1>
          </div>
          <div
            style={{
              display: "flex",
              gap: "0.65rem",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <Link href="/profile" className="btn btn-secondary btn-sm">
              <User size={14} /> {currentUser?.name || "Admin Profile"}
            </Link>
            <Link href="/" className="btn btn-secondary btn-sm">
              View Store <ExternalLink size={14} />
            </Link>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={logout}
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>
      </section>

      <div className="admin-tabs">
        <div className="container" style={{ display: "flex", gap: "0.5rem" }}>
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === "products" ? "active" : ""}`}
            onClick={() => setActiveTab("products")}
          >
            <Package size={16} /> Products &amp; Stock ({products.length})
          </button>
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === "clinic" ? "active" : ""}`}
            onClick={() => setActiveTab("clinic")}
          >
            <ShieldCheck size={16} /> Clinic Owner &amp; Team ({1 + members.length})
          </button>
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === "whatsapp" ? "active" : ""}`}
            onClick={() => setActiveTab("whatsapp")}
          >
            <MessageCircle size={16} /> WhatsApp QR &amp; Settings
          </button>
        </div>
      </div>

      <section className="container admin-body">
        {activeTab === "products" && (
          <>
            <div className="admin-toolbar">
              <div className="admin-search">
                <Search size={16} color="#78827C" />
                <input
                  type="search"
                  placeholder="Search products by name, SKU, or category..."
                  value={prodSearch}
                  onChange={(e) => setProdSearch(e.target.value)}
                />
              </div>
              <Link
                href="/admin/products/edit"
                className="btn btn-primary btn-sm"
              >
                <Plus size={15} /> Add New Product
              </Link>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Available Stock</th>
                    <th>Type</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <div className="admin-prod-cell">
                          <div className="admin-prod-thumb">
                            <Image
                              src={p.image}
                              alt={p.name}
                              fill
                              unoptimized={
                                p.image?.startsWith("data:") ||
                                p.image?.startsWith("http")
                              }
                              sizes="48px"
                              style={{ objectFit: "cover" }}
                            />
                          </div>
                          <div>
                            <div className="admin-prod-name">{p.name}</div>
                            <div className="admin-prod-sku">
                              {p.sku} · {p.volume}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>{p.category}</td>
                      <td className="price-num">
                        ₹{Number(p.price).toLocaleString("en-IN")}
                      </td>
                      <td>
                        <div className="admin-stock-inline">
                          <input
                            type="number"
                            min="0"
                            aria-label={`Stock for ${p.name}`}
                            className="admin-stock-input"
                            value={p.stock ?? 0}
                            onChange={(e) =>
                              updateProduct(p.id, {
                                stock: Math.max(0, Number(e.target.value) || 0),
                              })
                            }
                          />
                          <span
                            className={`product-stock-badge ${
                              (p.stock ?? 0) <= 0
                                ? "out"
                                : (p.stock ?? 0) <= 8
                                ? "low"
                                : "in"
                            }`}
                          >
                            {(p.stock ?? 0) <= 0
                              ? "Out"
                              : (p.stock ?? 0) <= 8
                              ? "Low"
                              : "OK"}
                          </span>
                        </div>
                      </td>
                      <td>{p.prescriptionRequired ? "Rx" : "OTC"}</td>
                      <td>
                        <div className="admin-row-actions">
                          <Link
                            href={`/admin/products/edit?id=${encodeURIComponent(p.id)}`}
                            className="admin-icon-btn"
                            title="Edit product"
                            aria-label={`Edit ${p.name}`}
                          >
                            <Pencil size={14} />
                          </Link>
                          <button
                            type="button"
                            className="admin-icon-btn danger"
                            title="Delete product"
                            onClick={() => {
                              deleteProduct(p.id);
                              showToast(`Removed "${p.name}"`);
                            }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === "clinic" && (
          <>
            <form className="admin-panel" onSubmit={handleOwnerSubmit}>
              <div className="admin-panel-head">
                <h2 className="admin-panel-title">
                  Clinic Owner &amp; Drug License Details
                </h2>
                <button type="submit" className="btn btn-primary btn-sm">
                  <Check size={15} /> Save Owner Details
                </button>
              </div>

              <div className="admin-form-grid">
                <div className="admin-field">
                  <label className="admin-label">
                    Owner / Chief Pharmacist Name
                  </label>
                  <input
                    required
                    className="admin-input"
                    value={ownerForm.name}
                    onChange={(e) =>
                      setOwnerDraft({ ...ownerForm, name: e.target.value })
                    }
                  />
                </div>

                <div className="admin-field">
                  <label className="admin-label">Role / Designation</label>
                  <input
                    required
                    className="admin-input"
                    value={ownerForm.role}
                    onChange={(e) =>
                      setOwnerDraft({ ...ownerForm, role: e.target.value })
                    }
                  />
                </div>

                <div className="admin-field">
                  <label className="admin-label">Qualification</label>
                  <input
                    className="admin-input"
                    value={ownerForm.qualification}
                    onChange={(e) =>
                      setOwnerDraft({
                        ...ownerForm,
                        qualification: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="admin-field">
                  <label className="admin-label">Retail Drug License No.</label>
                  <input
                    required
                    className="admin-input"
                    value={ownerForm.drugLicenseNo}
                    onChange={(e) =>
                      setOwnerDraft({
                        ...ownerForm,
                        drugLicenseNo: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="admin-field">
                  <label className="admin-label">License Form Type</label>
                  <input
                    className="admin-input"
                    value={ownerForm.formType}
                    onChange={(e) =>
                      setOwnerDraft({ ...ownerForm, formType: e.target.value })
                    }
                  />
                </div>

                <div className="admin-field">
                  <label className="admin-label">
                    Pharmacist Registration No.
                  </label>
                  <input
                    className="admin-input"
                    value={ownerForm.pharmacistRegNo}
                    onChange={(e) =>
                      setOwnerDraft({
                        ...ownerForm,
                        pharmacistRegNo: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="admin-field">
                  <label className="admin-label">Issuing Authority</label>
                  <input
                    className="admin-input"
                    value={ownerForm.issuingAuthority}
                    onChange={(e) =>
                      setOwnerDraft({
                        ...ownerForm,
                        issuingAuthority: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="admin-field">
                  <label className="admin-label">License Valid Until</label>
                  <input
                    className="admin-input"
                    value={ownerForm.validUntil}
                    onChange={(e) =>
                      setOwnerDraft({
                        ...ownerForm,
                        validUntil: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="admin-field">
                  <label className="admin-label">GSTIN</label>
                  <input
                    className="admin-input"
                    value={ownerForm.gstin || ""}
                    onChange={(e) =>
                      setOwnerDraft({ ...ownerForm, gstin: e.target.value })
                    }
                  />
                </div>

                <div className="admin-field">
                  <label className="admin-label">Clinic / Dispensary Name</label>
                  <input
                    className="admin-input"
                    value={ownerForm.clinicName}
                    onChange={(e) =>
                      setOwnerDraft({
                        ...ownerForm,
                        clinicName: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="admin-field">
                  <label className="admin-label">Clinic Phone</label>
                  <input
                    className="admin-input"
                    value={ownerForm.phone}
                    onChange={(e) =>
                      setOwnerDraft({ ...ownerForm, phone: e.target.value })
                    }
                  />
                </div>

                <div className="admin-field">
                  <label className="admin-label">Clinic Email</label>
                  <input
                    className="admin-input"
                    value={ownerForm.email}
                    onChange={(e) =>
                      setOwnerDraft({ ...ownerForm, email: e.target.value })
                    }
                  />
                </div>

                <div className="admin-field full">
                  <label className="admin-label">Clinic Address</label>
                  <input
                    className="admin-input"
                    value={ownerForm.clinicAddress}
                    onChange={(e) =>
                      setOwnerDraft({
                        ...ownerForm,
                        clinicAddress: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="admin-field full">
                  <label className="admin-label">Owner Photo URL or Upload</label>
                  <div className="admin-image-upload-row">
                    <div className="admin-image-preview">
                      <Image
                        src={ownerForm.photo || "/images/clinic-owner.jpg"}
                        alt={ownerForm.name}
                        fill
                        unoptimized
                        style={{ objectFit: "cover", objectPosition: "top" }}
                      />
                    </div>
                    <input
                      className="admin-input"
                      style={{ flex: 1, minWidth: "220px" }}
                      value={ownerForm.photo}
                      onChange={(e) =>
                        setOwnerDraft({ ...ownerForm, photo: e.target.value })
                      }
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
                            setOwnerDraft({ ...ownerForm, photo: url })
                          )
                        }
                      />
                    </label>
                  </div>
                </div>

                <div className="admin-field full">
                  <label className="admin-label">Clinical Bio</label>
                  <textarea
                    className="admin-textarea"
                    value={ownerForm.bio}
                    onChange={(e) =>
                      setOwnerDraft({ ...ownerForm, bio: e.target.value })
                    }
                  />
                </div>
              </div>
            </form>

            <div className="admin-panel">
              <div className="admin-panel-head">
                <h2 className="admin-panel-title">
                  Clinic Members ({members.length})
                </h2>
                <Link
                  href="/admin/members/edit"
                  className="btn btn-primary btn-sm"
                >
                  <Plus size={15} /> Add Clinic Member
                </Link>
              </div>

              <div className="admin-members-list">
                {members.map((m) => (
                  <div key={m.id} className="admin-member-item">
                    <div style={{ display: "flex", gap: "0.85rem" }}>
                      <div className="admin-prod-thumb">
                        <Image
                          src={m.photo || "/images/about-lab.jpg"}
                          alt={m.name}
                          fill
                          unoptimized
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>
                          {m.name}
                        </div>
                        <div
                          style={{
                            fontSize: "0.78rem",
                            color: "var(--brand-green)",
                          }}
                        >
                          {m.role}
                        </div>
                        <div
                          style={{
                            fontSize: "0.78rem",
                            color: "var(--text-secondary)",
                          }}
                        >
                          {m.qualification}
                        </div>
                        {m.licenseNo && (
                          <div
                            style={{
                              fontSize: "0.74rem",
                              color: "var(--text-muted)",
                            }}
                          >
                            Reg: {m.licenseNo}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="admin-row-actions">
                      <Link
                        href={`/admin/members/edit?id=${encodeURIComponent(m.id)}`}
                        className="admin-icon-btn"
                        title="Edit member"
                        aria-label={`Edit ${m.name}`}
                      >
                        <Pencil size={14} />
                      </Link>
                      <button
                        type="button"
                        className="admin-icon-btn danger"
                        title="Remove member"
                        onClick={() => {
                          removeMember(m.id);
                          showToast(`Removed "${m.name}" from team`);
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === "whatsapp" && (
          <div className="admin-panel">
            <div className="admin-panel-head">
              <h2 className="admin-panel-title">
                WhatsApp Medicine Order &amp; QR Configuration
              </h2>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  resetStoreToDefaults();
                  setOwnerDraft(null);
                  setWaDraft(null);
                  showToast(
                    "Restored default products, clinic, and WhatsApp data"
                  );
                }}
              >
                <RotateCcw size={14} /> Reset All Data to Defaults
              </button>
            </div>

            <div className="admin-wa-preview">
              <form onSubmit={handleWhatsappSubmit} className="admin-form-grid">
                <div className="admin-field">
                  <label className="admin-label">
                    WhatsApp Number (Digits with Country Code)
                  </label>
                  <input
                    required
                    className="admin-input"
                    value={waForm.phone}
                    onChange={(e) =>
                      setWaDraft({ ...waForm, phone: e.target.value })
                    }
                    placeholder="918041289400"
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Display Phone Number</label>
                  <input
                    required
                    className="admin-input"
                    value={waForm.displayPhone}
                    onChange={(e) =>
                      setWaDraft({ ...waForm, displayPhone: e.target.value })
                    }
                    placeholder="+91 80 4128 9400"
                  />
                </div>
                <div className="admin-field full">
                  <label className="admin-label">
                    Pre-filled Order Message
                  </label>
                  <textarea
                    className="admin-textarea"
                    value={waForm.message}
                    onChange={(e) =>
                      setWaDraft({ ...waForm, message: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field full">
                  <label className="admin-label">
                    Dispensary WhatsApp Hours
                  </label>
                  <input
                    className="admin-input"
                    value={waForm.hours}
                    onChange={(e) =>
                      setWaDraft({ ...waForm, hours: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field full">
                  <button type="submit" className="btn btn-primary btn-sm">
                    <Check size={15} /> Save WhatsApp Settings
                  </button>
                </div>
              </form>

              <div className="whatsapp-qr-panel">
                <div className="qr-frame">
                  <QRCodeSVG
                    value={previewWaUrl}
                    size={168}
                    bgColor="#FFFFFF"
                    fgColor="#17251F"
                    level="M"
                  />
                </div>
                <p className="qr-caption">Live QR Preview</p>
                <span className="qr-subcaption">{waForm.displayPhone}</span>
              </div>
            </div>
          </div>
        )}
      </section>

      {toast && (
        <div className="admin-toast" role="status">
          <Check size={16} />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
