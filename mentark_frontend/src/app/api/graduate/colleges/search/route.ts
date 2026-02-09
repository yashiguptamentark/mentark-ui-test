/**
 * API Route: College Search Autocomplete
 * GET /api/graduate/colleges/search
 * 
 * Provides Google-like college name autocomplete for graduate students.
 * Returns ranked, fuzzy-matched suggestions from external dataset.
 */

import { NextRequest, NextResponse } from "next/server";
import { searchColleges } from "@/services/collegeLookupService";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { generateCacheKey, warmCache } from '@/lib/redis/cacheUtils';

export async function GET(req: NextRequest) {
  // Rate limiting: 30 requests per minute (autocomplete can be called frequently)
  const rateLimitConfig = RATE_LIMITS['graduate'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'graduate',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }
  try {
    const searchParams = req.nextUrl.searchParams;
    const query = searchParams.get("query");
    const limitParam = searchParams.get("limit");

    // Validate query
    if (!query || query.trim().length === 0) {
      return NextResponse.json(
        { results: [] },
        { status: 200 }
      );
    }

    // Parse limit (default 10, max 50)
    const limit = limitParam
      ? Math.min(Math.max(parseInt(limitParam, 10) || 10, 1), 50)
      : 10;

    // Cache key includes endpoint, query, and limit (1 hour TTL - college data changes infrequently)
    const cacheKey = generateCacheKey('graduate:colleges:search', query.trim().toLowerCase(), limit);
    
    const result = await warmCache(
      cacheKey,
      async () => {
        // Search colleges using the lookup service
        const results = await searchColleges(query.trim(), limit);
        return { results };
      },
      3600 // 1 hour TTL
    );

    // Return stateless response
    return NextResponse.json(result);
  } catch (error) {
    logger.error("[colleges/search] Error", error);
    return NextResponse.json(
      {
        error: "Failed to search colleges",
        results: [], // Never block user - return empty results on error
      },
      { status: 500 }
    );
  }
}

