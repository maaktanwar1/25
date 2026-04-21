"use client";

import { Download, Eye } from "lucide-react";
import { motion } from "motion/react";
import { useCallback } from "react";
import useSWR from "swr";
import { WidgetBoundary } from "@/components/app/WidgetBoundary";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { fadeInUp } from "@/lib/motion/variants";
import type { Plan } from "@/types/database";
import type { WatchlistResponse, WatchlistStockData } from "@/types/watchlist";
import { WATCHLIST_LIMITS } from "@/types/watchlist";
import { AddStockModal } from "./AddStockModal";
import { WatchlistTable } from "./WatchlistTable";

const fetcher = (url: string) => fetch(url).then((r) => r.json()) as Promise<WatchlistResponse>;

function downloadCSV(stocks: WatchlistStockData[]) {
  const header = "Symbol,LTP,Change,Change%,Volume,Added On\n";
  const rows = stocks
    .map(
      (s) =>
        `${s.symbol},${s.price},${s.change},${s.changePercent},${s.volume},${s.addedAt.split("T")[0]}`,
    )
    .join("\n");
  const blob = new Blob([header + rows], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `watchlist-${new Date().toISOString().split("T")[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

interface WatchlistClientProps {
  plan: Plan;
}

export function WatchlistClient({ plan }: WatchlistClientProps) {
  const { data, isLoading, mutate } = useSWR("/api/watchlist", fetcher, {
    refreshInterval: 15_000,
    revalidateOnFocus: false,
  });

  const stocks = data?.data ?? [];
  const limit = WATCHLIST_LIMITS[plan] ?? 5;
  const limitReached = stocks.length >= limit;

  const handleAdd = useCallback(
    async (symbol: string) => {
      await fetch("/api/watchlist/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symbol }),
      });
      mutate();
    },
    [mutate],
  );

  const handleRemove = useCallback(
    async (symbol: string) => {
      await fetch("/api/watchlist/remove", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symbol }),
      });
      mutate();
    },
    [mutate],
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-[var(--text)]">My Watchlist</h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {stocks.length} / {limit === 9999 ? "∞" : limit} stocks tracked
          </p>
        </div>
        <div className="flex items-center gap-2">
          {stocks.length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => downloadCSV(stocks)}>
              <Download className="mr-1.5 h-3.5 w-3.5" />
              Export CSV
            </Button>
          )}
          <AddStockModal
            existingSymbols={stocks.map((s) => s.symbol)}
            onAdd={handleAdd}
            limitReached={limitReached}
          />
        </div>
      </motion.div>

      {/* Content */}
      <WidgetBoundary name="Watchlist">
        {!isLoading && stocks.length === 0 ? (
          <EmptyState onAdd={handleAdd} />
        ) : (
          <WatchlistTable stocks={stocks} isLoading={isLoading} onRemove={handleRemove} />
        )}
      </WidgetBoundary>

      {/* Updated timestamp */}
      {data && (
        <p className="text-center text-xs text-[var(--text-subtle)]">
          Prices refresh every 15s · Last updated{" "}
          {new Date(data.updatedAt).toLocaleTimeString("en-IN", {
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

function EmptyState({ onAdd }: { onAdd: (symbol: string) => void }) {
  return (
    <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
      <Card>
        <CardContent className="flex flex-col items-center gap-4 py-16">
          {/* Simple SVG illustration */}
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--accent-soft)]">
            <Eye className="h-10 w-10 text-[var(--accent)]" />
          </div>
          <h2 className="text-xl font-semibold text-[var(--text)]">Your watchlist is empty</h2>
          <p className="max-w-sm text-center text-sm text-[var(--text-muted)]">
            Add stocks you want to track — get live prices, alerts, and quick analysis.
          </p>
          <AddStockModal existingSymbols={[]} onAdd={onAdd} />
        </CardContent>
      </Card>
    </motion.div>
  );
}
