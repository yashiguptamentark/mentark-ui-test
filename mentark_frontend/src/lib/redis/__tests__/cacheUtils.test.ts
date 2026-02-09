/**
 * Cache Utils Tests
 */

import { generateCacheKey, generateCacheKeyWithHash, invalidateUserCache, warmCache } from '../cacheUtils';

describe('Cache Utils', () => {
  test('should generate cache key', () => {
    const key = generateCacheKey('prefix', 'param1', 'param2', 123);
    expect(key).toBe('prefix:param1:param2:123');
  });

  test('should generate cache key with hash', () => {
    const key = generateCacheKeyWithHash('prefix', 'long', 'parameter', 'string');
    expect(key).toMatch(/^prefix:[a-f0-9]{8}$/);
  });

  test('should filter null/undefined params', () => {
    const key = generateCacheKey('prefix', 'param1', null, undefined, 'param2');
    expect(key).toBe('prefix:param1:param2');
  });

  test('should use warmCache helper', async () => {
    let callCount = 0;
    const fetcher = async () => {
      callCount++;
      return { data: 'test' };
    };

    // First call should call fetcher
    const result1 = await warmCache('test:warm:cache', fetcher, 60);
    expect(result1).toEqual({ data: 'test' });
    expect(callCount).toBe(1);

    // Second call should use cache
    const result2 = await warmCache('test:warm:cache', fetcher, 60);
    expect(result2).toEqual({ data: 'test' });
    expect(callCount).toBe(1); // Should not increment
  });
});
