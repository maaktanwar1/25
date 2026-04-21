"use client";

import { motion } from "motion/react";
import type { PayoffPoint } from "@/types/strategy";

interface PnLChartProps {
  points: PayoffPoint[];
}

export function PnLChart({ points }: PnLChartProps) {
  if (points.length < 2) return null;

  const W = 400;
  const H = 180;
  const PAD = { top: 15, right: 15, bottom: 25, left: 55 };
  const chartW = W - PAD.left - PAD.right;
  const chartH = H - PAD.top - PAD.bottom;

  const prices = points.map((p) => p.price);
  const pnls = points.map((p) => p.pnl);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const minPnl = Math.min(...pnls);
  const maxPnl = Math.max(...pnls);
  const pnlRange = maxPnl - minPnl || 1;

  const xScale = (price: number) =>
    PAD.left + ((price - minPrice) / (maxPrice - minPrice || 1)) * chartW;
  const yScale = (pnl: number) => PAD.top + chartH - ((pnl - minPnl) / pnlRange) * chartH;

  // Zero line
  const zeroY = yScale(0);
  const zeroInView = zeroY >= PAD.top && zeroY <= PAD.top + chartH;

  // Build path
  const pathD = points
    .map(
      (p, i) => `${i === 0 ? "M" : "L"}${xScale(p.price).toFixed(1)},${yScale(p.pnl).toFixed(1)}`,
    )
    .join(" ");

  // Area: close path along bottom
  const areaD = `${pathD} L${xScale(points[points.length - 1]?.price ?? 0).toFixed(1)},${yScale(0).toFixed(1)} L${xScale(points[0]?.price ?? 0).toFixed(1)},${yScale(0).toFixed(1)} Z`;

  // Y-axis ticks
  const yTicks = [
    minPnl,
    minPnl + pnlRange * 0.25,
    minPnl + pnlRange * 0.5,
    minPnl + pnlRange * 0.75,
    maxPnl,
  ];

  function formatPnl(v: number): string {
    if (Math.abs(v) >= 100000) return `${(v / 100000).toFixed(1)}L`;
    if (Math.abs(v) >= 1000) return `${(v / 1000).toFixed(0)}K`;
    return v.toFixed(0);
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" aria-label="Payoff diagram">
      {/* Grid lines */}
      {yTicks.map((tick) => (
        <line
          key={tick}
          x1={PAD.left}
          y1={yScale(tick)}
          x2={PAD.left + chartW}
          y2={yScale(tick)}
          stroke="var(--border)"
          strokeWidth={0.5}
        />
      ))}

      {/* Zero line */}
      {zeroInView && (
        <line
          x1={PAD.left}
          y1={zeroY}
          x2={PAD.left + chartW}
          y2={zeroY}
          stroke="var(--text-subtle)"
          strokeWidth={1}
          strokeDasharray="4,3"
        />
      )}

      {/* Area fill */}
      <motion.path
        d={areaD}
        fill="var(--accent)"
        fillOpacity={0.06}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      />

      {/* Line */}
      <motion.path
        d={pathD}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      {/* Y-axis labels */}
      {yTicks.map((tick) => (
        <text
          key={tick}
          x={PAD.left - 6}
          y={yScale(tick) + 3}
          textAnchor="end"
          className="fill-[var(--text-subtle)] text-[8px]"
        >
          {formatPnl(tick)}
        </text>
      ))}

      {/* X-axis labels */}
      <text
        x={PAD.left}
        y={H - 4}
        textAnchor="start"
        className="fill-[var(--text-subtle)] text-[8px]"
      >
        {minPrice}
      </text>
      <text
        x={PAD.left + chartW}
        y={H - 4}
        textAnchor="end"
        className="fill-[var(--text-subtle)] text-[8px]"
      >
        {maxPrice}
      </text>
      <text
        x={PAD.left + chartW / 2}
        y={H - 4}
        textAnchor="middle"
        className="fill-[var(--text-muted)] text-[9px]"
      >
        Price at Expiry
      </text>
    </svg>
  );
}
