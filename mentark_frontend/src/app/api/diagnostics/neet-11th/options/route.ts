/**
 * NEET 11TH PATH OPTIONS API ROUTE
 *
 * Returns top 3 path options for NEET Class 11 students without generating full slides.
 * Fast endpoint - just computes options based on signals, psychology, and context.
 */

import { NextRequest, NextResponse } from "next/server";
import { FinalSignals } from "@/lib/types/signals";
import { analyzeNEET11thPsychology } from "@/lib/utils/neet11thPsychologyAnalyzer";
import { buildNEET11thContext } from "@/lib/utils/neet11thContextBuilder";
import { generateNEET11thStudyPattern } from "@/lib/utils/neet11thStudyPatternAnalyzer";
import { generateNEET11thFoundationPlan } from "@/lib/utils/neet11thFoundationImprovementPlan";
import { generateNEET11thLongTermRoadmap } from "@/lib/utils/neet11thLongTermRoadmap";
import { getNEET11thPathOptions } from "@/lib/utils/neet11thAISimulationGenerator";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

export const dynamic = "force-dynamic";
export const maxDuration = 30; // Fast - just computing options, no AI calls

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

  const startTime = Date.now();

  try {
    const body = await req.json();
    const { user_id, finalSignals, responses } = body;

    if (!finalSignals) {
      return NextResponse.json({ success: false, error: "finalSignals is required" }, { status: 400 });
    }

    const signals: FinalSignals = typeof finalSignals === "string" ? JSON.parse(finalSignals) : finalSignals;

    logger.info("[NEET 11th Options] Request received", { user_id });

    // Build required context for path scoring (no AI generation)
    const psychologyProfile = analyzeNEET11thPsychology(signals, responses);
    const context = buildNEET11thContext(signals, psychologyProfile);
    const studyPattern = generateNEET11thStudyPattern(signals, psychologyProfile, context);
    const foundationPlan = generateNEET11thFoundationPlan(signals, psychologyProfile, context);
    const roadmap = generateNEET11thLongTermRoadmap(signals, psychologyProfile, context, foundationPlan);

    // Get top 3 path options
    const pathOptions = getNEET11thPathOptions(psychologyProfile, context, roadmap, signals);

    const duration = Date.now() - startTime;
    logger.info("[NEET 11th Options] Options generated", { duration, count: pathOptions.length });

    return NextResponse.json({
      success: true,
      paths: pathOptions,
      metadata: {
        generated_at: new Date().toISOString(),
        duration_ms: duration,
        total_options: pathOptions.length,
      },
    });
  } catch (error) {
    logger.error("[NEET 11th Options] Error", {
      error: error instanceof Error ? error.message : String(error),
    });
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to generate path options" },
      { status: 500 }
    );
  }
}



