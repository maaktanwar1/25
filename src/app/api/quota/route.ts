import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getQuotaStatus } from "@/lib/tokens/quota";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const quota = await getQuotaStatus(user.id);
    return NextResponse.json(quota);
  } catch {
    // Graceful fallback when DB/Redis is unavailable
    return NextResponse.json({
      used: 0,
      limit: 50,
      remaining: 50,
      resetAt: new Date().toISOString(),
      plan: "free",
    });
  }
}
