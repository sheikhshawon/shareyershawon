export type RateLimitOptions = {
  key: string;
  limit: number;
  windowMs: number;
};

export type RateLimitResult = {
  allowed: boolean;
  retryAfter?: number;
};

export async function checkRateLimit(
  options: RateLimitOptions,
): Promise<RateLimitResult> {
  void options;

  // Replace with a shared store such as Upstash Redis before enforcing limits.
  return { allowed: true };
}
