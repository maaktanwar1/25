import { type NextRequest, NextResponse } from "next/server";
import { getBillingData } from "@/lib/api/payment";
import type { Plan } from "@/types/database";

export async function GET(request: NextRequest) {
  const plan = (request.nextUrl.searchParams.get("plan") ?? "free") as Plan;
  const data = await getBillingData(plan);
  return NextResponse.json(data);
}
