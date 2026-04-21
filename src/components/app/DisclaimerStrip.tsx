"use client";

import { AlertTriangle, ChevronDown, ChevronUp } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "ms-disclaimer-expanded";

export function DisclaimerStrip() {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "true") {
      setExpanded(true);
    }
  }, []);

  const toggle = useCallback(() => {
    setExpanded((prev) => {
      const next = !prev;
      localStorage.setItem(STORAGE_KEY, String(next));
      return next;
    });
  }, []);

  return (
    <div className="border-t border-border-default bg-surface-1">
      <button
        type="button"
        onClick={toggle}
        className={cn(
          "flex w-full items-center justify-center gap-1.5 px-4 transition-all",
          expanded ? "py-2" : "py-1",
        )}
      >
        <AlertTriangle className="h-3 w-3 shrink-0 text-text-subtle" />
        {expanded ? (
          <p className="text-center text-[11px] leading-relaxed text-text-subtle">
            Educational purpose only. F&amp;O trading involves substantial risk of loss. Past
            performance does not guarantee future results. Consult a SEBI-registered investment
            advisor before trading. Money Saarthi provides analysis tools only, not financial
            advice.
          </p>
        ) : (
          <span className="text-[11px] text-text-subtle">SEBI disclosure</span>
        )}
        {expanded ? (
          <ChevronUp className="h-3 w-3 shrink-0 text-text-subtle" />
        ) : (
          <ChevronDown className="h-3 w-3 shrink-0 text-text-subtle" />
        )}
      </button>
    </div>
  );
}
