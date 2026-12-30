"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import "./CartDrawer.css";

export default function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();

  const hasRxItems = items.some((item) => item.prescriptionRequired);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="drawer-backdrop"
            onClick={closeCart}
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
          >
            <div className="cart-drawer-header">
              <h2 className="cart-drawer-title">
                Your Bag <span className="cart-drawer-count">({itemCount})</span>
              </h2>
              <button
                type="button"
                className="icon-btn"
                onClick={closeCart}
                aria-label="Close shopping bag"
              >
                <X size={20} strokeWidth={1.6} />
              </button>
            </div>

            <div className="cart-drawer-body">
              {items.length === 0 ? (
                <div className="cart-empty">
                  <div className="cart-empty-icon">
                    <ShoppingBag size={22} strokeWidth={1.5} />
                  </div>
                  <h3>Your bag is currently empty</h3>
                  <p>
                    Explore pharmacist-curated supplements, dermatology essentials,
                    and home diagnostics.
                  </p>
                  <Link
                    href="/shop"
                    className="btn btn-primary btn-sm"
                    onClick={closeCart}
                  >
                    Continue Shopping <ArrowRight size={15} />
                  </Link>
                </div>
              ) : (
                <>
                  <div className="cart-items-list">
                    {items.map((item) => (
                      <div key={item.id} className="cart-item">
                        <Link
                          href={`/product/${item.slug}`}
                          className="cart-item-img-wrap"
                          onClick={closeCart}
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="78px"
                            className="cart-item-img"
                          />
                        </Link>

                        <div className="cart-item-info">
                          <div className="cart-item-top">
                            <div>
                              <Link
                                href={`/product/${item.slug}`}
                                className="cart-item-name"
                                onClick={closeCart}
                              >
                                {item.name}
                              </Link>
                              <div className="cart-item-meta">
                                {item.volume || item.category}
                              </div>
                            </div>
                            <button
                              type="button"
                              className="cart-item-remove"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                            >
                              <Trash2 size={15} strokeWidth={1.6} />
                            </button>
                          </div>

                          <div className="cart-item-bottom">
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
                            <span className="cart-item-price price-num">
                              ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {hasRxItems && (
                    <div className="cart-rx-notice">
                      <strong>Prescription Verification Required:</strong> Your bag
                      contains an Rx-regulated therapy. A licensed pharmacist will
                      verify your valid prescription prior to dispatch.
                    </div>
                  )}
                </>
              )}
            </div>

            {items.length > 0 && (
              <div className="cart-drawer-footer">
                <div className="cart-subtotal-row">
                  <span className="cart-subtotal-label">Subtotal</span>
                  <span className="cart-subtotal-value price-num">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <p className="cart-tax-note">
                  Inclusive of GST. Complimentary temperature-safe delivery on orders
                  above ₹1,499.
                </p>
                <div className="cart-footer-actions">
                  <Link
                    href="/shop"
                    className="btn btn-secondary btn-sm"
                    onClick={closeCart}
                  >
                    Continue Shopping
                  </Link>
                  <Link
                    href="/cart"
                    className="btn btn-primary btn-sm"
                    onClick={closeCart}
                  >
                    View Bag &amp; Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
