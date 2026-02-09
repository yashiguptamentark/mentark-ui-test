/**
 * NEET 12TH PATH OPTIONS API ROUTE
 *
 * Returns top 3 path options for NEET Class 12 students without generating full slides.
 * Fast endpoint - just computes options based on signals, psychology, and context.
 */

import { NextRequest, NextResponse } from "next/server";
import { FinalSignals } from "@/lib/types/signals";
import { analyze12thChapters } from "@/lib/utils/neet12thChapterAnalysis";
import { optimizeTimeFor12th } from "@/lib/utils/neet12thTimeManagement";
import { analyzeNEET12thPsychology } from "@/lib/utils/neet12thPsychologyAnalyzer";
import { buildNEET12thContext } from "@/lib/utils/neet12thContextBuilder";
import { generateNEET12thScoreRoadmap } from "@/lib/utils/neet12thScoreRoadmap";
import { generateNEET12thSubjectImprovementPlan } from "@/lib/utils/neet12thSubjectImprovementPlan";
import { getNEET12thPathOptions } from "@/lib/utils/neet12thAISimulationGenerator";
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

    logger.info("[NEET 12th Options] Request received", { user_id });

    // Build required context for path scoring (no AI generation)
    const chapters = analyze12thChapters(signals);
    const timeOptimization = optimizeTimeFor12th(signals, chapters, 6);
    const psychologyProfile = analyzeNEET12thPsychology(signals);
    const context = buildNEET12thContext(signals, timeOptimization);
    const subjectPlan = generateNEET12thSubjectImprovementPlan(signals, chapters);
    const roadmap = generateNEET12thScoreRoadmap(signals, timeOptimization, subjectPlan);

    // Get top 3 path options
    const pathOptions = getNEET12thPathOptions(psychologyProfile, context, roadmap, signals);

    const duration = Date.now() - startTime;
    logger.info("[NEET 12th Options] Options generated", { duration, count: pathOptions.length });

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
    logger.error("[NEET 12th Options] Error", {
      error: error instanceof Error ? error.message : String(error),
    });
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to generate path options" },
      { status: 500 }
    );
  }
}

