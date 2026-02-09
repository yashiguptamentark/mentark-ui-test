/**
 * API Route: Create or get real-time context
 * POST /api/context/create
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import type { RealTimeContext } from "@/lib/profile/context-inference";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

export async function POST(req: NextRequest) {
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
    const body = await req.json();
    const { user_id, context } = body as { user_id: string; context: RealTimeContext };

    if (!user_id || !context) {
      return NextResponse.json(
        { error: "user_id and context are required" },
        { status: 400 }
      );
    }

    // Validate academic_level
    if (!["11_12", "Graduate"].includes(context.academic_level)) {
      return NextResponse.json(
        { error: "Invalid academic_level" },
        { status: 400 }
      );
    }

    // Validate class if present
    if (context.class && ![11, 12].includes(context.class)) {
      return NextResponse.json(
        { error: "Invalid class (must be 11 or 12)" },
        { status: 400 }
      );
    }

    // Validate year if present
    if (context.year && (context.year < 1 || context.year > 4)) {
      return NextResponse.json(
        { error: "Invalid year (must be 1-4)" },
        { status: 400 }
      );
    }

    // Insert context
    const { data: contextRecord, error: contextError } = await supabaseAdmin
      .from("real_time_context")
      .insert({
        user_id,
        exam_type: context.exam_type || null,
        academic_level: context.academic_level,
        class: context.class || null,
        stream: context.stream || null,
        degree_type: context.degree_type || null,
        specialization: context.specialization || null,
        year: context.year || null,
        source_trigger: context.source_trigger,
        context_metadata: context.context_metadata || null,
      })
      .select("id")
      .single();

    if (contextError) throw contextError;

    return NextResponse.json({
      success: true,
      context_id: contextRecord.id,
    });
  } catch (error) {
    logger.error("[context/create] Error", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create context" },
      { status: 500 }
    );
  }
}

