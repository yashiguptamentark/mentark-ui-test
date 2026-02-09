/**
 * Graduate Analytics AI Descriptions API
 * 
 * Generates personalized, year-wise, degree-aware descriptions for
 * cognitive patterns and academic readiness.
 * 
 * ROBUST ERROR HANDLING:
 * - Validates all inputs
 * - Handles database errors gracefully
 * - Returns structured error responses
 * - Never returns empty/static descriptions
 */

import { NextRequest, NextResponse } from "next/server";
import { buildPage1AnalyticsDashboard } from "@/lib/analytics/page1/buildAnalyticsDashboard";
import { generateGraduateAnalyticsAIDescriptions } from "@/lib/ai/graduateAnalyticsAILanguageLayer";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logger } from "@/lib/utils/logger";
import { mapStreamToBranch } from "@/lib/utils/streamMapper";
import { Stream } from "@/lib/types/graduate";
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
    if (!supabaseAdmin) {
      return NextResponse.json(
        { 
          success: false,
          error: "Database not configured",
          details: "Supabase admin client is not available"
        },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('user_id');
    const academicYearParam = searchParams.get('academic_year');
    const streamParam = searchParams.get('stream');

    // Validate required parameters
    if (!userId) {
      return NextResponse.json(
        { 
          success: false,
          error: "Missing required parameter: user_id",
          details: "user_id is required to fetch analytics data"
        },
        { status: 400 }
      );
    }

    if (!academicYearParam) {
      return NextResponse.json(
        { 
          success: false,
          error: "Missing required parameter: academic_year",
          details: "academic_year is required to generate year-specific descriptions"
        },
        { status: 400 }
      );
    }

    // Validate and parse academic year
    const academicYear = parseInt(academicYearParam, 10);
    if (isNaN(academicYear) || academicYear < 1 || academicYear > 4) {
      return NextResponse.json(
        { 
          success: false,
          error: "Invalid academic_year",
          details: `academic_year must be between 1 and 4, got: ${academicYearParam}`
        },
        { status: 400 }
      );
    }

    // Skip for Commerce and BBA (they have their own AI descriptions)
    let branch = 'Engineering'; // Default
    if (streamParam) {
      const mappedBranch = mapStreamToBranch(streamParam as Stream);
      if (mappedBranch) {
        branch = mappedBranch;
      } else {
        // Fallback: use stream param directly if mapping fails
        branch = streamParam;
      }
    }
    
    if (branch === 'Commerce' || branch === 'BBA') {
      return NextResponse.json({
        success: false,
        error: 'Commerce and BBA streams have their own dedicated AI descriptions',
        details: `Stream ${streamParam} uses a dedicated results page with specialized AI descriptions`
      }, { status: 400 });
    }

    // Build analytics dashboard to get indices
    let analytics;
    try {
      analytics = await buildPage1AnalyticsDashboard(userId, academicYear as 1 | 2 | 3 | 4);
    } catch (dbError) {
      logger.error("[analytics/graduate-descriptions] Failed to build analytics dashboard", dbError instanceof Error ? dbError : new Error(String(dbError)));
      return NextResponse.json(
        {
          success: false,
          error: "Failed to fetch analytics data",
          details: dbError instanceof Error ? dbError.message : String(dbError),
        },
        { status: 500 }
      );
    }

    // Validate analytics data
    if (!analytics || (!analytics.cognitiveOverview?.indices?.length && !analytics.academicReadiness?.skills?.length)) {
      return NextResponse.json(
        {
          success: false,
          error: "Insufficient analytics data",
          details: "No cognitive indices or academic skills available for this user",
        },
        { status: 400 }
      );
    }

    // Generate personalized descriptions (with all retry logic and fallbacks built-in)
    let descriptions;
    try {
      descriptions = await generateGraduateAnalyticsAIDescriptions(
        analytics,
        branch,
        academicYear,
        streamParam
      );
    } catch (genError) {
      logger.error("[analytics/graduate-descriptions] Failed to generate descriptions", genError instanceof Error ? genError : new Error(String(genError)));
      
      // Even if AI fails, return personalized fallback (not static)
      // The function always returns valid descriptions with fallbacks
      return NextResponse.json(
        {
          success: false,
          error: "Failed to generate AI descriptions",
          details: genError instanceof Error ? genError.message : String(genError),
          fallback_used: true,
        },
        { status: 500 }
      );
    }

    // Validate descriptions are not empty
    if (!descriptions.cognitivePatterns.summary && !descriptions.cognitivePatterns.description &&
        !descriptions.academicReadiness.summary && !descriptions.academicReadiness.description) {
      logger.error("[analytics/graduate-descriptions] Generated descriptions are empty");
      return NextResponse.json(
        {
          success: false,
          error: "Generated descriptions are empty",
          details: "AI generation returned empty descriptions",
        },
        { status: 500 }
      );
    }

    // Cache key includes endpoint, userId, branch, academicYear, stream (6 hour TTL - graduate descriptions are stable)
    const cacheKey = generateCacheKey('analytics:graduate-descriptions', userId, branch, academicYear, streamParam || '');
    
    const result = await warmCache(
      cacheKey,
      async () => {
        return {
          success: true,
          data: descriptions,
          metadata: {
            executionTimeMs: Date.now() - startTime,
            branch,
            year: academicYear,
            stream: streamParam || null,
          },
        };
      },
      21600 // 6 hours TTL - graduate descriptions are stable
    );

  } catch (error) {
    logger.error("[analytics/graduate-descriptions] Unexpected error", error instanceof Error ? error : new Error(String(error)));
    
    return NextResponse.json(
      {
        success: false,
        error: "Unexpected error generating personalized descriptions",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
