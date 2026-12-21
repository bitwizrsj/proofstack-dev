import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { verifyStripeWebhookSignature } from "@/lib/payments";

export async function POST(req: Request) {
  try {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!webhookSecret) {
      return NextResponse.json({ message: "Stripe webhook secret not configured." }, { status: 503 });
    }

    const rawBody = await req.text();
    const sigHeader = req.headers.get("stripe-signature") || "";

    if (!sigHeader || !verifyStripeWebhookSignature(rawBody, sigHeader, webhookSecret)) {
      return NextResponse.json({ message: "Invalid signature." }, { status: 400 });
    }

    const event = JSON.parse(rawBody);
    if (event?.type === "checkout.session.completed") {
      const sessionObj = event?.data?.object;
      const sessionId = sessionObj?.id;
      const trackId = sessionObj?.metadata?.trackId;
      const userId = sessionObj?.metadata?.userId;

      if (sessionId && sessionObj?.payment_status === "paid") {
        await prisma.trackPurchase.upsert({
          where: { providerOrderId: sessionId },
          update: {
            status: "paid",
            paymentId:
              typeof sessionObj.payment_intent === "string"
                ? sessionObj.payment_intent
                : null,
          },
          create: {
            userId: userId || "",
            trackId: trackId || "java",
            provider: "stripe",
            currency: "USD",
            amount: sessionObj.amount_total ?? 1500,
            status: "paid",
            providerOrderId: sessionId,
            paymentId:
              typeof sessionObj.payment_intent === "string"
                ? sessionObj.payment_intent
                : null,
          },
        });

        if (trackId) {
          revalidatePath("/zero-to-hero");
          revalidatePath(`/zero-to-hero/${trackId}`);
          revalidatePath("/dashboard");
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Stripe webhook error:", error);
    return NextResponse.json({ message: "Webhook handling failed." }, { status: 500 });
  }
}
