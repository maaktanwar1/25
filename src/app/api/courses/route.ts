import { type NextRequest, NextResponse } from "next/server";
import { getCourses } from "@/lib/api/learn";

export async function GET(request: NextRequest) {
  const plan = request.nextUrl.searchParams.get("plan") ?? "free";
  const result = await getCourses(plan);
  return NextResponse.json(result);
}
