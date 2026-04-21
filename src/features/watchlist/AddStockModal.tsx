"use client";

import { Plus, Search } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { FNO_SYMBOLS } from "@/types/watchlist";

interface AddStockModalProps {
  existingSymbols: string[];
  onAdd: (symbol: string) => void;
  disabled?: boolean;
  limitReached?: boolean;
}

export function AddStockModal({
  existingSymbols,
  onAdd,
  disabled,
  limitReached,
}: AddStockModalProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.toUpperCase().trim();
    if (!q) return FNO_SYMBOLS.slice(0, 15);
    return FNO_SYMBOLS.filter((s) => s.includes(q));
  }, [search]);

  const handleSelect = useCallback(
    (symbol: string) => {
      onAdd(symbol);
      setSearch("");
      setOpen(false);
    },
    [onAdd],
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="gold" disabled={disabled}>
            <Plus className="mr-1.5 h-4 w-4" />
            Add Stock
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Stock to Watchlist</DialogTitle>
        </DialogHeader>

        {limitReached ? (
          <div className="space-y-4 py-4 text-center">
            <p className="text-sm text-[var(--text-muted)]">
              You&apos;ve reached your watchlist limit.
            </p>
            <a
              href="/pricing"
              className="inline-block rounded-md bg-[var(--accent)] px-6 py-2 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              Upgrade Plan
            </a>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Search input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search F&O symbols..."
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface-2)] py-2 pl-9 pr-3 text-sm text-[var(--text)] outline-none placeholder:text-[var(--text-subtle)] focus:ring-1 focus:ring-[var(--accent)]"
                autoFocus
              />
            </div>

            {/* Results list */}
            <div className="max-h-[240px] overflow-y-auto">
              {filtered.length === 0 ? (
                <p className="py-6 text-center text-sm text-[var(--text-muted)]">
                  No matching symbols
                </p>
              ) : (
                <div className="space-y-0.5">
                  {filtered.map((symbol) => {
                    const alreadyAdded = existingSymbols.includes(symbol);
                    return (
                      <button
                        key={symbol}
                        type="button"
                        disabled={alreadyAdded}
                        onClick={() => handleSelect(symbol)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors",
                          alreadyAdded
                            ? "cursor-not-allowed text-[var(--text-subtle)] opacity-50"
                            : "text-[var(--text)] hover:bg-[var(--surface-3)]",
                        )}
                      >
                        <span className="font-mono font-medium">{symbol}</span>
                        {alreadyAdded ? (
                          <span className="text-[10px] text-[var(--text-subtle)]">Added</span>
                        ) : (
                          <Plus className="h-3.5 w-3.5 text-[var(--accent)]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
