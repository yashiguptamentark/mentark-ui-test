import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { v4 as uuidv4 } from "uuid";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { generateCacheKeyWithHash, warmCache } from '@/lib/redis/cacheUtils';

/**
 * Body shape expected from the client:
 * {
 *   examType: "jee" | "neet",
 *   responses: Record<string, string>,
 *   aiResult: any,                  // EnhancedAnalysisResult (from multi-model-analysis)
 *   scoringResult: {
 *     scores: { ... },
 *     tagExtractions: Array<{ tag: string; count: number; sourceQuestionIds: string[] }>,
 *     calculationDetails: { ... }
 *   },
 *   rankPrediction: {
 *     estimatedScore: number;
 *     scoreRangeLow: number;
 *     scoreRangeHigh: number;
 *     predictedRankRange: string;
 *     rankRangeLow: number;
 *     rankRangeHigh: number;
 *     stabilityIndex: number;
 *     improvementPotential: number;
 *     confidenceLevel: number;
 *     riskLevel: "low" | "medium" | "high";
 *     bestCaseRank: string;
 *     worstCaseRank: string;
 *   },
 *   anonymousId?: string            // Optional client-provided anonymous id
 * }
 */

export async function POST(req: NextRequest) {
  // Rate limiting: 10 requests per minute
  const rateLimitConfig = RATE_LIMITS['diagnostics'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'diagnostics',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  logger.info("[diagnostics/complete] Request received");
  
  if (!supabaseAdmin) {
    logger.error("[diagnostics/complete] Supabase not configured - check SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY");
    return NextResponse.json(
      { error: "Supabase not configured on server" },
      { status: 500 }
    );
  }

  logger.info("[diagnostics/complete] Supabase client: OK");

  try {
    const body = await req.json();
    const {
      examType,
      attemptType,
      classLevel, // For 11th/12th students
      responses,
      finalSignals,
      rankPrediction,
      aiInsights,
      repeaterInsights, // For repeater-specific insights
      class12thInsights, // For 12th students insights (NEET and JEE)
      class11thInsights, // For 11th students insights (NEET)
      class11thJEEInsights, // For JEE 11th students insights
      rankGrowth, // For repeater rank growth scenarios
      stimulationRoadmap, // For repeater/12th/11th stimulation roadmap
      stimulationRoadmap11th, // For 11th students stimulation roadmap (NEET)
      stimulationRoadmapJEE11th, // For JEE 11th students stimulation roadmap
      timeOptimization, // For 12th students time management (NEET and JEE)
      smartStudyStrategy, // For 11th students smart study (NEET) and 12th students (JEE)
      smartStudyStrategyJEE, // For JEE 11th students smart study
      anonymousId,
    } = body;

    logger.info("[diagnostics/complete] Exam type", { examType });
    logger.info("[diagnostics/complete] Responses count", { count: Object.keys(responses || {}).length });
    logger.info("[diagnostics/complete] Has final signals", { hasSignals: !!finalSignals });
    logger.info("[diagnostics/complete] Has rank prediction", { hasPrediction: !!rankPrediction });

    if (!examType || !responses || !finalSignals || !rankPrediction) {
      return NextResponse.json(
        { error: "Missing required fields" },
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

    // 2) Create diagnostic session
    const { data: session, error: sessionError } = await supabaseAdmin
      .from("diagnostic_sessions")
      .insert({
        user_id: userId,
        exam_type: examType,
        attempt_type: attemptType || null, // Store attempt type (first_time/repeater)
        status: "completed",
        completed_at: new Date().toISOString(),
      })
      .select("id")
      .single();

    if (sessionError || !session) {
      throw sessionError || new Error("Failed to create session");
    }

    const sessionId = session.id;

    // 3) Insert tag_extractions (requires tags table to be populated)
    if (Array.isArray(finalSignals.tagExtractions) && finalSignals.tagExtractions.length > 0) {
      logger.info("[diagnostics/complete] Processing tag extractions", { count: finalSignals.tagExtractions.length });
      
      const tagRows = [];
      for (const t of finalSignals.tagExtractions) {
        // Try to find tag_id from tags table
        const { data: tagData } = await supabaseAdmin
          .from("tags")
          .select("id")
          .eq("tag", t.tag)
          .single();
        
        if (tagData?.id) {
          tagRows.push({
            session_id: sessionId,
            tag_id: tagData.id,
            tag_name: t.tag,
            count: t.count || 1,
            source_question_ids: t.sourceQuestionIds || [],
          });
        } else {
          logger.warn(`[diagnostics/complete] Tag "${t.tag}" not found in tags table - skipping tag_extraction insert`);
        }
      }
      
      if (tagRows.length > 0) {
        const { error: tagError } = await supabaseAdmin
          .from("tag_extractions")
          .insert(tagRows);
        if (tagError) {
          logger.error("[diagnostics/complete] tag_extractions insert failed", tagError);
        } else {
          logger.info("[diagnostics/complete] Inserted tag extractions", { count: tagRows.length });
        }
      } else {
        logger.warn("[diagnostics/complete] No tag_ids found - tags table may not be populated. Skipping tag_extractions insert.");
      }
    }

    // 4) Insert deterministic scores (from signal bands)
    const signalBands = finalSignals.signalBands;
    if (signalBands) {
      logger.info("[diagnostics/complete] Inserting scores", {
        academic: signalBands.academic,
        cognitive: signalBands.cognitive,
        mindset: signalBands.mindset,
        habits: signalBands.habits,
        rank: signalBands.rank,
      });
      
      const { error: scoreError } = await supabaseAdmin
        .from("diagnostic_scores")
        .insert({
          session_id: sessionId,
          academic_strength_score: signalBands.academic,
          cognitive_blueprint_score: signalBands.cognitive,
          exam_mindset_score: signalBands.mindset,
          study_habit_score: signalBands.habits,
          rank_potential_score: signalBands.rank,
          calculation_version: finalSignals.calculationDetails?.version || "2.0",
          calculation_details: finalSignals.calculationDetails || null,
        });
      if (scoreError) {
        logger.error("[diagnostics/complete] diagnostic_scores insert failed", scoreError);
      } else {
        logger.info("[diagnostics/complete] Scores inserted successfully");
      }
    }

    // 5) Insert rank predictions
    if (rankPrediction) {
      const { error: rankError } = await supabaseAdmin
        .from("rank_predictions")
        .insert({
          session_id: sessionId,
          estimated_score: rankPrediction.estimatedScore,
          score_range_low: rankPrediction.scoreRangeLow,
          score_range_high: rankPrediction.scoreRangeHigh,
          predicted_rank_range: rankPrediction.predictedRankRange,
          stability_index: rankPrediction.stabilityIndex,
          improvement_potential: rankPrediction.improvementPotential,
          confidence_level: rankPrediction.confidenceLevel,
          risk_level: rankPrediction.riskLevel,
          prediction_version: "1.0",
          prediction_details: rankPrediction,
        });
      if (rankError) {
        logger.error("rank_predictions insert failed", rankError);
      }
    }

    // 6) Insert AI insights (from signals only)
    // Handle regular aiInsights, repeater-specific, 12th-specific, and 11th-specific insights
    const insightsToStore = class11thInsights || class12thInsights || repeaterInsights || aiInsights;
    if (insightsToStore) {
      const { error: aiError } = await supabaseAdmin
        .from("ai_analysis_results")
        .insert({
          session_id: sessionId,
          analysis_data: insightsToStore,
          ai_models_used: ["openai", "gemini", "perplexity"],
          is_repeater_analysis: !!repeaterInsights, // Flag for repeater-specific analysis
          is_12th_analysis: !!class12thInsights, // Flag for 12th students analysis
          is_11th_analysis: !!class11thInsights || !!class11thJEEInsights, // Flag for 11th students analysis (NEET or JEE)
        });
      if (aiError) {
        logger.error("ai_analysis_results insert failed", aiError);
      }
    }

    // 7) Store repeater-specific data (rank growth scenarios)
    if (rankGrowth && attemptType === "repeater") {
      const { error: rankGrowthError } = await supabaseAdmin
        .from("repeater_rank_growth")
        .insert({
          session_id: sessionId,
          rank_growth_data: rankGrowth,
        });
      if (rankGrowthError) {
        logger.warn("repeater_rank_growth insert failed (table may not exist)", { error: rankGrowthError instanceof Error ? rankGrowthError.message : String(rankGrowthError) });
      }
    }

    // 8) Store repeater stimulation roadmap
    if (stimulationRoadmap && attemptType === "repeater") {
      const { error: stimError } = await supabaseAdmin
        .from("repeater_stimulation_roadmap")
        .insert({
          session_id: sessionId,
          roadmap_data: stimulationRoadmap,
        });
      if (stimError) {
        logger.warn("repeater_stimulation_roadmap insert failed (table may not exist)", { error: stimError instanceof Error ? stimError.message : String(stimError) });
      }
    }

    // 9) Store 12th students time optimization and roadmap
    if (timeOptimization && classLevel === "12th") {
      const { error: timeError } = await supabaseAdmin
        .from("12th_time_optimization")
        .insert({
          session_id: sessionId,
          optimization_data: timeOptimization,
        });
      if (timeError) {
        logger.warn("12th_time_optimization insert failed (table may not exist)", { error: timeError instanceof Error ? timeError.message : String(timeError) });
      }
    }

    if (stimulationRoadmap && classLevel === "12th") {
      const { error: stimError } = await supabaseAdmin
        .from("12th_stimulation_roadmap")
        .insert({
          session_id: sessionId,
          roadmap_data: stimulationRoadmap,
        });
      if (stimError) {
        logger.warn("12th_stimulation_roadmap insert failed (table may not exist)", { error: stimError instanceof Error ? stimError.message : String(stimError) });
      }
    }

    // 10) Store 11th students smart study strategy and roadmap (NEET)
    if (smartStudyStrategy && classLevel === "11th" && examType === "neet") {
      const { error: studyError } = await supabaseAdmin
        .from("11th_smart_study")
        .insert({
          session_id: sessionId,
          strategy_data: smartStudyStrategy,
        });
      if (studyError) {
        logger.warn("11th_smart_study insert failed (table may not exist)", { error: studyError instanceof Error ? studyError.message : String(studyError) });
      }
    }

    // Store JEE 11th smart study strategy
    if (smartStudyStrategyJEE && classLevel === "11th" && examType === "jee") {
      const { error: studyError } = await supabaseAdmin
        .from("jee_11th_smart_study")
        .insert({
          session_id: sessionId,
          strategy_data: smartStudyStrategyJEE,
        });
      if (studyError) {
        logger.warn("jee_11th_smart_study insert failed (table may not exist)", { error: studyError instanceof Error ? studyError.message : String(studyError) });
      }
    }

    if (stimulationRoadmap && classLevel === "11th" && examType === "neet") {
      const { error: stimError } = await supabaseAdmin
        .from("11th_stimulation_roadmap")
        .insert({
          session_id: sessionId,
          roadmap_data: stimulationRoadmap,
        });
      if (stimError) {
        logger.warn("11th_stimulation_roadmap insert failed (table may not exist)", { error: stimError instanceof Error ? stimError.message : String(stimError) });
      }
    }

    // Store JEE 11th stimulation roadmap
    if (stimulationRoadmapJEE11th && classLevel === "11th" && examType === "jee") {
      const { error: stimError } = await supabaseAdmin
        .from("jee_11th_stimulation_roadmap")
        .insert({
          session_id: sessionId,
          roadmap_data: stimulationRoadmapJEE11th,
        });
      if (stimError) {
        logger.warn("jee_11th_stimulation_roadmap insert failed (table may not exist)", { error: stimError instanceof Error ? stimError.message : String(stimError) });
      }
    }

    // 10) Store conflict flags
    if (finalSignals.conflictFlags) {
      const { error: conflictError } = await supabaseAdmin
        .from("conflict_flags")
        .insert({
          session_id: sessionId,
          has_conflicts: finalSignals.conflictFlags.hasConflicts,
          conflicts: finalSignals.conflictFlags.conflicts || [],
        });
      if (conflictError) {
        logger.error("[diagnostics/complete] conflict_flags insert failed", conflictError);
      } else {
        logger.info("[diagnostics/complete] Conflict flags stored", { 
          hasConflicts: finalSignals.conflictFlags.hasConflicts,
          conflictsCount: finalSignals.conflictFlags.conflicts?.length || 0
        });
      }
    }

    // 11) Always store raw responses (decoupled from questions UUIDs)
    // Build question -> tags mapping from tagExtractions (sourceQuestionIds carries the question_key)
    const questionTagsMap: Record<string, string[]> = {};
    if (Array.isArray(finalSignals.tagExtractions)) {
      for (const t of finalSignals.tagExtractions) {
        if (!t.sourceQuestionIds) continue;
        for (const qid of t.sourceQuestionIds) {
          if (!questionTagsMap[qid]) questionTagsMap[qid] = [];
          if (!questionTagsMap[qid].includes(t.tag)) {
            questionTagsMap[qid].push(t.tag);
          }
        }
      }
    }

    try {
      if (responses) {
        const rawRows = Object.entries(responses).map(
          ([questionKey, selectedValue]) => ({
            session_id: sessionId,
            exam_type: examType,
            question_key: questionKey,
            selected_value: selectedValue,
            tags: questionTagsMap[questionKey] || [],
          })
        );
        logger.info("[diagnostics/complete] Inserting raw responses", { count: rawRows.length });
        
        if (rawRows.length > 0) {
          const { error: rawError } = await supabaseAdmin.from("diagnostic_responses_raw").insert(rawRows);
          if (rawError) {
            logger.error("[diagnostics/complete] diagnostic_responses_raw insert failed", rawError);
          } else {
            logger.info("[diagnostics/complete] Raw responses inserted successfully");
          }
        }
      }
    } catch (err) {
      logger.error("[diagnostics/complete] diagnostic_responses_raw insert exception", err as Error);
    }

    // 12) Try to store normalized responses (best-effort; do not fail request)
    try {
      if (responses) {
        await supabaseAdmin.from("diagnostic_responses").insert(
          Object.entries(responses).map(([questionCodeId, selectedValue]) => ({
            session_id: sessionId,
            question_id: questionCodeId, // NOTE: schema expects UUID; if your questions table is populated, map code -> UUID.
            selected_value: selectedValue,
          }))
        );
      }
    } catch (err) {
      logger.warn(
        "diagnostic_responses insert skipped or failed (ensure questions table populated with UUIDs)",
        { error: err instanceof Error ? err.message : String(err) }
      );
    }

    logger.info("[diagnostics/complete] Successfully persisted diagnostic", { sessionId, userId, anonymousId: anonId });
    return NextResponse.json({ sessionId, userId, anonymousId: anonId });
  } catch (error) {
    logger.error("[diagnostics/complete] FATAL ERROR", error as Error);
    if (error instanceof Error) {
      logger.error("[diagnostics/complete] Error details", error as Error, { 
        message: error.message,
        stack: error.stack 
      });
    }
    return NextResponse.json(
      { error: "Failed to persist diagnostic", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}

