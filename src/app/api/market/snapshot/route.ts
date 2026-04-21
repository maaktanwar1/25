import { NextResponse } from "next/server";
import { getSnapshot } from "@/lib/api/market";

export async function GET() {
  const result = await getSnapshot();
  return NextResponse.json(result);
}
