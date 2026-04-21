import { NextResponse } from "next/server";
import { getGainers } from "@/lib/api/market";

export async function GET() {
  const result = await getGainers();
  return NextResponse.json(result);
}
