"use client";

import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  Download,
  RefreshCw,
  SearchX,
  TriangleAlert,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { easeOutCubic } from "@/lib/motion/easings";
import type { ColumnDef } from "@/types/scanner";

const ROWS_PER_PAGE = 20;

interface ScannerTableProps<T> {
  title: string;
  description?: string;
  data: T[] | undefined;
  columns: ColumnDef<T>[];
  isLoading: boolean;
  error: Error | undefined;
  onRefresh: () => void;
  autoRefreshMs?: number;
  keyExtractor: (row: T) => string;
}

function formatVolume(v: number): string {
  if (v >= 10_000_000) return `${(v / 10_000_000).toFixed(2)}Cr`;
  if (v >= 100_000) return `${(v / 100_000).toFixed(2)}L`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)}K`;
  return String(v);
}

export { formatVolume };

export function ScannerTable<T>({
  title,
  description,
  data,
  columns,
  isLoading,
  error,
  onRefresh,
  autoRefreshMs = 30_000,
  keyExtractor,
}: ScannerTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(0);
  const [countdown, setCountdown] = useState(Math.floor(autoRefreshMs / 1000));
  const prevDataRef = useRef<Map<string, T>>(new Map());
  const [changedKeys, setChangedKeys] = useState<Set<string>>(new Set());

  // --- Countdown timer ---
  useEffect(() => {
    setCountdown(Math.floor(autoRefreshMs / 1000));
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) return Math.floor(autoRefreshMs / 1000);
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [autoRefreshMs]);

  // --- Detect changed rows on data update ---
  useEffect(() => {
    if (!data) return;
    const newMap = new Map<string, T>();
    const changed = new Set<string>();
    for (const row of data) {
      const key = keyExtractor(row);
      newMap.set(key, row);
      const prev = prevDataRef.current.get(key);
      if (prev && JSON.stringify(prev) !== JSON.stringify(row)) {
        changed.add(key);
      }
    }
    prevDataRef.current = newMap;
    if (changed.size > 0) {
      setChangedKeys(changed);
      const timer = setTimeout(() => setChangedKeys(new Set()), 800);
      return () => clearTimeout(timer);
    }
  }, [data, keyExtractor]);

  // --- Sorting ---
  const handleSort = useCallback(
    (key: string) => {
      if (sortKey === key) {
        setSortDir((d) => (d === "asc" ? "desc" : "asc"));
      } else {
        setSortKey(key);
        setSortDir("desc");
      }
      setPage(0);
    },
    [sortKey],
  );

  const sortedData = useMemo(() => {
    if (!data) return [];
    if (!sortKey) return [...data];
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sortValue) return [...data];
    const sorted = [...data].sort((a, b) => {
      const aVal = col.sortValue?.(a) ?? 0;
      const bVal = col.sortValue?.(b) ?? 0;
      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortDir === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortDir === "asc"
        ? (aVal as number) - (bVal as number)
        : (bVal as number) - (aVal as number);
    });
    return sorted;
  }, [data, sortKey, sortDir, columns]);

  // --- Pagination ---
  const totalPages = Math.ceil(sortedData.length / ROWS_PER_PAGE);
  const pagedData = sortedData.slice(page * ROWS_PER_PAGE, (page + 1) * ROWS_PER_PAGE);

  // --- CSV export ---
  const exportCSV = useCallback(() => {
    if (!data || data.length === 0) return;
    const headers = columns.map((c) => c.header).join(",");
    const rows = sortedData.map((row) =>
      columns
        .map((col) => {
          const val = col.sortValue?.(row);
          return val !== undefined ? String(val) : "";
        })
        .join(","),
    );
    const csv = [headers, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.toLowerCase().replace(/\s+/g, "-")}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }, [data, sortedData, columns, title]);

  // --- Countdown ring SVG ---
  const ringRadius = 8;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringProgress = (countdown / Math.floor(autoRefreshMs / 1000)) * ringCircumference;

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle className="text-h3">{title}</CardTitle>
          {description && <p className="text-caption mt-1">{description}</p>}
        </div>
        <CardAction>
          <div className="flex items-center gap-3">
            {/* Countdown ring */}
            <div className="flex items-center gap-1.5 text-xs text-text-muted">
              <svg width={20} height={20} aria-hidden="true">
                <title>Refresh countdown</title>
                <circle
                  cx={10}
                  cy={10}
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  opacity={0.2}
                />
                <circle
                  cx={10}
                  cy={10}
                  r={ringRadius}
                  fill="none"
                  stroke="var(--color-accent-gold)"
                  strokeWidth={2}
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringCircumference - ringProgress}
                  strokeLinecap="round"
                  className="transition-[stroke-dashoffset] duration-1000 ease-linear"
                  transform="rotate(-90 10 10)"
                />
              </svg>
              <span>{countdown}s</span>
            </div>

            <Button variant="ghost" size="icon-xs" onClick={onRefresh} aria-label="Refresh">
              <RefreshCw className="h-3.5 w-3.5" />
            </Button>

            <Button variant="ghost" size="icon-xs" onClick={exportCSV} aria-label="Export CSV">
              <Download className="h-3.5 w-3.5" />
            </Button>
          </div>
        </CardAction>
      </CardHeader>

      <CardContent className="p-0">
        {/* Error state */}
        {error && !isLoading && (
          <div className="flex flex-col items-center justify-center gap-3 py-16">
            <TriangleAlert className="h-8 w-8 text-text-muted" />
            <p className="text-body text-text-muted">Couldn&apos;t load &mdash; try again</p>
            <Button variant="outline" size="sm" onClick={onRefresh}>
              Retry
            </Button>
          </div>
        )}

        {/* Loading skeleton */}
        {isLoading && !data && (
          <div className="px-4">
            <div className="space-y-1 py-2">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={`skel-${
                    // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
                    i
                  }`}
                  className="flex items-center gap-4 py-2.5"
                >
                  <Skeleton className="h-4 w-8" />
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-14" />
                  <Skeleton className="h-4 w-16" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !error && data && data.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-3 py-16">
            <SearchX className="h-8 w-8 text-text-muted" />
            <p className="text-body text-text-muted">No results &mdash; try widening filters</p>
          </div>
        )}

        {/* Data table */}
        {!error && data && data.length > 0 && (
          <>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    {columns.map((col) => (
                      <TableHead
                        key={col.key}
                        className={`sticky top-0 z-10 bg-surface-1 ${col.align === "right" ? "text-right" : col.align === "center" ? "text-center" : "text-left"} ${col.className ?? ""} ${col.sortable ? "cursor-pointer select-none" : ""}`}
                        onClick={col.sortable ? () => handleSort(col.key) : undefined}
                      >
                        <span className="inline-flex items-center gap-1">
                          {col.header}
                          {col.sortable && (
                            <span className="text-text-subtle">
                              {sortKey === col.key ? (
                                sortDir === "asc" ? (
                                  <ArrowUp className="h-3 w-3" />
                                ) : (
                                  <ArrowDown className="h-3 w-3" />
                                )
                              ) : (
                                <ArrowUpDown className="h-3 w-3 opacity-40" />
                              )}
                            </span>
                          )}
                        </span>
                      </TableHead>
                    ))}
                    {/* Arrow column */}
                    <TableHead className="w-8" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <AnimatePresence mode="popLayout">
                    {pagedData.map((row, i) => {
                      const key = keyExtractor(row);
                      const isChanged = changedKeys.has(key);
                      return (
                        <motion.tr
                          key={key}
                          layout
                          initial={{ opacity: 0, y: 8 }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            backgroundColor: isChanged ? "var(--color-accent-soft)" : "transparent",
                          }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{
                            duration: 0.25,
                            delay: i * 0.02,
                            ease: easeOutCubic,
                          }}
                          className="group cursor-pointer border-b border-border transition-colors hover:bg-surface-2"
                        >
                          {columns.map((col) => (
                            <td
                              key={col.key}
                              className={`px-4 py-2.5 text-sm ${col.align === "right" ? "text-right" : col.align === "center" ? "text-center" : "text-left"} ${col.className ?? ""}`}
                            >
                              {col.render(row, page * ROWS_PER_PAGE + i)}
                            </td>
                          ))}
                          <td className="w-8 px-2 py-2.5">
                            <ArrowRight className="h-3.5 w-3.5 text-text-subtle opacity-0 transition-opacity group-hover:opacity-100" />
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between border-t border-border px-4 py-3">
                <p className="text-xs text-text-muted">
                  {page * ROWS_PER_PAGE + 1}–
                  {Math.min((page + 1) * ROWS_PER_PAGE, sortedData.length)} of {sortedData.length}
                </p>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="xs"
                    disabled={page === 0}
                    onClick={() => setPage((p) => p - 1)}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="ghost"
                    size="xs"
                    disabled={page >= totalPages - 1}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
