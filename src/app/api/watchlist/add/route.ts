import { type NextRequest, NextResponse } from "next/server";
import { addToWatchlist } from "@/lib/api/watchlist";
import { FNO_SYMBOLS } from "@/types/watchlist";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { symbol?: string };
  const symbol = body.symbol?.toUpperCase();

  if (!symbol || !FNO_SYMBOLS.includes(symbol as (typeof FNO_SYMBOLS)[number])) {
    return NextResponse.json({ success: false, error: "Invalid symbol" }, { status: 400 });
  }

  const result = await addToWatchlist(symbol);
  if (!result.success) {
    return NextResponse.json(result, { status: 409 });
  }
  return NextResponse.json(result);
}
