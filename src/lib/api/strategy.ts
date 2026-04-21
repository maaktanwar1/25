import type {
  PayoffPoint,
  StrategyInput,
  StrategyRecommendResponse,
  StrategyResult,
} from "@/types/strategy";

/** Spot prices for generating realistic strategies */
const SPOT_PRICES: Record<string, number> = {
  NIFTY: 22500,
  BANKNIFTY: 48200,
  FINNIFTY: 21800,
  RELIANCE: 2850,
  TCS: 3450,
  HDFCBANK: 1680,
  INFY: 1540,
  ICICIBANK: 1120,
};

function getSpot(underlying: string): number {
  return SPOT_PRICES[underlying] ?? 22500;
}

function roundStrike(price: number, step: number): number {
  return Math.round(price / step) * step;
}

function generatePayoff(
  legs: {
    action: "BUY" | "SELL";
    instrument: "CE" | "PE";
    strike: number;
    premium: number;
    qty: number;
    lotSize: number;
  }[],
  spot: number,
): PayoffPoint[] {
  const lo = spot * 0.9;
  const hi = spot * 1.1;
  const step = (hi - lo) / 40;
  const points: PayoffPoint[] = [];

  for (let price = lo; price <= hi; price += step) {
    let pnl = 0;
    for (const leg of legs) {
      const dir = leg.action === "BUY" ? 1 : -1;
      let intrinsic: number;
      if (leg.instrument === "CE") {
        intrinsic = Math.max(0, price - leg.strike);
      } else {
        intrinsic = Math.max(0, leg.strike - price);
      }
      pnl += dir * (intrinsic - leg.premium) * leg.qty * leg.lotSize;
    }
    points.push({
      price: Number.parseFloat(price.toFixed(0)),
      pnl: Number.parseFloat(pnl.toFixed(0)),
    });
  }
  return points;
}

function bullCallSpread(spot: number, step: number, lotSize: number): StrategyResult {
  const buyStrike = roundStrike(spot, step);
  const sellStrike = buyStrike + step * 2;
  const buyPremium = spot * 0.015;
  const sellPremium = spot * 0.005;
  const legs = [
    {
      action: "BUY" as const,
      instrument: "CE" as const,
      strike: buyStrike,
      premium: Number.parseFloat(buyPremium.toFixed(1)),
      qty: 1,
      lotSize,
    },
    {
      action: "SELL" as const,
      instrument: "CE" as const,
      strike: sellStrike,
      premium: Number.parseFloat(sellPremium.toFixed(1)),
      qty: 1,
      lotSize,
    },
  ];
  const netDebit = (buyPremium - sellPremium) * lotSize;
  const maxProfit = (sellStrike - buyStrike) * lotSize - netDebit;
  return {
    name: "Bull Call Spread",
    legs,
    maxProfit: Number.parseFloat(maxProfit.toFixed(0)),
    maxLoss: Number.parseFloat(netDebit.toFixed(0)),
    breakeven: [Number.parseFloat((buyStrike + buyPremium - sellPremium).toFixed(1))],
    reasoning:
      "A defined-risk bullish strategy that profits from a moderate upward move. The sold call offsets the cost of the bought call, reducing your premium outlay while capping upside.",
    payoffPoints: generatePayoff(legs, spot),
  };
}

