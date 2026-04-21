import { NextResponse } from "next/server";
import { getScannerGainers } from "@/lib/api/scanners";

export async function GET() {
  const result = await getScannerGainers();
  return NextResponse.json(result);
}
