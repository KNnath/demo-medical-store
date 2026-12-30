import React from "react";
import ProductCard from "./ProductCard";
import "./ProductGrid.css";

export default function ProductGrid({ products, columns = 4 }) {
  return (
    <div className={`product-grid ${columns === 3 ? "cols-3" : ""}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
