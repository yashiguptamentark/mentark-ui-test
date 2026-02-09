/**
 * Enhanced AI Suggestions API Route
 * 
 * Returns year-specific AI-powered suggestions based on cognitive and academic signals.
 */

import { NextRequest, NextResponse } from "next/server";
import { generateEnhancedAISuggestions } from "@/lib/analytics/aiSuggestions/enhancedSuggestions";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { buildPage1AnalyticsDashboard } from "@/lib/analytics/page1/buildAnalyticsDashboard";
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
    const stream = searchParams.get('stream');
    const specialization = searchParams.get('specialization');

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

    // Fetch academic and cognitive indices from dashboard builder
    const dashboardPayload = await buildPage1AnalyticsDashboard(userId, academicYear as 1 | 2 | 3 | 4);
    
    // Extract indices from dashboard payload
    const academicIndices: Record<string, number> = {};
    dashboardPayload.academicReadiness.skills.forEach(skill => {
      academicIndices[skill.name] = skill.score;
    });

    const cognitiveIndices: Record<string, number> = {};
    dashboardPayload.cognitiveOverview.indices.forEach(index => {
      cognitiveIndices[index.name] = index.score;
    });

    // Also try to get psychological indices if available
    if (dashboardPayload.psychological_indices) {
      // Map psychological indices to cognitive indices format if needed
      Object.entries(dashboardPayload.psychological_indices).forEach(([key, value]) => {
        // Map simplified keys to full index names
        const indexNameMap: Record<string, string> = {
          'problem_solving': 'cognitive_structuring_index',
          'stress_resilience': 'stress_resilience_index',
          'learning_adaptability': 'learning_adaptability_index',
          'decision_confidence': 'decision_confidence_index',
          'exploratory_thinking': 'exploratory_thinking_index',
          'analytical_thinking': 'analytical_thinking_index',
          'creative_problem_solving': 'creative_problem_solving_index',
        };
        
        const fullKey = indexNameMap[key] || key;
        if (!cognitiveIndices[fullKey]) {
          cognitiveIndices[fullKey] = value as number;
        }
      });
    }

    // Cache key includes endpoint, userId, academicYear, stream, specialization (1 hour TTL)
    const cacheKey = generateCacheKey('analytics:enhanced-suggestions', userId, academicYear, stream || '', specialization || '');
    
    const result = await warmCache(
      cacheKey,
      async () => {
        // Generate enhanced AI suggestions
        const suggestions = await generateEnhancedAISuggestions({
          academicIndices,
          cognitiveIndices,
          year: academicYear as 1 | 2 | 3 | 4,
          stream: stream || null,
          specialization: specialization || null,
        });

        return {
          success: true,
          data: suggestions,
          metadata: {
            executionTimeMs: Date.now() - startTime,
            year: academicYear,
            userId,
            stream: stream || null,
            specialization: specialization || null,
          },
        };
      },
      3600 // 1 hour TTL
    );

    return NextResponse.json(result);

  } catch (error) {
    logger.error("[analytics/enhanced-suggestions] Error generating suggestions", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate enhanced suggestions",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}




