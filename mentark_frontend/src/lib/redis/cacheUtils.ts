/**
 * Cache Utility Functions
 * 
 * Provides helper functions for consistent cache key generation,
 * invalidation patterns, and cache-aside pattern implementation
 */

import { getCached, setCached, invalidateCache, deleteCache } from './cache';
import { getRedisClient } from './client';
import { logger } from '../utils/logger';
import { createHash } from 'crypto';

/**
 * Generate a consistent cache key from prefix and parameters
 */
export function generateCacheKey(prefix: string, ...params: (string | number | null | undefined)[]): string {
  const validParams = params
    .filter(p => p !== null && p !== undefined)
    .map(p => String(p))
    .join(':');
  
  return `${prefix}:${validParams}`;
}

/**
 * Generate a cache key with hash for long/complex parameters
 */
export function generateCacheKeyWithHash(
  prefix: string,
  ...params: (string | number | object | null | undefined)[]
): string {
  const validParams = params
    .filter(p => p !== null && p !== undefined)
    .map(p => typeof p === 'object' ? JSON.stringify(p) : String(p))
    .join(':');
  
  // Create hash for long keys
  const hash = createHash('md5').update(validParams).digest('hex').substring(0, 8);
  return `${prefix}:${hash}`;
}

/**
 * Invalidate all cache entries for a specific user
 */
export async function invalidateUserCache(userId: string): Promise<void> {
  try {
    const patterns = [
      `analytics:*:${userId}:*`,
      `pathcache:${userId}:*`,
      `session:${userId}`,
    ];

    for (const pattern of patterns) {
      await invalidateCache(pattern);
    }

    logger.info('User cache invalidated', { userId, patterns });
  } catch (error) {
    logger.error('Error invalidating user cache', error);
  }
}

/**
 * Invalidate cache by pattern
 */
export async function invalidatePattern(pattern: string): Promise<void> {
  try {
    await invalidateCache(pattern);
    logger.debug('Cache pattern invalidated', { pattern });
  } catch (error) {
    logger.error('Error invalidating cache pattern', error);
  }
}

/**
 * Get cache statistics
 */
export async function getCacheStats(): Promise<{
  totalKeys: number;
  memoryUsage: string;
  hitRate?: number;
}> {
  try {
    const client = await getRedisClient();
    
    // Get info about memory and keys
    const info = await client.info('memory');
    const keyspace = await client.info('keyspace');
    
    // Parse memory info
    const memoryMatch = info.match(/used_memory_human:(.+)/);
    const memoryUsage = memoryMatch ? memoryMatch[1].trim() : 'unknown';
    
    // Parse keyspace info
    const dbMatch = keyspace.match(/db\d+:keys=(\d+)/);
    const totalKeys = dbMatch ? parseInt(dbMatch[1], 10) : 0;
    
    return {
      totalKeys,
      memoryUsage,
    };
  } catch (error) {
    logger.error('Error getting cache stats', error);
    return {
      totalKeys: 0,
      memoryUsage: 'unknown',
    };
  }
}

/**
 * Cache-aside pattern helper
 * Tries to get from cache, if miss, calls fetcher and caches result
 */
export async function warmCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttl: number = 3600
): Promise<T> {
  try {
    // Try to get from cache
    const cached = await getCached<T>(key);
    if (cached !== null) {
      logger.debug('Cache hit', { key });
      return cached;
    }

    // Cache miss - fetch data
    logger.debug('Cache miss', { key });
    const data = await fetcher();

    // Cache the result
    await setCached(key, data, ttl);
    
    return data;
  } catch (error) {
    logger.error('Error in warmCache', error);
    // On error, still try to fetch (fail-open)
    return fetcher();
  }
}

/**
 * Invalidate analytics cache for a user
 */
export async function invalidateUserAnalyticsCache(userId: string): Promise<void> {
  try {
    await invalidatePattern(`analytics:*:${userId}:*`);
    logger.info('User analytics cache invalidated', { userId });
  } catch (error) {
    logger.error('Error invalidating user analytics cache', error);
  }
}

/**
 * Invalidate path cache for a user
 */
export async function invalidateUserPathCache(userId: string): Promise<void> {
  try {
    await invalidatePattern(`pathcache:${userId}:*`);
    logger.info('User path cache invalidated', { userId });
  } catch (error) {
    logger.error('Error invalidating user path cache', error);
  }
}
