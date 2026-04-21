"use client";

import { Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { AnimatedPrice } from "@/components/ui/AnimatedPrice";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { WatchlistStockData } from "@/types/watchlist";

function formatVolume(vol: number): string {
  if (vol >= 1_00_00_000) return `${(vol / 1_00_00_000).toFixed(1)} Cr`;
  if (vol >= 1_00_000) return `${(vol / 1_00_000).toFixed(1)} L`;
  if (vol >= 1_000) return `${(vol / 1_000).toFixed(1)} K`;
  return vol.toString();
}

interface WatchlistTableProps {
  stocks: WatchlistStockData[];
  isLoading: boolean;
  onRemove: (symbol: string) => void;
}

export function WatchlistTable({ stocks, isLoading, onRemove }: WatchlistTableProps) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {(["s1", "s2", "s3"] as const).map((key) => (
          <Skeleton key={key} className="h-14 rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[140px]">Symbol</TableHead>
            <TableHead className="text-right">LTP</TableHead>
            <TableHead className="text-right">Change</TableHead>
            <TableHead className="text-right">% Change</TableHead>
            <TableHead className="text-right">Volume</TableHead>
            <TableHead className="w-[48px]" />
          </TableRow>
        </TableHeader>
        <TableBody>
          <AnimatePresence initial={false}>
            {stocks.map((stock) => (
              <motion.tr
                key={stock.symbol}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
                className="group border-b border-[var(--border)] transition-colors hover:bg-[var(--surface-2)]"
              >
                <TableCell className="font-mono text-sm font-semibold text-[var(--text)]">
                  {stock.symbol}
                </TableCell>
                <TableCell className="text-right">
                  <AnimatedPrice value={stock.price} size="sm" currency="INR" />
                </TableCell>
                <TableCell className="text-right">
                  <span
                    className={cn(
                      "font-mono text-sm",
                      stock.change > 0
                        ? "text-[var(--bull)]"
                        : stock.change < 0
                          ? "text-[var(--bear)]"
                          : "text-[var(--text-muted)]",
                    )}
                  >
                    {stock.change > 0 ? "+" : ""}
                    {stock.change.toFixed(2)}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold",
                      stock.changePercent > 0
                        ? "bg-[var(--bull)]/10 text-[var(--bull)]"
                        : stock.changePercent < 0
                          ? "bg-[var(--bear)]/10 text-[var(--bear)]"
                          : "bg-[var(--surface-3)] text-[var(--text-muted)]",
                    )}
                  >
                    {stock.changePercent > 0 ? "+" : ""}
                    {stock.changePercent.toFixed(2)}%
                  </span>
                </TableCell>
                <TableCell className="text-right font-mono text-sm text-[var(--text-muted)]">
                  {formatVolume(stock.volume)}
                </TableCell>
                <TableCell>
                  <button
                    type="button"
                    onClick={() => onRemove(stock.symbol)}
                    className="rounded-md p-1.5 text-[var(--text-subtle)] opacity-0 transition-all hover:bg-[var(--bear)]/10 hover:text-[var(--bear)] group-hover:opacity-100"
                    aria-label={`Remove ${stock.symbol}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </TableCell>
              </motion.tr>
            ))}
          </AnimatePresence>
        </TableBody>
      </Table>
    </div>
  );
}
