import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export type LimitResult = { success: boolean; remaining: number; reset: number };

const LIMIT = 3;
const WINDOW_MS = 10 * 60 * 1000; // 3 messages per 10 minutes per IP

let upstash: Ratelimit | null = null;
if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
  upstash = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(LIMIT, "10 m"),
    prefix: "portfolio:contact",
    analytics: false,
  });
}

/**
 * In-memory sliding-window fallback. Per serverless instance only, so it is a
 * best-effort guard for local dev / low traffic — configure Upstash in production.
 */
const hits = new Map<string, number[]>();

function memoryLimit(key: string): LimitResult {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.size > 5000) hits.clear(); // bound memory
  const success = recent.length < LIMIT;
  if (success) recent.push(now);
  hits.set(key, recent);
  return { success, remaining: Math.max(0, LIMIT - recent.length), reset: (recent[0] ?? now) + WINDOW_MS };
}

export async function rateLimit(key: string): Promise<LimitResult> {
  if (upstash) {
    const r = await upstash.limit(key);
    return { success: r.success, remaining: r.remaining, reset: r.reset };
  }
  return memoryLimit(key);
}
