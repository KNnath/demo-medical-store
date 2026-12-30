import React, { Suspense } from "react";
import ShopClient from "./ShopClient";

export const metadata = {
  title: "Shop Formulations",
  description:
    "Explore prescription medicines, bioavailable vitamins, dermatology serums, first aid, baby care, and medical diagnostics.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ paddingBlock: "4rem" }}>
          Loading dispensary catalogue...
        </div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}
