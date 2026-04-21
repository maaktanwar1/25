"use client";

import { RefreshCw, TrendingDown, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import useSWR from "swr";
import { StockRow } from "@/components/app/StockRow";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { MarketResponse, StockData } from "@/types/market";

const fetcher = (url: string) =>
  fetch(url).then((r) => r.json()) as Promise<MarketResponse<StockData[]>>;

function formatTimeAgo(iso: string): string {
  const secs = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (secs < 60) return `${secs}s ago`;
  return `${Math.floor(secs / 60)}m ago`;
}

function StockListSkeleton() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 5 }, (_, i) => (
        <div key={`sl-${i.toString()}`} className="flex items-center gap-3 px-3 py-2">
          <Skeleton className="h-4 w-6" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="ml-auto h-4 w-16" />
          <Skeleton className="h-4 w-14" />
        </div>
      ))}
    </div>
  );
}

interface StockListCardProps {
  title: string;
  icon: React.ReactNode;
  url: string;
  viewAllHref: string;
}

function StockListCard({ title, icon, url, viewAllHref }: StockListCardProps) {
  const { data, mutate } = useSWR(url, fetcher, {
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

  const handleRefresh = useCallback(() => {
    mutate();
  }, [mutate]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            {icon}
            {title}
          </span>
          <Link href={viewAllHref} className="text-xs font-normal text-accent-gold hover:underline">
            View All &rarr;
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!data ? (
          <StockListSkeleton />
        ) : (
          <>
            <div className="space-y-0.5">
              {data.data.map((stock) => (
                <StockRow
                  key={stock.symbol}
                  rank={stock.rank}
                  symbol={stock.symbol}
                  sector={stock.sector}
                  price={stock.price}
                  change={stock.change}
                  changePercent={stock.changePercent}
                />
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-border-default px-3 pt-2">
              <span className="text-[10px] text-text-subtle">Updated {timeAgo}</span>
              <button
                type="button"
                onClick={handleRefresh}
                className="text-text-subtle transition-colors hover:text-text-muted"
              >
                <RefreshCw className="h-3 w-3" />
                <span className="sr-only">Refresh</span>
              </button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

export function GainersLosersCards() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <StockListCard
        title="Top Gainers"
        icon={<TrendingUp className="h-4 w-4 text-bull" />}
        url="/api/market/gainers"
        viewAllHref="/scanners/gainers"
      />
      <StockListCard
        title="Top Losers"
        icon={<TrendingDown className="h-4 w-4 text-bear" />}
        url="/api/market/losers"
        viewAllHref="/scanners/losers"
      />
    </div>
  );
}
