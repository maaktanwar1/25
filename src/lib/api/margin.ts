import type { MarginBreakdown, MarginInput } from "@/types/margin";

/** Calculate margin breakdown from inputs (mock SPAN logic) */
export function calculateMargin(input: MarginInput): MarginBreakdown {
  const totalQuantity = input.lotSize * input.lots;
  const contractValue = totalQuantity * input.pricePerShare;

  let spanMargin: number;
  let exposureMargin: number;
  let breakeven: number | null = null;
  let maxLoss: number | null = null;
  let maxProfit: number | null = null;

  if (input.instrumentType === "futures") {
    // Futures: SPAN ~5-15% of contract value, Exposure ~3-8%
    spanMargin = contractValue * 0.12;
    exposureMargin = contractValue * 0.05;
  } else {
    // Options
    if (input.action === "buy") {
      // Buyer pays premium only
      const premium = input.pricePerShare * totalQuantity;
      spanMargin = premium;
      exposureMargin = 0;
      maxLoss = premium;
      if (input.optionType === "CE" && input.strike != null) {
        breakeven = input.strike + input.pricePerShare;
        maxProfit = null; // Unlimited for CE buy
      } else if (input.optionType === "PE" && input.strike != null) {
        breakeven = input.strike - input.pricePerShare;
        maxProfit = breakeven * totalQuantity;
      }
    } else {
      // Seller has margin requirement
      spanMargin = contractValue * 0.15;
      exposureMargin = contractValue * 0.08;
      maxProfit = input.pricePerShare * totalQuantity;
      maxLoss = null; // Unlimited for option sellers
      if (input.optionType === "CE" && input.strike != null) {
        breakeven = input.strike + input.pricePerShare;
      } else if (input.optionType === "PE" && input.strike != null) {
        breakeven = input.strike - input.pricePerShare;
      }
    }
  }

  const totalMargin = spanMargin + exposureMargin;

  return {
    totalQuantity,
    contractValue,
    spanMargin,
    exposureMargin,
    totalMargin,
    breakeven,
    maxLoss,
    maxProfit,
  };
}