function bearPutSpread(spot: number, step: number, lotSize: number): StrategyResult {
  const buyStrike = roundStrike(spot, step);
  const sellStrike = buyStrike - step * 2;
  const buyPremium = spot * 0.014;
  const sellPremium = spot * 0.004;
  const legs = [
    {
      action: "BUY" as const,
      instrument: "PE" as const,
      strike: buyStrike,
      premium: Number.parseFloat(buyPremium.toFixed(1)),
      qty: 1,
      lotSize,
    },
    {
      action: "SELL" as const,
      instrument: "PE" as const,
      strike: sellStrike,
      premium: Number.parseFloat(sellPremium.toFixed(1)),
      qty: 1,
      lotSize,
    },
  ];
  const netDebit = (buyPremium - sellPremium) * lotSize;
  const maxProfit = (buyStrike - sellStrike) * lotSize - netDebit;
  return {
    name: "Bear Put Spread",
    legs,
    maxProfit: Number.parseFloat(maxProfit.toFixed(0)),
    maxLoss: Number.parseFloat(netDebit.toFixed(0)),
    breakeven: [Number.parseFloat((buyStrike - buyPremium + sellPremium).toFixed(1))],
    reasoning:
      "A defined-risk bearish strategy ideal for a moderate downward expectation. Buying an ATM put while selling an OTM put reduces cost and defines your maximum risk upfront.",
    payoffPoints: generatePayoff(legs, spot),
  };
}

function ironCondor(spot: number, step: number, lotSize: number): StrategyResult {
  const putSellStrike = roundStrike(spot - step * 2, step);
  const putBuyStrike = putSellStrike - step;
  const callSellStrike = roundStrike(spot + step * 2, step);
  const callBuyStrike = callSellStrike + step;
  const putSellPrem = spot * 0.006;
  const putBuyPrem = spot * 0.003;
  const callSellPrem = spot * 0.006;
  const callBuyPrem = spot * 0.003;

  const legs = [
    {
      action: "BUY" as const,
      instrument: "PE" as const,
      strike: putBuyStrike,
      premium: Number.parseFloat(putBuyPrem.toFixed(1)),
      qty: 1,
      lotSize,
    },
    {
      action: "SELL" as const,
      instrument: "PE" as const,
      strike: putSellStrike,
      premium: Number.parseFloat(putSellPrem.toFixed(1)),
      qty: 1,
      lotSize,
    },
    {
      action: "SELL" as const,
      instrument: "CE" as const,
      strike: callSellStrike,
      premium: Number.parseFloat(callSellPrem.toFixed(1)),
      qty: 1,
      lotSize,
    },
    {
      action: "BUY" as const,
      instrument: "CE" as const,
      strike: callBuyStrike,
      premium: Number.parseFloat(callBuyPrem.toFixed(1)),
      qty: 1,
      lotSize,
    },
  ];
  const netCredit = (putSellPrem + callSellPrem - putBuyPrem - callBuyPrem) * lotSize;
  const maxLoss = (putSellStrike - putBuyStrike) * lotSize - netCredit;
  return {
    name: "Iron Condor",
    legs,
    maxProfit: Number.parseFloat(netCredit.toFixed(0)),
    maxLoss: Number.parseFloat(maxLoss.toFixed(0)),
    breakeven: [
      Number.parseFloat(
        (putSellStrike - (putSellPrem + callSellPrem - putBuyPrem - callBuyPrem)).toFixed(1),
      ),
      Number.parseFloat(
        (callSellStrike + (putSellPrem + callSellPrem - putBuyPrem - callBuyPrem)).toFixed(1),
      ),
    ],
    reasoning:
      "A non-directional strategy that profits from time decay when the underlying stays within a range. Ideal for neutral/low-volatility views with defined risk on both sides.",
    payoffPoints: generatePayoff(legs, spot),
  };
}

function longStraddle(spot: number, step: number, lotSize: number): StrategyResult {
  const strike = roundStrike(spot, step);
  const cePrem = spot * 0.018;
  const pePrem = spot * 0.016;
  const legs = [
    {
      action: "BUY" as const,
      instrument: "CE" as const,
      strike,
      premium: Number.parseFloat(cePrem.toFixed(1)),
      qty: 1,
      lotSize,
    },
    {
      action: "BUY" as const,
      instrument: "PE" as const,
      strike,
      premium: Number.parseFloat(pePrem.toFixed(1)),
      qty: 1,
      lotSize,
    },
  ];
  const totalPremium = (cePrem + pePrem) * lotSize;
  return {
    name: "Long Straddle",
    legs,
    maxProfit: -1, // unlimited
    maxLoss: Number.parseFloat(totalPremium.toFixed(0)),
    breakeven: [
      Number.parseFloat((strike - cePrem - pePrem).toFixed(1)),
      Number.parseFloat((strike + cePrem + pePrem).toFixed(1)),
    ],
    reasoning:
      "A volatility play that profits from a big move in either direction. You pay upfront premium but benefit if the underlying moves sharply — ideal for event-driven trades like earnings or RBI policy.",
    payoffPoints: generatePayoff(legs, spot),
  };
}

