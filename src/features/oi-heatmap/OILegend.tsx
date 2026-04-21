"use client";

export function OILegend() {
  return (
    <div className="flex flex-wrap items-center gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface-1)] px-4 py-2.5 text-xs text-[var(--text-muted)]">
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--bear)]/40" />
        <span>Call OI = Resistance</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--bull)]/40" />
        <span>Put OI = Support</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
        <span>MP = Max Pain</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--bull)]" />
        <span>PCR &gt; 1 = Bullish</span>
      </div>
    </div>
  );
}
