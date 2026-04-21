"use client";

import {
  ArrowUpRight,
  Calendar,
  Check,
  CreditCard,
  Download,
  Shield,
  Sparkles,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import useSWR from "swr";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { fadeInUp, stagger } from "@/lib/motion/variants";
import { cn } from "@/lib/utils";
import type { Plan } from "@/types/database";
import type { BillingData } from "@/types/payment";
import { PLAN_CONFIGS } from "@/types/payment";

const fetcher = (url: string) => fetch(url).then((r) => r.json()) as Promise<BillingData>;

interface BillingClientProps {
  plan: Plan;
}

export function BillingClient({ plan }: BillingClientProps) {
  const searchParams = useSearchParams();
  const isSuccess = searchParams.get("success") === "true";
  const [showSuccess, setShowSuccess] = useState(false);

  const { data, isLoading, mutate } = useSWR(`/api/billing?plan=${plan}`, fetcher);

  useEffect(() => {
    if (isSuccess) {
      setShowSuccess(true);
      const timer = setTimeout(() => setShowSuccess(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [isSuccess]);

  const handleCancel = useCallback(async () => {
    await fetch("/api/razorpay/webhook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "subscription.cancelled" }),
    });
    mutate();
  }, [mutate]);

  const subscription = data?.subscription;
  const invoices = data?.invoices ?? [];

  return (
    <div className="space-y-6">
      {/* Success banner */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="flex items-center gap-3 rounded-xl border border-[var(--bull)]/20 bg-[var(--bull)]/5 p-4"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
          >
            <Check className="h-6 w-6 text-[var(--bull)]" />
          </motion.div>
          <div>
            <p className="font-semibold text-[var(--text)]">
              Welcome to {plan === "premium" ? "Premium" : "Pro"}!
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              Your plan has been upgraded successfully.
            </p>
          </div>
        </motion.div>
      )}

      <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-6">
        {/* Current plan card */}
        <motion.div variants={fadeInUp}>
          <Card className={plan !== "free" ? "border-[var(--accent)]/20" : ""}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-xl",
                      plan === "free" ? "bg-[var(--surface-3)]" : "bg-[var(--accent-soft)]",
                    )}
                  >
                    {plan === "premium" ? (
                      <Sparkles className="h-6 w-6 text-[var(--accent)]" />
                    ) : plan === "pro" ? (
                      <Shield className="h-6 w-6 text-[var(--accent)]" />
                    ) : (
                      <CreditCard className="h-6 w-6 text-[var(--text-muted)]" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold capitalize text-[var(--text)]">{plan} Plan</h2>
                    {subscription && subscription.status === "active" ? (
                      <p className="flex items-center gap-1.5 text-sm text-[var(--text-muted)]">
                        <Calendar className="h-3.5 w-3.5" />
                        Renews{" "}
                        {new Date(subscription.currentPeriodEnd).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    ) : plan === "free" ? (
                      <p className="text-sm text-[var(--text-muted)]">Free forever</p>
                    ) : (
                      <p className="text-sm text-[var(--text-subtle)]">No active subscription</p>
                    )}
                  </div>
                </div>

                {plan !== "free" && (
                  <p className="text-right">
                    <span className="text-2xl font-bold text-[var(--accent)]">
                      ₹{PLAN_CONFIGS[plan as Exclude<Plan, "free">]?.basePrice ?? 0}
                    </span>
                    <span className="text-sm text-[var(--text-muted)]">/mo</span>
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="mt-5 flex flex-wrap gap-2">
                {plan === "free" ? (
                  <>
                    <Link href="/checkout?plan=pro">
                      <Button variant="gold" size="sm">
                        <ArrowUpRight className="mr-1.5 h-3.5 w-3.5" />
                        Upgrade to Pro
                      </Button>
                    </Link>
                    <Link href="/checkout?plan=premium">
                      <Button variant="ghost-gold" size="sm">
                        <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                        Go Premium
                      </Button>
                    </Link>
                  </>
                ) : plan === "pro" ? (
                  <>
                    <Link href="/checkout?plan=premium">
                      <Button variant="gold" size="sm">
                        <ArrowUpRight className="mr-1.5 h-3.5 w-3.5" />
                        Upgrade to Premium
                      </Button>
                    </Link>
                    <Button variant="ghost" size="sm" onClick={handleCancel}>
                      <XCircle className="mr-1.5 h-3.5 w-3.5" />
                      Cancel Subscription
                    </Button>
                  </>
                ) : (
                  <Button variant="ghost" size="sm" onClick={handleCancel}>
                    <XCircle className="mr-1.5 h-3.5 w-3.5" />
                    Cancel Subscription
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Invoice History */}
        <motion.div variants={fadeInUp} className="space-y-3">
          <h3 className="text-sm font-semibold text-[var(--text)]">Invoice History</h3>
          {isLoading ? (
            <div className="space-y-2">
              {(["is1", "is2"] as const).map((key) => (
                <div key={key} className="h-12 animate-pulse rounded-lg bg-[var(--surface-2)]" />
              ))}
            </div>
          ) : invoices.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <p className="text-sm text-[var(--text-muted)]">No invoices yet.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Plan</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[60px]" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="text-sm text-[var(--text)]">
                        {new Date(invoice.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </TableCell>
                      <TableCell className="text-sm capitalize text-[var(--text-muted)]">
                        {invoice.plan}
                      </TableCell>
                      <TableCell className="text-right font-mono text-sm text-[var(--text)]">
                        ₹{invoice.amount.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <span
                          className={cn(
                            "inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase",
                            invoice.status === "paid"
                              ? "bg-[var(--bull)]/10 text-[var(--bull)]"
                              : invoice.status === "failed"
                                ? "bg-[var(--bear)]/10 text-[var(--bear)]"
                                : "bg-[var(--surface-3)] text-[var(--text-muted)]",
                          )}
                        >
                          {invoice.status}
                        </span>
                      </TableCell>
                      <TableCell>
                        <button
                          type="button"
                          className="rounded-md p-1.5 text-[var(--text-subtle)] transition-colors hover:bg-[var(--surface-3)] hover:text-[var(--text)]"
                          aria-label="Download invoice"
                        >
                          <Download className="h-3.5 w-3.5" />
                        </button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
