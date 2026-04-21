import { type NextRequest, NextResponse } from "next/server";
import { createOrder } from "@/lib/api/payment";
import type { Plan } from "@/types/database";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { plan?: string };
  const plan = body.plan as Plan | undefined;

  if (!plan || (plan !== "pro" && plan !== "premium")) {
    return NextResponse.json(
      { error: "Invalid plan. Must be 'pro' or 'premium'." },
      { status: 400 },
    );
  }

  const order = await createOrder(plan);
  return NextResponse.json(order);
}
