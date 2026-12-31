import React, { Suspense } from "react";
import ProductEditClient from "./ProductEditClient";

export const metadata = {
  title: "Edit Product | Admin",
  description: "Edit or add product details and available stock.",
};

export default function ProductEditPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ paddingBlock: "4rem" }}>
          Loading product editor...
        </div>
      }
    >
      <ProductEditClient />
    </Suspense>
  );
}
