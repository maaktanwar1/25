import { NextResponse } from "next/server";
import { getSectors } from "@/lib/api/market";

export async function GET() {
  const result = await getSectors();
  return NextResponse.json(result);
}
