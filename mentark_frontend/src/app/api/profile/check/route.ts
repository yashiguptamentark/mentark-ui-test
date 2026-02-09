/**
 * API Route: Check if user has completed profile
 * GET /api/profile/check?anonymous_id=xxx
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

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
    const anonymousId = searchParams.get("anonymous_id");

    if (!anonymousId) {
      return NextResponse.json(
        { error: "anonymous_id is required" },
        { status: 400 }
      );
    }

    // First, get user_id from anonymous_id
    const { data: user, error: userError } = await supabaseAdmin
      .from("users")
      .select("id")
      .eq("anonymous_id", anonymousId)
      .single();

    if (userError && userError.code !== "PGRST116") {
      // PGRST116 = not found
      throw userError;
    }

    if (!user) {
      // User doesn't exist, profile definitely not completed
      return NextResponse.json({
        hasProfile: false,
        userId: null,
      });
    }

    // Check if profile exists
    const { data: profile, error: profileError } = await supabaseAdmin
      .from("user_profiles")
      .select("id")
      .eq("user_id", user.id)
      .single();

    if (profileError && profileError.code !== "PGRST116") {
      throw profileError;
    }

    return NextResponse.json({
      hasProfile: !!profile,
      userId: user.id,
    });
  } catch (error) {
    logger.error("[profile/check] Error", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to check profile" },
      { status: 500 }
    );
  }
}

