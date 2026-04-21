"use client";

import useSWR from "swr";
import { swingSignalColumns } from "@/features/scanners/columns";
import { PlanGate } from "@/features/scanners/PlanGate";
import { ScannerTable } from "@/features/scanners/ScannerTable";
import type { Plan } from "@/types/database";
import type { ScannerResponse, SwingSignalData } from "@/types/scanner";

const fetcher = (url: string) =>
  fetch(url).then((r) => r.json()) as Promise<ScannerResponse<SwingSignalData>>;

export function SwingSignalsClient({ plan }: { plan: Plan }) {
  const { data, error, isLoading, mutate } = useSWR(
    plan !== "free" ? "/api/scanners/swing-signals" : null,
    fetcher,
    {
      refreshInterval: 30_000,
      revalidateOnFocus: false,
    },
  );

  if (plan === "free") {
    return <PlanGate feature="Swing Signals" />;
  }

  return (
    <ScannerTable<SwingSignalData>
      title="Swing Signals — AI Detected"
      description="Bullish & bearish swing setups with entry, stop, target"
      data={data?.data}
      columns={swingSignalColumns}
      isLoading={isLoading}
      error={error as Error | undefined}
      onRefresh={() => mutate()}
      keyExtractor={(row) => row.symbol}
    />
  );
}
