/**
 * Redis Health Check Endpoint
 * 
 * Returns Redis connection health and basic metrics
 */

import { NextRequest, NextResponse } from 'next/server';
import { getRedisMetrics } from '@/lib/redis/monitoring';
import { logger } from '@/lib/utils/logger';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const metrics = await getRedisMetrics();

    const statusCode = metrics.health.healthy ? 200 : 503;

    return NextResponse.json(
      {
        status: metrics.health.healthy ? 'healthy' : 'unhealthy',
        redis: {
          healthy: metrics.health.healthy,
          state: metrics.health.state,
          latency: metrics.health.latency,
          error: metrics.health.error,
        },
        cache: {
          totalKeys: metrics.cache.totalKeys,
          memoryUsage: metrics.cache.memoryUsage,
          hitRate: metrics.cache.hitRate,
        },
        rateLimits: {
          totalKeys: metrics.rateLimits.totalRateLimitKeys,
          activeLimits: metrics.rateLimits.activeRateLimits,
        },
        locks: {
          activeLocks: metrics.locks.activeLocks,
          lockPatterns: metrics.locks.lockPatterns,
        },
        circuitBreakers: metrics.circuitBreakers.breakers,
        timestamp: new Date().toISOString(),
      },
      { status: statusCode }
    );
  } catch (error) {
    logger.error('[Health] Redis health check error', error);
    return NextResponse.json(
      {
        status: 'error',
        error: error instanceof Error ? error.message : String(error),
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
