import { getRedis } from "@/lib/redis/client";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Plan, QuotaStatus } from "@/types/database";

export const DAILY_QUOTA: Record<Plan, number> = {
  free: 50,
  pro: 500,
  premium: 2000,
};

export class QuotaExceededError extends Error {
  constructor(
    public used: number,
    public limit: number,
  ) {
    super(`Token quota exceeded: ${used}/${limit}`);
    this.name = "QuotaExceededError";
  }
}

function getISTDateKey(): string {
  const now = new Date();
  // IST is UTC+5:30
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 10);
}

function getISTResetTime(): string {
  const key = getISTDateKey();
  const parts = key.split("-");
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  // Next day midnight IST → convert to UTC by subtracting 5:30
  const nextDayMidnightIST = new Date(Date.UTC(year, month - 1, day + 1, 0, 0, 0));
  nextDayMidnightIST.setTime(nextDayMidnightIST.getTime() - 5.5 * 60 * 60 * 1000);
  return nextDayMidnightIST.toISOString();
}

export async function getQuotaStatus(userId: string): Promise<QuotaStatus> {
  const redis = getRedis();
  const dateKey = getISTDateKey();
  const cacheKey = `quota:${userId}:${dateKey}`;

  // Try Redis cache first
  if (redis) {
    const cached = await redis.get<{ used: number; plan: Plan }>(cacheKey);
    if (cached) {
      const limit = DAILY_QUOTA[cached.plan];
      return {
        used: cached.used,
        limit,
        remaining: Math.max(0, limit - cached.used),
        resetAt: getISTResetTime(),
        plan: cached.plan,
      };
    }
  }

  // Fallback: query Supabase
  const supabase = createAdminClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", userId)
    .single();

  const plan: Plan = (profile?.plan as Plan) ?? "premium";

  const { data: usage } = await supabase
    .from("v_token_usage_today")
    .select("tokens_used_today")
    .eq("user_id", userId)
    .single();

  const used = usage?.tokens_used_today ?? 0;
  const limit = DAILY_QUOTA[plan];

  // Cache for 60 seconds
  if (redis) {
    await redis.set(cacheKey, { used, plan }, { ex: 60 });
  }

  return {
    used,
    limit,
    remaining: Math.max(0, limit - used),
    resetAt: getISTResetTime(),
    plan,
  };
}

export async function consumeTokens(
  userId: string,
  feature: string,
  tokens: number,
): Promise<QuotaStatus> {
  const status = await getQuotaStatus(userId);

  if (status.used + tokens > status.limit) {
    throw new QuotaExceededError(status.used, status.limit);
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from("token_usage").insert({
    user_id: userId,
    feature,
    tokens_used: tokens,
    cost_usd: null,
  });

  if (error) {
    throw new Error(`Failed to record token usage: ${error.message}`);
  }

  // Invalidate Redis cache
  const redis = getRedis();
  const dateKey = getISTDateKey();
  if (redis) {
    await redis.del(`quota:${userId}:${dateKey}`);
  }

  return {
    ...status,
    used: status.used + tokens,
    remaining: Math.max(0, status.remaining - tokens),
  };
}
