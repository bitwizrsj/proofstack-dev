import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { verifyRazorpayWebhookSignature } from "@/lib/payments";

export async function POST(req: Request) {
  try {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    if (!webhookSecret) {
      return NextResponse.json({ message: "Webhook secret not configured." }, { status: 503 });
    }

    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature") || "";

    if (!signature || !verifyRazorpayWebhookSignature(rawBody, signature, webhookSecret)) {
      return NextResponse.json({ message: "Invalid signature." }, { status: 400 });
    }

    const event = JSON.parse(rawBody);
    const eventName = event?.event;
    const paymentEntity = event?.payload?.payment?.entity;
    const orderEntity = event?.payload?.order?.entity;
    const orderId = paymentEntity?.order_id || orderEntity?.id;
    const paymentId = paymentEntity?.id || null;

    if ((eventName === "payment.captured" || eventName === "order.paid") && orderId) {
      const updated = await prisma.trackPurchase.updateMany({
        where: { providerOrderId: orderId },
        data: { status: "paid", ...(paymentId ? { paymentId } : {}) },
      });

      if (updated.count > 0) {
        const rec = await prisma.trackPurchase.findUnique({
          where: { providerOrderId: orderId },
          select: { trackId: true },
        });
        if (rec) {
          revalidatePath("/zero-to-hero");
          revalidatePath(`/zero-to-hero/${rec.trackId}`);
          revalidatePath("/dashboard");
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Razorpay webhook error:", error);
    return NextResponse.json({ message: "Webhook handling failed." }, { status: 500 });
  }
}
