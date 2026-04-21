"use client";

import { WidgetBoundary } from "@/components/app/WidgetBoundary";
import { gainersColumns } from "@/features/scanners/columns";
import { StockScannerClient } from "@/features/scanners/StockScannerClient";

export default function GainersPage() {
  return (
    <WidgetBoundary name="Top Gainers">
      <StockScannerClient
        title="Top Gainers — F&O Universe"
        description="200+ stocks scanned"
        apiPath="/api/scanners/gainers"
        columns={gainersColumns}
      />
    </WidgetBoundary>
  );
}
