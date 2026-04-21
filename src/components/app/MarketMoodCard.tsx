"use client";

import { Sparkles, TriangleAlert } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import useSWR from "swr";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { Plan } from "@/types/database";
import type { MarketResponse, MoodData } from "@/types/market";

const fetcher = (url: string) =>
  fetch(url).then((r) => r.json()) as Promise<MarketResponse<MoodData>>;

function formatTimeAgo(iso: string): string {
  const secs = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (secs < 60) return `${secs}s ago`;
  return `${Math.floor(secs / 60)}m ago`;
}

const GAUGE_W = 200;
const GAUGE_H = 120;
const CX = GAUGE_W / 2;
const CY = 100;
const RADIUS = 80;
const STROKE_W = 10;
const START_ANGLE = Math.PI;
const END_ANGLE = 0;

function scoreToAngle(score: number): number {
  const clamped = Math.max(0, Math.min(score, 100));
  return START_ANGLE + (clamped / 100) * (END_ANGLE - START_ANGLE);
}

function describeArc(startAngle: number, endAngle: number): string {
  const start = { x: CX + RADIUS * Math.cos(startAngle), y: CY + RADIUS * Math.sin(startAngle) };
  const end = { x: CX + RADIUS * Math.cos(endAngle), y: CY + RADIUS * Math.sin(endAngle) };
  const largeArc = Math.abs(endAngle - startAngle) > Math.PI ? 1 : 0;
  return `M ${start.x} ${start.y} A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

interface MarketMoodCardProps {
  plan: Plan;
}

export function MarketMoodCard({ plan }: MarketMoodCardProps) {
  const { data, error, mutate } = useSWR("/api/market/mood", fetcher, {
    refreshInterval: 60_000,
    revalidateOnFocus: false,
  });

  if (error && !data) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent-gold" />
            Market Mood
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-3 py-6">
          <TriangleAlert className="h-8 w-8 text-text-muted" />
          <p className="text-sm text-text-muted">Couldn&apos;t load mood data</p>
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
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent-gold" />
            Market Mood
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-3 py-6">
          <Skeleton className="h-24 w-48" />
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-4 w-32" />
        </CardContent>
      </Card>
    );
  }

  const mood = data.data;
  const angle = scoreToAngle(mood.score);
  const needleX = CX + (RADIUS - 10) * Math.cos(angle);
  const needleY = CY + (RADIUS - 10) * Math.sin(angle);

  const timeAgo = formatTimeAgo(data.updatedAt);

  const scoreColor =
    mood.label === "Bullish"
      ? "text-bull"
      : mood.label === "Bearish"
        ? "text-bear"
        : "text-text-muted";
  const arcColor =
    mood.label === "Bullish" ? "#00C853" : mood.label === "Bearish" ? "#FF3B30" : "#8E8E93";

  const filledArc = describeArc(START_ANGLE, angle);
  const bgArc = describeArc(START_ANGLE, END_ANGLE);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-accent-gold" />
          Market Mood
          <span className="ml-auto text-[10px] font-normal text-text-subtle">
            {timeAgo} · Powered by Claude
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center py-4">
        <svg
          width={GAUGE_W}
          height={GAUGE_H}
          viewBox={`0 0 ${GAUGE_W} ${GAUGE_H}`}
          aria-hidden="true"
        >
          <title>Mood gauge</title>
          {/* Background arc */}
          <path
            d={bgArc}
            fill="none"
            stroke="var(--color-surface-3)"
            strokeWidth={STROKE_W}
            strokeLinecap="round"
          />
          {/* Filled arc */}
          <motion.path
            d={filledArc}
            fill="none"
            stroke={arcColor}
            strokeWidth={STROKE_W}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
          />
          {/* Needle dot */}
          <motion.circle
            cx={needleX}
            cy={needleY}
            r={5}
            fill="var(--color-text)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.4 }}
          />
          {/* Score text */}
          <text
            x={CX}
            y={CY - 8}
            textAnchor="middle"
            fill="currentColor"
            className={cn("text-[32px] font-bold font-data", scoreColor)}
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {mood.score}
          </text>
        </svg>

        <span className={cn("mt-1 text-lg font-semibold", scoreColor)}>{mood.label}</span>
        <span className="mt-1 text-xs text-text-subtle">
          Based on PCR &middot; VIX &middot; FII &middot; Breadth
        </span>

        <div className="mt-4 w-full">
          {plan === "free" ? (
            <Link
              href="/pricing"
              className="block w-full rounded-lg border border-border-gold bg-accent-soft px-3 py-2 text-center text-xs font-medium text-accent-gold transition-colors hover:bg-accent-gold/15"
            >
              Unlock AI reasoning &rarr;
            </Link>
          ) : (
            <Link
              href="/tools/market-mood"
              className="block w-full rounded-lg bg-surface-2 px-3 py-2 text-center text-xs font-medium text-text-muted transition-colors hover:bg-surface-3 hover:text-text"
            >
              View analysis &rarr;
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
