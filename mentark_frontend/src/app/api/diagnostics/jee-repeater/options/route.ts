/**
 * JEE REPEATER PATH OPTIONS API ROUTE
 *
 * Returns top 3 path options for JEE repeater students without generating full slides.
 * Fast endpoint - just computes options based on signals, psychology, and context.
 */

import { NextRequest, NextResponse } from "next/server";
import { FinalSignals } from "@/lib/types/signals";
import { analyzeRepeaterPsychology } from "@/lib/utils/jeeRepeaterPsychologyAnalyzer";
import { buildIndianContext } from "@/lib/utils/jeeRepeaterContextBuilder";
import { generateRepeaterStudyPattern } from "@/lib/utils/jeeRepeaterStudyPatternAnalyzer";
import { generateRepeaterSubjectImprovementPlan } from "@/lib/utils/jeeRepeaterSubjectImprovementPlan";
import { generateRepeaterScoreRoadmap } from "@/lib/utils/jeeRepeaterScoreRoadmap";
import { getJEERepeaterPathOptions } from "@/lib/utils/jeeRepeaterAISimulationGenerator";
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

    logger.info("[JEE Repeater Options] Request received", { user_id });

    // Build required context for path scoring (no AI generation)
    const psychology = analyzeRepeaterPsychology(signals, responses || {});
    const indianContext = buildIndianContext(signals, psychology);
    const studyPattern = generateRepeaterStudyPattern(signals, psychology, indianContext, 6); // 6 months default
    const subjectPlan = generateRepeaterSubjectImprovementPlan(signals, psychology);
    const roadmap = generateRepeaterScoreRoadmap(signals, psychology, subjectPlan, 6);

    // Get top 3 path options
    const pathOptions = getJEERepeaterPathOptions(psychology, roadmap, signals);

    const duration = Date.now() - startTime;
    logger.info("[JEE Repeater Options] Options generated", { duration, count: pathOptions.length });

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
    logger.error("[JEE Repeater Options] Error", {
      error: error instanceof Error ? error.message : String(error),
    });
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to generate path options" },
      { status: 500 }
    );
  }
}








