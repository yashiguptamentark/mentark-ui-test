/**
 * Redis Client Tests
 */

import { getRedisClient, checkRedisHealth, closeRedisClient, getConnectionState } from '../client';

describe('Redis Client', () => {
  afterAll(async () => {
    await closeRedisClient();
  });

  test('should connect to Redis', async () => {
    const client = await getRedisClient();
    expect(client).toBeDefined();
    expect(client.isOpen).toBe(true);
  });

  test('should check Redis health', async () => {
    const health = await checkRedisHealth();
    expect(health).toHaveProperty('healthy');
    expect(health).toHaveProperty('state');
  });

  test('should get connection state', () => {
    const state = getConnectionState();
    expect(['disconnected', 'connecting', 'connected', 'error']).toContain(state);
  });

  test('should handle Redis operations', async () => {
    const client = await getRedisClient();
    await client.set('test:key', 'test:value');
    const value = await client.get('test:key');
    expect(value).toBe('test:value');
    await client.del('test:key');
  });
});
