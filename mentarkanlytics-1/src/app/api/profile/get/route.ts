/**
 * API Route: Get user profile by user_id
 * GET /api/profile/get?user_id=xxx
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { generateCacheKey, warmCache } from '@/lib/redis/cacheUtils';

export async function GET(req: NextRequest) {
  // Rate limiting: 30 requests per minute
  const rateLimitConfig = RATE_LIMITS['profile'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'profile',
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

    // Cache key includes endpoint and userId (5 min TTL - user data changes infrequently)
    const cacheKey = generateCacheKey('profile:get', userId);
    
    const result = await warmCache(
      cacheKey,
      async () => {
        if (!supabaseAdmin) {
          throw new Error('Database not configured');
        }
        // Fetch user profile
        const { data: profile, error: profileError } = await supabaseAdmin
          .from("user_profiles")
          .select("full_name")
          .eq("user_id", userId)
          .single();

        if (profileError) {
          if (profileError.code === "PGRST116") {
            // Not found
            return {
              full_name: null,
            };
          }
          throw profileError;
        }

        return {
          full_name: profile?.full_name || null,
        };
      },
      300 // 5 minutes TTL
    );

    return NextResponse.json(result);
  } catch (error) {
    logger.error("[profile/get] Error", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to get profile" },
      { status: 500 }
    );
  }
}

