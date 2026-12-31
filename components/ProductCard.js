"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, Plus, FileCheck2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <article className="product-card">
      <Link href={`/product/${product.slug}`} className="product-media">
        <div className="product-tag-top">
          {product.prescriptionRequired ? (
            <span className="rx-pill">
              <FileCheck2 size={12} /> Rx Required
            </span>
          ) : product.badge ? (
            <span className="product-tag-badge">{product.badge}</span>
          ) : null}
        </div>
        <Image
          src={product.image}
          alt={product.name}
          fill
          unoptimized={product.image?.startsWith("data:") || product.image?.startsWith("http")}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="product-img"
        />
      </Link>

      <div className="product-body">
        <div>
          <div className="product-meta-row">
            <span className="product-category">{product.category}</span>
            <span className="product-rating" aria-label={`Rated ${product.rating} out of 5`}>
              <Star size={12} fill="#176B4A" stroke="#176B4A" />
              {Number(product.rating || 4.8).toFixed(1)}
            </span>
          </div>

          <h3 className="product-title">
            <Link href={`/product/${product.slug}`}>{product.name}</Link>
          </h3>
          <div className="product-sub-row">
            <p className="product-volume">{product.volume}</p>
            <span
              className={`product-stock-badge ${
                (product.stock ?? 0) <= 0
                  ? "out"
                  : (product.stock ?? 0) <= 8
                  ? "low"
                  : "in"
              }`}
            >
              <span className="stock-dot" aria-hidden="true" />
              {(product.stock ?? 0) <= 0
                ? "Out of stock"
                : (product.stock ?? 0) <= 8
                ? `Only ${product.stock} left`
                : `${product.stock} in stock`}
            </span>
          </div>
        </div>

        <div className="product-footer">
          <div className="product-price-wrap">
            <span className="product-price price-num">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </span>
            {product.previousPrice && (
              <span className="product-prev-price price-num">
                ₹{Number(product.previousPrice).toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <button
            type="button"
            className="add-cart-btn"
            disabled={(product.stock ?? 0) <= 0}
            onClick={() => addItem(product, 1)}
          >
            <Plus size={14} /> {(product.stock ?? 0) <= 0 ? "Unavailable" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}
