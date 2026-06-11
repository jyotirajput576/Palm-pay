// Simple in-memory rate limiter for development
// In production, consider using Redis or a dedicated rate limiting service

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

export const rateLimit = {
  limit: async (identifier: string, maxRequests = 10, windowMs = 60000) => {
    const now = Date.now();
    const entry = rateLimitStore.get(identifier);

    if (!entry || now > entry.resetTime) {
      // Reset or create new entry
      rateLimitStore.set(identifier, {
        count: 1,
        resetTime: now + windowMs,
      });
      return { success: true };
    }

    if (entry.count >= maxRequests) {
      return { success: false, resetTime: entry.resetTime };
    }

    entry.count++;
    return { success: true };
  },
};