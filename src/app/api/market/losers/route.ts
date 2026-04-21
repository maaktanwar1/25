import { NextResponse } from "next/server";
import { getLosers } from "@/lib/api/market";

export async function GET() {
  const result = await getLosers();
  return NextResponse.json(result);
}
