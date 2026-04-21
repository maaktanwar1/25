"use client";

import { useRouter } from "next/navigation";
import useSWR from "swr";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import type { QuotaStatus } from "@/types/database";

const fetcher = (url: string) => fetch(url).then((r) => r.json()) as Promise<QuotaStatus>;

const RING_SIZE = 28;
const STROKE_WIDTH = 3;
const RADIUS = (RING_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function TokenQuotaPill({ className }: { className?: string }) {
  const router = useRouter();
  const { data } = useSWR<QuotaStatus>("/api/quota", fetcher, {
    refreshInterval: 60_000,
    revalidateOnFocus: false,
  });

  const used = data?.used ?? 0;
  const limit = data?.limit ?? 50;
  const ratio = limit > 0 ? used / limit : 0;
  const remaining = limit - used;
  const isLow = remaining <= limit * 0.1;
  const strokeOffset = CIRCUMFERENCE * (1 - ratio);

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          render={
            <button
              type="button"
              onClick={() => router.push("/settings")}
              className={cn(
                "flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-surface-2",
                className,
              )}
            />
          }
        >
          <svg
            width={RING_SIZE}
            height={RING_SIZE}
            viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
            className="-rotate-90"
            aria-hidden="true"
          >
            <title>Token quota usage</title>
            <circle
              cx={RING_SIZE / 2}
              cy={RING_SIZE / 2}
              r={RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth={STROKE_WIDTH}
              className="text-surface-3"
            />
            <circle
              cx={RING_SIZE / 2}
              cy={RING_SIZE / 2}
              r={RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth={STROKE_WIDTH}
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={strokeOffset}
              strokeLinecap="round"
              className={cn(
                "transition-all duration-500",
                isLow ? "text-bear animate-pulse" : "text-accent-gold",
              )}
            />
          </svg>
          <span className="text-data-sm text-text-muted">
            <span className={cn("text-text", isLow && "text-bear")}>{used}</span> / {limit}
          </span>
          <span className="hidden text-[10px] text-text-subtle md:block">today</span>
        </TooltipTrigger>
        <TooltipContent>
          {isLow ? (
            <p className="text-bear">Low quota — Upgrade to Pro &rarr;</p>
          ) : (
            <p>{remaining} tokens remaining today</p>
          )}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
