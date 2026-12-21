import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { getCourseById, type CourseId } from "@/lib/courses";

export async function hasUserUnlockedTrack(
  userId: string | undefined | null,
  userRole: string | undefined | null,
  trackId: CourseId
): Promise<boolean> {
  if (userRole === "ADMIN") return true;
  if (!userId) return false;
  if (!(prisma as any).trackPurchase) return false;

  const purchase = await prisma.trackPurchase.findFirst({
    where: {
      userId,
      trackId,
      status: "paid",
    },
    select: { id: true },
  });

  return Boolean(purchase);
}

export async function getUserUnlockedTracks(
  userId: string | undefined | null,
  userRole: string | undefined | null
): Promise<Set<CourseId>> {
  if (userRole === "ADMIN") {
    return new Set<CourseId>(["java", "javascript", "react"]);
  }
  if (!userId) return new Set<CourseId>();
  if (!(prisma as any).trackPurchase) return new Set<CourseId>();

  const purchases = await prisma.trackPurchase.findMany({
    where: { userId, status: "paid" },
    select: { trackId: true },
  });

  return new Set(purchases.map((p) => p.trackId as CourseId));
}

export async function isQuestionUnlockedForUser(
  userId: string | undefined | null,
  userRole: string | undefined | null,
  trackId: CourseId,
  categoryIndex: number
): Promise<boolean> {
  if (userRole === "ADMIN") return true;
  const course = getCourseById(trackId);
  if (course.priceInr === 0 && course.priceUsd === 0) return true;
  if (categoryIndex <= course.freeCategoryCount) return true;
  return hasUserUnlockedTrack(userId, userRole, trackId);
}

function timingSafeHexEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyRazorpayPaymentSignature(
  orderId: string,
  paymentId: string,
  signature: string,
  secret: string
): boolean {
  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");
  return timingSafeHexEquals(expected, signature);
}

export function verifyRazorpayWebhookSignature(
  rawBody: string,
  signature: string,
  secret: string
): boolean {
  const expected = crypto
    .createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");
  return timingSafeHexEquals(expected, signature);
}

export function verifyStripeWebhookSignature(
  rawBody: string,
  sigHeader: string,
  secret: string,
  toleranceSeconds = 300
): boolean {
  const parts = sigHeader.split(",").map((p) => p.trim());
  const timestamp = parts.find((p) => p.startsWith("t="))?.slice(2);
  const v1Signatures = parts
    .filter((p) => p.startsWith("v1="))
    .map((p) => p.slice(3));

  if (!timestamp || v1Signatures.length === 0) return false;

  const tsNum = Number(timestamp);
  if (!Number.isFinite(tsNum)) return false;
  if (Math.abs(Math.floor(Date.now() / 1000) - tsNum) > toleranceSeconds) {
    return false;
  }

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${timestamp}.${rawBody}`)
    .digest("hex");

  return v1Signatures.some((sig) => timingSafeHexEquals(expected, sig));
}
