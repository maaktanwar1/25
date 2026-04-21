"use client";

import { Lock, RefreshCw, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import useSWR from "swr";
import { WidgetBoundary } from "@/components/app/WidgetBoundary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { easeOutCubic } from "@/lib/motion/easings";
import { fadeInUp } from "@/lib/motion/variants";
import type { Plan } from "@/types/database";
import type { OIChainData, OIIndex } from "@/types/oi";
import { ChainTable } from "./ChainTable";
import { OILegend } from "./OILegend";
import { StatsStrip } from "./StatsStrip";

const INDICES: { key: OIIndex; label: string; minPlan: Plan }[] = [
  { key: "NIFTY", label: "NIFTY", minPlan: "free" },
  { key: "BANKNIFTY", label: "BANKNIFTY", minPlan: "pro" },
  { key: "FINNIFTY", label: "FINNIFTY", minPlan: "pro" },
];

const EXPIRIES = [
  { key: "current", label: "Current Week" },
  { key: "next", label: "Next Week" },
  { key: "month", label: "Monthly" },
] as const;

async function fetcher(url: string): Promise<{ data: OIChainData }> {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch OI chain");
  return res.json() as Promise<{ data: OIChainData }>;
}

const STAT_SKELETON_KEYS = ["mp", "pcr", "call", "put"] as const;

interface OIHeatmapClientProps {
  plan: Plan;
}

export function OIHeatmapClient({ plan }: OIHeatmapClientProps) {
  const [activeIndex, setActiveIndex] = useState<OIIndex>("NIFTY");
  const [expiry, setExpiry] = useState<(typeof EXPIRIES)[number]["key"]>("current");

  const { data, error, isLoading, mutate } = useSWR(
    `/api/oi/chain?index=${activeIndex}&expiry=${expiry}`,
    fetcher,
    { refreshInterval: 30_000, revalidateOnFocus: false },
  );

  const handleRefresh = useCallback(() => {
    mutate();
  }, [mutate]);

  const chain = data?.data;
  const maxCallOI = chain ? Math.max(...chain.strikes.map((s) => s.callOI)) : 0;
  const maxPutOI = chain ? Math.max(...chain.strikes.map((s) => s.putOI)) : 0;

  const canAccessIndex = (minPlan: Plan) => {
    if (plan === "premium") return true;
    if (plan === "pro") return minPlan !== "premium";
    return minPlan === "free";
  };

  return (
    <div className="space-y-6">
      {/* Header with title, index tabs, and expiry selector */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-[var(--text)]">Open Interest Heatmap</h1>
          <span className="flex items-center gap-1.5 rounded-full bg-[var(--bull)]/15 px-2 py-0.5 text-xs font-medium text-[var(--bull)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--bull)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--bull)]" />
            </span>
            Live
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Index Tabs */}
          <nav className="flex items-center gap-1 rounded-lg bg-[var(--surface-2)] p-1">
            {INDICES.map((idx) => {
              const isActive = activeIndex === idx.key;
              const locked = !canAccessIndex(idx.minPlan);
              return (
                <button
                  key={idx.key}
                  type="button"
                  disabled={locked}
                  onClick={() => setActiveIndex(idx.key)}
                  className={`relative flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    locked
                      ? "cursor-not-allowed text-[var(--text-subtle)] opacity-50"
                      : isActive
                        ? "text-[var(--text)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="oi-index-pill"
                      className="absolute inset-0 rounded-md bg-[var(--surface-3)] ring-1 ring-[var(--border)]"
                      transition={{
                        type: "spring",
                        bounce: 0.15,
                        duration: 0.5,
                      }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1">
                    {idx.label}
                    {locked && <Lock className="h-3 w-3" />}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Expiry Selector */}
          <select
            value={expiry}
            onChange={(e) => setExpiry(e.target.value as (typeof EXPIRIES)[number]["key"])}
            className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 text-sm text-[var(--text)] outline-none focus:ring-1 focus:ring-[var(--accent)]"
          >
            {EXPIRIES.map((exp) => (
              <option key={exp.key} value={exp.key}>
                {exp.label}
              </option>
            ))}
          </select>

          {/* Refresh button */}
          <button
            type="button"
            onClick={handleRefresh}
            className="flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* Stats strip */}
      <WidgetBoundary name="OI Stats">
        {isLoading || !chain ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {STAT_SKELETON_KEYS.map((k) => (
              <Skeleton key={k} className="h-[88px] rounded-lg" />
            ))}
          </div>
        ) : (
          <StatsStrip
            maxPainStrike={chain.maxPainStrike}
            pcr={chain.pcr}
            totalCallOI={chain.totalCallOI}
            totalPutOI={chain.totalPutOI}
          />
        )}
      </WidgetBoundary>

      {/* Main OI Chain Table */}
      <WidgetBoundary name="OI Chain Table">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Skeleton className="h-[480px] rounded-lg" />
            </motion.div>
          ) : error ? (
            <motion.div key="error" initial="hidden" animate="visible" variants={fadeInUp}>
              <Card>
                <CardContent className="flex flex-col items-center gap-3 py-12">
                  <p className="text-sm text-[var(--text-muted)]">Couldn&apos;t load OI data</p>
                  <button
                    type="button"
                    onClick={handleRefresh}
                    className="rounded-md bg-[var(--accent)] px-4 py-1.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
                  >
                    Retry
                  </button>
                </CardContent>
              </Card>
            </motion.div>
          ) : chain ? (
            <motion.div
              key={`table-${activeIndex}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: easeOutCubic }}
            >
              <ChainTable strikes={chain.strikes} maxCallOI={maxCallOI} maxPutOI={maxPutOI} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </WidgetBoundary>

      {/* AI Insight Card (Pro+ only) */}
      <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
        {plan === "free" ? (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                Key Observations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2 blur-[6px] select-none">
                <p className="text-sm text-[var(--text-muted)]">
                  • Heavy Put writing at 24300 suggests strong support — unlikely to break below
                  this level in current expiry.
                </p>
                <p className="text-sm text-[var(--text-muted)]">
                  • Call OI buildup at 24500 acts as near-term resistance.
                </p>
                <p className="text-sm text-[var(--text-muted)]">
                  • PCR of 1.15 indicates mild bullish bias.
                </p>
              </div>
              <div className="flex items-center justify-between rounded-md bg-[var(--accent-soft)] px-4 py-3">
                <span className="text-sm font-medium text-[var(--text)]">
                  Unlock AI-powered OI analysis
                </span>
                <a
                  href="/pricing"
                  className="rounded-md bg-[var(--accent)] px-4 py-1.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
                >
                  Upgrade to Pro
                </a>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card interactive>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                Key Observations
                <span className="ml-auto text-xs font-normal text-[var(--text-subtle)]">
                  Cost: 1 token
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="space-y-2">
                <li className="text-sm text-[var(--text-muted)]">
                  • Heavy Put writing at ATM and below suggests strong support building. Writers are
                  confident the index won&apos;t fall significantly.
                </li>
                <li className="text-sm text-[var(--text-muted)]">
                  • Call OI is concentrated 200-300 points above spot, creating a resistance
                  ceiling. Consider this the upper boundary for the current expiry.
                </li>
                <li className="text-sm text-[var(--text-muted)]">
                  • PCR above 1 with positive Put OI change indicates fresh Put writing — bullish
                  signal for the near term.
                </li>
              </ul>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  className="text-xs text-[var(--accent)] transition-opacity hover:opacity-80"
                >
                  Regenerate analysis
                </button>
                <p className="text-[10px] text-[var(--text-subtle)]">
                  ⚠ Not financial advice. Verify with your own analysis. SEBI registered advisors
                  recommended.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </motion.div>

      {/* Legend */}
      <OILegend />

      {/* Updated timestamp */}
      {chain && (
        <p className="text-center text-xs text-[var(--text-subtle)]">
          Last updated:{" "}
          {new Date(chain.updatedAt).toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            timeZone: "Asia/Kolkata",
          })}{" "}
          IST
        </p>
      )}
    </div>
  );
}
