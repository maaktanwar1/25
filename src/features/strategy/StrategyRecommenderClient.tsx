"use client";

import { AlertTriangle, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useCallback, useState } from "react";
import { WidgetBoundary } from "@/components/app/WidgetBoundary";
import { fadeInUp } from "@/lib/motion/variants";
import type { StrategyInput, StrategyRecommendResponse, StrategyResult } from "@/types/strategy";
import { StrategyCard } from "./StrategyCard";
import { StrategyForm } from "./StrategyForm";

interface StrategyRecommenderClientProps {
  isPremium: boolean;
}

export function StrategyRecommenderClient({ isPremium }: StrategyRecommenderClientProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [strategies, setStrategies] = useState<StrategyResult[]>([]);
  const [tokensUsed, setTokensUsed] = useState(0);

  const handleSubmit = useCallback(async (input: StrategyInput) => {
    setIsLoading(true);
    setStrategies([]);
    try {
      const res = await fetch("/api/strategy/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = (await res.json()) as StrategyRecommendResponse;
      setStrategies(data.strategies);
      setTokensUsed(data.tokensUsed);
    } finally {
      setIsLoading(false);
    }
  }, []);

  if (!isPremium) {
    return (
      <div className="flex flex-col items-center gap-6 py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--accent-soft)]">
          <Sparkles className="h-8 w-8 text-[var(--accent)]" />
        </div>
        <h1 className="text-2xl font-bold text-[var(--text)]">AI Strategy Recommender</h1>
        <p className="max-w-md text-sm text-[var(--text-muted)]">
          This Premium-tier feature uses AI to analyze your market view and suggest optimal option
          strategies with payoff diagrams and execution plans.
        </p>
        <Link
          href="/pricing"
          className="rounded-lg bg-[var(--accent)] px-8 py-3 font-semibold text-black transition-opacity hover:opacity-90"
        >
          Upgrade to Premium
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero */}
      <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-soft)]">
            <Sparkles className="h-5 w-5 text-[var(--accent)]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--text)]">AI Strategy Recommender</h1>
            <p className="text-sm text-[var(--text-muted)]">
              Tell Claude your market view — get option strategies with payoff, risk, and execution
              plan.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Form */}
      <StrategyForm onSubmit={handleSubmit} isLoading={isLoading} />

      {/* Loading state */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-center gap-3 py-12"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 2,
              ease: "linear",
            }}
          >
            <Sparkles className="h-6 w-6 text-[var(--accent)]" />
          </motion.div>
          <p className="text-sm text-[var(--text-muted)]">Claude is analyzing your inputs...</p>
        </motion.div>
      )}

      {/* Results */}
      {strategies.length > 0 && (
        <WidgetBoundary name="Strategy Results">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[var(--text)]">Recommended Strategies</h2>
              <span className="text-xs text-[var(--text-subtle)]">{tokensUsed} tokens used</span>
            </div>

            {strategies.map((strategy, i) => (
              <StrategyCard key={strategy.name} strategy={strategy} index={i} />
            ))}

            {/* SEBI Disclaimer */}
            <div className="flex items-start gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-subtle)]" />
              <p className="text-[11px] leading-relaxed text-[var(--text-subtle)]">
                <strong>SEBI Disclaimer:</strong> The strategies shown are AI-generated suggestions
                for educational purposes only. They do not constitute investment advice. Options
                trading involves substantial risk of loss and is not suitable for all investors.
                Past performance is not indicative of future results. Please consult a
                SEBI-registered advisor before making investment decisions.
              </p>
            </div>
          </div>
        </WidgetBoundary>
      )}
    </div>
  );
}
