import { Ratelimit } from "@upstash/ratelimit";
import { getRedis } from "./client";

let ratelimit: Ratelimit | null = null;

export function getRatelimit(): Ratelimit | null {
  const redis = getRedis();
  if (!redis) return null;

  if (ratelimit) return ratelimit;
  ratelimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(60, "1 m"),
    analytics: true,
    prefix: "ms:ratelimit",
  });
  return ratelimit;
}
