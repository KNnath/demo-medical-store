import React, { Suspense } from "react";
import AdminClient from "./AdminClient";

export const metadata = {
  title: "Admin Panel",
  description:
    "Manage dispensary products, available stock, clinic owner drug license details, clinic team members, and WhatsApp order settings.",
};

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ paddingBlock: "4rem" }}>
          Loading Admin Panel...
        </div>
      }
    >
      <AdminClient />
    </Suspense>
  );
}
