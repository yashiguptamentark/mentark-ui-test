/**
 * NEET REPEATER PATH OPTIONS API ROUTE
 *
 * Returns top 3 path options for NEET repeater students without generating full slides.
 * Fast endpoint - just computes options based on signals, psychology, and context.
 */

import { NextRequest, NextResponse } from "next/server";
import { FinalSignals } from "@/lib/types/signals";
import { analyzeRepeaterChapters } from "@/lib/utils/neetRepeaterChapterAnalysis";
import { analyzeNEETRepeaterPsychology } from "@/lib/utils/neetRepeaterPsychologyAnalyzer";
import { buildNEETRepeaterContext } from "@/lib/utils/neetRepeaterContextBuilder";
import { generateNEETRepeaterScoreRoadmap } from "@/lib/utils/neetRepeaterScoreRoadmap";
import { generateNEETRepeaterSubjectImprovementPlan } from "@/lib/utils/neetRepeaterSubjectImprovementPlan";
import { getNEETRepeaterPathOptions } from "@/lib/utils/neetRepeaterAISimulationGenerator";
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

    logger.info("[NEET Repeater Options] Request received", { user_id });

    // Build required context for path scoring (no AI generation)
    const chapters = analyzeRepeaterChapters(signals);
    const psychology = analyzeNEETRepeaterPsychology(signals, responses || {});
    const indianContext = buildNEETRepeaterContext(signals, psychology);
    const subjectPlan = generateNEETRepeaterSubjectImprovementPlan(signals, chapters, psychology);
    const roadmap = generateNEETRepeaterScoreRoadmap(signals, psychology, subjectPlan, 10);

    // Get top 3 path options
    const pathOptions = getNEETRepeaterPathOptions(psychology, roadmap, signals);

    const duration = Date.now() - startTime;
    logger.info("[NEET Repeater Options] Options generated", { duration, count: pathOptions.length });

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
    logger.error("[NEET Repeater Options] Error", {
      error: error instanceof Error ? error.message : String(error),
    });
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to generate path options" },
      { status: 500 }
    );
  }
}



