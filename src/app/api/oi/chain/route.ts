import { type NextRequest, NextResponse } from "next/server";
import { getOIChain } from "@/lib/api/oi";
import type { OIIndex } from "@/types/oi";

const VALID_INDICES = new Set<OIIndex>(["NIFTY", "BANKNIFTY", "FINNIFTY"]);

export async function GET(request: NextRequest) {
  const index = (request.nextUrl.searchParams.get("index") ?? "NIFTY") as OIIndex;
  if (!VALID_INDICES.has(index)) {
    return NextResponse.json({ error: "Invalid index" }, { status: 400 });
  }
  const result = await getOIChain(index);
  return NextResponse.json(result);
}
