"use client";

import { useEffect, useState } from "react";

export type RegionChoice = "india" | "global";

export function detectClientIsIndia(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (
      tz === "Asia/Kolkata" ||
      tz === "Asia/Calcutta" ||
      tz.includes("Kolkata") ||
      tz.includes("Calcutta")
    ) {
      return true;
    }
    if (new Date().getTimezoneOffset() === -330) {
      return true;
    }
    const langs = navigator.languages || [navigator.language];
    if (langs.some((l) => l?.toLowerCase().endsWith("-in") || l?.toLowerCase() === "hi")) {
      return true;
    }
  } catch {
    // ignore
  }
  return false;
}

// Deduplicated per-page-load IP country lookup so VPN changes take effect on refresh
let ipRegionPromise: Promise<RegionChoice> | null = null;

export function resolveIpRegion(forceFresh = false): Promise<RegionChoice> {
  if (forceFresh || !ipRegionPromise) {
    ipRegionPromise = (async () => {
      try {
        const res = await fetch("https://api.country.is/", {
          cache: "no-store",
          signal: AbortSignal.timeout(3500),
        });
        if (res.ok) {
          const data = await res.json();
          const code = String(data?.country || "").trim().toUpperCase();
          if (code === "IN") return "india";
          if (code.length === 2) return "global";
        }
      } catch {
        // try secondary endpoint
      }

      try {
        const res = await fetch("https://ipapi.co/country_code/", {
          cache: "no-store",
          signal: AbortSignal.timeout(3500),
        });
        if (res.ok) {
          const code = (await res.text()).trim().toUpperCase();
          if (code === "IN") return "india";
          if (code.length === 2) return "global";
        }
      } catch {
        // fallback to client timezone/locale only if offline
      }

      return detectClientIsIndia() ? "india" : "global";
    })();
  }
  return ipRegionPromise;
}

export function useUserRegion(
  initialRegion: "india" | "global" | "auto" = "auto",
  refreshTrigger?: boolean
): RegionChoice {
  const [region, setRegion] = useState<RegionChoice>(
    initialRegion === "india" ? "india" : "global"
  );

  useEffect(() => {
    if (initialRegion === "india" || initialRegion === "global") {
      setRegion(initialRegion);
      return;
    }

    let cancelled = false;
    resolveIpRegion(Boolean(refreshTrigger)).then((resolved) => {
      if (!cancelled) setRegion(resolved);
    });

    return () => {
      cancelled = true;
    };
  }, [initialRegion, refreshTrigger]);

  return region;
}

export function TrackPriceLabel({
  priceInr,
  priceUsd,
  initialRegion = "auto",
  prefix = "MOD 1 FREE · ",
}: {
  priceInr: number;
  priceUsd: number;
  initialRegion?: "india" | "global" | "auto";
  prefix?: string;
}) {
  const region = useUserRegion(initialRegion);
  const priceText = region === "india" ? `₹${priceInr}` : `$${priceUsd}`;
  return (
    <>
      {prefix}
      {priceText}
    </>
  );
}
