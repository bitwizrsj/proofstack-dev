import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { getCourseById, type CourseId } from "@/lib/courses";
import { hasUserUnlockedTrack } from "@/lib/payments";

const VALID_TRACKS: CourseId[] = ["java", "javascript", "react"];

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ message: "Please sign in to purchase." }, { status: 401 });
    }

    const body = await req.json();
    const trackId = body?.trackId as CourseId;
    if (!VALID_TRACKS.includes(trackId)) {
      return NextResponse.json({ message: "Invalid track selected." }, { status: 400 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true, email: true, role: true },
    });
    if (!dbUser) {
      return NextResponse.json({ message: "User account not found." }, { status: 404 });
    }

    const course = getCourseById(trackId);
    if (course.status === "preparing" && dbUser.role !== "ADMIN") {
      return NextResponse.json(
        { message: "This track is currently in preparation and cannot be purchased yet." },
        { status: 403 }
      );
    }

    if (await hasUserUnlockedTrack(dbUser.id, dbUser.role, trackId)) {
      return NextResponse.json({ message: "You already own this track." }, { status: 400 });
    }

    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeKey) {
      return NextResponse.json(
        {
          message:
            "Stripe is not configured yet. Add STRIPE_SECRET_KEY (and STRIPE_WEBHOOK_SECRET for webhooks) to your environment.",
        },
        { status: 503 }
      );
    }

    const origin =
      req.headers.get("origin") ||
      process.env.NEXT_PUBLIC_APP_URL ||
      process.env.NEXTAUTH_URL ||
      "http://localhost:3000";

    const amountCents = course.priceUsd * 100;
    const params = new URLSearchParams({
      mode: "payment",
      "line_items[0][price_data][currency]": "usd",
      "line_items[0][price_data][product_data][name]": `${course.title} — Full Access`,
      "line_items[0][price_data][product_data][description]": `Lifetime unlock for all ${course.totalModules} modules and ${course.totalQuestions} challenges.`,
      "line_items[0][price_data][unit_amount]": String(amountCents),
      "line_items[0][quantity]": "1",
      customer_email: dbUser.email,
      success_url: `${origin}/zero-to-hero/${trackId}?stripe_session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/zero-to-hero/${trackId}?payment=cancelled`,
      "metadata[userId]": dbUser.id,
      "metadata[trackId]": trackId,
    });

    const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${stripeKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });

    const stripeSession = await stripeRes.json();
    if (!stripeRes.ok || !stripeSession?.id || !stripeSession?.url) {
      return NextResponse.json(
        { message: stripeSession?.error?.message || "Failed to create Stripe checkout session." },
        { status: 502 }
      );
    }

    await prisma.trackPurchase.create({
      data: {
        userId: dbUser.id,
        trackId,
        provider: "stripe",
        currency: "USD",
        amount: amountCents,
        status: "pending",
        providerOrderId: stripeSession.id,
      },
    });

    return NextResponse.json({
      url: stripeSession.url,
      sessionId: stripeSession.id,
    });
  } catch (error) {
    console.error("Stripe checkout creation error:", error);
    return NextResponse.json(
      { message: "Unable to initiate Stripe checkout." },
      { status: 500 }
    );
  }
}
