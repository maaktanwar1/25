import { Redis } from "@upstash/redis";

let redis: Redis | null = null;
let redisUnavailable = false;

export function getRedis(): Redis | null {
  if (redisUnavailable) return null;
  if (redis) return redis;

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    redisUnavailable = true;
    console.warn("[Redis] Upstash env vars missing — running without cache");
    return null;
  }

  redis = new Redis({ url, token });
  return redis;
}
