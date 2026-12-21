"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

export default function TrackPaymentVerifier({
  onRequestUnlock,
}: {
  onRequestUnlock?: () => void;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const handledRef = useRef(false);

  useEffect(() => {
    if (handledRef.current) return;

    const sessionId = searchParams.get("stripe_session_id");
    const paymentStatus = searchParams.get("payment");
    const unlockPrompt = searchParams.get("unlock");

    if (sessionId) {
      handledRef.current = true;
      fetch("/api/payments/stripe/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId }),
      })
        .then((r) => r.json())
        .then((data) => {
          if (data.unlocked) {
            toast.success("Payment verified! Full track unlocked.");
          } else {
            toast.error(data.message || "Payment is still processing.");
          }
          router.replace(pathname);
          router.refresh();
        })
        .catch(() => {
          toast.error("Could not verify payment status.");
        });
    } else if (paymentStatus === "cancelled") {
      handledRef.current = true;
      toast.info("Checkout cancelled.");
      router.replace(pathname);
    } else if (unlockPrompt === "1") {
      handledRef.current = true;
      onRequestUnlock?.();
      router.replace(pathname);
    }
  }, [searchParams, router, pathname, onRequestUnlock]);

  return null;
}
