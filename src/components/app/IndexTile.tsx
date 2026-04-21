"use client";

import { Clock, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import useSWR from "swr";
import { AnimatedPrice } from "@/components/ui/AnimatedPrice";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { IndexData, MarketResponse } from "@/types/market";

const fetcher = (url: string) =>
  fetch(url).then((r) => r.json()) as Promise<MarketResponse<IndexData[]>>;

function Sparkline({ data, positive }: { data: number[]; positive: boolean }) {
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const w = 80;
  const h = 28;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="shrink-0" aria-hidden="true">
      <title>Sparkline</title>
      <polyline
        points={points}
        fill="none"
        stroke={positive ? "#00C853" : "#FF3B30"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function formatTimeAgo(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const secs = Math.floor(diffMs / 1000);
  if (secs < 60) return `${secs}s ago`;
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  return `${Math.floor(mins / 60)}h ago`;
}

function IndexTileSkeleton() {
  return (
    <Card>
      <CardContent className="space-y-3 p-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-5 w-16" />
        </div>
        <Skeleton className="h-7 w-28" />
        <Skeleton className="h-4 w-20" />
      </CardContent>
    </Card>
  );
}

function IndexTileError({ name, onRetry }: { name: string; onRetry: () => void }) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-2 p-4 text-center">
        <p className="text-sm text-text-muted">{name} unavailable</p>
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1 text-xs text-accent-gold hover:underline"
        >
          <RefreshCw className="h-3 w-3" /> Retry
        </button>
      </CardContent>
    </Card>
  );
}

interface SingleIndexTileProps {
  data: IndexData;
  stale: boolean;
}

function SingleIndexTile({ data, stale }: SingleIndexTileProps) {
  const [timeAgo, setTimeAgo] = useState(() => formatTimeAgo(data.updatedAt));
  const positive = data.change >= 0;

  useEffect(() => {
    const timer = setInterval(() => setTimeAgo(formatTimeAgo(data.updatedAt)), 1000);
    return () => clearInterval(timer);
  }, [data.updatedAt]);

  const diffMs = Date.now() - new Date(data.updatedAt).getTime();
  const isStale = stale || diffMs > 60_000;

  return (
    <Card interactive glow>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <span className="text-micro">{data.ticker}</span>
          <Sparkline data={data.sparkline} positive={positive} />
        </div>
        <div className="mt-2">
          <AnimatedPrice
            value={data.price}
            change={data.change}
            changePercent={data.changePercent}
            size="lg"
            currency={data.symbol === "VIX" ? null : "INR"}
          />
        </div>
        {isStale && (
          <div className="mt-2 flex items-center gap-1 text-[10px] text-text-subtle">
            <Clock className="h-3 w-3" />
            <span>Updated {timeAgo}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function IndexTiles() {
  const { data, error, mutate } = useSWR("/api/market/indices", fetcher, {
    refreshInterval: 30_000,
    revalidateOnFocus: false,
  });

  const handleRetry = useCallback(() => {
    mutate();
  }, [mutate]);

  if (error) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
        {["NIFTY 50", "BANK NIFTY", "FIN NIFTY", "INDIA VIX"].map((name) => (
          <IndexTileError key={name} name={name} onRetry={handleRetry} />
        ))}
      </div>
    );
  }

  if (!data) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <IndexTileSkeleton key={`skeleton-${i.toString()}`} />
        ))}
      </div>
    );
  }

  return (
    <div className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4")}>
      {data.data.map((idx) => (
        <SingleIndexTile key={idx.symbol} data={idx} stale={data.stale} />
      ))}
    </div>
  );
}
