"use client";

import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { fadeInUp } from "@/lib/motion/variants";
import { cn } from "@/lib/utils";
import type { MoodInput } from "@/types/mood";

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  if (data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const w = 80;
  const h = 28;
  const step = w / (data.length - 1);

  const points = data.map((v, i) => `${i * step},${h - ((v - min) / range) * h}`).join(" ");

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="shrink-0" aria-hidden="true">
      <title>7-day trend</title>
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

function formatInputValue(input: MoodInput): { display: string; suffix?: string } {
  switch (input.key) {
    case "pcr":
      return { display: input.value.toFixed(2) };
    case "vix":
      return { display: input.value.toFixed(2) };
    case "fii":
      return {
        display: `₹${Math.abs(input.value).toLocaleString("en-IN")}`,
        suffix: "Cr",
      };
    case "breadth":
      return { display: `${input.value}`, suffix: "%" };
    default:
      return { display: String(input.value) };
  }
}

interface ComponentBreakdownProps {
  inputs: MoodInput[];
}

export function ComponentBreakdown({ inputs }: ComponentBreakdownProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {inputs.map((input, i) => {
        const contribColor =
          input.contribution > 0
            ? "text-[var(--bull)]"
            : input.contribution < 0
              ? "text-[var(--bear)]"
              : "text-[var(--text-muted)]";
        const sparkColor =
          input.contribution > 0 ? "#00C853" : input.contribution < 0 ? "#FF3B30" : "#8E8E93";
        const { display, suffix } = formatInputValue(input);

        return (
          <motion.div
            key={input.key}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ delay: 0.1 + i * 0.08 }}
          >
            <Card interactive className="h-full">
              <CardContent className="flex flex-col gap-3 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                    {input.label}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                      input.status === "Bullish" ||
                        input.status === "Net Buyer" ||
                        input.status === "Positive" ||
                        input.status === "Low"
                        ? "bg-[var(--bull)]/10 text-[var(--bull)]"
                        : "bg-[var(--bear)]/10 text-[var(--bear)]",
                    )}
                  >
                    {input.status}
                  </span>
                </div>

                <div className="flex items-end justify-between">
                  <span className="font-mono text-2xl font-bold text-[var(--text)]">
                    {display}
                    {suffix && (
                      <span className="ml-1 text-sm font-normal text-[var(--text-muted)]">
                        {suffix}
                      </span>
                    )}
                  </span>
                  <MiniSparkline data={input.history} color={sparkColor} />
                </div>

                <p className={cn("text-xs font-medium", contribColor)}>
                  {input.contribution > 0 ? "+" : ""}
                  {input.contribution} points toward{" "}
                  {input.contribution > 0
                    ? "Bullish"
                    : input.contribution < 0
                      ? "Bearish"
                      : "Neutral"}
                </p>

                <p className="text-xs leading-relaxed text-[var(--text-subtle)]">
                  {input.interpretation}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
