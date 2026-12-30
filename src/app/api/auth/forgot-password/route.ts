import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  createPasswordResetToken,
  sendPasswordResetEmail,
} from "@/lib/passwordReset";

function getBaseUrl(req: Request): string {
  const origin = req.headers.get("origin");
  if (origin) return origin.replace(/\/+$/, "");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const proto = req.headers.get("x-forwarded-proto") || "http";
  if (host) return `${proto}://${host}`;
  return (process.env.NEXTAUTH_URL || "http://localhost:3000").replace(/\/+$/, "");
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const rawEmail = typeof body?.email === "string" ? body.email.trim() : "";

    if (!rawEmail) {
      return NextResponse.json({ message: "Email is required" }, { status: 400 });
    }

    const genericMessage =
      "If an account with that email exists, a password reset link has been sent.";

    const users = await prisma.user.findMany({
      select: { id: true, email: true, hashedPassword: true },
    });
    const user = users.find(
      (u) => u.email.toLowerCase() === rawEmail.toLowerCase()
    );

    if (!user) {
      return NextResponse.json({ message: genericMessage });
    }

    const token = createPasswordResetToken(user.id, user.hashedPassword);
    const resetUrl = `${getBaseUrl(req)}/reset-password?token=${encodeURIComponent(token)}`;
    const delivery = await sendPasswordResetEmail(user.email, resetUrl);

    const payload: Record<string, unknown> = { message: genericMessage };
    if (process.env.NODE_ENV !== "production" && !delivery.sent) {
      payload.devResetUrl = resetUrl;
    }

    return NextResponse.json(payload);
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json(
      { message: "Unable to process password reset right now" },
      { status: 500 }
    );
  }
}
