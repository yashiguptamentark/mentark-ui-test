/**
 * AI Suggestions API Route
 * 
 * Generates personalized suggestions based on academic/cognitive indices and year context
 */

import { NextRequest, NextResponse } from "next/server";
import { generateAISuggestions } from "@/lib/analytics/aiSuggestions";
import { buildPage1AnalyticsDashboard } from "@/lib/analytics/page1/buildAnalyticsDashboard";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logger } from "@/lib/utils/logger";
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
        { error: "Database not configured" },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('user_id');
    const academicYearParam = searchParams.get('academic_year');

    // Validate required parameters
    if (!userId) {
      return NextResponse.json(
        { error: "Missing required parameter: user_id" },
        { status: 400 }
      );
    }

    if (!academicYearParam) {
      return NextResponse.json(
        { error: "Missing required parameter: academic_year" },
        { status: 400 }
      );
    }

    // Validate user_id format (UUID)
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(userId)) {
      return NextResponse.json(
        { error: "Invalid user_id format (must be UUID)" },
        { status: 400 }
      );
    }

    // Validate and parse academic year
    const academicYear = parseInt(academicYearParam, 10);
    if (isNaN(academicYear) || academicYear < 1 || academicYear > 4) {
      return NextResponse.json(
        { error: "Invalid academic_year (must be 1, 2, 3, or 4)" },
        { status: 400 }
      );
    }

    // Get graduate context from database or session
    // For now, we'll get it from the analytics payload
    const analyticsPayload = await buildPage1AnalyticsDashboard(userId, academicYear as 1 | 2 | 3 | 4);
    
    // Get stream and specialization from graduate context (stored in session or database)
    // For now, we'll try to get it from a separate query or pass it as parameter
    const streamParam = searchParams.get('stream');
    const specializationParam = searchParams.get('specialization');

    // Build academic and cognitive indices maps
    const academicIndices: Record<string, number> = {};
    analyticsPayload.academicReadiness.skills.forEach(skill => {
      academicIndices[skill.name] = skill.score;
    });

    const cognitiveIndices: Record<string, number> = {};
    analyticsPayload.cognitiveOverview.indices.forEach(index => {
      cognitiveIndices[index.name] = index.score;
    });

    // Cache key includes endpoint, userId, academicYear, stream, specialization (1 hour TTL - suggestions are more dynamic)
    const cacheKey = generateCacheKey('analytics:suggestions', userId, academicYear, streamParam || '', specializationParam || '');
    
    const result = await warmCache(
      cacheKey,
      async () => {
        // Generate AI suggestions
        const suggestions = await generateAISuggestions({
          academicIndices,
          cognitiveIndices,
          year: academicYear as 1 | 2 | 3 | 4,
          stream: streamParam,
          specialization: specializationParam,
          yearEmphasis: analyticsPayload.yearContext.emphasis,
          focusAreas: analyticsPayload.yearContext.focusAreas || []
        });

        return {
          success: true,
          data: suggestions,
          metadata: {
            executionTimeMs: Date.now() - startTime,
            userId,
            academicYear,
            stream: streamParam,
            specialization: specializationParam
          },
        };
      },
      3600 // 1 hour TTL
    );

    return NextResponse.json(result);
  } catch (error) {
    logger.error("[analytics/suggestions] Error generating suggestions", error as Error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate AI suggestions",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

