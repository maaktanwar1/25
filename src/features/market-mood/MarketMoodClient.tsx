"use client";

import { RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { useCallback } from "react";
import useSWR from "swr";
import { WidgetBoundary } from "@/components/app/WidgetBoundary";
import { Skeleton } from "@/components/ui/skeleton";
import { fadeInUp } from "@/lib/motion/variants";
import type { Plan } from "@/types/database";
import type { MoodDetailData, MoodFeedEntry, MoodHistoryPoint } from "@/types/mood";
import { ComponentBreakdown } from "./ComponentBreakdown";
import { HistoricalChart } from "./HistoricalChart";
import { AIAnalysisCard, MoodFeed } from "./MoodFeed";
import { MoodGauge } from "./MoodGauge";

interface FetchResult<T> {
  data: T;
  updatedAt: string;
  stale: boolean;
}

const jsonFetcher = <T,>(url: string) =>
  fetch(url).then((r) => r.json()) as Promise<FetchResult<T>>;

interface MarketMoodClientProps {
  plan: Plan;
}

export function MarketMoodClient({ plan }: MarketMoodClientProps) {
  const {
    data: moodRes,
    isLoading: moodLoading,
    mutate: mutateMood,
  } = useSWR("/api/mood/current", jsonFetcher<MoodDetailData>, {
    refreshInterval: 60_000,
    revalidateOnFocus: false,
  });

  const { data: historyRes, isLoading: historyLoading } = useSWR(
    "/api/mood/history",
    jsonFetcher<MoodHistoryPoint[]>,
    { revalidateOnFocus: false },
  );

  const { data: feedRes } = useSWR(
    plan !== "free" ? "/api/mood/feed" : null,
    jsonFetcher<MoodFeedEntry[]>,
    { revalidateOnFocus: false },
  );

  const handleRefresh = useCallback(() => {
    mutateMood();
  }, [mutateMood]);

  const mood = moodRes?.data;
  const history = historyRes?.data;
  const feed = feedRes?.data;

  return (
    <div className="space-y-8">
      {/* Hero */}
      <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="space-y-2">
        <h1 className="text-2xl font-bold text-[var(--text)] md:text-3xl">Market Mood</h1>
        <p className="text-sm text-[var(--text-muted)]">
          AI-powered sentiment synthesis across PCR, VIX, FII flow, and breadth.
        </p>
        <div className="flex items-center gap-3">
          {mood && (
            <span className="text-xs text-[var(--text-subtle)]">
              Updated{" "}
              {new Date(mood.updatedAt).toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "Asia/Kolkata",
              })}{" "}
              IST
            </span>
          )}
          <button
            type="button"
            onClick={handleRefresh}
            className="flex items-center gap-1.5 text-xs text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            <RefreshCw className="h-3 w-3" />
            Refresh
          </button>
        </div>
      </motion.div>

      {/* Main Gauge */}
      <WidgetBoundary name="Mood Gauge">
        {moodLoading || !mood ? (
          <div className="flex flex-col items-center gap-4 py-8">
            <Skeleton className="h-[200px] w-[400px] rounded-lg" />
            <Skeleton className="h-4 w-32" />
          </div>
        ) : (
          <MoodGauge score={mood.score} label={mood.label} inputs={mood.inputs} />
        )}
      </WidgetBoundary>

      {/* Component Breakdown */}
      <WidgetBoundary name="Component Breakdown">
        {moodLoading || !mood ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(["pcr", "vix", "fii", "breadth"] as const).map((k) => (
              <Skeleton key={k} className="h-[160px] rounded-lg" />
            ))}
          </div>
        ) : (
          <ComponentBreakdown inputs={mood.inputs} />
        )}
      </WidgetBoundary>

      {/* Historical Chart */}
      <WidgetBoundary name="Historical Chart">
        {historyLoading || !history ? (
          <Skeleton className="h-[280px] rounded-lg" />
        ) : (
          <HistoricalChart history={history} />
        )}
      </WidgetBoundary>

      {/* AI Analysis + Mood Feed side by side on lg */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <WidgetBoundary name="AI Analysis">
          <AIAnalysisCard plan={plan} />
        </WidgetBoundary>

        <WidgetBoundary name="Mood Feed">
          <MoodFeed entries={feed ?? []} plan={plan} />
        </WidgetBoundary>
      </div>

      {/* SEBI Disclaimer */}
      <p className="text-center text-[10px] text-[var(--text-subtle)]">
        ⚠ Market Mood is an analytical tool, not financial advice. F&O trading involves substantial
        risk. Consult a SEBI-registered advisor before trading.
      </p>
    </div>
  );
}
