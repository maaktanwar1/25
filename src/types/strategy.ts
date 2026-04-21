/** Types for the AI Strategy Recommender */

export type MarketView = "bullish" | "bearish" | "neutral" | "high-volatility" | "low-volatility";

export type RiskTolerance = "conservative" | "moderate" | "aggressive";

export type ExpiryPreference = "this-week" | "next-week" | "month";

export interface StrategyInput {
  underlying: string;
  marketView: MarketView;
  confidence: number;
  capital: number;
  riskTolerance: RiskTolerance;
  expiry: ExpiryPreference;
}

export interface StrategyLeg {
  action: "BUY" | "SELL";
  instrument: "CE" | "PE";
  strike: number;
  premium: number;
  qty: number;
  lotSize: number;
}

export interface StrategyResult {
  name: string;
  legs: StrategyLeg[];
  maxProfit: number;
  maxLoss: number;
  breakeven: number[];
  reasoning: string;
  payoffPoints: PayoffPoint[];
}

export interface PayoffPoint {
  price: number;
  pnl: number;
}

export interface StrategyRecommendResponse {
  strategies: StrategyResult[];
  tokensUsed: number;
  updatedAt: string;
}

export const UNDERLYING_OPTIONS = [
  "NIFTY",
  "BANKNIFTY",
  "FINNIFTY",
  "RELIANCE",
  "TCS",
  "HDFCBANK",
  "INFY",
  "ICICIBANK",
] as const;

export const MARKET_VIEW_OPTIONS: { value: MarketView; label: string }[] = [
  { value: "bullish", label: "Bullish" },
  { value: "bearish", label: "Bearish" },
  { value: "neutral", label: "Neutral / Range" },
  { value: "high-volatility", label: "High Volatility" },
  { value: "low-volatility", label: "Low Volatility" },
];

export const RISK_OPTIONS: { value: RiskTolerance; label: string }[] = [
  { value: "conservative", label: "Conservative" },
  { value: "moderate", label: "Moderate" },
  { value: "aggressive", label: "Aggressive" },
];

export const EXPIRY_OPTIONS: { value: ExpiryPreference; label: string }[] = [
  { value: "this-week", label: "This Week" },
  { value: "next-week", label: "Next Week" },
  { value: "month", label: "Monthly" },
];
