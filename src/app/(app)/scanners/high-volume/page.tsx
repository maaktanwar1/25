"use client";

import { WidgetBoundary } from "@/components/app/WidgetBoundary";
import { highVolumeColumns } from "@/features/scanners/columns";
import { StockScannerClient } from "@/features/scanners/StockScannerClient";

export default function HighVolumePage() {
  return (
    <WidgetBoundary name="High Volume">
      <StockScannerClient
        title="High Volume — F&O Universe"
        description="Sorted by volume ratio vs 20-day average"
        apiPath="/api/scanners/high-volume"
        columns={highVolumeColumns}
      />
    </WidgetBoundary>
  );
}
