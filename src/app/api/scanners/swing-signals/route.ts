import { NextResponse } from "next/server";
import { getScannerSwingSignals } from "@/lib/api/scanners";

export async function GET() {
  const result = await getScannerSwingSignals();
  return NextResponse.json(result);
}
