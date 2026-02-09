/**
 * Page-1 Analytics Dashboard API Route
 * 
 * Returns deterministic analytics payload for UI rendering.
 * NO AI calls, NO mutations, pure read-only data transformation.
 */

import { NextRequest, NextResponse } from "next/server";
import { buildPage1AnalyticsDashboard } from "@/lib/analytics/page1/buildAnalyticsDashboard";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logger } from "@/lib/utils/logger";
import { generateCacheKey, warmCache } from "@/lib/redis/cacheUtils";

export async function GET(req: NextRequest) {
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

    // Generate cache key
    const cacheKey = generateCacheKey('analytics:page1', userId, academicYear);

    // Use cache-aside pattern with 6-hour TTL
    const result = await warmCache(
      cacheKey,
      async () => {
        // Build analytics dashboard
        const payload = await buildPage1AnalyticsDashboard(userId, academicYear as 1 | 2 | 3 | 4);

        return {
          success: true,
          data: payload,
          metadata: {
            executionTimeMs: Date.now() - startTime,
          },
        };
      },
      21600 // Cache for 6 hours
    );

    // Return success response
    return NextResponse.json(result);

  } catch (error) {
    logger.error("[analytics/page1] Error building dashboard", error as Error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to build analytics dashboard",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}





