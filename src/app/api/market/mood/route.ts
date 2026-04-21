import { NextResponse } from "next/server";
import { getMood } from "@/lib/api/market";

export async function GET() {
  const result = await getMood();
  return NextResponse.json(result);
}
