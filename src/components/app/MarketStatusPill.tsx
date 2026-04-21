"use client";

import { useEffect, useState } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

// NSE holidays 2026 (YYYY-MM-DD in IST)
const NSE_HOLIDAYS = new Set([
  "2026-01-26",
  "2026-03-10",
  "2026-03-17",
  "2026-03-30",
  "2026-03-31",
  "2026-04-02",
  "2026-04-14",
  "2026-04-21",
  "2026-05-01",
  "2026-06-25",
  "2026-07-06",
  "2026-08-15",
  "2026-08-28",
  "2026-10-02",
  "2026-10-20",
  "2026-10-21",
  "2026-10-23",
  "2026-11-04",
  "2026-11-16",
  "2026-12-25",
]);

function getISTDate(): Date {
  return new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
}

function isMarketOpen(): boolean {
  const now = getISTDate();
  const day = now.getDay();

  // Weekend check (0=Sun, 6=Sat)
  if (day === 0 || day === 6) return false;

  // Holiday check
  const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  if (NSE_HOLIDAYS.has(dateStr)) return false;

  // Time check: 9:15 AM to 3:30 PM IST
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const timeInMinutes = hours * 60 + minutes;
  const marketOpen = 9 * 60 + 15; // 555
  const marketClose = 15 * 60 + 30; // 930

  return timeInMinutes >= marketOpen && timeInMinutes < marketClose;
}

function getTooltipText(): string {
  const now = getISTDate();
  const day = now.getDay();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const timeInMinutes = hours * 60 + minutes;
  const marketOpen = 9 * 60 + 15;
  const marketClose = 15 * 60 + 30;

  if (isMarketOpen()) {
    const closesHr = Math.floor(marketClose / 60);
    const closesMin = marketClose % 60;
    return `Closes at ${closesHr}:${String(closesMin).padStart(2, "0")} PM IST`;
  }

  // Find next trading day
  const nextDay = new Date(now);

  // If market hasn't opened yet today and it's a weekday
  if (day >= 1 && day <= 5 && timeInMinutes < marketOpen) {
    const dateStr = `${nextDay.getFullYear()}-${String(nextDay.getMonth() + 1).padStart(2, "0")}-${String(nextDay.getDate()).padStart(2, "0")}`;
    if (!NSE_HOLIDAYS.has(dateStr)) {
      return "Opens today at 9:15 AM IST";
    }
  }

  // Move to next day
  nextDay.setDate(nextDay.getDate() + 1);
  for (let i = 0; i < 10; i++) {
    const d = nextDay.getDay();
    const dateStr = `${nextDay.getFullYear()}-${String(nextDay.getMonth() + 1).padStart(2, "0")}-${String(nextDay.getDate()).padStart(2, "0")}`;
    if (d >= 1 && d <= 5 && !NSE_HOLIDAYS.has(dateStr)) {
      const dayName = nextDay.toLocaleDateString("en-US", {
        weekday: "short",
        timeZone: "Asia/Kolkata",
      });
      return `Next session: ${dayName} 9:15 AM IST`;
    }
    nextDay.setDate(nextDay.getDate() + 1);
  }

  return "Market closed";
}

export function MarketStatusPill({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [tooltip, setTooltip] = useState("");

  useEffect(() => {
    function update() {
      setOpen(isMarketOpen());
      setTooltip(getTooltipText());
    }
    update();
    const interval = setInterval(update, 30_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          className={cn(
            "flex items-center gap-1.5 rounded-full border px-2.5 py-1",
            open ? "border-bull/20 bg-bull-soft" : "border-border-default bg-surface-2",
            className,
          )}
        >
          <span className="relative flex h-2 w-2">
            {open && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bull opacity-75" />
            )}
            <span
              className={cn(
                "relative inline-flex h-2 w-2 rounded-full",
                open ? "bg-bull" : "bg-text-subtle",
              )}
            />
          </span>
          <span className={cn("text-xs font-medium", open ? "text-bull" : "text-text-muted")}>
            {open ? "Market Open" : "Market Closed"}
          </span>
        </TooltipTrigger>
        <TooltipContent>
          <p>{tooltip}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
