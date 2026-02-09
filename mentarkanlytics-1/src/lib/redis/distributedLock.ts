/**
 * Distributed Locking Utility
 * 
 * Provides distributed locking using Redis to prevent race conditions
 * and duplicate operations across multiple server instances.
 */

import { getRedisClient } from './client';
import { logger } from '../utils/logger';
import { randomBytes } from 'crypto';
import { withCircuitBreaker } from './circuitBreaker';

export interface LockOptions {
  ttl?: number; // Time to live in seconds (default: 30)
  retryDelay?: number; // Delay between retries in ms (default: 100)
  maxRetries?: number; // Maximum retry attempts (default: 10)
}

/**
 * Acquire a distributed lock
 * @param key - Lock key
 * @param options - Lock options
 * @returns Lock token if acquired, null if failed
 */
export async function acquireLock(
  key: string,
  options: LockOptions = {}
): Promise<string | null> {
  const {
    ttl = 30,
    retryDelay = 100,
    maxRetries = 10,
  } = options;

  const lockToken = randomBytes(16).toString('hex');
  const lockKey = `lock:${key}`;

  return withCircuitBreaker(
    'redis-lock',
    async () => {
      const client = await getRedisClient();
      if (!client) {
        logger.warn('[DistributedLock] Redis not available, lock acquisition failed', { key });
        return null;
      }

      for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
          // Try to acquire lock using SET NX (only if not exists) with expiration
          // Use SET with NX and EX options atomically
          const result = await client.set(lockKey, lockToken, {
            NX: true,
            EX: ttl,
          });
          
          if (result === 'OK') {
            logger.debug('[DistributedLock] Lock acquired', { key, lockToken, attempt: attempt + 1 });
            return lockToken;
          }

          // Lock is held by another process, wait and retry
          if (attempt < maxRetries - 1) {
            await new Promise(resolve => setTimeout(resolve, retryDelay));
          }
        } catch (error) {
          logger.error('[DistributedLock] Error acquiring lock', error as Error, { key, attempt: attempt + 1 });
          // Fail-open: if Redis is down, allow operation to proceed
          if (attempt === maxRetries - 1) {
            return null;
          }
          await new Promise(resolve => setTimeout(resolve, retryDelay));
        }
      }
      return null;
    },
    () => null, // Fallback: return null on circuit open (fail-open)
    { failureThreshold: 5, timeout: 60000 }
  );

  logger.warn('[DistributedLock] Failed to acquire lock after retries', { key, maxRetries });
  return null;
}

/**
 * Release a distributed lock
 * @param key - Lock key
 * @param token - Lock token (must match to release)
 * @returns true if released, false otherwise
 */
export async function releaseLock(key: string, token: string): Promise<boolean> {
  const lockKey = `lock:${key}`;

  return withCircuitBreaker(
    'redis-lock',
    async () => {
      const client = await getRedisClient();
      if (!client) {
        logger.warn('[DistributedLock] Redis not available, lock release skipped', { key });
        return false;
      }

      // Use Lua script to atomically check and delete lock
      // This ensures we only delete the lock if we own it
      const luaScript = `
        if redis.call("get", KEYS[1]) == ARGV[1] then
          return redis.call("del", KEYS[1])
        else
          return 0
        end
      `;

      const result = await (client as any).eval(luaScript, {
        keys: [lockKey],
        arguments: [token],
      }) as number;

      const released = result === 1;
      if (released) {
        logger.debug('[DistributedLock] Lock released', { key, lockToken: token });
      } else {
        logger.warn('[DistributedLock] Lock release failed - token mismatch or lock expired', { key });
      }

      return released;
    },
    () => false, // Fallback: return false on circuit open
    { failureThreshold: 5, timeout: 60000 }
  );
}

/**
 * Execute a function with a distributed lock
 * Automatically acquires lock, executes function, and releases lock
 */
export async function withLock<T>(
  key: string,
  fn: () => Promise<T>,
  options: LockOptions = {}
): Promise<T | null> {
  const lockToken = await acquireLock(key, options);

  if (!lockToken) {
    logger.warn('[DistributedLock] Failed to acquire lock, skipping operation', { key });
    return null;
  }

  try {
    const result = await fn();
    return result;
  } finally {
    await releaseLock(key, lockToken);
  }
}

/**
 * Extend lock expiration
 * @param key - Lock key
 * @param token - Lock token
 * @param additionalSeconds - Additional seconds to add to TTL
 * @returns true if extended, false otherwise
 */
export async function extendLock(
  key: string,
  token: string,
  additionalSeconds: number
): Promise<boolean> {
  const lockKey = `lock:${key}`;

  return withCircuitBreaker(
    'redis-lock',
    async () => {
      const client = await getRedisClient();
      if (!client) {
        return false;
      }

      // Use Lua script to atomically check and extend lock
      const luaScript = `
        if redis.call("get", KEYS[1]) == ARGV[1] then
          return redis.call("expire", KEYS[1], ARGV[2])
        else
          return 0
        end
      `;

      // Use eval with proper parameters for node-redis
      const result = await (client as any).eval(luaScript, {
        keys: [lockKey],
        arguments: [token, additionalSeconds.toString()],
      }) as number;

      return result === 1;
    },
    () => false, // Fallback: return false on circuit open
    { failureThreshold: 5, timeout: 60000 }
  );
}
