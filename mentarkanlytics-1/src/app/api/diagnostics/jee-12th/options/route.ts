/**
 * JEE 12TH PATH OPTIONS API ROUTE
 *
 * Returns top 3 path options for JEE Class 12 students without generating full slides.
 * Fast endpoint - just computes options based on signals, psychology, and context.
 */

import { NextRequest, NextResponse } from "next/server";
import { FinalSignals } from "@/lib/types/signals";
import { analyzeJEE12thPsychology } from "@/lib/utils/jee12thPsychologyAnalyzer";
import { buildJEE12thContext } from "@/lib/utils/jee12thContextBuilder";
import { generateJEE12thStudyPattern } from "@/lib/utils/jee12thStudyPatternAnalyzer";
import { generateJEE12thSubjectImprovementPlan } from "@/lib/utils/jee12thSubjectImprovementPlan";
import { generateJEE12thScoreRoadmap } from "@/lib/utils/jee12thScoreRoadmap";
import { getJEE12thPathOptions } from "@/lib/utils/jee12thAISimulationGenerator";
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

    logger.info("[JEE 12th Options] Request received", { user_id });

    // Build required context for path scoring (no AI generation)
    const psychologyProfile = analyzeJEE12thPsychology(signals, responses);
    const context = buildJEE12thContext(signals, psychologyProfile);
    const studyPattern = generateJEE12thStudyPattern(signals, psychologyProfile, context);
    const subjectPlan = generateJEE12thSubjectImprovementPlan(signals, psychologyProfile, context);
    const roadmap = generateJEE12thScoreRoadmap(signals, psychologyProfile, context, subjectPlan);

    // Get top 3 path options
    const pathOptions = getJEE12thPathOptions(psychologyProfile, context, roadmap, signals);

    const duration = Date.now() - startTime;
    logger.info("[JEE 12th Options] Options generated", { duration, count: pathOptions.length });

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
    logger.error("[JEE 12th Options] Error", {
      error: error instanceof Error ? error.message : String(error),
    });
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to generate path options" },
      { status: 500 }
    );
  }
}


