"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Minus, Trash2, ArrowRight, ShoppingBag, CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import "./cart.css";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, clearCart, hydrated } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const deliveryFee = subtotal === 0 || subtotal >= 1499 ? 0 : 95;
  const total = subtotal + deliveryFee;
  const hasRx = items.some((i) => i.prescriptionRequired);

  const handleCheckout = () => {
    setOrderPlaced(true);
    clearCart();
  };

  return (
    <>
      <section className="cart-page-header">
        <div className="container">
          <span className="eyebrow">Dispensary Bag</span>
          <h1 className="cart-page-title">Your Order Summary</h1>
        </div>
      </section>

      <div className="container">
        {!hydrated ? (
          <div style={{ paddingBlock: "4rem", color: "var(--text-secondary)" }}>
            Loading your bag...
          </div>
        ) : orderPlaced ? (
          <div className="cart-empty-page">
            <CheckCircle2 size={40} strokeWidth={1.5} color="#176B4A" />
            <h2>Order Request Received</h2>
            <p style={{ color: "var(--text-secondary)", maxWidth: "46ch" }}>
              Thank you for choosing Verve Apothecary. A confirmation summary
              has been logged for this demonstration. Any Rx-regulated items
              would now enter pharmacist prescription review.
            </p>
            <Link href="/shop" className="btn btn-primary">
              Continue Shopping <ArrowRight size={15} />
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="cart-empty-page">
            <ShoppingBag size={36} strokeWidth={1.5} color="#78827C" />
            <h2>Your bag is empty</h2>
            <p style={{ color: "var(--text-secondary)", maxWidth: "42ch" }}>
              Browse our clinical supplements, dermatology serums, and home
              diagnostics to begin your order.
            </p>
            <Link href="/shop" className="btn btn-primary">
              Explore Formulations <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="cart-page-grid">
            <div className="cart-table">
              {items.map((item) => (
                <div key={item.id} className="cart-row">
                  <Link href={`/product/${item.slug}`} className="cart-row-media">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="96px"
                      style={{ objectFit: "cover" }}
                    />
                  </Link>

                  <div className="cart-row-details">
                    <Link href={`/product/${item.slug}`} className="cart-row-title">
                      {item.name}
                    </Link>
                    <span className="cart-row-meta">
                      {item.category} · {item.volume}
                    </span>
                    <span className="cart-row-meta price-num">
                      ₹{item.price.toLocaleString("en-IN")} each
                    </span>
                    {item.prescriptionRequired && (
                      <span className="rx-pill" style={{ alignSelf: "flex-start", marginTop: "0.25rem" }}>
                        Rx Verification Required
                      </span>
                    )}
                  </div>

                  <div className="cart-row-actions">
                    <span className="cart-row-total price-num">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </span>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <div className="qty-control">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="qty-val">{item.quantity}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="cart-item-remove"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="cart-summary-card">
              <h2 style={{ fontSize: "1.2rem" }}>Order Summary</h2>

              <div className="summary-line">
                <span>Subtotal</span>
                <span className="price-num">₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="summary-line">
                <span>Temperature-Safe Delivery</span>
                <span className="price-num">
                  {deliveryFee === 0 ? "Complimentary" : `₹${deliveryFee}`}
                </span>
              </div>

              <div className="summary-total">
                <span>Total (Incl. GST)</span>
                <span className="price-num">₹{total.toLocaleString("en-IN")}</span>
              </div>

              {hasRx && (
                <div className="cart-rx-notice" style={{ marginTop: 0 }}>
                  Your order includes an Rx-regulated item. Our dispensary team
                  will request your valid prescription upload after order
                  submission.
                </div>
              )}

              <button
                type="button"
                className="btn btn-primary"
                style={{ width: "100%" }}
                onClick={handleCheckout}
              >
                Proceed to Demo Checkout <ArrowRight size={15} />
              </button>

              <Link
                href="/shop"
                className="btn btn-secondary"
                style={{ width: "100%" }}
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
