import { type NextRequest, NextResponse } from "next/server";
import { recommendStrategies } from "@/lib/api/strategy";
import type { StrategyInput } from "@/types/strategy";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as Partial<StrategyInput>;

  if (
    !body.underlying ||
    !body.marketView ||
    !body.riskTolerance ||
    !body.expiry ||
    body.confidence == null ||
    body.capital == null
  ) {
    return NextResponse.json({ error: "All fields are required" }, { status: 400 });
  }

  const input: StrategyInput = {
    underlying: body.underlying,
    marketView: body.marketView,
    confidence: body.confidence,
    capital: body.capital,
    riskTolerance: body.riskTolerance,
    expiry: body.expiry,
  };

  const result = await recommendStrategies(input);
  return NextResponse.json(result);
}
