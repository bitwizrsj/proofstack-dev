import { headers } from "next/headers";

export type DetectedRegion = "india" | "global" | "auto";

export async function detectServerRegion(): Promise<DetectedRegion> {
  try {
    const h = await headers();
    const country = (
      h.get("x-vercel-ip-country") ||
      h.get("cf-ipcountry") ||
      h.get("cloudfront-viewer-country") ||
      h.get("x-country-code") ||
      ""
    )
      .trim()
      .toUpperCase();

    if (country === "IN") return "india";
    if (country.length === 2) return "global";
  } catch {
    // fallback to client-side IP detection
  }
  return "auto";
}
