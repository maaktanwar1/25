import { type NextRequest, NextResponse } from "next/server";
import { removeFromWatchlist } from "@/lib/api/watchlist";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { symbol?: string };
  const symbol = body.symbol?.toUpperCase();

  if (!symbol) {
    return NextResponse.json({ success: false, error: "Symbol required" }, { status: 400 });
  }

  const result = await removeFromWatchlist(symbol);
  return NextResponse.json(result);
}
