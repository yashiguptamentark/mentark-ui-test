/**
 * Comparative Analytics API Route
 * 
 * Provides peer benchmarking and comparative analytics
 */

import { NextRequest, NextResponse } from 'next/server';
import { logger } from '@/lib/utils/logger';
import { getComparativeAnalytics } from '@/lib/analytics/comparative/peerBenchmarking';
import { getConfig } from '@/lib/config/appConfig';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { generateCacheKey, warmCache } from '@/lib/redis/cacheUtils';

export async function GET(req: NextRequest) {
  // Rate limiting: 30 requests per minute
  const rateLimitConfig = RATE_LIMITS['analytics'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'analytics',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  const startTime = Date.now();
  
  try {
    // Check if feature is enabled
    const config = getConfig();
    if (!config.features.enableComparativeAnalytics) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Comparative analytics is disabled',
          data: null 
        },
        { status: 403 }
      );
    }

    // Get query parameters
    const searchParams = req.nextUrl.searchParams;
    const userId = searchParams.get('user_id');
    const academicYear = searchParams.get('academic_year');
    const branch = searchParams.get('branch');
    const stream = searchParams.get('stream');

    // Validate required parameters
    if (!userId || !academicYear) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Missing required parameters: user_id and academic_year',
          data: null 
        },
        { status: 400 }
      );
    }

    const year = parseInt(academicYear, 10);
    if (isNaN(year) || year < 1 || year > 4) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid academic_year. Must be 1, 2, 3, or 4',
          data: null 
        },
        { status: 400 }
      );
    }

    // Cache key includes endpoint, userId, year, branch, stream (2 hour TTL)
    const cacheKey = generateCacheKey('analytics:comparative', userId, year, branch || '', stream || '');
    
    const result = await warmCache(
      cacheKey,
      async () => {
        // Get comparative analytics
        const analyticsResult = await getComparativeAnalytics(
          userId,
          year,
          branch || undefined,
          stream || undefined
        );

        if (!analyticsResult.success) {
          throw new Error(analyticsResult.error || 'Failed to generate comparative analytics');
        }

        return {
          success: true,
          data: analyticsResult.data,
          metadata: {
            generatedAt: new Date().toISOString(),
            userId,
            academicYear: year,
            branch: branch || null,
            stream: stream || null,
            executionTimeMs: Date.now() - startTime,
          },
        };
      },
      7200 // 2 hours TTL
    );
  } catch (error) {
    logger.error('[comparative-analytics] Error', error as Error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error',
        data: null 
      },
      { status: 500 }
    );
  }
}




