"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { MoodInput } from "@/types/mood";

const GAUGE_W = 400;
const GAUGE_H = 240;
const CX = GAUGE_W / 2;
const CY = 200;
const RADIUS = 160;
const STROKE_W = 16;
const START_ANGLE = Math.PI;
const END_ANGLE = 0;

function scoreToAngle(score: number): number {
  const clamped = Math.max(0, Math.min(score, 100));
  return START_ANGLE + (clamped / 100) * (END_ANGLE - START_ANGLE);
}

function describeArc(startAngle: number, endAngle: number): string {
  const start = {
    x: CX + RADIUS * Math.cos(startAngle),
    y: CY + RADIUS * Math.sin(startAngle),
  };
  const end = {
    x: CX + RADIUS * Math.cos(endAngle),
    y: CY + RADIUS * Math.sin(endAngle),
  };
  const largeArc = Math.abs(endAngle - startAngle) > Math.PI ? 1 : 0;
  return `M ${start.x} ${start.y} A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

/** Satellite positions around the gauge arc */
const SATELLITE_POSITIONS = [
  { angle: Math.PI * 0.92, label: "PCR" },
  { angle: Math.PI * 0.65, label: "VIX" },
  { angle: Math.PI * 0.35, label: "FII" },
  { angle: Math.PI * 0.08, label: "Breadth" },
] as const;

interface MoodGaugeProps {
  score: number;
  label: "Bullish" | "Neutral" | "Bearish";
  inputs: MoodInput[];
}

export function MoodGauge({ score, label, inputs }: MoodGaugeProps) {
  const angle = scoreToAngle(score);
  const needleX = CX + (RADIUS - 14) * Math.cos(angle);
  const needleY = CY + (RADIUS - 14) * Math.sin(angle);

  const scoreColor =
    label === "Bullish"
      ? "text-[var(--bull)]"
      : label === "Bearish"
        ? "text-[var(--bear)]"
        : "text-[var(--text-muted)]";

  const arcColor = label === "Bullish" ? "#00C853" : label === "Bearish" ? "#FF3B30" : "#8E8E93";

  const filledArc = describeArc(START_ANGLE, angle);
  const bgArc = describeArc(START_ANGLE, END_ANGLE);

  // Satellite radius (further out from gauge)
  const satRadius = RADIUS + 48;

  return (
    <div className="flex flex-col items-center">
      <svg
        width={GAUGE_W}
        height={GAUGE_H}
        viewBox={`0 0 ${GAUGE_W} ${GAUGE_H}`}
        className="max-w-full"
        aria-label={`Market mood gauge: ${score} — ${label}`}
      >
        <title>Market Mood Gauge</title>

        {/* Background arc */}
        <path
          d={bgArc}
          fill="none"
          stroke="var(--surface-3)"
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
          transition={{ duration: 1.5, ease: [0.34, 1.56, 0.64, 1] }}
        />

        {/* Needle dot */}
        <motion.circle
          cx={needleX}
          cy={needleY}
          r={7}
          fill="var(--text)"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.0, duration: 0.4, type: "spring" }}
        />

        {/* Score in center */}
        <motion.text
          x={CX}
          y={CY - 24}
          textAnchor="middle"
          fill="currentColor"
          className={cn("text-[64px] font-bold", scoreColor)}
          style={{ fontFamily: "var(--font-mono)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          {score}
        </motion.text>

        {/* Label below score */}
        <motion.text
          x={CX}
          y={CY + 4}
          textAnchor="middle"
          fill="currentColor"
          className={cn("text-[18px] font-semibold", scoreColor)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.4 }}
        >
          {label}
        </motion.text>

        {/* Satellite beams + labels */}
        {SATELLITE_POSITIONS.map((sat, i) => {
          const input = inputs.find((inp) => inp.key === sat.label.toLowerCase());
          const sx = CX + satRadius * Math.cos(sat.angle);
          const sy = CY + satRadius * Math.sin(sat.angle);
          const gx = CX + RADIUS * Math.cos(sat.angle);
          const gy = CY + RADIUS * Math.sin(sat.angle);

          const contribution = input?.contribution ?? 0;
          const arrow = contribution > 0 ? "↑" : contribution < 0 ? "↓" : "→";

          return (
            <motion.g
              key={sat.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 + i * 0.15, duration: 0.4 }}
            >
              {/* Beam line */}
              <motion.line
                x1={gx}
                y1={gy}
                x2={sx}
                y2={sy}
                stroke="var(--border-strong)"
                strokeWidth={1}
                strokeDasharray="4 3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  delay: 1.2 + i * 0.15,
                  duration: 0.5,
                }}
              />
              {/* Satellite dot */}
              <circle cx={sx} cy={sy} r={4} fill="var(--accent)" opacity={0.6} />
              {/* Label */}
              <text
                x={sx}
                y={sy - 12}
                textAnchor="middle"
                className="text-[10px] font-medium uppercase tracking-wider"
                fill="var(--text-muted)"
              >
                {sat.label}
              </text>
              {/* Trend arrow */}
              <text
                x={sx + 20}
                y={sy - 12}
                textAnchor="middle"
                className="text-[11px]"
                fill={
                  contribution > 0
                    ? "var(--bull)"
                    : contribution < 0
                      ? "var(--bear)"
                      : "var(--text-subtle)"
                }
              >
                {arrow}
              </text>
            </motion.g>
          );
        })}
      </svg>

      <motion.p
        className="mt-2 text-xs text-[var(--text-subtle)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.4 }}
      >
        Based on PCR · VIX · FII Flow · Market Breadth
      </motion.p>
    </div>
  );
}
