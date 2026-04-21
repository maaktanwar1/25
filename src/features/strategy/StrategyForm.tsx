"use client";

import { Coins, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { fadeInUp, stagger } from "@/lib/motion/variants";
import { cn } from "@/lib/utils";
import type { ExpiryPreference, MarketView, RiskTolerance, StrategyInput } from "@/types/strategy";
import {
  EXPIRY_OPTIONS,
  MARKET_VIEW_OPTIONS,
  RISK_OPTIONS,
  UNDERLYING_OPTIONS,
} from "@/types/strategy";

interface StrategyFormProps {
  onSubmit: (input: StrategyInput) => void;
  isLoading: boolean;
}

export function StrategyForm({ onSubmit, isLoading }: StrategyFormProps) {
  const [underlying, setUnderlying] = useState("NIFTY");
  const [marketView, setMarketView] = useState<MarketView>("bullish");
  const [confidence, setConfidence] = useState(6);
  const [capital, setCapital] = useState(100000);
  const [riskTolerance, setRiskTolerance] = useState<RiskTolerance>("moderate");
  const [expiry, setExpiry] = useState<ExpiryPreference>("this-week");

  const handleSubmit = useCallback(() => {
    onSubmit({
      underlying,
      marketView,
      confidence,
      capital,
      riskTolerance,
      expiry,
    });
  }, [underlying, marketView, confidence, capital, riskTolerance, expiry, onSubmit]);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={stagger}
      className="space-y-5 rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-5"
    >
      {/* Underlying */}
      <motion.div variants={fadeInUp} className="space-y-2">
        <span className="text-sm font-medium text-[var(--text)]">Underlying</span>
        <div className="flex flex-wrap gap-2">
          {UNDERLYING_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setUnderlying(opt)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium transition-all",
                underlying === opt
                  ? "bg-[var(--accent)] text-black"
                  : "bg-[var(--surface-3)] text-[var(--text-muted)] hover:bg-[var(--surface-4)] hover:text-[var(--text)]",
              )}
            >
              {opt}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Market View */}
      <motion.div variants={fadeInUp} className="space-y-2">
        <span className="text-sm font-medium text-[var(--text)]">Market View</span>
        <div className="flex flex-wrap gap-2">
          {MARKET_VIEW_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setMarketView(opt.value)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium transition-all",
                marketView === opt.value
                  ? "bg-[var(--accent)] text-black"
                  : "bg-[var(--surface-3)] text-[var(--text-muted)] hover:bg-[var(--surface-4)] hover:text-[var(--text)]",
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Confidence Slider */}
      <motion.div variants={fadeInUp} className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="confidence-slider" className="text-sm font-medium text-[var(--text)]">
            Confidence
          </label>
          <span className="rounded bg-[var(--surface-3)] px-2 py-0.5 font-mono text-xs text-[var(--accent)]">
            {confidence} / 10
          </span>
        </div>
        <input
          id="confidence-slider"
          type="range"
          min={1}
          max={10}
          value={confidence}
          onChange={(e) => setConfidence(Number.parseInt(e.target.value, 10))}
          className="w-full accent-[var(--accent)]"
        />
        <div className="flex justify-between text-[10px] text-[var(--text-subtle)]">
          <span>Low</span>
          <span>High</span>
        </div>
      </motion.div>

      {/* Capital */}
      <motion.div variants={fadeInUp} className="space-y-2">
        <label htmlFor="capital-input" className="text-sm font-medium text-[var(--text)]">
          Capital Allocated
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[var(--text-muted)]">
            ₹
          </span>
          <input
            id="capital-input"
            type="number"
            value={capital}
            onChange={(e) => setCapital(Number.parseInt(e.target.value, 10) || 0)}
            min={10000}
            step={10000}
            className="w-full rounded-md border border-[var(--border)] bg-[var(--surface-2)] py-2 pl-7 pr-3 font-mono text-sm text-[var(--text)] outline-none focus:ring-1 focus:ring-[var(--accent)]"
          />
        </div>
      </motion.div>

      {/* Risk Tolerance */}
      <motion.div variants={fadeInUp} className="space-y-2">
        <span className="text-sm font-medium text-[var(--text)]">Risk Tolerance</span>
        <div className="flex gap-2">
          {RISK_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setRiskTolerance(opt.value)}
              className={cn(
                "flex-1 rounded-lg py-2 text-sm font-medium transition-all",
                riskTolerance === opt.value
                  ? "bg-[var(--accent)] text-black"
                  : "bg-[var(--surface-3)] text-[var(--text-muted)] hover:bg-[var(--surface-4)]",
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Expiry */}
      <motion.div variants={fadeInUp} className="space-y-2">
        <span className="text-sm font-medium text-[var(--text)]">Expiry Preference</span>
        <div className="flex gap-2">
          {EXPIRY_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setExpiry(opt.value)}
              className={cn(
                "flex-1 rounded-lg py-2 text-sm font-medium transition-all",
                expiry === opt.value
                  ? "bg-[var(--accent)] text-black"
                  : "bg-[var(--surface-3)] text-[var(--text-muted)] hover:bg-[var(--surface-4)]",
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Submit */}
      <motion.div variants={fadeInUp}>
        <Button
          variant="gold"
          size="lg"
          className="w-full"
          onClick={handleSubmit}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Sparkles className="mr-2 h-4 w-4 animate-pulse" />
              Claude is thinking...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Strategies
              <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-black/20 px-2 py-0.5 text-[10px]">
                <Coins className="h-3 w-3" />
                ~15 tokens
              </span>
            </>
          )}
        </Button>
      </motion.div>
    </motion.div>
  );
}
