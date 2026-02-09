import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { v4 as uuidv4 } from "uuid";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

/**
 * API Route: Save Possibility Layer Results
 * 
 * Body shape expected from the client:
 * {
 *   examType: "jee" | "neet",
 *   attemptType: "first_time" | "repeater",
 *   responses: Record<string, string | string[]>,  // Raw responses (can be array for multi-select)
 *   output: {
 *     version: string,
 *     attemptType: string,
 *     domainScores: Record<string, any>,
 *     categories: any[],
 *     recommendedCategoryIds: string[],
 *     builtCards: any[],
 *     selectedSimulations?: any[],
 *     dropProfile?: any,
 *     metadata: {
 *       generated_at: string,
 *       confidence_score: number
 *     }
 *   },
 *   anonymousId?: string
 * }
 */

export async function POST(req: NextRequest) {
  // Rate limiting: 10 requests per minute
  const rateLimitConfig = RATE_LIMITS['possibility'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'possibility',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  logger.info("[possibility/complete] Request received");
  
  if (!supabaseAdmin) {
    logger.error("[possibility/complete] Supabase not configured - check SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY");
    return NextResponse.json(
      { error: "Supabase not configured on server" },
      { status: 500 }
    );
  }

  logger.info("[possibility/complete] Supabase client: OK");

  try {
    const body = await req.json();
    const {
      examType,
      attemptType,
      responses,
      output,
      anonymousId,
    } = body;

    logger.info("[possibility/complete] Exam type", { examType });
    logger.info("[possibility/complete] Attempt type", { attemptType });
    logger.info("[possibility/complete] Responses count", { count: Object.keys(responses || {}).length });
    logger.info("[possibility/complete] Has output", { hasOutput: !!output });

    if (!examType || !attemptType || !responses || !output) {
      return NextResponse.json(
        { error: "Missing required fields: examType, attemptType, responses, and output are required" },
        { status: 400 }
      );
    }

    // Validate exam type and attempt type
    if (!['jee', 'neet'].includes(examType)) {
      return NextResponse.json(
        { error: "Invalid examType. Must be 'jee' or 'neet'" },
        { status: 400 }
      );
    }

    if (!['first_time', 'repeater'].includes(attemptType)) {
      return NextResponse.json(
        { error: "Invalid attemptType. Must be 'first_time' or 'repeater'" },
        { status: 400 }
      );
    }

    // 1) Upsert user (by anonymous_id)
    const anonId = anonymousId || uuidv4();
    let userId: string | null = null;

    const { data: existingUser, error: userSelectError } = await supabaseAdmin
      .from("users")
      .select("id")
      .eq("anonymous_id", anonId)
      .single();

    if (userSelectError && userSelectError.code !== "PGRST116") {
      // PGRST116 = no rows
      throw userSelectError;
    }

    if (existingUser?.id) {
      userId = existingUser.id;
    } else {
      const { data: insertedUser, error: userInsertError } = await supabaseAdmin
        .from("users")
        .insert({ anonymous_id: anonId })
        .select("id")
        .single();

      if (userInsertError || !insertedUser) {
        throw userInsertError || new Error("Failed to insert user");
      }
      userId = insertedUser.id;
    }

    if (!userId) throw new Error("User not created");

    // 2) Create possibility session
    const { data: session, error: sessionError } = await supabaseAdmin
      .from("possibility_sessions")
      .insert({
        user_id: userId,
        exam_type: examType,
        attempt_type: attemptType,
        status: "completed",
        completed_at: new Date().toISOString(),
      })
      .select("id")
      .single();

    if (sessionError || !session) {
      throw sessionError || new Error("Failed to create possibility session");
    }

    const sessionId = session.id;

    // 3) Insert raw responses
    if (responses && Object.keys(responses).length > 0) {
      const responseRows = Object.entries(responses).map(([questionKey, selectedValue]) => {
        const isMultiSelect = Array.isArray(selectedValue);
        return {
          session_id: sessionId,
          exam_type: examType,
          question_key: questionKey,
          selected_value: isMultiSelect ? JSON.stringify(selectedValue) : String(selectedValue),
          is_multi_select: isMultiSelect,
        };
      });

      logger.info("[possibility/complete] Inserting raw responses", { count: responseRows.length });
      
      const { error: responsesError } = await supabaseAdmin
        .from("possibility_responses_raw")
        .insert(responseRows);

      if (responsesError) {
        logger.error("[possibility/complete] possibility_responses_raw insert failed", responsesError);
        // Don't fail the request, but log the error
      } else {
        logger.info("[possibility/complete] Raw responses inserted successfully");
      }
    }

    // 4) Insert possibility results
    if (output) {
      const { error: resultsError } = await supabaseAdmin
        .from("possibility_results")
        .insert({
          session_id: sessionId,
          exam_type: examType,
          attempt_type: attemptType,
          domain_scores: output.domainScores || {},
          categories: output.categories || [],
          recommended_category_ids: output.recommendedCategoryIds || [],
          built_cards: output.builtCards || [],
          selected_simulations: output.selectedSimulations || null,
          drop_profile: output.dropProfile || null,
          confidence_score: output.metadata?.confidence_score || 0.7,
          calculation_version: "1.0",
          calculation_details: {
            version: output.version || "unknown",
            generated_at: output.metadata?.generated_at || new Date().toISOString(),
          },
        });

      if (resultsError) {
        logger.error("[possibility/complete] possibility_results insert failed", resultsError);
        throw resultsError;
      } else {
        logger.info("[possibility/complete] Possibility results inserted successfully");
      }
    }

    logger.info("[possibility/complete] Successfully persisted possibility results", { sessionId, userId, anonymousId: anonId });
    return NextResponse.json({ 
      sessionId, 
      userId, 
      anonymousId: anonId,
      success: true 
    });
  } catch (error) {
    logger.error("[possibility/complete] FATAL ERROR", error);
    if (error instanceof Error) {
      logger.error("[possibility/complete] Error details", error, { 
        message: error.message,
        stack: error.stack 
      });
    }
    return NextResponse.json(
      { error: "Failed to persist possibility results", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}




