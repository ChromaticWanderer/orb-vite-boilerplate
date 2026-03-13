/**
 * Rate limiting helper for Convex HTTP actions.
 *
 * NOTE: This is meant to be used inside Convex actions/HTTP handlers,
 * not client-side. Copy this pattern into your convex/ directory if needed.
 *
 * Example usage in a Convex HTTP action:
 * ```typescript
 * import { Ratelimit } from "@upstash/ratelimit";
 * import { Redis } from "@upstash/redis";
 *
 * const ratelimit = new Ratelimit({
 *   redis: Redis.fromEnv(),
 *   limiter: Ratelimit.slidingWindow(10, "10 s"),
 *   analytics: true,
 * });
 *
 * // In your handler:
 * const { success } = await ratelimit.limit(identifier);
 * if (!success) {
 *   return new Response("Rate limit exceeded", { status: 429 });
 * }
 * ```
 */

export interface RateLimitConfig {
  /** Max requests in the window */
  limit: number;
  /** Window duration string (e.g., "10 s", "1 m", "1 h") */
  window: string;
}

export const RATE_LIMITS = {
  /** General API calls */
  api: { limit: 100, window: "1 m" },
  /** Auth-related (login, signup) */
  auth: { limit: 10, window: "1 m" },
  /** Webhook endpoints */
  webhook: { limit: 50, window: "10 s" },
} as const satisfies Record<string, RateLimitConfig>;
