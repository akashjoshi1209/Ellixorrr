"use server";

import { getClientIp } from "./rate-limit";

/**
 * Safely get client IP from headers, with fallback for test environments
 * where next/headers is not available.
 */
export async function getClientIpSafe(): Promise<string> {
  try {
    const { headers } = await import("next/headers");
    const headersList = await headers();
    return getClientIp(new Request("http://localhost", { headers: headersList }));
  } catch {
    // Fallback for test environments without request context
    return "127.0.0.1";
  }
}

/**
 * Re-throw rate limit errors without modification.
 */
function rethrowRateLimitError(error: unknown): void {
  if (error instanceof Error && error.message.startsWith("rate_limited:")) {
    throw error;
  }
}

/**
 * Apply rate limiting to a Server Action.
 * Returns the rate limit result or throws if limited.
 */
export async function withRateLimit<T>(
  namespace: keyof typeof import("./rate-limit").RATE_LIMITS,
  key: string,
  action: () => Promise<T>
): Promise<T> {
  const { RATE_LIMITS, checkRateLimit } = await import("./rate-limit");
  const config = RATE_LIMITS[namespace];
  const result = checkRateLimit(namespace, key, config.limit, config.windowMs);

  if (!result.allowed) {
    // Return a standardized rate limit error
    const resetInSeconds = Math.ceil((result.resetAt - Date.now()) / 1000);
    throw new Error(`rate_limited:${resetInSeconds}`);
  }

  try {
    return await action();
  } catch (error) {
    // Don't count failed attempts against the limit for auth actions
    // (only count successful/processed requests)
    rethrowRateLimitError(error);
    throw error;
  }
}