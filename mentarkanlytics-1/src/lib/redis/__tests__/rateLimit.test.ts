/**
 * Redis Rate Limiting Tests
 */

import { checkRateLimit, checkSlidingWindowRateLimit, getRateLimitInfo, resetRateLimit } from '../rateLimit';

describe('Redis Rate Limiting', () => {
  const testIdentifier = 'test:rate:limit:identifier';

  afterEach(async () => {
    await resetRateLimit(testIdentifier, 'fixed-window');
    await resetRateLimit(testIdentifier, 'sliding-window');
  });

  test('should allow requests within limit', async () => {
    const result = await checkRateLimit(testIdentifier, 10, 60, 'fixed-window');
    expect(result.allowed).toBe(true);
    expect(result.remaining).toBeGreaterThan(0);
  });

  test('should enforce rate limit', async () => {
    // Make 10 requests (limit)
    for (let i = 0; i < 10; i++) {
      await checkRateLimit(testIdentifier, 10, 60, 'fixed-window');
    }
    
    // 11th request should be blocked
    const result = await checkRateLimit(testIdentifier, 10, 60, 'fixed-window');
    expect(result.allowed).toBe(false);
    expect(result.remaining).toBe(0);
  });

  test('should get rate limit info', async () => {
    await checkRateLimit(testIdentifier, 10, 60, 'fixed-window');
    const info = await getRateLimitInfo(testIdentifier, 10, 60, 'fixed-window');
    expect(info).toHaveProperty('limit');
    expect(info).toHaveProperty('remaining');
    expect(info).toHaveProperty('current');
  });

  test('should reset rate limit', async () => {
    await checkRateLimit(testIdentifier, 10, 60, 'fixed-window');
    await resetRateLimit(testIdentifier, 'fixed-window');
    const info = await getRateLimitInfo(testIdentifier, 10, 60, 'fixed-window');
    expect(info.current).toBe(0);
  });
});
