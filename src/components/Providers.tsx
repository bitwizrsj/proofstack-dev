"use client";

import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      {children}
      <Toaster 
        theme="dark" 
        position="bottom-right" 
        toastOptions={{
          style: { 
            background: "#0a0a0a", 
            border: "1px solid rgba(255,255,255,0.08)", 
            color: "#fff", 
            fontFamily: "JetBrains Mono, monospace", 
            fontSize: "13px", 
            borderRadius: "4px" 
          }
        }} 
      />
    </SessionProvider>
  );
}
