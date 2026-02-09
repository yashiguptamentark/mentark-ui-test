/**
 * CAREER PATH CACHE
 * 
 * Simple in-memory cache for AI-generated career paths.
 * Reduces API costs and improves response times for repeat requests.
 * 
 * Cache Key: `${user_id}_${branch}_${year}`
 * Cache TTL: 30 days (paths remain valid for a month)
 */

import { logger } from '../utils/logger';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

class PathCache {
  private cache: Map<string, CacheEntry<any>>;
  private readonly DEFAULT_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
  
  constructor() {
    this.cache = new Map();
    
    // Clean up expired entries every hour
    setInterval(() => this.cleanup(), 60 * 60 * 1000);
  }
  
  /**
   * Generate cache key from user_id, branch, and year
   */
  private generateKey(userId: string, branch: string, year: number): string {
    return `${userId}_${branch}_${year}`;
  }
  
  /**
   * Set a value in cache with optional custom TTL
   */
  set<T>(userId: string, branch: string, year: number, data: T, ttlMs?: number): void {
    const key = this.generateKey(userId, branch, year);
    const now = Date.now();
    const ttl = ttlMs || this.DEFAULT_TTL_MS;
    
    this.cache.set(key, {
      data,
      timestamp: now,
      expiresAt: now + ttl,
    });
    
    logger.info('[PathCache] Set cache', {
      key,
      ttl_ms: ttl,
      expires_at: new Date(now + ttl).toISOString(),
    });
  }
  
  /**
   * Get a value from cache (returns null if expired or not found)
   */
  get<T>(userId: string, branch: string, year: number): T | null {
    const key = this.generateKey(userId, branch, year);
    const entry = this.cache.get(key);
    
    if (!entry) {
      logger.debug('[PathCache] Cache miss', { key });
      return null;
    }
    
    const now = Date.now();
    
    // Check if expired
    if (now > entry.expiresAt) {
      logger.debug('[PathCache] Cache expired', {
        key,
        expired_at: new Date(entry.expiresAt).toISOString(),
      });
      this.cache.delete(key);
      return null;
    }
    
    logger.info('[PathCache] Cache hit', {
      key,
      age_ms: now - entry.timestamp,
      expires_in_ms: entry.expiresAt - now,
    });
    
    return entry.data as T;
  }
  
  /**
   * Check if a key exists and is not expired
   */
  has(userId: string, branch: string, year: number): boolean {
    return this.get(userId, branch, year) !== null;
  }
  
  /**
   * Invalidate cache for specific user/branch/year
   */
  invalidate(userId: string, branch: string, year: number): void {
    const key = this.generateKey(userId, branch, year);
    const deleted = this.cache.delete(key);
    
    logger.info('[PathCache] Invalidated cache', { key, existed: deleted });
  }
  
  /**
   * Invalidate all cache entries for a user (across all branches/years)
   */
  invalidateUser(userId: string): void {
    let count = 0;
    
    for (const [key] of this.cache.entries()) {
      if (key.startsWith(`${userId}_`)) {
        this.cache.delete(key);
        count++;
      }
    }
    
    logger.info('[PathCache] Invalidated user cache', { user_id: userId, count });
  }
  
  /**
   * Clean up expired entries
   */
  private cleanup(): void {
    const now = Date.now();
    let removed = 0;
    
    for (const [key, entry] of this.cache.entries()) {
      if (now > entry.expiresAt) {
        this.cache.delete(key);
        removed++;
      }
    }
    
    if (removed > 0) {
      logger.info('[PathCache] Cleanup completed', {
        removed_count: removed,
        remaining_count: this.cache.size,
      });
    }
  }
  
  /**
   * Clear entire cache (use with caution!)
   */
  clear(): void {
    const size = this.cache.size;
    this.cache.clear();
    logger.warn('[PathCache] Cache cleared', { cleared_count: size });
  }
  
  /**
   * Get cache statistics
   */
  getStats(): {
    size: number;
    entries: Array<{
      key: string;
      age_ms: number;
      expires_in_ms: number;
    }>;
  } {
    const now = Date.now();
    const entries = Array.from(this.cache.entries()).map(([key, entry]) => ({
      key,
      age_ms: now - entry.timestamp,
      expires_in_ms: entry.expiresAt - now,
    }));
    
    return {
      size: this.cache.size,
      entries,
    };
  }
}

// Singleton instance
export const pathCache = new PathCache();

// Export types
export type { CacheEntry };

