"use client";

import { TriangleAlert } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import useSWR from "swr";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { easeOutCubic } from "@/lib/motion/easings";
import { cn } from "@/lib/utils";
import type { MarketResponse, SnapshotData } from "@/types/market";

const fetcher = (url: string) =>
  fetch(url).then((r) => r.json()) as Promise<MarketResponse<SnapshotData>>;

function formatTimeAgo(iso: string): string {
  const secs = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (secs < 60) return `${secs}s ago`;
  return `${Math.floor(secs / 60)}m ago`;
}

function PCRTag({ pcr }: { pcr: number }) {
  const label = pcr > 1.2 ? "Bullish" : pcr < 0.8 ? "Bearish" : "Neutral";
  const color =
    pcr > 1.2
      ? "text-bull bg-bull-soft"
      : pcr < 0.8
        ? "text-bear bg-bear-soft"
        : "text-text-muted bg-surface-3";
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
        color,
      )}
    >
      {label}
    </span>
  );
}

function VIXStatus({ value }: { value: number }) {
  let label = "Normal";
  let color = "text-text-muted";
  if (value < 12) {
    label = "Low";
    color = "text-bull";
  } else if (value > 20 && value <= 28) {
    label = "Elevated";
    color = "text-accent-gold";
  } else if (value > 28) {
    label = "High";
    color = "text-bear";
  }
  return <span className={cn("text-xs font-medium", color)}>{label}</span>;
}

function MiniAreaChart({ data, color }: { data: number[]; color: string }) {
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const w = 100;
  const h = 32;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 4) - 2;
    return `${x},${y}`;
  });
  const pathD = `M${points.join(" L")}`;
  const areaD = `${pathD} L${w},${h} L0,${h} Z`;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="shrink-0" aria-hidden="true">
      <title>Area chart</title>
      <defs>
        <linearGradient id={`area-grad-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#area-grad-${color})`} />
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HorizontalBar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = max > 0 ? Math.min((Math.abs(value) / max) * 100, 100) : 0;
  return (
    <div className="h-2 w-full rounded-full bg-surface-3">
      <motion.div
        className="h-2 rounded-full"
        style={{ backgroundColor: color }}
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.6, ease: easeOutCubic }}
      />
    </div>
  );
}

function BreadthBar({
  advancing,
  unchanged,
  declining,
}: {
  advancing: number;
  unchanged: number;
  declining: number;
}) {
  const total = advancing + unchanged + declining || 1;
  const advPct = (advancing / total) * 100;
  const unchPct = (unchanged / total) * 100;
  const decPct = (declining / total) * 100;
  return (
    <div className="flex h-2.5 w-full overflow-hidden rounded-full">
      <motion.div
        className="bg-bull"
        initial={{ width: 0 }}
        animate={{ width: `${advPct}%` }}
        transition={{ duration: 0.6, ease: easeOutCubic }}
      />
      <motion.div
        className="bg-text-subtle"
        initial={{ width: 0 }}
        animate={{ width: `${unchPct}%` }}
        transition={{ duration: 0.6, delay: 0.05, ease: easeOutCubic }}
      />
      <motion.div
        className="bg-bear"
        initial={{ width: 0 }}
        animate={{ width: `${decPct}%` }}
        transition={{ duration: 0.6, delay: 0.1, ease: easeOutCubic }}
      />
    </div>
  );
}

function PCRNeedle({ pcr }: { pcr: number }) {
  const clampedPcr = Math.max(0, Math.min(pcr, 2));
  const pct = (clampedPcr / 2) * 100;
  return (
    <div className="relative h-2 w-full rounded-full bg-surface-3">
      <div
        className="absolute inset-0 rounded-full"
        style={{ background: "linear-gradient(to right, #FF3B30, #8E8E93, #00C853)" }}
      />
      <motion.div
        className="absolute top-1/2 h-3 w-1 -translate-y-1/2 rounded-full bg-text shadow-sm"
        initial={{ left: 0 }}
        animate={{ left: `${pct}%` }}
        transition={{ duration: 0.8, ease: easeOutCubic }}
      />
    </div>
  );
}

