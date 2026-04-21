import { NextResponse } from "next/server";
import { getScannerHighVolume } from "@/lib/api/scanners";

export async function GET() {
  const result = await getScannerHighVolume();
  return NextResponse.json(result);
}
