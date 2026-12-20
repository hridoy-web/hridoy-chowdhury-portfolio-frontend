const DEFAULT_LIMIT = 5;
const DEFAULT_WINDOW_MS = 15 * 60 * 1000;
const MAX_TRACKED_KEYS = 2000;
const PRUNE_THRESHOLD = 250;

type RateLimitOptions = {
  limit?: number;
  windowMs?: number;
};

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
  resetAt: number;
};

const requestLog = new Map<string, number[]>();

function pruneExpired(now: number, windowMs: number): void {
  const cutoff = now - windowMs;
  for (const [key, timestamps] of requestLog) {
    const active = timestamps.filter((ts) => ts > cutoff);
    if (active.length === 0) {
      requestLog.delete(key);
    } else if (active.length !== timestamps.length) {
      requestLog.set(key, active);
    }
  }
}

export function extractClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  const candidate =
    forwarded?.split(",")[0]?.trim() ||
    headers.get("x-real-ip")?.trim() ||
    headers.get("cf-connecting-ip")?.trim() ||
    "unknown";

  // Keep IP key short and safe for map storage
  const cleaned = candidate.replace(/[^a-fA-F0-9.:_-]/g, "").slice(0, 64);
  return cleaned.length > 0 ? cleaned : "unknown";
}

export function checkRateLimit(
  key: string,
  options: RateLimitOptions = {},
): RateLimitResult {
  const limit = options.limit ?? DEFAULT_LIMIT;
  const windowMs = options.windowMs ?? DEFAULT_WINDOW_MS;
  const now = Date.now();
  const cutoff = now - windowMs;

  if (requestLog.size >= PRUNE_THRESHOLD) {
    pruneExpired(now, windowMs);
  }

  const existing = requestLog.get(key) ?? [];
  const active = existing.filter((ts) => ts > cutoff);

  if (active.length >= limit) {
    const oldest = active[0] ?? now;
    const resetAt = oldest + windowMs;
    const retryAfterSeconds = Math.max(1, Math.ceil((resetAt - now) / 1000));
    requestLog.set(key, active);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
      resetAt,
    };
  }

  // Cap map size to avoid unbounded RAM growth
  if (!requestLog.has(key) && requestLog.size >= MAX_TRACKED_KEYS) {
    pruneExpired(now, windowMs);
    if (requestLog.size >= MAX_TRACKED_KEYS) {
      const oldestKey = requestLog.keys().next().value;
      if (oldestKey !== undefined) {
        requestLog.delete(oldestKey);
      }
    }
  }

  active.push(now);
  requestLog.set(key, active);

  const oldest = active[0] ?? now;
  return {
    allowed: true,
    remaining: Math.max(0, limit - active.length),
    retryAfterSeconds: 0,
    resetAt: oldest + windowMs,
  };
}
