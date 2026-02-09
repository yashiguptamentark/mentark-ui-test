/**
 * API Route: Get user context by user_id
 * GET /api/context/get?user_id=xxx
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { generateCacheKey, warmCache } from '@/lib/redis/cacheUtils';

export async function GET(req: NextRequest) {
  // Rate limiting: 30 requests per minute
  const rateLimitConfig = RATE_LIMITS['context'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'context',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }
  if (!supabaseAdmin) {
    return NextResponse.json(
      { error: "Database connection not available" },
      { status: 500 }
    );
  }

  try {
    const searchParams = req.nextUrl.searchParams;
    const userId = searchParams.get("user_id");

    if (!userId) {
      return NextResponse.json(
        { error: "user_id is required" },
        { status: 400 }
      );
    }

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(userId)) {
      return NextResponse.json(
        { error: "Invalid user_id format (must be UUID)" },
        { status: 400 }
      );
    }

    // Cache key includes endpoint and userId (10 min TTL)
    const cacheKey = generateCacheKey('context:get', userId);
    
    const result = await warmCache(
      cacheKey,
      async () => {
        if (!supabaseAdmin) {
          throw new Error('Database not configured');
        }
        // Fetch most recent context for user
        // Try Graduate level first (for graduate analytics), then fallback to any
        let { data: contexts, error: contextError } = await supabaseAdmin
          .from("real_time_context")
          .select("stream, year, class, academic_level, specialization")
          .eq("user_id", userId)
          .eq("academic_level", "Graduate")
          .order("created_at", { ascending: false })
          .limit(1);

        // If no Graduate context found, try any context
        if (!contexts || contexts.length === 0) {
          const { data: anyContexts, error: anyError } = await supabaseAdmin
            .from("real_time_context")
            .select("stream, year, class, academic_level, specialization")
            .eq("user_id", userId)
            .order("created_at", { ascending: false })
            .limit(1);
          
          contexts = anyContexts;
          contextError = anyError;
        }

        if (contextError) {
          throw contextError;
        }

        const context = contexts && contexts.length > 0 ? contexts[0] : null;

        // Extract branch (stream) and year
        // For 11_12 level, use class as year; for Graduate, use year
        const branch = context?.stream || null;
        let year: number | null = null;
        
        if (context?.academic_level === "11_12") {
          year = context?.class || null;
        } else if (context?.academic_level === "Graduate") {
          year = context?.year || null;
        } else {
          // Fallback: try year first, then class
          year = context?.year || context?.class || null;
        }
        
        logger.info(`[context/get] Found context`, { academic_level: context?.academic_level, year, branch });

        return {
          stream: branch,
          year: year,
          academic_level: context?.academic_level || null,
        };
      },
      600 // 10 minutes TTL
    );

    return NextResponse.json(result);
  } catch (error) {
    logger.error("[context/get] Error", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to get context" },
      { status: 500 }
    );
  }
}

