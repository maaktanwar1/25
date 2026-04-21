import { NextResponse } from "next/server";
import { getWatchlist } from "@/lib/api/watchlist";

export async function GET() {
  const result = await getWatchlist();
  return NextResponse.json(result);
}
