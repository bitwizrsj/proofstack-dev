"use client";

import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";
import { useTheme } from "@/components/ThemeProvider";

export default function Providers({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();

  return (
    <SessionProvider>
      {children}
      <Toaster 
        theme={theme} 
        position="bottom-right" 
        toastOptions={{
          style: { 
            background: "var(--panel-bg)", 
            border: "1px solid var(--panel-border)", 
            color: "var(--fg-color)", 
            fontFamily: "JetBrains Mono, monospace", 
            fontSize: "13px", 
            borderRadius: "4px" 
          }
        }} 
      />
    </SessionProvider>
  );
}