export function MarketSnapshotCard() {
  const { data, error, mutate } = useSWR("/api/market/snapshot", fetcher, {
    refreshInterval: 30_000,
    revalidateOnFocus: false,
  });
  const [timeAgo, setTimeAgo] = useState("--");

  useEffect(() => {
    if (!data) return;
    const update = () => setTimeAgo(formatTimeAgo(data.updatedAt));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [data]);

  if (error && !data) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Market Snapshot</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center gap-3 py-12">
          <TriangleAlert className="h-8 w-8 text-text-muted" />
          <p className="text-sm text-text-muted">Couldn&apos;t load snapshot</p>
          <Button variant="outline" size="sm" onClick={() => mutate()}>
            Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!data) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Market Snapshot</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={`snap-skel-${i.toString()}`} className="space-y-2">
              <Skeleton className="h-3 w-12" />
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-2 w-full" />
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  const snap = data.data;
  const fiiAbsMax = Math.max(Math.abs(snap.fii.value ?? 0), Math.abs(snap.dii.value ?? 0), 1);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Market Snapshot</span>
          <span className="text-[10px] font-normal text-text-subtle">Updated {timeAgo}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* PCR */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-caption">Put-Call Ratio</span>
              {snap.pcr !== null ? <PCRTag pcr={snap.pcr} /> : null}
            </div>
            {snap.pcr !== null ? (
              <>
                <AnimatedNumber value={snap.pcr} decimals={2} className="text-data-lg text-text" />
                <PCRNeedle pcr={snap.pcr} />
              </>
            ) : (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger className="text-data-lg text-text-subtle">—</TooltipTrigger>
                  <TooltipContent>
                    <p>Awaiting first tick</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>

          {/* India VIX */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-caption">India VIX</span>
              {snap.vix.value !== null && <VIXStatus value={snap.vix.value} />}
            </div>
            {snap.vix.value !== null ? (
              <AnimatedNumber
                value={snap.vix.value}
                decimals={2}
                className="text-data-lg text-text"
              />
            ) : (
              <span className="text-data-lg text-text-subtle">—</span>
            )}
            <MiniAreaChart data={snap.vix.history} color="#8E8E93" />
          </div>

          {/* FII / DII */}
          <div className="space-y-3">
            <span className="text-caption">FII / DII Flow</span>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-muted">FII</span>
                {snap.fii.value !== null ? (
                  <span
                    className={cn("text-data-sm", snap.fii.value >= 0 ? "text-bull" : "text-bear")}
                  >
                    {snap.fii.value >= 0 ? "+" : ""}
                    <AnimatedNumber
                      value={snap.fii.value}
                      decimals={0}
                      suffix="Cr"
                      className="inline"
                    />
                  </span>
                ) : (
                  <span className="text-xs text-text-subtle">
                    Closed{snap.fii.previous !== null ? ` — last: ₹${snap.fii.previous} Cr` : ""}
                  </span>
                )}
              </div>
              <HorizontalBar
                value={snap.fii.value ?? 0}
                max={fiiAbsMax}
                color={snap.fii.value !== null && snap.fii.value >= 0 ? "#00C853" : "#FF3B30"}
              />

              <div className="flex items-center justify-between">
                <span className="text-xs text-text-muted">DII</span>
                {snap.dii.value !== null ? (
                  <span
                    className={cn("text-data-sm", snap.dii.value >= 0 ? "text-bull" : "text-bear")}
                  >
                    {snap.dii.value >= 0 ? "+" : ""}
                    <AnimatedNumber
                      value={snap.dii.value}
                      decimals={0}
                      suffix="Cr"
                      className="inline"
                    />
                  </span>
                ) : (
                  <span className="text-xs text-text-subtle">
                    Closed{snap.dii.previous !== null ? ` — last: ₹${snap.dii.previous} Cr` : ""}
                  </span>
                )}
              </div>
              <HorizontalBar
                value={snap.dii.value ?? 0}
                max={fiiAbsMax}
                color={snap.dii.value !== null && snap.dii.value >= 0 ? "#00C853" : "#FF3B30"}
              />
            </div>
          </div>

          {/* Breadth */}
          <div className="space-y-2">
            <span className="text-caption">Market Breadth</span>
            <div className="flex items-center gap-3 text-data-sm">
              <span className="text-bull">
                {snap.breadth.advancing} <span className="text-[10px] text-text-subtle">Adv</span>
              </span>
              <span className="text-text-subtle">
                {snap.breadth.unchanged} <span className="text-[10px]">Unch</span>
              </span>
              <span className="text-bear">
                {snap.breadth.declining} <span className="text-[10px] text-text-subtle">Dec</span>
              </span>
            </div>
            <BreadthBar
              advancing={snap.breadth.advancing}
              unchanged={snap.breadth.unchanged}
              declining={snap.breadth.declining}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
