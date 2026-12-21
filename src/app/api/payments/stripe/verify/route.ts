import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { revalidatePath } from "next/cache";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { sessionId } = await req.json();
    if (!sessionId || typeof sessionId !== "string") {
      return NextResponse.json({ message: "Missing Stripe sessionId." }, { status: 400 });
    }

    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeKey) {
      return NextResponse.json({ message: "Stripe is not configured." }, { status: 503 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true },
    });
    if (!dbUser) {
      return NextResponse.json({ message: "User not found." }, { status: 404 });
    }

    const stripeRes = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`,
      {
        headers: {
          Authorization: `Bearer ${stripeKey}`,
        },
      }
    );

    const stripeSession = await stripeRes.json();
    if (!stripeRes.ok) {
      return NextResponse.json(
        { message: stripeSession?.error?.message || "Unable to verify Stripe session." },
        { status: 502 }
      );
    }

    if (stripeSession.payment_status !== "paid") {
      return NextResponse.json(
        { unlocked: false, message: "Payment is not completed yet." },
        { status: 402 }
      );
    }

    const metaUserId = stripeSession.metadata?.userId;
    const trackId = stripeSession.metadata?.trackId;
    if (metaUserId && metaUserId !== dbUser.id) {
      return NextResponse.json({ message: "Session does not belong to user." }, { status: 403 });
    }

    await prisma.trackPurchase.upsert({
      where: { providerOrderId: sessionId },
      update: {
        status: "paid",
        paymentId:
          typeof stripeSession.payment_intent === "string"
            ? stripeSession.payment_intent
            : null,
      },
      create: {
        userId: dbUser.id,
        trackId: trackId || "java",
        provider: "stripe",
        currency: "USD",
        amount: stripeSession.amount_total ?? 1500,
        status: "paid",
        providerOrderId: sessionId,
        paymentId:
          typeof stripeSession.payment_intent === "string"
            ? stripeSession.payment_intent
            : null,
      },
    });

    if (trackId) {
      revalidatePath("/zero-to-hero");
      revalidatePath(`/zero-to-hero/${trackId}`);
      revalidatePath("/dashboard");
    }

    return NextResponse.json({ unlocked: true, trackId });
  } catch (error) {
    console.error("Stripe verification error:", error);
    return NextResponse.json(
      { message: "Failed to verify Stripe payment." },
      { status: 500 }
    );
  }
}
