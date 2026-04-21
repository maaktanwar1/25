"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fadeInUp } from "@/lib/motion/variants";
import { cn } from "@/lib/utils";
import type { MoodHistoryPoint } from "@/types/mood";

const CHART_W = 800;
const CHART_H = 200;
const PADDING = { top: 20, right: 16, bottom: 28, left: 40 };
const INNER_W = CHART_W - PADDING.left - PADDING.right;
const INNER_H = CHART_H - PADDING.top - PADDING.bottom;

function buildPath(points: MoodHistoryPoint[]): { linePath: string; areaPath: string } {
  if (points.length < 2) return { linePath: "", areaPath: "" };

  const scores = points.map((p) => p.score);
  const min = Math.min(...scores) - 5;
  const max = Math.max(...scores) + 5;
  const range = max - min || 1;
  const step = INNER_W / (points.length - 1);

  const coords = points.map((p, i) => ({
    x: PADDING.left + i * step,
    y: PADDING.top + INNER_H - ((p.score - min) / range) * INNER_H,
  }));

  const lineSegments = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");
  const last = coords[coords.length - 1];
  const first = coords[0];

  if (!last || !first) return { linePath: lineSegments, areaPath: "" };

  const areaPath = `${lineSegments} L ${last.x} ${PADDING.top + INNER_H} L ${first.x} ${PADDING.top + INNER_H} Z`;

  return { linePath: lineSegments, areaPath };
}

interface HistoricalChartProps {
  history: MoodHistoryPoint[];
}

export function HistoricalChart({ history }: HistoricalChartProps) {
  const [hovered, setHovered] = useState<MoodHistoryPoint | null>(null);
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });

  if (history.length < 2) return null;

  const { linePath, areaPath } = buildPath(history);

  const scores = history.map((p) => p.score);
  const min = Math.min(...scores) - 5;
  const max = Math.max(...scores) + 5;
  const range = max - min || 1;
  const step = INNER_W / (history.length - 1);

  // Y-axis ticks
  const yTicks = [min, min + range * 0.25, min + range * 0.5, min + range * 0.75, max].map((v) =>
    Math.round(v),
  );

  // X-axis: show ~6 labels
  const xStep = Math.max(1, Math.floor(history.length / 6));

  return (
    <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Mood History — 30 Days</CardTitle>
        </CardHeader>
        <CardContent className="pb-4">
          <svg
            viewBox={`0 0 ${CHART_W} ${CHART_H}`}
            className="w-full"
            aria-label="30-day mood score chart"
            onMouseLeave={() => setHovered(null)}
          >
            <title>Mood score history</title>

            {/* Grid lines */}
            {yTicks.map((tick) => {
              const y = PADDING.top + INNER_H - ((tick - min) / range) * INNER_H;
              return (
                <g key={`y-${tick}`}>
                  <line
                    x1={PADDING.left}
                    y1={y}
                    x2={PADDING.left + INNER_W}
                    y2={y}
                    stroke="var(--border)"
                    strokeWidth={0.5}
                  />
                  <text
                    x={PADDING.left - 6}
                    y={y + 4}
                    textAnchor="end"
                    className="text-[10px]"
                    fill="var(--text-subtle)"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Area fill */}
            <motion.path
              d={areaPath}
              fill="var(--accent)"
              opacity={0.08}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.08 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            />

            {/* Line */}
            <motion.path
              d={linePath}
              fill="none"
              stroke="var(--accent)"
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Event dots */}
            {history.map((point, i) => {
              const x = PADDING.left + i * step;
              const y = PADDING.top + INNER_H - ((point.score - min) / range) * INNER_H;

              return (
                // biome-ignore lint/a11y/noStaticElementInteractions: SVG hover zone for chart tooltip
                <g
                  key={point.date}
                  onMouseEnter={() => {
                    setHovered(point);
                    setHoverPos({ x, y });
                  }}
                >
                  {/* Hover target (invisible wide rect) */}
                  <rect
                    x={x - step / 2}
                    y={PADDING.top}
                    width={step}
                    height={INNER_H}
                    fill="transparent"
                  />

                  {/* Event marker */}
                  {point.event && (
                    <motion.circle
                      cx={x}
                      cy={y}
                      r={4}
                      fill="var(--accent)"
                      stroke="var(--bg)"
                      strokeWidth={2}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.5 + i * 0.03 }}
                    />
                  )}
                </g>
              );
            })}

            {/* Hover crosshair */}
            {hovered && (
              <>
                <line
                  x1={hoverPos.x}
                  y1={PADDING.top}
                  x2={hoverPos.x}
                  y2={PADDING.top + INNER_H}
                  stroke="var(--border-strong)"
                  strokeWidth={1}
                  strokeDasharray="4 3"
                />
                <circle
                  cx={hoverPos.x}
                  cy={hoverPos.y}
                  r={5}
                  fill="var(--accent)"
                  stroke="var(--bg)"
                  strokeWidth={2}
                />
              </>
            )}

            {/* X-axis labels */}
            {history.map((point, i) => {
              if (i % xStep !== 0 && i !== history.length - 1) return null;
              const x = PADDING.left + i * step;
              const dateStr = point.date.slice(5); // MM-DD
              return (
                <text
                  key={`x-${point.date}`}
                  x={x}
                  y={CHART_H - 4}
                  textAnchor="middle"
                  className="text-[10px]"
                  fill="var(--text-subtle)"
                >
                  {dateStr}
                </text>
              );
            })}
          </svg>

          {/* Tooltip */}
          {hovered && (
            <div className="mt-2 flex items-center gap-3 rounded-md bg-[var(--surface-2)] px-3 py-2 text-xs">
              <span className="text-[var(--text-muted)]">{hovered.date}</span>
              <span
                className={cn(
                  "font-mono font-bold",
                  hovered.score >= 60
                    ? "text-[var(--bull)]"
                    : hovered.score <= 40
                      ? "text-[var(--bear)]"
                      : "text-[var(--text)]",
                )}
              >
                Score: {hovered.score}
              </span>
              {hovered.event && <span className="text-[var(--accent)]">📌 {hovered.event}</span>}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
