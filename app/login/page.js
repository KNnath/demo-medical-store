import React, { Suspense } from "react";
import LoginClient from "./LoginClient";

export const metadata = {
  title: "Sign In",
  description:
    "Sign in to your Verve Apothecary patient account or clinic administrator account.",
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ paddingBlock: "4rem" }}>
          Loading sign in...
        </div>
      }
    >
      <LoginClient />
    </Suspense>
  );
}
