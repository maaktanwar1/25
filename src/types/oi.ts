/** Types for the Open Interest Heatmap feature */

export type OIIndex = "NIFTY" | "BANKNIFTY" | "FINNIFTY";

export type OIExpiry = "current" | "next" | "month";

export interface OIStrikeRow {
  strike: number;
  callOI: number;
  callOIChg: number;
  putOI: number;
  putOIChg: number;
  pcr: number;
  isATM: boolean;
  isMaxPain: boolean;
  isMaxCallOI: boolean;
  isMaxPutOI: boolean;
}

export interface OIChainData {
  index: OIIndex;
  spotPrice: number;
  atmStrike: number;
  maxPainStrike: number;
  totalCallOI: number;
  totalPutOI: number;
  pcr: number;
  strikes: OIStrikeRow[];
  updatedAt: string;
}

export interface OIChainResponse {
  data: OIChainData;
  updatedAt: string;
  stale: boolean;
}
