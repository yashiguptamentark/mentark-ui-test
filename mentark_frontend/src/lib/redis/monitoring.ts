/**
 * Redis Monitoring and Observability
 * 
 * Provides health checks, metrics collection, and monitoring utilities
 */

import { getRedisClient, checkRedisHealth, getConnectionState } from './client';
import { getCacheStats } from './cacheUtils';
import { logger } from '../utils/logger';
import { getCircuitBreakerStats } from './circuitBreaker';

export interface RedisHealthStatus {
  healthy: boolean;
  state: string;
  latency?: number;
  error?: string;
  timestamp: number;
}

export interface CacheMetrics {
  totalKeys: number;
  memoryUsage: string;
  hitRate?: number;
  timestamp: number;
}

export interface RateLimitMetrics {
  totalRateLimitKeys: number;
  activeRateLimits: number;
  timestamp: number;
}

export interface LockMetrics {
  activeLocks: number;
  lockPatterns: Record<string, number>;
  timestamp: number;
}

export interface CircuitBreakerMetrics {
  breakers: Record<string, any>;
  timestamp: number;
}

/**
 * Get Redis connection health status
 */
export async function getRedisHealth(): Promise<RedisHealthStatus> {
  const health = await checkRedisHealth();
  return {
    ...health,
    timestamp: Date.now(),
  };
}

/**
 * Get cache metrics
 */
export async function getCacheMetrics(): Promise<CacheMetrics> {
  const stats = await getCacheStats();
  return {
    ...stats,
    timestamp: Date.now(),
  };
}

/**
 * Get rate limit metrics
 */
export async function getRateLimitMetrics(): Promise<RateLimitMetrics> {
  try {
    const client = await getRedisClient();
    const pattern = 'ratelimit:*';
    const keys = await client.keys(pattern);
    
    // Count active rate limits (keys with TTL > 0)
    let activeCount = 0;
    for (const key of keys) {
      const ttl = await client.ttl(key);
      if (ttl > 0) {
        activeCount++;
      }
    }
    
    return {
      totalRateLimitKeys: keys.length,
      activeRateLimits: activeCount,
      timestamp: Date.now(),
    };
  } catch (error) {
    logger.error('Error getting rate limit metrics', error);
    return {
      totalRateLimitKeys: 0,
      activeRateLimits: 0,
      timestamp: Date.now(),
    };
  }
}

/**
 * Log cache operation for debugging
 */
export function logCacheOperation(
  operation: 'get' | 'set' | 'delete' | 'invalidate',
  key: string,
  hit?: boolean,
  error?: Error
): void {
  if (error) {
    logger.error(`[Cache] ${operation} error`, {
      operation,
      key,
      error: error.message,
    });
  } else if (operation === 'get') {
    logger.debug(`[Cache] ${operation}`, {
      operation,
      key,
      hit: hit ?? false,
    });
  } else {
    logger.debug(`[Cache] ${operation}`, {
      operation,
      key,
    });
  }
}

/**
 * Get lock metrics
 */
export async function getLockMetrics(): Promise<LockMetrics> {
  try {
    const client = await getRedisClient();
    if (!client) {
      return {
        activeLocks: 0,
        lockPatterns: {},
        timestamp: Date.now(),
      };
    }

    const pattern = 'lock:*';
    const keys = await client.keys(pattern);
    
    // Group locks by pattern
    const lockPatterns: Record<string, number> = {};
    for (const key of keys) {
      const ttl = await client.ttl(key);
      if (ttl > 0) {
        // Extract pattern from key (e.g., "lock:career-paths:user123" -> "career-paths")
        const parts = key.split(':');
        if (parts.length > 1) {
          const pattern = parts.slice(1, -1).join(':'); // Remove "lock:" prefix and last part (usually ID)
          lockPatterns[pattern] = (lockPatterns[pattern] || 0) + 1;
        }
      }
    }
    
    return {
      activeLocks: keys.length,
      lockPatterns,
      timestamp: Date.now(),
    };
  } catch (error) {
    logger.error('Error getting lock metrics', error);
    return {
      activeLocks: 0,
      lockPatterns: {},
      timestamp: Date.now(),
    };
  }
}

/**
 * Get circuit breaker metrics
 */
export function getCircuitBreakerMetrics(): CircuitBreakerMetrics {
  // Get stats for known circuit breakers
  const breakers: Record<string, any> = {};
  
  // Common circuit breaker names
  const breakerNames = ['redis-cache', 'redis-rate-limit', 'redis-lock'];
  
  for (const name of breakerNames) {
    const stats = getCircuitBreakerStats(name);
    if (stats) {
      breakers[name] = {
        state: stats.state,
        failures: stats.failures,
        successes: stats.successes,
      };
    }
  }
  
  return {
    breakers,
    timestamp: Date.now(),
  };
}

/**
 * Get comprehensive Redis metrics
 */
export async function getRedisMetrics(): Promise<{
  health: RedisHealthStatus;
  cache: CacheMetrics;
  rateLimits: RateLimitMetrics;
  locks: LockMetrics;
  circuitBreakers: CircuitBreakerMetrics;
}> {
  const [health, cache, rateLimits, locks] = await Promise.all([
    getRedisHealth(),
    getCacheMetrics(),
    getRateLimitMetrics(),
    getLockMetrics(),
  ]);

  const circuitBreakers = getCircuitBreakerMetrics();

  return {
    health,
    cache,
    rateLimits,
    locks,
    circuitBreakers,
  };
}
