/**
 * Redis Cache Tests
 */

import { getCached, setCached, deleteCache, invalidateCache } from '../cache';

describe('Redis Cache', () => {
  const testKey = 'test:cache:key';
  const testValue = { test: 'data', number: 123 };

  afterEach(async () => {
    await deleteCache(testKey);
  });

  test('should set and get cached data', async () => {
    await setCached(testKey, testValue, 60);
    const cached = await getCached<typeof testValue>(testKey);
    expect(cached).toEqual(testValue);
  });

  test('should return null for non-existent key', async () => {
    const cached = await getCached('non:existent:key');
    expect(cached).toBeNull();
  });

  test('should delete cached data', async () => {
    await setCached(testKey, testValue, 60);
    await deleteCache(testKey);
    const cached = await getCached(testKey);
    expect(cached).toBeNull();
  });

  test('should invalidate cache by pattern', async () => {
    await setCached('test:pattern:1', testValue, 60);
    await setCached('test:pattern:2', testValue, 60);
    await invalidateCache('test:pattern');
    const cached1 = await getCached('test:pattern:1');
    const cached2 = await getCached('test:pattern:2');
    expect(cached1).toBeNull();
    expect(cached2).toBeNull();
  });
});
