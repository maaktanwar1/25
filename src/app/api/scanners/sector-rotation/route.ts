import { NextResponse } from "next/server";
import { getScannerSectorRotation } from "@/lib/api/scanners";

export async function GET() {
  const result = await getScannerSectorRotation();
  return NextResponse.json(result);
}
