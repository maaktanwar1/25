"use client";

import { TriangleAlert } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import useSWR from "swr";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { easeOutCubic } from "@/lib/motion/easings";
import { cn } from "@/lib/utils";
import type { MarketResponse, SectorData } from "@/types/market";

const fetcher = (url: string) =>
  fetch(url).then((r) => r.json()) as Promise<MarketResponse<SectorData[]>>;

type View = "bar" | "heatmap";

function BarView({ sectors }: { sectors: SectorData[] }) {
  const sorted = [...sectors].sort((a, b) => b.change - a.change);
  const maxAbs = Math.max(...sectors.map((s) => Math.abs(s.change)), 0.01);

  return (
    <div className="space-y-2">
      {sorted.map((sector, i) => {
        const pct = (Math.abs(sector.change) / maxAbs) * 100;
        const positive = sector.change >= 0;
        return (
          <div key={sector.name} className="flex items-center gap-3">
            <span className="w-16 shrink-0 text-xs text-text-muted">{sector.name}</span>
            <div className="relative flex h-5 flex-1 items-center">
              <div className="absolute left-1/2 h-full w-px bg-border-strong" />
              {positive ? (
                <motion.div
                  className="absolute left-1/2 h-4 rounded-r bg-bull/70"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct / 2}%` }}
                  transition={{ duration: 0.6, delay: i * 0.04, ease: easeOutCubic }}
                />
              ) : (
                <motion.div
                  className="absolute right-1/2 h-4 rounded-l bg-bear/70"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct / 2}%` }}
                  transition={{ duration: 0.6, delay: i * 0.04, ease: easeOutCubic }}
                />
              )}
            </div>
            <span
              className={cn(
                "w-14 shrink-0 text-right text-data-sm font-medium",
                positive ? "text-bull" : "text-bear",
              )}
            >
              {positive ? "+" : ""}
              {sector.change.toFixed(1)}%
            </span>
          </div>
        );
      })}
    </div>
  );
}

function HeatmapView({ sectors }: { sectors: SectorData[] }) {
  const totalWeight = sectors.reduce((acc, s) => acc + s.weight, 0);
  const maxAbsChange = Math.max(...sectors.map((s) => Math.abs(s.change)), 0.01);

  return (
    <TooltipProvider>
      <div className="grid grid-cols-4 gap-1 sm:grid-cols-5">
        {sectors.map((sector, i) => {
          const intensity = Math.min(Math.abs(sector.change) / maxAbsChange, 1);
          const alpha = 0.1 + intensity * 0.5;
          const bg =
            sector.change >= 0 ? `rgba(0, 200, 83, ${alpha})` : `rgba(255, 59, 48, ${alpha})`;
          const relativeSize = sector.weight / totalWeight;
          const span = relativeSize > 0.15 ? "col-span-2" : "";

          return (
            <Tooltip key={sector.name}>
              <TooltipTrigger
                className={cn(
                  "rounded-lg p-3 text-left transition-transform hover:scale-[1.02]",
                  span,
                )}
                style={{ backgroundColor: bg }}
              >
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.04, duration: 0.4, ease: easeOutCubic }}
                >
                  <div className="text-xs font-semibold text-text">{sector.name}</div>
                  <div
                    className={cn(
                      "text-data-sm font-medium",
                      sector.change >= 0 ? "text-bull" : "text-bear",
                    )}
                  >
                    {sector.change >= 0 ? "+" : ""}
                    {sector.change.toFixed(1)}%
                  </div>
                </motion.div>
              </TooltipTrigger>
              <TooltipContent>
                <p>
                  {sector.name} — {sector.change >= 0 ? "+" : ""}
                  {sector.change.toFixed(2)}%
                </p>
                {sector.topStock && (
                  <p className="text-[10px] text-muted-foreground">Top: {sector.topStock}</p>
                )}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  );
}

function formatTimeAgo(iso: string): string {
  const secs = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (secs < 60) return `${secs}s ago`;
  return `${Math.floor(secs / 60)}m ago`;
}

export function SectorPerformance() {
  const [view, setView] = useState<View>("bar");
  const { data, error, mutate } = useSWR("/api/market/sectors", fetcher, {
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

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Sector Performance</span>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-normal text-text-subtle">Updated {timeAgo}</span>
            <div className="relative flex rounded-lg bg-surface-2 p-0.5">
            {(["bar", "heatmap"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                className={cn(
                  "relative z-10 rounded-md px-3 py-1 text-xs font-medium transition-colors",
                  view === v ? "text-text" : "text-text-muted hover:text-text",
                )}
              >
                {v === "bar" ? "Bar View" : "Heatmap"}
                {view === v && (
                  <motion.span
                    layoutId="sector-view-toggle"
                    className="absolute inset-0 rounded-md bg-surface-3"
                    style={{ zIndex: -1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
              </button>
            ))}
          </div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {error && !data ? (
          <div className="flex flex-col items-center justify-center gap-3 py-12">
            <TriangleAlert className="h-8 w-8 text-text-muted" />
            <p className="text-sm text-text-muted">Couldn&apos;t load sectors</p>
            <Button variant="outline" size="sm" onClick={() => mutate()}>
              Retry
            </Button>
          </div>
        ) : !data ? (
          <div className="space-y-3">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={`sect-skel-${i.toString()}`} className="flex items-center gap-3">
                <Skeleton className="h-4 w-14" />
                <Skeleton className="h-4 flex-1" />
                <Skeleton className="h-4 w-12" />
              </div>
            ))}
          </div>
        ) : data.data.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 py-12">
            <p className="text-sm text-text-muted">No sector data available</p>
          </div>
        ) : view === "bar" ? (
          <BarView sectors={data.data} />
        ) : (
          <HeatmapView sectors={data.data} />
        )}
      </CardContent>
    </Card>
  );
}
