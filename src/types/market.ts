export interface IndexData {
  ticker: string;
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  sparkline: number[];
  updatedAt: string;
}

export interface SnapshotData {
  pcr: number | null;
  vix: {
    value: number | null;
    status: "Low" | "Normal" | "Elevated" | "High";
    history: number[];
  };
  fii: { value: number | null; previous: number | null };
  dii: { value: number | null; previous: number | null };
  breadth: {
    advancing: number;
    unchanged: number;
    declining: number;
  };
  updatedAt: string;
}

export interface MoodData {
  score: number;
  label: "Bullish" | "Neutral" | "Bearish";
  updatedAt: string;
}

export interface StockData {
  rank: number;
  symbol: string;
  sector?: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface SectorData {
  name: string;
  change: number;
  weight: number;
  topStock?: string;
}

export interface MarketResponse<T> {
  data: T;
  updatedAt: string;
  stale: boolean;
}
