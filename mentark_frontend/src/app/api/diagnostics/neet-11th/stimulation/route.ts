/**
 * NEET 11TH STIMULATION API ROUTE
 *
 * Generates a complete stimulation payload for NEET Class 11 students:
 * - psychologyProfile
 * - context
 * - studyPattern
 * - foundationPlan
 * - roadmap
 * - AI stimulationPath (5 slides)
 */

import { NextRequest, NextResponse } from "next/server";
import { FinalSignals } from "@/lib/types/signals";
import { analyzeNEET11thPsychology } from "@/lib/utils/neet11thPsychologyAnalyzer";
import { buildNEET11thContext } from "@/lib/utils/neet11thContextBuilder";
import { generateNEET11thStudyPattern } from "@/lib/utils/neet11thStudyPatternAnalyzer";
import { generateNEET11thFoundationPlan } from "@/lib/utils/neet11thFoundationImprovementPlan";
import { generateNEET11thLongTermRoadmap } from "@/lib/utils/neet11thLongTermRoadmap";
import { generateNEET11thStimulationPath, generateSingleNEET11thPath } from "@/lib/utils/neet11thAISimulationGenerator";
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

    logger.info("[NEET 11th Stimulation] Request received", { user_id, path_id });

    // Generate all components
    const psychologyProfile = analyzeNEET11thPsychology(signals, responses);
    const context = buildNEET11thContext(signals, psychologyProfile);
    const studyPattern = generateNEET11thStudyPattern(signals, psychologyProfile, context);
    const foundationPlan = generateNEET11thFoundationPlan(signals, psychologyProfile, context);
    const roadmap = generateNEET11thLongTermRoadmap(signals, psychologyProfile, context, foundationPlan);

    // Generate AI stimulation path (5 slides)
    const age = 17; // Typical age for 11th students
    
    // If path_id is provided, generate only that specific path
    let stimulationPath;
    if (path_id) {
      stimulationPath = await generateSingleNEET11thPath(
        path_id,
        signals,
        psychologyProfile,
        context,
        studyPattern,
        foundationPlan,
        roadmap,
        age
      );
    } else {
      // Fallback to legacy function (should not happen if coming from selection page)
      stimulationPath = await generateNEET11thStimulationPath(
        signals,
        psychologyProfile,
        context,
        studyPattern,
        foundationPlan,
        roadmap,
        age
      );
    }

    const duration = Date.now() - startTime;
    logger.info("[NEET 11th Stimulation] Generation complete", { duration });

    return NextResponse.json({
      success: true,
      data: {
        psychologyProfile,
        context,
        studyPattern,
        foundationPlan,
        roadmap,
        stimulationPath,
      },
      metadata: {
        generated_at: new Date().toISOString(),
        duration_ms: duration,
      },
    });
  } catch (error) {
    logger.error("[NEET 11th Stimulation] Error", {
      error: error instanceof Error ? error.message : String(error),
    });
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to generate stimulation roadmap" },
      { status: 500 }
    );
  }
}


