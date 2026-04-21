"use client";

import { AnimatedPrice } from "@/components/ui/AnimatedPrice";
import { cn } from "@/lib/utils";

interface StockRowProps {
  rank: number;
  symbol: string;
  sector?: string;
  price: number;
  change: number;
  changePercent: number;
}

export function StockRow({ rank, symbol, sector, price, changePercent }: StockRowProps) {
  return (
    <div className="group flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:bg-surface-2 hover:translate-x-1 cursor-pointer">
      <span className="w-6 shrink-0 text-micro text-text-subtle">{rank}</span>
      <div className="min-w-0 flex-1">
        <span
          className="text-data text-sm font-semibold text-text"
          style={{ viewTransitionName: `stock-${symbol}` }}
        >
          {symbol}
        </span>
        {sector && <span className="ml-2 text-micro text-text-subtle">{sector}</span>}
      </div>
      <div className="shrink-0 text-right">
        <AnimatedPrice value={price} size="sm" currency="INR" />
      </div>
      <span
        className={cn(
          "w-16 shrink-0 text-right text-data-sm font-semibold",
          changePercent >= 0 ? "text-bull" : "text-bear",
        )}
      >
        {changePercent >= 0 ? "+" : ""}
        {changePercent.toFixed(2)}%
      </span>
    </div>
  );
}
