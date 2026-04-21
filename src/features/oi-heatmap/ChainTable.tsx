"use client";

import { motion } from "motion/react";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { cn } from "@/lib/utils";
import type { OIStrikeRow } from "@/types/oi";

interface ChainTableProps {
  strikes: OIStrikeRow[];
  maxCallOI: number;
  maxPutOI: number;
}

function OIBar({ value, max, side }: { value: number; max: number; side: "call" | "put" }) {
  const width = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div className="relative h-full w-full">
      <motion.div
        className={cn(
          "absolute inset-y-0 h-full rounded-sm",
          side === "call" ? "right-0 bg-[var(--bear)]/15" : "left-0 bg-[var(--bull)]/15",
        )}
        initial={{ width: 0 }}
        animate={{ width: `${width}%` }}
        transition={{ type: "spring", bounce: 0.1, duration: 0.6 }}
      />
      <span className="relative z-10 text-[13px] tabular-nums">{formatLakh(value)}</span>
    </div>
  );
}

function formatLakh(n: number): string {
  if (n >= 1_00_000) {
    return `${(n / 1_00_000).toFixed(1)}L`;
  }
  if (n >= 1_000) {
    return `${(n / 1_000).toFixed(1)}K`;
  }
  return n.toLocaleString("en-IN");
}

function ChangeCell({ value }: { value: number }) {
  const isPositive = value > 0;
  return (
    <span
      className={cn(
        "text-[13px] tabular-nums",
        isPositive ? "text-[var(--bull)]" : "text-[var(--bear)]",
      )}
    >
      {isPositive ? "+" : ""}
      {formatLakh(value)}
    </span>
  );
}

const COLUMNS = [
  { key: "callOIChg" as const, label: "Call OI Chg", align: "right" as const },
  { key: "callOI" as const, label: "Call OI", align: "right" as const },
  { key: "strike" as const, label: "Strike", align: "center" as const },
  { key: "putOI" as const, label: "Put OI", align: "left" as const },
  { key: "putOIChg" as const, label: "Put OI Chg", align: "left" as const },
  { key: "pcr" as const, label: "PCR", align: "center" as const },
];

export function ChainTable({ strikes, maxCallOI, maxPutOI }: ChainTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
      <table className="w-full border-collapse text-sm">
        <thead className="sticky top-0 z-10 bg-[var(--surface-2)]">
          <tr>
            {COLUMNS.map((col) => (
              <th
                key={col.key}
                className={cn(
                  "border-b border-[var(--border)] px-3 py-2.5 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]",
                  col.align === "right" && "text-right",
                  col.align === "center" && "text-center",
                  col.align === "left" && "text-left",
                )}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {strikes.map((row, i) => (
            <motion.tr
              key={row.strike}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03, duration: 0.35 }}
              className={cn(
                "group border-b border-[var(--border)] transition-colors hover:bg-[var(--surface-2)]",
                row.isATM && "border-[var(--accent)]/25 bg-[var(--accent-soft)]",
                row.isMaxCallOI && "shadow-[inset_-2px_0_0_var(--bear)]",
                row.isMaxPutOI && "shadow-[inset_2px_0_0_var(--bull)]",
              )}
            >
              {/* Call OI Change */}
              <td className="px-3 py-2 text-right">
                <ChangeCell value={row.callOIChg} />
              </td>

              {/* Call OI with bar */}
              <td className="relative px-3 py-2 text-right">
                <OIBar value={row.callOI} max={maxCallOI} side="call" />
              </td>

              {/* Strike */}
              <td className="px-3 py-2 text-center">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 font-mono text-[13px] font-semibold",
                    row.isATM && "text-[var(--accent)]",
                  )}
                >
                  {row.isMaxPain && (
                    <span className="inline-flex h-5 items-center rounded-full bg-[var(--accent)]/15 px-1.5 text-[10px] font-bold text-[var(--accent)] ring-1 ring-[var(--accent)]/25">
                      MP
                    </span>
                  )}
                  {row.strike.toLocaleString("en-IN")}
                  {row.isATM && (
                    <span className="inline-flex h-5 items-center rounded-full bg-[var(--accent)]/15 px-1.5 text-[10px] font-bold text-[var(--accent)]">
                      ATM
                    </span>
                  )}
                </span>
              </td>

              {/* Put OI with bar */}
              <td className="relative px-3 py-2 text-left">
                <OIBar value={row.putOI} max={maxPutOI} side="put" />
              </td>

              {/* Put OI Change */}
              <td className="px-3 py-2 text-left">
                <ChangeCell value={row.putOIChg} />
              </td>

              {/* PCR */}
              <td className="px-3 py-2 text-center">
                <AnimatedNumber
                  value={row.pcr}
                  decimals={2}
                  className={cn(
                    "text-[13px]",
                    row.pcr > 1 ? "text-[var(--bull)]" : "text-[var(--bear)]",
                  )}
                />
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
