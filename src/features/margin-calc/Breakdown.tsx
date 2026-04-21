"use client";

import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatINR } from "@/lib/format/numbers";
import type { MarginBreakdown } from "@/types/margin";

interface BreakdownProps {
  breakdown: MarginBreakdown;
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm text-text-muted">{label}</span>
      <span
        className={
          highlight ? "text-lg font-bold text-accent" : "text-sm font-medium text-text-default"
        }
      >
        {value}
      </span>
    </div>
  );
}

function MarginBar({ span, exposure, total }: { span: number; exposure: number; total: number }) {
  if (total === 0) return null;
  const spanPct = (span / total) * 100;
  const exposurePct = (exposure / total) * 100;

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-text-muted">Margin Composition</p>
      <div className="flex h-6 w-full overflow-hidden rounded-lg bg-surface-2">
        <div
          className="flex items-center justify-center bg-accent text-xs font-medium text-surface-1 transition-all duration-500"
          style={{ width: `${spanPct}%` }}
        >
          {spanPct > 15 ? "SPAN" : ""}
        </div>
        <div
          className="flex items-center justify-center bg-accent/30 text-xs font-medium text-text-muted transition-all duration-500"
          style={{ width: `${exposurePct}%` }}
        >
          {exposurePct > 15 ? "Exposure" : ""}
        </div>
      </div>
      <div className="flex justify-between text-xs text-text-subtle">
        <span>SPAN: {spanPct.toFixed(0)}%</span>
        <span>Exposure: {exposurePct.toFixed(0)}%</span>
      </div>
    </div>
  );
}

export function Breakdown({ breakdown }: BreakdownProps) {
  return (
    <Card className="border-border-default bg-surface-1">
      <CardHeader>
        <CardTitle className="text-base text-text-default">Margin Breakdown</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1">
        <Row
          label="Total Quantity"
          value={`${breakdown.totalQuantity.toLocaleString("en-IN")} shares`}
        />
        <Row label="Contract Value" value={formatINR(breakdown.contractValue)} />

        <div className="my-2 border-t border-border-default" />

        <Row label="SPAN Margin" value={formatINR(breakdown.spanMargin)} />
        <Row label="Exposure Margin" value={formatINR(breakdown.exposureMargin)} />

        <div className="my-2 border-t border-border-default" />

        <div className="flex items-center justify-between py-2">
          <span className="text-sm font-semibold text-text-default">Total Required Margin</span>
          <span className="text-xl font-bold text-accent">
            <AnimatedNumber value={breakdown.totalMargin} decimals={2} />
          </span>
        </div>

        {breakdown.breakeven != null && (
          <Row label="Breakeven" value={formatINR(breakdown.breakeven)} />
        )}
        {breakdown.maxLoss != null && <Row label="Max Loss" value={formatINR(breakdown.maxLoss)} />}
        {breakdown.maxProfit != null && (
          <Row label="Max Profit" value={formatINR(breakdown.maxProfit)} />
        )}

        <div className="mt-4">
          <MarginBar
            span={breakdown.spanMargin}
            exposure={breakdown.exposureMargin}
            total={breakdown.totalMargin}
          />
        </div>
      </CardContent>
    </Card>
  );
}
