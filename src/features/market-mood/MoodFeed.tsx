"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fadeInUp } from "@/lib/motion/variants";
import { cn } from "@/lib/utils";
import type { Plan } from "@/types/database";
import type { MoodFeedEntry } from "@/types/mood";

function timeAgo(timestamp: string): string {
  const diff = Date.now() - new Date(timestamp).getTime();
  const hours = Math.floor(diff / 3_600_000);
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

interface MoodFeedProps {
  entries: MoodFeedEntry[];
  plan: Plan;
}

export function MoodFeed({ entries, plan }: MoodFeedProps) {
  if (plan === "free") {
    return (
      <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Mood Feed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center gap-3 py-6">
              <p className="text-sm text-[var(--text-muted)]">
                Track mood changes over time with Pro
              </p>
              <a
                href="/pricing"
                className="rounded-md bg-[var(--accent)] px-4 py-1.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
              >
                Upgrade to Pro
              </a>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Mood Feed</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-0">
            {entries.map((entry, i) => {
              const delta = entry.newScore - entry.oldScore;
              const isPositive = delta > 0;
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className={cn(
                    "flex items-start gap-3 border-l-2 py-3 pl-4",
                    i === 0 ? "border-[var(--accent)]" : "border-[var(--border)]",
                  )}
                >
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-mono text-[var(--text-muted)]">{entry.oldScore}</span>
                      <ArrowRight className="h-3 w-3 text-[var(--text-subtle)]" />
                      <span
                        className={cn(
                          "font-mono font-semibold",
                          isPositive ? "text-[var(--bull)]" : "text-[var(--bear)]",
                        )}
                      >
                        {entry.newScore}
                      </span>
                      <span
                        className={cn(
                          "text-xs",
                          isPositive ? "text-[var(--bull)]" : "text-[var(--bear)]",
                        )}
                      >
                        ({isPositive ? "+" : ""}
                        {delta})
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)]">{entry.cause}</p>
                  </div>
                  <span className="shrink-0 text-[10px] text-[var(--text-subtle)]">
                    {timeAgo(entry.timestamp)}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

interface AIAnalysisCardProps {
  plan: Plan;
}

export function AIAnalysisCard({ plan }: AIAnalysisCardProps) {
  if (plan === "free") {
    return (
      <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="h-4 w-4 text-[var(--accent)]" />
              AI Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2 blur-[6px] select-none">
              <p className="text-sm text-[var(--text-muted)]">
                The market mood has shifted significantly bullish over the past 48 hours, driven
                primarily by FII inflows and declining volatility. The PCR above 1.15 suggests Put
                writers are confident about support levels...
              </p>
            </div>
            <div className="flex items-center justify-between rounded-md bg-[var(--accent-soft)] px-4 py-3">
              <span className="text-sm font-medium text-[var(--text)]">
                Unlock AI-powered mood analysis
              </span>
              <a
                href="/pricing"
                className="rounded-md bg-[var(--accent)] px-4 py-1.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
              >
                Upgrade to Pro
              </a>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
      <Card interactive>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-4 w-4 text-[var(--accent)]" />
            AI Analysis
            <span className="ml-auto text-xs font-normal text-[var(--text-subtle)]">
              Cost: 3 tokens · Powered by Claude
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2 text-sm leading-relaxed text-[var(--text-muted)]">
            <p>
              The market mood has shifted significantly bullish over the past 48 hours, driven
              primarily by FII inflows of ₹1,245 Cr and declining VIX at 13.42. The PCR above 1.15
              confirms that Put writers are confident about current support levels.
            </p>
            <p>
              Market breadth at 68% advancing suggests this is a broad-based rally, not concentrated
              in heavyweight index stocks. This reduces the risk of a sharp reversal.
            </p>
            <p>
              Key risk: VIX is at historically low levels. While bullish short-term, such periods
              often precede sudden volatility spikes. Maintain hedge positions.
            </p>
          </div>
          <div className="flex items-center justify-between border-t border-[var(--border)] pt-3">
            <button
              type="button"
              className="text-xs text-[var(--accent)] transition-opacity hover:opacity-80"
            >
              Regenerate analysis
            </button>
            <p className="text-[10px] text-[var(--text-subtle)]">
              ⚠ Not financial advice. Consult a SEBI-registered advisor.
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
