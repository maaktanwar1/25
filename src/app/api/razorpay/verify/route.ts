import { type NextRequest, NextResponse } from "next/server";
import { verifyPayment } from "@/lib/api/payment";
import type { Plan } from "@/types/database";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as {
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
    plan?: string;
  };

  if (
    !body.razorpay_order_id ||
    !body.razorpay_payment_id ||
    !body.razorpay_signature ||
    !body.plan
  ) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const plan = body.plan as Exclude<Plan, "free">;
  if (plan !== "pro" && plan !== "premium") {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  const result = await verifyPayment(
    body.razorpay_order_id,
    body.razorpay_payment_id,
    body.razorpay_signature,
    plan,
  );

  return NextResponse.json(result);
}
