/** Margin calculation types */

export type InstrumentType = "futures" | "options";
export type OptionType = "CE" | "PE";
export type ActionType = "buy" | "sell";

export interface MarginInput {
  instrumentType: InstrumentType;
  symbol: string;
  lotSize: number;
  lots: number;
  pricePerShare: number;
  action: ActionType;
  /** Options-specific */
  strike?: number;
  expiry?: string;
  optionType?: OptionType;
}

export interface MarginBreakdown {
  totalQuantity: number;
  contractValue: number;
  spanMargin: number;
  exposureMargin: number;
  totalMargin: number;
  breakeven: number | null;
  maxLoss: number | null;
  maxProfit: number | null;
}

export interface BrokerInfo {
  name: string;
  brokerage: string;
  spanNote: string;
  url: string;
}

export interface CalcPreset {
  id: string;
  name: string;
  input: MarginInput;
  createdAt: string;
}

/** F&O symbols available for margin calculator */
export const FNO_SYMBOLS = [
  "NIFTY",
  "BANKNIFTY",
  "FINNIFTY",
  "MIDCPNIFTY",
  "SENSEX",
  "RELIANCE",
  "TCS",
  "HDFCBANK",
  "INFY",
  "ICICIBANK",
  "HINDUNILVR",
  "ITC",
  "SBIN",
  "BHARTIARTL",
  "KOTAKBANK",
  "LT",
  "AXISBANK",
  "ASIANPAINT",
  "MARUTI",
  "TITAN",
  "SUNPHARMA",
  "BAJFINANCE",
  "WIPRO",
  "HCLTECH",
  "ULTRACEMCO",
  "TATAMOTORS",
  "TATASTEEL",
  "POWERGRID",
  "NTPC",
  "ONGC",
  "JSWSTEEL",
  "ADANIENT",
  "ADANIPORTS",
  "COALINDIA",
  "GRASIM",
  "TECHM",
  "INDUSINDBK",
  "BAJAJ_AUTO",
  "EICHERMOT",
  "NESTLEIND",
  "DIVISLAB",
  "CIPLA",
  "DRREDDY",
  "APOLLOHOSP",
  "BPCL",
  "TATACONSUM",
  "HEROMOTOCO",
  "SBILIFE",
  "BRITANNIA",
  "M_M",
] as const;
