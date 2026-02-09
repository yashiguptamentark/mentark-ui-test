import { getRedisClient } from './client';
import { logger } from '../utils/logger';
import { withCircuitBreaker } from './circuitBreaker';

export async function getCached<T>(key: string): Promise<T | null> {
  return withCircuitBreaker(
    'redis-cache',
    async () => {
      const client = await getRedisClient();
      if (!client) return null;
      const data = await client.get(`cache:${key}`);
      return data ? JSON.parse(data) : null;
    },
    () => null, // Fallback: return null on circuit open
    { failureThreshold: 5, timeout: 60000 }
  );
}

export async function setCached(key: string, value: any, ttl: number = 3600) {
  await withCircuitBreaker(
    'redis-cache',
    async () => {
      const client = await getRedisClient();
      if (!client) return;
      await client.setEx(`cache:${key}`, ttl, JSON.stringify(value));
    },
    () => {}, // Fallback: no-op on circuit open
    { failureThreshold: 5, timeout: 60000 }
  );
}

export async function invalidateCache(pattern: string) {
  try {
    const client = await getRedisClient();
    const keys = await client.keys(`cache:${pattern}*`);
    if (keys.length > 0) {
      await client.del(keys);
    }
  } catch (error) {
    logger.error('Redis cache invalidation error', error);
  }
}

export async function deleteCache(key: string) {
  try {
    const client = await getRedisClient();
    await client.del(`cache:${key}`);
  } catch (error) {
    logger.error('Redis cache delete error', error);
  }
}
