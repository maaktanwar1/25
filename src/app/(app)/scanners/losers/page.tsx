"use client";

import { WidgetBoundary } from "@/components/app/WidgetBoundary";
import { losersColumns } from "@/features/scanners/columns";
import { StockScannerClient } from "@/features/scanners/StockScannerClient";

export default function LosersPage() {
  return (
    <WidgetBoundary name="Top Losers">
      <StockScannerClient
        title="Top Losers — F&O Universe"
        description="200+ stocks scanned"
        apiPath="/api/scanners/losers"
        columns={losersColumns}
      />
    </WidgetBoundary>
  );
}
