/** Types for the Watchlist feature */

export interface WatchlistStockData {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  addedAt: string;
}

export interface WatchlistResponse {
  data: WatchlistStockData[];
  updatedAt: string;
  stale: boolean;
  count: number;
}

export const WATCHLIST_LIMITS: Record<string, number> = {
  free: 5,
  pro: 30,
  premium: 9999,
} as const;

/** F&O symbols for autocomplete search */
export const FNO_SYMBOLS = [
  "RELIANCE",
  "TCS",
  "HDFCBANK",
  "INFY",
  "ICICIBANK",
  "HINDUNILVR",
  "SBIN",
  "BHARTIARTL",
  "KOTAKBANK",
  "ITC",
  "LT",
  "AXISBANK",
  "BAJFINANCE",
  "ASIANPAINT",
  "MARUTI",
  "HCLTECH",
  "SUNPHARMA",
  "TITAN",
  "ULTRACEMCO",
  "WIPRO",
  "NESTLEIND",
  "TATAMOTORS",
  "TATASTEEL",
  "POWERGRID",
  "NTPC",
  "JSWSTEEL",
  "ADANIENT",
  "ADANIPORTS",
  "TECHM",
  "M&M",
  "BAJAJFINSV",
  "ONGC",
  "COALINDIA",
  "DRREDDY",
  "GRASIM",
  "CIPLA",
  "DIVISLAB",
  "EICHERMOT",
  "HEROMOTOCO",
  "INDUSINDBK",
  "APOLLOHOSP",
  "TATACONSUM",
  "BPCL",
  "BRITANNIA",
  "UPL",
  "SBILIFE",
  "HDFCLIFE",
  "DABUR",
  "PIDILITIND",
  "BERGEPAINT",
] as const;
