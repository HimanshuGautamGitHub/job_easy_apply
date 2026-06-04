"use client";

import { Toaster } from "react-hot-toast";

export function ToastProvider() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 4000,
        style: {
          background: "oklch(100% 0 0)",
          color: "oklch(20% 0.02 240)",
          border: "1px solid oklch(90% 0.006 240)",
          borderRadius: "12px",
          padding: "16px",
          fontSize: "14px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        },
        success: {
          duration: 3000,
          iconTheme: {
            primary: "oklch(68% 0.21 250)",
            secondary: "white",
          },
        },
        error: {
          duration: 4000,
          iconTheme: {
            primary: "oklch(60% 0.20 25)",
            secondary: "white",
          },
        },
      }}
    />
  );
}
