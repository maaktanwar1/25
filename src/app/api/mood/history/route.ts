import { NextResponse } from "next/server";
import { getMoodHistory } from "@/lib/api/mood";

export async function GET() {
  const result = await getMoodHistory();
  return NextResponse.json(result);
}
