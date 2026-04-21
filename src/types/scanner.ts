import type { SectorData, StockData } from "@/types/market";

/** Extended stock data with volume info for scanners */
export interface ScannerStockData extends StockData {
  volume: number;
  volumeRatio?: number;
}

/** Swing signal entry for pro scanner */
export interface SwingSignalData {
  rank: number;
  symbol: string;
  sector?: string;
  signal: "Bullish" | "Bearish";
  strength: 1 | 2 | 3 | 4 | 5;
  entry: number;
  stop: number;
  target: number;
  rr: number;
}

/** Sector rotation entry with period-based change data */
export interface SectorRotationData extends SectorData {
  change1d: number;
  change1w: number;
  change1m: number;
  constituents: { symbol: string; change: number }[];
}

/** Generic scanner row — union of all scanner data shapes */
export type ScannerRow = ScannerStockData | SwingSignalData | SectorRotationData;

/** Column definition for the scanner table */
export interface ColumnDef<T = ScannerRow> {
  key: string;
  header: string;
  sortable?: boolean;
  align?: "left" | "center" | "right";
  className?: string;
  render: (row: T, index: number) => React.ReactNode;
  sortValue?: (row: T) => number | string;
}

/** Scanner API response (reuses MarketResponse shape) */
export interface ScannerResponse<T> {
  data: T[];
  updatedAt: string;
  stale: boolean;
  total: number;
}
