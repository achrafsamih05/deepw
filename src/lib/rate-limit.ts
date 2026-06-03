// ============================================================
// MCG Global — In-memory Rate Limiter / Anti-spam Skeleton
// ============================================================
// A simple sliding-window limiter for the MVP. In production,
// back this with Redis / Upstash for distributed correctness.

interface Bucket {
  count: number;
  resetAt: number;
}

const store = new Map<string, Bucket>();

export interface RateLimitResult {
  success: boolean;
  remaining: number;
  resetAt: number;
}

/**
 * Limit `key` to `limit` requests per `windowMs` window.
 */
export function rateLimit(
  key: string,
  limit = 5,
  windowMs = 60_000,
): RateLimitResult {
  const now = Date.now();
  const bucket = store.get(key);

  if (!bucket || bucket.resetAt < now) {
    const resetAt = now + windowMs;
    store.set(key, { count: 1, resetAt });
    return { success: true, remaining: limit - 1, resetAt };
  }

  if (bucket.count >= limit) {
    return { success: false, remaining: 0, resetAt: bucket.resetAt };
  }

  bucket.count += 1;
  return { success: true, remaining: limit - bucket.count, resetAt: bucket.resetAt };
}

/**
 * Heuristic spam detection for the MVP. Flags obvious
 * disposable / bot-like signups. Extend with real signals
 * (IP reputation, captcha, behavioral analysis) later.
 */
export function looksLikeSpam(input: {
  email?: string;
  name?: string;
  message?: string;
}): boolean {
  const disposable = /(tempmail|mailinator|spammy|guerrillamail|10minutemail)/i;
  const botName = /(bot|promo|cheap deals|free money|\d{3,})/i;
  const spammyText = /(http:\/\/|https:\/\/.*\.(ru|cn|xyz)\b|viagra|crypto giveaway)/i;

  if (input.email && disposable.test(input.email)) return true;
  if (input.name && botName.test(input.name)) return true;
  if (input.message && spammyText.test(input.message)) return true;
  return false;
}
