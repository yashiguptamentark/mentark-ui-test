import { getRedisClient } from './client';
import { logger } from '../utils/logger';
import { withCircuitBreaker } from './circuitBreaker';

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
  limit: number;
  current: number;
}

export interface RateLimitInfo {
  limit: number;
  remaining: number;
  resetAt: number;
  current: number;
}

export type RateLimitStrategy = 'fixed-window' | 'sliding-window';

/**
 * Fixed window rate limiting (simpler, less accurate)
 */
async function checkFixedWindowRateLimit(
  identifier: string,
  limit: number,
  windowSeconds: number
): Promise<RateLimitResult> {
  return withCircuitBreaker(
    'redis-rate-limit',
    async () => {
      const client = await getRedisClient();
      if (!client) throw new Error('Redis client not available');
      const key = `ratelimit:fixed:${identifier}`;
      
      const current = await client.incr(key);
      
      if (current === 1) {
        await client.expire(key, windowSeconds);
      }
      
      const ttl = await client.ttl(key);
      const resetAt = Date.now() + (ttl * 1000);
      
      return {
        allowed: current <= limit,
        remaining: Math.max(0, limit - current),
        resetAt,
        limit,
        current,
      };
    },
    () => {
      // Fail open - allow request if Redis fails
      return {
        allowed: true,
        remaining: limit,
        resetAt: Date.now() + (windowSeconds * 1000),
        limit,
        current: 0,
      };
    },
    { failureThreshold: 5, timeout: 60000 }
  );
}

/**
 * Sliding window rate limiting (more accurate)
 * Uses sorted sets to track requests within the time window
 */
export async function checkSlidingWindowRateLimit(
  identifier: string,
  limit: number,
  windowSeconds: number
): Promise<RateLimitResult> {
  return withCircuitBreaker(
    'redis-rate-limit',
    async () => {
      const client = await getRedisClient();
      if (!client) throw new Error('Redis client not available');
      const key = `ratelimit:sliding:${identifier}`;
      const now = Date.now();
      const windowStart = now - (windowSeconds * 1000);

      // Remove expired entries
      await client.zRemRangeByScore(key, 0, windowStart);

      // Count current requests in window
      const current = await client.zCard(key);

      if (current < limit) {
        // Add current request with timestamp as score
        await client.zAdd(key, {
          score: now,
          value: `${now}-${Math.random()}`,
        });
        
        // Set expiration on the key
        await client.expire(key, windowSeconds);

        const remaining = limit - current - 1;
        const resetAt = now + (windowSeconds * 1000);

        return {
          allowed: true,
          remaining: Math.max(0, remaining),
          resetAt,
          limit,
          current: current + 1,
        };
      }

      // Rate limit exceeded - get oldest entry to calculate reset time
      const oldestEntry = await client.zRangeWithScores(key, 0, 0);
      const resetAt = oldestEntry.length > 0 
        ? oldestEntry[0].score + (windowSeconds * 1000)
        : now + (windowSeconds * 1000);

      return {
        allowed: false,
        remaining: 0,
        resetAt,
        limit,
        current,
      };
    },
    () => {
      // Fail open - allow request if Redis fails
      return {
        allowed: true,
        remaining: limit,
        resetAt: Date.now() + (windowSeconds * 1000),
        limit,
        current: 0,
      };
    },
    { failureThreshold: 5, timeout: 60000 }
  );
}

/**
 * Check rate limit with specified strategy
 */
export async function checkRateLimit(
  identifier: string,
  limit: number,
  windowSeconds: number = 60,
  strategy: RateLimitStrategy = 'fixed-window'
): Promise<RateLimitResult> {
  if (strategy === 'sliding-window') {
    return checkSlidingWindowRateLimit(identifier, limit, windowSeconds);
  }
  return checkFixedWindowRateLimit(identifier, limit, windowSeconds);
}

/**
 * Check rate limit with strategy (flexible rate limit checking)
 */
export async function checkRateLimitWithStrategy(
  identifier: string,
  endpoint: string,
  limit: number,
  windowSeconds: number = 60,
  strategy: RateLimitStrategy = 'sliding-window'
): Promise<RateLimitResult> {
  const fullIdentifier = `${endpoint}:${identifier}`;
  return checkRateLimit(fullIdentifier, limit, windowSeconds, strategy);
}

/**
 * Get current rate limit information without incrementing
 */
export async function getRateLimitInfo(
  identifier: string,
  limit: number,
  windowSeconds: number = 60,
  strategy: RateLimitStrategy = 'fixed-window'
): Promise<RateLimitInfo> {
  try {
    const client = await getRedisClient();
    
    if (strategy === 'sliding-window') {
      const key = `ratelimit:sliding:${identifier}`;
      const now = Date.now();
      const windowStart = now - (windowSeconds * 1000);

      // Remove expired entries
      await client.zRemRangeByScore(key, 0, windowStart);

      // Count current requests
      const current = await client.zCard(key);
      const remaining = Math.max(0, limit - current);

      // Get oldest entry for reset time
      const oldestEntry = await client.zRangeWithScores(key, 0, 0);
      const resetAt = oldestEntry.length > 0
        ? oldestEntry[0].score + (windowSeconds * 1000)
        : now + (windowSeconds * 1000);

      return {
        limit,
        remaining,
        resetAt,
        current,
      };
    } else {
      const key = `ratelimit:fixed:${identifier}`;
      const current = await client.get(key);
      const currentCount = current ? parseInt(current, 10) : 0;
      const ttl = await client.ttl(key);
      const resetAt = ttl > 0 ? Date.now() + (ttl * 1000) : Date.now() + (windowSeconds * 1000);

      return {
        limit,
        remaining: Math.max(0, limit - currentCount),
        resetAt,
        current: currentCount,
      };
    }
  } catch (error) {
    logger.error('Redis rate limit info error', error);
    // Return default values on error
    return {
      limit,
      remaining: limit,
      resetAt: Date.now() + (windowSeconds * 1000),
      current: 0,
    };
  }
}

/**
 * Reset rate limit for an identifier
 */
export async function resetRateLimit(identifier: string, strategy: RateLimitStrategy = 'fixed-window'): Promise<void> {
  try {
    const client = await getRedisClient();
    const key = strategy === 'sliding-window' 
      ? `ratelimit:sliding:${identifier}`
      : `ratelimit:fixed:${identifier}`;
    await client.del(key);
    logger.debug('Rate limit reset', { identifier, strategy });
  } catch (error) {
    logger.error('Redis rate limit reset error', error);
  }
}
