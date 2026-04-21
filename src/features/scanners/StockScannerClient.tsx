"use client";

import useSWR from "swr";
import { ScannerTable } from "@/features/scanners/ScannerTable";
import type { ColumnDef, ScannerResponse, ScannerStockData } from "@/types/scanner";

const fetcher = (url: string) =>
  fetch(url).then((r) => r.json()) as Promise<ScannerResponse<ScannerStockData>>;

interface StockScannerClientProps {
  title: string;
  description: string;
  apiPath: string;
  columns: ColumnDef<ScannerStockData>[];
}

export function StockScannerClient({
  title,
  description,
  apiPath,
  columns,
}: StockScannerClientProps) {
  const { data, error, isLoading, mutate } = useSWR(apiPath, fetcher, {
    refreshInterval: 30_000,
    revalidateOnFocus: false,
  });

  return (
    <ScannerTable<ScannerStockData>
      title={title}
      description={description}
      data={data?.data}
      columns={columns}
      isLoading={isLoading}
      error={error as Error | undefined}
      onRefresh={() => mutate()}
      keyExtractor={(row) => row.symbol}
    />
  );
}