function shortStrangle(spot: number, step: number, lotSize: number): StrategyResult {
  const callStrike = roundStrike(spot + step * 3, step);
  const putStrike = roundStrike(spot - step * 3, step);
  const callPrem = spot * 0.004;
  const putPrem = spot * 0.004;
  const legs = [
    {
      action: "SELL" as const,
      instrument: "CE" as const,
      strike: callStrike,
      premium: Number.parseFloat(callPrem.toFixed(1)),
      qty: 1,
      lotSize,
    },
    {
      action: "SELL" as const,
      instrument: "PE" as const,
      strike: putStrike,
      premium: Number.parseFloat(putPrem.toFixed(1)),
      qty: 1,
      lotSize,
    },
  ];
  const netCredit = (callPrem + putPrem) * lotSize;
  return {
    name: "Short Strangle",
    legs,
    maxProfit: Number.parseFloat(netCredit.toFixed(0)),
    maxLoss: -1, // unlimited
    breakeven: [
      Number.parseFloat((putStrike - callPrem - putPrem).toFixed(1)),
      Number.parseFloat((callStrike + callPrem + putPrem).toFixed(1)),
    ],
    reasoning:
      "A premium-selling strategy that profits when the underlying remains range-bound and volatility contracts. High probability of profit but requires margin and has undefined risk.",
    payoffPoints: generatePayoff(legs, spot),
  };
}

/** Strategy selection based on market view */
function selectStrategies(input: StrategyInput): StrategyResult[] {
  const spot = getSpot(input.underlying);
  const isIndex = ["NIFTY", "BANKNIFTY", "FINNIFTY"].includes(input.underlying);
  const step = isIndex ? (input.underlying === "BANKNIFTY" ? 100 : 50) : 10;
  const lotSize = isIndex
    ? input.underlying === "BANKNIFTY"
      ? 15
      : input.underlying === "FINNIFTY"
        ? 25
        : 50
    : 250;

  switch (input.marketView) {
    case "bullish":
      return [
        bullCallSpread(spot, step, lotSize),
        longStraddle(spot, step, lotSize),
        ironCondor(spot, step, lotSize),
      ];
    case "bearish":
      return [
        bearPutSpread(spot, step, lotSize),
        longStraddle(spot, step, lotSize),
        ironCondor(spot, step, lotSize),
      ];
    case "neutral":
      return [
        ironCondor(spot, step, lotSize),
        shortStrangle(spot, step, lotSize),
        bullCallSpread(spot, step, lotSize),
      ];
    case "high-volatility":
      return [
        longStraddle(spot, step, lotSize),
        bullCallSpread(spot, step, lotSize),
        bearPutSpread(spot, step, lotSize),
      ];
    case "low-volatility":
      return [
        shortStrangle(spot, step, lotSize),
        ironCondor(spot, step, lotSize),
        bearPutSpread(spot, step, lotSize),
      ];
    default:
      return [
        bullCallSpread(spot, step, lotSize),
        bearPutSpread(spot, step, lotSize),
        ironCondor(spot, step, lotSize),
      ];
  }
}

export async function recommendStrategies(
  input: StrategyInput,
): Promise<StrategyRecommendResponse> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return {
    strategies: selectStrategies(input),
    tokensUsed: 15,
    updatedAt: new Date().toISOString(),
  };
}
