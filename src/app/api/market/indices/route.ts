import { NextResponse } from "next/server";
import { getIndices } from "@/lib/api/market";

export async function GET() {
  const result = await getIndices();
  return NextResponse.json(result);
}
