"use client";

import { Calculator, Eye } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

// NSE market hours check (IST)
function isMarketOpen(): boolean {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const day = now.getDay();
  if (day === 0 || day === 6) return false;
  const time = now.getHours() * 60 + now.getMinutes();
  return time >= 555 && time < 930; // 9:15 - 15:30
}

interface WelcomeStripProps {
  firstName: string;
}

export function WelcomeStrip({ firstName }: WelcomeStripProps) {
  const [marketOpen, setMarketOpen] = useState(false);

  useEffect(() => {
    setMarketOpen(isMarketOpen());
    const timer = setInterval(() => setMarketOpen(isMarketOpen()), 30_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-h2 text-text">
          Welcome back, <span className="text-accent-gold">{firstName}</span>
        </h1>
        <p className="text-caption mt-1">
          Markets are {marketOpen ? "open" : "closed"}. Track indices, scan opportunities, stay
          ahead.
        </p>
      </div>
      <div className="hidden items-center gap-2 md:flex">
        <Link
          href="/watchlist"
          className="inline-flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-text-muted transition-colors hover:bg-surface-2 hover:text-text"
        >
          <Eye className="h-3.5 w-3.5" />
          Add to Watchlist
        </Link>
        <Link
          href="/tools/margin-calculator"
          className="inline-flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-text-muted transition-colors hover:bg-surface-2 hover:text-text"
        >
          <Calculator className="h-3.5 w-3.5" />
          Margin Calculator
        </Link>
      </div>
    </div>
  );
}
