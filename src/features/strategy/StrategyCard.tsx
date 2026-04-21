"use client";

import { Check, Copy } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { StrategyResult } from "@/types/strategy";
import { PnLChart } from "./PnLChart";

interface StrategyCardProps {
  strategy: StrategyResult;
  index: number;
}

export function StrategyCard({ strategy, index }: StrategyCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    const basket = strategy.legs.map((leg) => ({
      tradingsymbol: `${leg.instrument}${leg.strike}`,
      transaction_type: leg.action,
      quantity: leg.qty * leg.lotSize,
      price: leg.premium,
      order_type: "LIMIT",
      product: "NRML",
    }));
    navigator.clipboard.writeText(JSON.stringify(basket, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [strategy.legs]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.2,
        type: "spring",
        bounce: 0.15,
        duration: 0.5,
      }}
    >
      <Card className="overflow-hidden">
        <CardContent className="space-y-4 p-5">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] font-mono text-sm font-bold text-[var(--accent)]">
                {index + 1}
              </span>
              <h3 className="text-lg font-semibold text-[var(--text)]">{strategy.name}</h3>
            </div>
          </div>

          {/* Legs table */}
          <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]">
                  <th className="px-3 py-2 text-left font-medium text-[var(--text-muted)]">
                    Action
                  </th>
                  <th className="px-3 py-2 text-left font-medium text-[var(--text-muted)]">Type</th>
                  <th className="px-3 py-2 text-right font-medium text-[var(--text-muted)]">
                    Strike
                  </th>
                  <th className="px-3 py-2 text-right font-medium text-[var(--text-muted)]">
                    Premium
                  </th>
                  <th className="px-3 py-2 text-right font-medium text-[var(--text-muted)]">Qty</th>
                </tr>
              </thead>
              <tbody>
                {strategy.legs.map((leg) => (
                  <tr
                    key={`${leg.action}-${leg.instrument}-${leg.strike}`}
                    className="border-b border-[var(--border)] last:border-0"
                  >
                    <td className="px-3 py-2">
                      <span
                        className={cn(
                          "rounded px-1.5 py-0.5 text-xs font-bold",
                          leg.action === "BUY"
                            ? "bg-[var(--bull)]/10 text-[var(--bull)]"
                            : "bg-[var(--bear)]/10 text-[var(--bear)]",
                        )}
                      >
                        {leg.action}
                      </span>
                    </td>
                    <td className="px-3 py-2 font-mono text-[var(--text)]">{leg.instrument}</td>
                    <td className="px-3 py-2 text-right font-mono text-[var(--text)]">
                      {leg.strike}
                    </td>
                    <td className="px-3 py-2 text-right font-mono text-[var(--text)]">
                      ₹{leg.premium}
                    </td>
                    <td className="px-3 py-2 text-right font-mono text-[var(--text-muted)]">
                      {leg.qty} × {leg.lotSize}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Key metrics */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg bg-[var(--surface-2)] p-3 text-center">
              <p className="text-xs text-[var(--text-muted)]">Max Profit</p>
              <p className="mt-1 font-mono text-lg font-bold text-[var(--bull)]">
                {strategy.maxProfit === -1
                  ? "Unlimited"
                  : `₹${strategy.maxProfit.toLocaleString("en-IN")}`}
              </p>
            </div>
            <div className="rounded-lg bg-[var(--surface-2)] p-3 text-center">
              <p className="text-xs text-[var(--text-muted)]">Max Loss</p>
              <p className="mt-1 font-mono text-lg font-bold text-[var(--bear)]">
                {strategy.maxLoss === -1
                  ? "Unlimited"
                  : `₹${strategy.maxLoss.toLocaleString("en-IN")}`}
              </p>
            </div>
            <div className="rounded-lg bg-[var(--surface-2)] p-3 text-center">
              <p className="text-xs text-[var(--text-muted)]">Breakeven</p>
              <p className="mt-1 font-mono text-sm font-bold text-[var(--text)]">
                {strategy.breakeven.join(" / ")}
              </p>
            </div>
          </div>

          {/* P&L Chart */}
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-3">
            <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">Payoff at Expiry</p>
            <PnLChart points={strategy.payoffPoints} />
          </div>

          {/* Reasoning */}
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">{strategy.reasoning}</p>

          {/* Copy to Broker */}
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-2 rounded-lg bg-[var(--surface-3)] px-4 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-4)]"
          >
            {copied ? (
              <>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                >
                  <Check className="h-4 w-4 text-[var(--bull)]" />
                </motion.span>
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Basket Order
              </>
            )}
          </button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
