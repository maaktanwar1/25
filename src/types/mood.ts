/** Types for the Market Mood detail page */

export interface MoodInput {
  key: "pcr" | "vix" | "fii" | "breadth";
  label: string;
  value: number;
  status: string;
  contribution: number;
  interpretation: string;
  history: number[];
}

export interface MoodDetailData {
  score: number;
  label: "Bullish" | "Neutral" | "Bearish";
  inputs: MoodInput[];
  updatedAt: string;
}

export interface MoodHistoryPoint {
  date: string;
  score: number;
  event?: string;
}

export interface MoodFeedEntry {
  id: string;
  timestamp: string;
  oldScore: number;
  newScore: number;
  cause: string;
}

export interface MoodDetailResponse {
  data: MoodDetailData;
  updatedAt: string;
  stale: boolean;
}

export interface MoodHistoryResponse {
  data: MoodHistoryPoint[];
  updatedAt: string;
  stale: boolean;
}

export interface MoodFeedResponse {
  data: MoodFeedEntry[];
  updatedAt: string;
  stale: boolean;
}
