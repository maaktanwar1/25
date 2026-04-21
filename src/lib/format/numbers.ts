/** Number and currency formatting utilities for Indian markets */

const INR = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const INR_COMPACT = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  notation: "compact",
  maximumFractionDigits: 1,
});

const NUM_IN = new Intl.NumberFormat("en-IN");

const PCT = new Intl.NumberFormat("en-IN", {
  style: "percent",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Format as Indian rupee: ₹1,23,456.78 */
export function formatINR(value: number): string {
  return INR.format(value);
}

/** Format as compact INR: ₹1.2L, ₹3.4Cr */
export function formatINRCompact(value: number): string {
  return INR_COMPACT.format(value);
}

/** Format number with Indian grouping: 1,23,456 */
export function formatNumber(value: number): string {
  return NUM_IN.format(value);
}

/** Format as percentage: 12.34% (input is decimal, e.g. 0.1234) */
export function formatPercent(value: number): string {
  return PCT.format(value);
}

/** Format change with sign: +2.45% or -1.23% */
export function formatChange(value: number): string {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

/** Format large numbers: 1.2L, 3.4Cr, 56K */
export function formatCompact(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 1e7) return `${sign}${(abs / 1e7).toFixed(1)}Cr`;
  if (abs >= 1e5) return `${sign}${(abs / 1e5).toFixed(1)}L`;
  if (abs >= 1e3) return `${sign}${(abs / 1e3).toFixed(1)}K`;
  return `${sign}${abs.toFixed(0)}`;
}

/** Format timestamp to IST time: 14:30:45 */
export function formatTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata",
  });
}

/** Format timestamp to IST date: 19 Apr 2026 */
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

/** Clamp a number between min and max */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
