"use client";

import { Check, CreditCard, Shield, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { fadeInUp, stagger } from "@/lib/motion/variants";
import type { Plan } from "@/types/database";
import { type RazorpayOrder, PLAN_CONFIGS } from "@/types/payment";

interface CheckoutClientProps {
  plan: Exclude<Plan, "free">;
  email: string;
}

export function CheckoutClient({ plan, email }: CheckoutClientProps) {
  const router = useRouter();
  const config = PLAN_CONFIGS[plan];
  const [isProcessing, setIsProcessing] = useState(false);
  const [userEmail, setUserEmail] = useState(email);

  const handlePayment = useCallback(async () => {
    setIsProcessing(true);
    try {
      // 1. Create order
      const orderRes = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const order = (await orderRes.json()) as RazorpayOrder;

      // 2. Mock: simulate Razorpay checkout success
      // In production: window.Razorpay would open the checkout modal
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // 3. Verify payment
      const verifyRes = await fetch("/api/razorpay/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          razorpay_order_id: order.orderId,
          razorpay_payment_id: `pay_mock_${Date.now()}`,
          razorpay_signature: "mock_signature",
          plan,
        }),
      });
      const result = (await verifyRes.json()) as { success: boolean };

      if (result.success) {
        router.push("/settings/billing?success=true");
      }
    } finally {
      setIsProcessing(false);
    }
  }, [plan, router]);

  return (
    <div className="mx-auto max-w-lg space-y-6 py-8">
      {/* Header */}
      <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="text-center">
        <h1 className="text-2xl font-bold text-[var(--text)]">Checkout</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Subscribe to Money Saarthi {config.name}
        </p>
      </motion.div>

      <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-4">
        {/* Plan Summary */}
        <motion.div variants={fadeInUp}>
          <Card className="border-[var(--accent)]/30">
            <CardContent className="space-y-4 p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-soft)]">
                    {plan === "premium" ? (
                      <Sparkles className="h-5 w-5 text-[var(--accent)]" />
                    ) : (
                      <Shield className="h-5 w-5 text-[var(--accent)]" />
                    )}
                  </div>
                  <div>
                    <h2 className="font-semibold text-[var(--text)]">{config.name} Plan</h2>
                    <p className="text-xs text-[var(--text-muted)]">Monthly subscription</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-[var(--accent)]">₹{config.basePrice}</p>
                  <p className="text-[10px] text-[var(--text-subtle)]">/month</p>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-2 border-t border-[var(--border)] pt-3">
                {config.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="h-3.5 w-3.5 shrink-0 text-[var(--bull)]" />
                    <span className="text-[var(--text-muted)]">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Price breakdown */}
              <div className="space-y-1.5 border-t border-[var(--border)] pt-3 text-sm">
                <div className="flex justify-between text-[var(--text-muted)]">
                  <span>Base price</span>
                  <span>₹{config.basePrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[var(--text-muted)]">
                  <span>GST (18%)</span>
                  <span>₹{config.gst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-[var(--border)] pt-1.5 font-semibold text-[var(--text)]">
                  <span>Total</span>
                  <span>₹{config.totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Email */}
        <motion.div variants={fadeInUp} className="space-y-2">
          <label htmlFor="checkout-email" className="text-sm font-medium text-[var(--text)]">
            Email
          </label>
          <input
            id="checkout-email"
            type="email"
            value={userEmail}
            onChange={(e) => setUserEmail(e.target.value)}
            className="w-full rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:ring-1 focus:ring-[var(--accent)]"
          />
          <p className="text-xs text-[var(--text-subtle)]">Receipt will be sent to this email</p>
        </motion.div>

        {/* Pay button */}
        <motion.div variants={fadeInUp}>
          <Button
            variant="gold"
            size="xl"
            className="w-full"
            onClick={handlePayment}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <CreditCard className="mr-2 h-5 w-5 animate-pulse" />
                Processing...
              </>
            ) : (
              <>
                <CreditCard className="mr-2 h-5 w-5" />
                Proceed to Payment — ₹{config.totalPrice.toFixed(2)}
              </>
            )}
          </Button>
        </motion.div>

        {/* Security note */}
        <motion.div variants={fadeInUp}>
          <p className="text-center text-[10px] text-[var(--text-subtle)]">
            Payments processed securely by Razorpay. Cancel anytime from Settings → Billing.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
