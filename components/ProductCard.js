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
              {product.rating.toFixed(1)}
            </span>
          </div>

          <h3 className="product-title">
            <Link href={`/product/${product.slug}`}>{product.name}</Link>
          </h3>
          <p className="product-volume">{product.volume}</p>
        </div>

        <div className="product-footer">
          <div className="product-price-wrap">
            <span className="product-price price-num">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.previousPrice && (
              <span className="product-prev-price price-num">
                ₹{product.previousPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <button
            type="button"
            className="add-cart-btn"
            onClick={() => addItem(product, 1)}
          >
            <Plus size={14} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
