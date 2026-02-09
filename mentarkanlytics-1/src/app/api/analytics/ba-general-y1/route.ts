/**
 * BA General Year 1 Analytics API Route
 * 
 * Returns BA General Year 1 analytics with AI descriptions.
 * Uses BA General Analytics Engine (deterministic, no AI in computation).
 * AI is used only for personalized descriptions.
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBAY1Analytics, calculateSignals } from "@/lib/analytics/ba-general-y1/engine";
import { generateBAY1AIDescriptions } from "@/lib/ai/baY1AILanguageLayer";
import { BAY1Responses } from "@/lib/analytics/ba-general-y1/types";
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

    // Validate required parameters
    if (!userId) {
      return NextResponse.json(
        { error: "Missing required parameter: user_id" },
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

    // Fetch user responses
    const { data: responses, error: responsesError } = await supabaseAdmin
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId)
      .order('question_id, option_id');

    if (responsesError) {
      logger.error("[analytics/ba-general-y1] Error fetching responses", responsesError);
      return NextResponse.json(
        { error: "Failed to fetch user responses" },
        { status: 500 }
      );
    }

    if (!responses || responses.length === 0) {
      return NextResponse.json(
        { error: "No responses found for this user" },
        { status: 404 }
      );
    }

    // Build response map (handle multi-select)
    const userResponses: BAY1Responses = {};
    for (const row of responses) {
      const questionId = row.question_id;
      const optionId = row.option_id;
      
      if (userResponses[questionId]) {
        // Question already has responses (multi-select)
        if (Array.isArray(userResponses[questionId])) {
          (userResponses[questionId] as string[]).push(optionId);
        } else {
          // Convert single response to array
          userResponses[questionId] = [userResponses[questionId] as string, optionId];
        }
      } else {
        // First response for this question
        userResponses[questionId] = optionId;
      }
    }

    // Cache key includes endpoint, userId (2 hour TTL)
    const cacheKey = generateCacheKey('analytics:ba-general-y1', userId);
    
    const result = await warmCache(
      cacheKey,
      async () => {
        // Compute analytics
        const analytics = computeBAY1Analytics(userResponses);
        
        // Calculate signals for AI descriptions
        const signals = calculateSignals(userResponses);

        // Generate AI descriptions
        let aiDescriptions = null;
        let aiErrorMsg: string | undefined = undefined;
        try {
          aiDescriptions = await generateBAY1AIDescriptions(analytics, signals);
          logger.info("[analytics/ba-general-y1] Year 1 AI descriptions generated successfully", {
            hasAiDescriptions: !!aiDescriptions,
            hasFoundationSnapshot: !!aiDescriptions?.foundationSnapshot,
            hasPrimaryInsight: !!aiDescriptions?.primaryInsight,
            hasInterestSnapshot: !!aiDescriptions?.interestSnapshot,
            hasFocusAreas: !!aiDescriptions?.focusAreas,
            hasCategoryInsights: !!aiDescriptions?.categoryInsights,
            keys: aiDescriptions ? Object.keys(aiDescriptions) : []
          });
        } catch (aiError) {
          aiErrorMsg = aiError instanceof Error ? aiError.message : String(aiError);
          logger.error("[analytics/ba-general-y1] Year 1 AI description generation failed", aiError);
          logger.error("[analytics/ba-general-y1] Error details", aiError, {
            message: aiErrorMsg,
            stack: aiError instanceof Error ? aiError.stack : undefined,
            name: aiError instanceof Error ? aiError.name : undefined
          });
          aiDescriptions = null;
        }

        return {
          success: true,
          data: {
            ...analytics,
            aiDescriptions: aiDescriptions,
            yearContext: {
              year: 1,
              emphasis: 'Orientation & Exploration Analytics',
              key_question: 'What should I explore and build?',
              focusAreas: [
                'Interest discovery and exploration',
                'Passion and skills identification',
                'Foundation building',
                'Transition support',
              ],
            },
            metadata: {
              generatedAt: new Date().toISOString(),
              userId,
              dataVersion: '1.0.0',
              aiEnabled: aiDescriptions !== null,
              aiError: aiDescriptions === null ? (aiErrorMsg || 'AI generation failed - check server logs for details') : undefined,
            },
          },
          performance: {
            totalTimeMs: Date.now() - startTime,
          },
        };
      },
      7200 // 2 hours TTL
    );
    
    return NextResponse.json(result);

  } catch (error) {
    logger.error("[analytics/ba-general-y1] Error building analytics", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to build BA General Year 1 analytics",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}


