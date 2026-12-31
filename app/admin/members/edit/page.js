import React, { Suspense } from "react";
import MemberEditClient from "./MemberEditClient";

export const metadata = {
  title: "Edit Clinic Member | Admin",
  description: "Edit or add a clinic team member.",
};

export default function MemberEditPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ paddingBlock: "4rem" }}>
          Loading member editor...
        </div>
      }
    >
      <MemberEditClient />
    </Suspense>
  );
}
