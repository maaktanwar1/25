import { NextResponse } from "next/server";
import { getMoodFeed } from "@/lib/api/mood";

export async function GET() {
  const result = await getMoodFeed();
  return NextResponse.json(result);
}
