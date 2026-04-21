import { NextResponse } from "next/server";
import { getMoodDetail } from "@/lib/api/mood";

export async function GET() {
  const result = await getMoodDetail();
  return NextResponse.json(result);
}
