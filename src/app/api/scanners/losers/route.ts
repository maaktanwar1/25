import { NextResponse } from "next/server";
import { getScannerLosers } from "@/lib/api/scanners";

export async function GET() {
  const result = await getScannerLosers();
  return NextResponse.json(result);
}
