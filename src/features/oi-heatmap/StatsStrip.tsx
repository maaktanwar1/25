"use client";

import { Info } from "lucide-react";
import { motion } from "motion/react";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { Card, CardContent } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { fadeInUp } from "@/lib/motion/variants";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  tooltip: string;
  children: React.ReactNode;
  index: number;
}

function StatCard({ label, tooltip, children, index }: StatCardProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
      transition={{ delay: index * 0.08 }}
    >
      <Card interactive>
        <CardContent className="flex flex-col gap-1 p-4">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
              {label}
            </span>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="h-3 w-3 text-[var(--text-subtle)]" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="max-w-[200px] text-xs">{tooltip}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          {children}
        </CardContent>
      </Card>
    </motion.div>
  );
}

interface StatsStripProps {
  maxPainStrike: number;
  pcr: number;
  totalCallOI: number;
  totalPutOI: number;
}

function PCRTag({ pcr }: { pcr: number }) {
  const label = pcr > 1.2 ? "Bullish" : pcr < 0.8 ? "Bearish" : "Neutral";
  const color =
    pcr > 1.2
      ? "text-[var(--bull)] bg-[var(--bull)]/10"
      : pcr < 0.8
        ? "text-[var(--bear)] bg-[var(--bear)]/10"
        : "text-[var(--text-muted)] bg-[var(--surface-3)]";
  return (
    <span
      className={cn(
        "ml-2 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase",
        color,
      )}
    >
      {label}
    </span>
  );
}

function formatCr(val: number): number {
  return Number.parseFloat((val / 1_00_00_000).toFixed(2));
}

export function StatsStrip({ maxPainStrike, pcr, totalCallOI, totalPutOI }: StatsStripProps) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      <StatCard
        label="Max Pain"
        tooltip="The strike price where option writers would incur the least losses. Prices tend to gravitate toward Max Pain near expiry."
        index={0}
      >
        <span className="font-mono text-xl font-bold text-[var(--accent)]">
          {maxPainStrike.toLocaleString("en-IN")}
        </span>
      </StatCard>

      <StatCard
        label="PCR"
        tooltip="Put-Call Ratio — total Put OI divided by total Call OI. Above 1 suggests bullish sentiment, below 1 suggests bearish."
        index={1}
      >
        <div className="flex items-center">
          <AnimatedNumber
            value={pcr}
            decimals={2}
            className="font-mono text-xl font-bold text-[var(--text)]"
          />
          <PCRTag pcr={pcr} />
        </div>
      </StatCard>

      <StatCard
        label="Total Call OI"
        tooltip="Aggregate open interest across all Call option strikes. High Call OI acts as resistance."
        index={2}
      >
        <AnimatedNumber
          value={formatCr(totalCallOI)}
          suffix="Cr"
          decimals={2}
          className="font-mono text-xl font-bold text-[var(--bear)]"
        />
      </StatCard>

      <StatCard
        label="Total Put OI"
        tooltip="Aggregate open interest across all Put option strikes. High Put OI acts as support."
        index={3}
      >
        <AnimatedNumber
          value={formatCr(totalPutOI)}
          suffix="Cr"
          decimals={2}
          className="font-mono text-xl font-bold text-[var(--bull)]"
        />
      </StatCard>
    </div>
  );
}
