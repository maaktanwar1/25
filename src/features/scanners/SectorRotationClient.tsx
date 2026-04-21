"use client";

import { ChevronDown, ChevronRight, RefreshCw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import useSWR from "swr";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PlanGate } from "@/features/scanners/PlanGate";
import { easeOutCubic } from "@/lib/motion/easings";
import type { Plan } from "@/types/database";
import type { ScannerResponse, SectorRotationData } from "@/types/scanner";

type Period = "1d" | "1w" | "1m";

const PERIODS: { label: string; value: Period }[] = [
  { label: "1D", value: "1d" },
  { label: "1W", value: "1w" },
  { label: "1M", value: "1m" },
];

const fetcher = (url: string) =>
  fetch(url).then((r) => r.json()) as Promise<ScannerResponse<SectorRotationData>>;

function getChangeForPeriod(sector: SectorRotationData, period: Period): number {
  if (period === "1d") return sector.change1d;
  if (period === "1w") return sector.change1w;
  return sector.change1m;
}

function DivergingBarChart({ sectors, period }: { sectors: SectorRotationData[]; period: Period }) {
  const sorted = [...sectors].sort(
    (a, b) => getChangeForPeriod(b, period) - getChangeForPeriod(a, period),
  );

  const changes = sorted.map((s) => getChangeForPeriod(s, period));
  const absMax = Math.max(...changes.map(Math.abs), 1);

  return (
    <div className="space-y-1.5 py-2">
      {sorted.map((sector) => {
        const change = getChangeForPeriod(sector, period);
        const widthPercent = (Math.abs(change) / absMax) * 50;
        const isBull = change >= 0;

        return (
          <div key={sector.name} className="flex items-center gap-2">
            <span className="w-16 shrink-0 text-right text-xs text-text-muted">{sector.name}</span>
            <div className="relative h-5 flex-1">
              {/* Center line */}
              <div className="absolute left-1/2 top-0 h-full w-px bg-border" />
              <motion.div
                className={`absolute top-0.5 h-4 rounded-sm ${isBull ? "bg-bull" : "bg-bear"}`}
                style={{
                  left: isBull ? "50%" : `${50 - widthPercent}%`,
                  width: 0,
                }}
                animate={{ width: `${widthPercent}%` }}
                transition={{ duration: 0.5, ease: easeOutCubic }}
              />
            </div>
            <span
              className={`w-14 shrink-0 text-right font-data text-xs font-semibold ${isBull ? "text-bull" : "text-bear"}`}
            >
              {isBull ? "+" : ""}
              {change.toFixed(1)}%
            </span>
          </div>
        );
      })}
    </div>
  );
}

function SectorRow({ sector, period }: { sector: SectorRotationData; period: Period }) {
  const [expanded, setExpanded] = useState(false);
  const change = getChangeForPeriod(sector, period);
  const isBull = change >= 0;

  return (
    <div className="border-b border-border last:border-0">
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-2"
      >
        <span className="text-text-subtle">
          {expanded ? (
            <ChevronDown className="h-3.5 w-3.5" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5" />
          )}
        </span>
        <span className="flex-1 text-sm font-medium text-text">{sector.name}</span>
        <span className="text-xs text-text-muted">Wt: {(sector.weight * 100).toFixed(0)}%</span>
        <span className={`font-data text-sm font-semibold ${isBull ? "text-bull" : "text-bear"}`}>
          {isBull ? "+" : ""}
          {change.toFixed(2)}%
        </span>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: easeOutCubic }}
            className="overflow-hidden"
          >
            <div className="bg-surface-2/50 px-4 py-2">
              {sector.constituents.map((c) => (
                <div key={c.symbol} className="flex items-center justify-between py-1.5">
                  <span
                    className="font-data text-xs font-medium text-text"
                    style={{ viewTransitionName: `symbol-${c.symbol}` }}
                  >
                    {c.symbol}
                  </span>
                  <span
                    className={`font-data text-xs font-semibold ${c.change >= 0 ? "text-bull" : "text-bear"}`}
                  >
                    {c.change >= 0 ? "+" : ""}
                    {c.change.toFixed(2)}%
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SectorRotationClient({ plan }: { plan: Plan }) {
  const [period, setPeriod] = useState<Period>("1d");
  const { data, error, isLoading, mutate } = useSWR(
    plan !== "free" ? "/api/scanners/sector-rotation" : null,
    fetcher,
    {
      refreshInterval: 30_000,
      revalidateOnFocus: false,
    },
  );

  const handleRefresh = useCallback(() => mutate(), [mutate]);

  if (plan === "free") {
    return <PlanGate feature="Sector Rotation" />;
  }

  return (
    <div className="space-y-4">
      {/* Diverging bar chart card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-h3">Sector Rotation</CardTitle>
          <CardAction>
            <div className="flex items-center gap-2">
              {/* Period toggle */}
              <div className="flex rounded-full bg-surface-2 p-0.5">
                {PERIODS.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setPeriod(p.value)}
                    className={`relative rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      period === p.value ? "text-text" : "text-text-muted hover:text-text"
                    }`}
                  >
                    {period === p.value && (
                      <motion.span
                        layoutId="sector-period-pill"
                        className="absolute inset-0 rounded-full bg-surface-3 ring-1 ring-border"
                        transition={{
                          type: "spring",
                          bounce: 0.15,
                          duration: 0.5,
                        }}
                      />
                    )}
                    <span className="relative z-10">{p.label}</span>
                  </button>
                ))}
              </div>
              <Button variant="ghost" size="icon-xs" onClick={handleRefresh} aria-label="Refresh">
                <RefreshCw className="h-3.5 w-3.5" />
              </Button>
            </div>
          </CardAction>
        </CardHeader>
        <CardContent>
          {isLoading && !data && (
            <div className="space-y-2 py-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton
                  key={`bar-skel-${
                    // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
                    i
                  }`}
                  className="h-5 w-full"
                />
              ))}
            </div>
          )}
          {error && (
            <div className="py-8 text-center">
              <p className="text-caption">Failed to load sector data</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={handleRefresh}>
                Retry
              </Button>
            </div>
          )}
          {data && <DivergingBarChart sectors={data.data} period={period} />}
        </CardContent>
      </Card>

      {/* Expandable sector table */}
      {data && (
        <Card>
          <CardHeader>
            <CardTitle className="text-h4">Sector Constituents</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {data.data.map((sector) => (
              <SectorRow key={sector.name} sector={sector} period={period} />
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
