/**
 * JEE 11TH PATH OPTIONS API ROUTE
 *
 * Returns top 3 path options for JEE Class 11 students without generating full slides.
 * Fast endpoint - just computes options based on signals, psychology, and context.
 */

import { NextRequest, NextResponse } from "next/server";
import { FinalSignals } from "@/lib/types/signals";
import { analyzeJEE11thPsychology } from "@/lib/utils/jee11thPsychologyAnalyzer";
import { buildJEE11thContext } from "@/lib/utils/jee11thContextBuilder";
import { generateJEE11thStudyPattern } from "@/lib/utils/jee11thStudyPatternAnalyzer";
import { generateJEE11thFoundationPlan } from "@/lib/utils/jee11thFoundationImprovementPlan";
import { generateJEE11thLongTermRoadmap } from "@/lib/utils/jee11thLongTermRoadmap";
import { getJEE11thPathOptions } from "@/lib/utils/jee11thAISimulationGenerator";
import { logger } from "@/lib/utils/logger";

export const dynamic = "force-dynamic";
export const maxDuration = 30; // Fast - just computing options, no AI calls

export async function POST(req: NextRequest) {
  const startTime = Date.now();

  try {
    const body = await req.json();
    const { user_id, finalSignals, responses } = body;

    if (!finalSignals) {
      return NextResponse.json({ success: false, error: "finalSignals is required" }, { status: 400 });
    }

    const signals: FinalSignals = typeof finalSignals === "string" ? JSON.parse(finalSignals) : finalSignals;

    logger.info("[JEE 11th Options] Request received", { user_id });

    // Build required context for path scoring (no AI generation)
    const psychologyProfile = analyzeJEE11thPsychology(signals, responses);
    const context = buildJEE11thContext(signals, psychologyProfile);
    const studyPattern = generateJEE11thStudyPattern(signals, psychologyProfile, context);
    const foundationPlan = generateJEE11thFoundationPlan(signals, psychologyProfile, context);
    const roadmap = generateJEE11thLongTermRoadmap(signals, psychologyProfile, context, foundationPlan);

    // Get top 3 path options
    const pathOptions = getJEE11thPathOptions(psychologyProfile, context, roadmap, signals);

    const duration = Date.now() - startTime;
    logger.info("[JEE 11th Options] Options generated", { duration, count: pathOptions.length });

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
    logger.error("[JEE 11th Options] Error", {
      error: error instanceof Error ? error.message : String(error),
    });
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to generate path options" },
      { status: 500 }
    );
  }
}


