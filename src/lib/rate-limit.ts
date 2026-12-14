/**
 * In-memory rate limiter for Server Actions and API routes.
 *
 * WARNING: This implementation uses in-memory storage and is NOT suitable
 * for multi-instance deployments (e.g., Vercel with multiple functions).
 * For production multi-instance deployments, replace with a shared store
 * like Upstash Redis, Vercel KV, or Supabase Realtime.
 *
 * Current behavior: Rate limits are per-function-instance only.
 * This provides basic protection but can be bypassed by distributing
 * requests across multiple instances.
 */

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const stores = new Map<string, Map<string, RateLimitEntry>>();

/**
 * Get or create a rate limit store for a given namespace.
 */
function getStore(namespace: string): Map<string, RateLimitEntry> {
  if (!stores.has(namespace)) {
    stores.set(namespace, new Map());
  }
  return stores.get(namespace)!;
}

/**
 * Check and increment rate limit for a key.
 *
 * @param namespace - Logical grouping (e.g., "enquiry", "login", "register")
 * @param key - Unique identifier (e.g., IP address, user ID, email)
 * @param limit - Maximum requests allowed in the window
 * @param windowMs - Time window in milliseconds
 * @returns { allowed: boolean, remaining: number, resetAt: number }
 */
export function checkRateLimit(
  namespace: string,
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; remaining: number; resetAt: number } {
  const store = getStore(namespace);
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now > entry.resetAt) {
    // First request or window expired
    const resetAt = now + windowMs;
    store.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: limit - 1, resetAt };
  }

  if (entry.count >= limit) {
    // Rate limited
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }

  // Increment and allow
  entry.count += 1;
  return { allowed: true, remaining: limit - entry.count, resetAt: entry.resetAt };
}

/**
 * Get the client IP from request headers.
 * Works with Vercel's forwarded headers.
 */
export function getClientIp(request: Request): string {
  // Vercel sets x-forwarded-for
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  // Fallback for local development
  return "127.0.0.1";
}

/**
 * Rate limit configurations for different endpoints.
 * Adjust limits based on expected usage and abuse potential.
 */
export const RATE_LIMITS = {
  // Public contact form - strict limit to prevent spam
  enquiry: { limit: 5, windowMs: 60 * 60 * 1000 }, // 5 per hour
  // Auth endpoints - prevent brute force
  login: { limit: 10, windowMs: 15 * 60 * 1000 }, // 10 per 15 minutes
  register: { limit: 5, windowMs: 60 * 60 * 1000 }, // 5 per hour
  forgotPassword: { limit: 3, windowMs: 60 * 60 * 1000 }, // 3 per hour
  resetPassword: { limit: 5, windowMs: 15 * 60 * 1000 }, // 5 per 15 minutes
  // OAuth callback - generous limit
  oauth: { limit: 20, windowMs: 15 * 60 * 1000 }, // 20 per 15 minutes
} as const;

/**
 * Parse rate limit error to extract retry-after seconds.
 */
export function parseRateLimitError(error: unknown): number | null {
  if (error instanceof Error && error.message.startsWith("rate_limited:")) {
    const seconds = parseInt(error.message.split(":")[1], 10);
    return isNaN(seconds) ? 60 : seconds;
  }
  return null;
}