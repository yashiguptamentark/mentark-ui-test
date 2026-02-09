/**
 * NEET 12TH STIMULATION API ROUTE
 *
 * Generates a complete stimulation payload for NEET Class 12 students:
 * - psychologyProfile
 * - context
 * - studyPattern
 * - subjectPlan
 * - roadmap
 * - AI stimulationPath (5 slides)
 */

import { NextRequest, NextResponse } from "next/server";
import { FinalSignals } from "@/lib/types/signals";
import { analyze12thChapters } from "@/lib/utils/neet12thChapterAnalysis";
import { optimizeTimeFor12th } from "@/lib/utils/neet12thTimeManagement";
import { analyzeNEET12thPsychology } from "@/lib/utils/neet12thPsychologyAnalyzer";
import { buildNEET12thContext } from "@/lib/utils/neet12thContextBuilder";
import { generateNEET12thStudyPattern } from "@/lib/utils/neet12thStudyPatternAnalyzer";
import { generateNEET12thSubjectImprovementPlan } from "@/lib/utils/neet12thSubjectImprovementPlan";
import { generateNEET12thScoreRoadmap } from "@/lib/utils/neet12thScoreRoadmap";
import { generateNEET12thStimulationPath, generateSingleNEET12thPath } from "@/lib/utils/neet12thAISimulationGenerator";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

export const maxDuration = 120;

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
    const { user_id, finalSignals, responses, path_id } = body;

    if (!finalSignals) {
      return NextResponse.json({ success: false, error: "finalSignals is required" }, { status: 400 });
    }

    const signals: FinalSignals = typeof finalSignals === "string" ? JSON.parse(finalSignals) : finalSignals;

    logger.info("[NEET 12th Stimulation] Request received", { user_id, path_id });

    const chapters = analyze12thChapters(signals);
    const timeOptimization = optimizeTimeFor12th(signals, chapters, 6);

    const psychologyProfile = analyzeNEET12thPsychology(signals);
    const context = buildNEET12thContext(signals, timeOptimization);
    const studyPattern = generateNEET12thStudyPattern(signals, psychologyProfile, context, timeOptimization);
    const subjectPlan = generateNEET12thSubjectImprovementPlan(signals, chapters);
    const roadmap = generateNEET12thScoreRoadmap(signals, timeOptimization, subjectPlan);

    const age = 17;
    
    // Generate single path if path_id is provided, otherwise use default
    const stimulationPath = path_id
      ? await generateSingleNEET12thPath(
          path_id,
          signals,
          psychologyProfile,
          context,
          studyPattern,
          subjectPlan,
          roadmap,
          age
        )
      : await generateNEET12thStimulationPath(
          signals,
          psychologyProfile,
          context,
          studyPattern,
          subjectPlan,
          roadmap,
          age
        );

    const duration = Date.now() - startTime;
    logger.info("[NEET 12th Stimulation] Generation complete", { duration });

    return NextResponse.json({
      success: true,
      data: {
        psychologyProfile,
        context,
        studyPattern,
        subjectPlan,
        roadmap,
        stimulationPath,
      },
      metadata: {
        generated_at: new Date().toISOString(),
        duration_ms: duration,
      },
    });
  } catch (error) {
    logger.error("[NEET 12th Stimulation] Error", {
      error: error instanceof Error ? error.message : String(error),
    });
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to generate stimulation roadmap" },
      { status: 500 }
    );
  }
}



