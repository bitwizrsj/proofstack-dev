import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { revalidatePath } from "next/cache";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { verifyRazorpayPaymentSignature } from "@/lib/payments";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const {
      razorpay_order_id: orderId,
      razorpay_payment_id: paymentId,
      razorpay_signature: signature,
    } = await req.json();

    if (!orderId || !paymentId || !signature) {
      return NextResponse.json(
        { message: "Missing Razorpay payment verification fields." },
        { status: 400 }
      );
    }

    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) {
      return NextResponse.json(
        { message: "Razorpay secret is not configured." },
        { status: 503 }
      );
    }

    const isValid = verifyRazorpayPaymentSignature(orderId, paymentId, signature, secret);
    if (!isValid) {
      return NextResponse.json(
        { message: "Invalid payment signature." },
        { status: 400 }
      );
    }

    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true },
    });
    if (!dbUser) {
      return NextResponse.json({ message: "User not found." }, { status: 404 });
    }

    const existing = await prisma.trackPurchase.findUnique({
      where: { providerOrderId: orderId },
    });
    if (!existing || existing.userId !== dbUser.id) {
      return NextResponse.json({ message: "Order not found for user." }, { status: 404 });
    }

    await prisma.trackPurchase.update({
      where: { providerOrderId: orderId },
      data: {
        status: "paid",
        paymentId,
      },
    });

    revalidatePath("/zero-to-hero");
    revalidatePath(`/zero-to-hero/${existing.trackId}`);
    revalidatePath("/dashboard");

    return NextResponse.json({ unlocked: true, trackId: existing.trackId });
  } catch (error) {
    console.error("Razorpay verification error:", error);
    return NextResponse.json(
      { message: "Failed to verify Razorpay payment." },
      { status: 500 }
    );
  }
}
