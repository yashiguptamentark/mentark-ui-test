import { NextRequest, NextResponse } from "next/server";
import { generateJEE12thInsights } from "@/lib/utils/jee12thAILanguageLayer";
import { generate12thInsights } from "@/lib/utils/neet12thAILanguageLayer";
import { generate11thInsights } from "@/lib/utils/neet11thAILanguageLayer";
import { generateJEE11thInsights } from "@/lib/utils/jee11thAILanguageLayer";
import { generateJEERepeaterInsights } from "@/lib/utils/jeeRepeaterAILanguageLayer";
import { generateRepeaterInsights } from "@/lib/utils/neetRepeaterAILanguageLayer";
import { FinalSignals } from "@/lib/types/signals";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { generateCacheKeyWithHash, warmCache } from '@/lib/redis/cacheUtils';

/**
 * API route for generating AI insights
 * Handles all diagnostic types: JEE/NEET, 11th/12th/Repeater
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

  try {
    const body = await req.json();
    const { examType, classLevel, attemptType, finalSignals } = body;

    if (!examType || !finalSignals) {
      return NextResponse.json(
        { error: "Missing required fields: examType, finalSignals" },
        { status: 400 }
      );
    }

    // Validate finalSignals structure
    if (!finalSignals.signalBands) {
      return NextResponse.json(
        { error: "Invalid finalSignals structure" },
        { status: 400 }
      );
    }

    // Cache key includes endpoint, examType, classLevel, attemptType, and finalSignals hash (24 hour TTL - AI insights are stable)
    const cacheKey = generateCacheKeyWithHash('diagnostics:generate-insights', examType, classLevel, attemptType, finalSignals);
    
    const result = await warmCache(
      cacheKey,
      async () => {
        let insights = null;

        // Route to appropriate AI function based on exam type and class level
        if (examType === "jee") {
          if (classLevel === "12th") {
            insights = await generateJEE12thInsights(finalSignals as FinalSignals);
          } else if (classLevel === "11th") {
            insights = await generateJEE11thInsights(finalSignals as FinalSignals);
          } else if (attemptType === "repeater") {
            insights = await generateJEERepeaterInsights(finalSignals as FinalSignals);
          }
        } else if (examType === "neet") {
          if (classLevel === "12th") {
            insights = await generate12thInsights(finalSignals as FinalSignals);
          } else if (classLevel === "11th") {
            insights = await generate11thInsights(finalSignals as FinalSignals);
          } else if (attemptType === "repeater") {
            insights = await generateRepeaterInsights(finalSignals as FinalSignals);
          }
        }

        if (!insights) {
          throw new Error(`No AI function found for examType: ${examType}, classLevel: ${classLevel}, attemptType: ${attemptType}`);
        }

        return { insights };
      },
      86400 // 24 hours TTL - AI insights are stable
    );

    return NextResponse.json(result);
  } catch (error: unknown) {
    logger.error("[diagnostics/generate-insights] Request error", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { error: "Invalid request", details: errorMessage },
      { status: 400 }
    );
  }
}

