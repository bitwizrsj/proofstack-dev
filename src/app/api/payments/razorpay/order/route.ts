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
      select: { id: true, name: true, email: true, role: true },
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

    const keyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      return NextResponse.json(
        {
          message:
            "Razorpay is not configured yet. Add RAZORPAY_KEY_ID, NEXT_PUBLIC_RAZORPAY_KEY_ID, and RAZORPAY_KEY_SECRET to your environment.",
        },
        { status: 503 }
      );
    }

    const amountPaise = course.priceInr * 100;
    const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    const receipt = `trk_${trackId}_${Date.now()}`.slice(0, 40);

    const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${authHeader}`,
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: "INR",
        receipt,
        notes: {
          userId: dbUser.id,
          trackId,
        },
      }),
    });

    const rzpOrder = await rzpRes.json();
    if (!rzpRes.ok || !rzpOrder?.id) {
      return NextResponse.json(
        { message: rzpOrder?.error?.description || "Failed to create Razorpay order." },
        { status: 502 }
      );
    }

    await prisma.trackPurchase.create({
      data: {
        userId: dbUser.id,
        trackId,
        provider: "razorpay",
        currency: "INR",
        amount: amountPaise,
        status: "pending",
        providerOrderId: rzpOrder.id,
      },
    });

    return NextResponse.json({
      orderId: rzpOrder.id,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency,
      keyId,
      courseTitle: course.title,
      user: {
        name: dbUser.name,
        email: dbUser.email,
      },
    });
  } catch (error) {
    console.error("Razorpay order creation error:", error);
    return NextResponse.json(
      { message: "Unable to initiate Razorpay payment." },
      { status: 500 }
    );
  }
}
