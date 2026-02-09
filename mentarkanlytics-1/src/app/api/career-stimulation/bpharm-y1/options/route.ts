/**
 * B.Pharm Year 1 Path Options API
 *
 * Returns top path options for the path-selection page (no AI slide generation).
 * Reuses the same signal fetch and analytics as the main bpharm-y1 path-stimulation route.
 */

import { NextRequest, NextResponse } from "next/server";
import { logger } from "@/lib/utils/logger";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBPharmY1Analytics, BPharmY1Signals } from "@/lib/analytics/bpharm-y1-analytics";
import { getBPharmY1PathOptions } from "@/lib/career-stimulation/bpharm/path-generator";

const BPHARM_Y1_SIGNAL_NAMES = [
  "bpharm_y1_subject_affinity_pharmacology",
  "bpharm_y1_subject_affinity_pharmaceutics",
  "bpharm_y1_subject_affinity_chemistry",
  "bpharm_y1_subject_affinity_pharmacognosy",
  "bpharm_y1_academic_engagement_high",
  "bpharm_y1_academic_engagement_medium",
  "bpharm_y1_conceptual_interest",
  "bpharm_y1_applied_interest",
  "bpharm_y1_lab_comfort_high",
  "bpharm_y1_lab_comfort_medium",
  "bpharm_y1_practical_comfort_high",
  "bpharm_y1_practical_comfort_medium",
  "bpharm_y1_lab_engagement",
  "bpharm_y1_lab_aversion",
  "bpharm_y1_learning_style_conceptual",
  "bpharm_y1_learning_style_applied",
  "bpharm_y1_learning_style_visual",
  "bpharm_y1_learning_style_kinesthetic",
  "bpharm_y1_thinking_style_analytical",
  "bpharm_y1_thinking_style_practical",
  "bpharm_y1_expression_writing",
  "bpharm_y1_expression_speaking",
  "bpharm_y1_expression_teaching",
  "bpharm_y1_expression_leadership",
  "bpharm_y1_interests_high",
  "bpharm_y1_interests_medium",
  "bpharm_y1_skill_interest_writing",
  "bpharm_y1_skill_interest_data",
  "bpharm_y1_skill_interest_communication",
  "bpharm_y1_skill_interest_research",
  "bpharm_y1_skill_curiosity_high",
  "bpharm_y1_skill_curiosity_medium",
  "bpharm_y1_career_awareness_manufacturing",
  "bpharm_y1_career_awareness_clinical",
  "bpharm_y1_career_awareness_regulatory",
  "bpharm_y1_career_awareness_commercial",
  "bpharm_y1_career_awareness_academic",
  "bpharm_y1_career_curiosity_high",
  "bpharm_y1_career_curiosity_medium",
  "bpharm_y1_financial_awareness",
  "bpharm_y1_financial_urgency_low",
  "bpharm_y1_family_support_high",
  "bpharm_y1_exploration_readiness_high",
  "bpharm_y1_exploration_readiness_medium",
  "bpharm_y1_foundation_readiness_high",
  "bpharm_y1_foundation_readiness_medium",
  "bpharm_y1_curiosity_drive_high",
  "bpharm_y1_curiosity_drive_medium",
];

export async function GET(req: NextRequest) {
  try {
    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: "Database not configured" },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("user_id");

    if (!userId) {
      return NextResponse.json(
        { error: "Missing required parameter: user_id" },
        { status: 400 }
      );
    }

    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(userId)) {
      return NextResponse.json(
        { error: "Invalid user_id format (must be UUID)" },
        { status: 400 }
      );
    }

    const signalNames = BPHARM_Y1_SIGNAL_NAMES;

    const { data: signalDefs, error: defError } = await supabaseAdmin
      .from("signal_definitions")
      .select("id, signal_name")
      .eq("domain", "academic")
      .in("signal_name", signalNames);

    if (defError || !signalDefs || signalDefs.length === 0) {
      logger.error("[bpharm-y1/options] Error fetching signal definitions", defError);
      return NextResponse.json(
        { error: "Failed to fetch signal definitions", details: defError?.message },
        { status: 500 }
      );
    }

    const signalIds = signalDefs.map((sd) => sd.id);
    const signalNameMap = new Map(signalDefs.map((sd) => [sd.id, sd.signal_name]));

    const { data: signalScores, error: signalsError } = await supabaseAdmin
      .from("user_signal_scores")
      .select("signal_id, normalized_score")
      .eq("user_id", userId)
      .eq("version", 1)
      .in("signal_id", signalIds);

    if (signalsError) {
      logger.error("[bpharm-y1/options] Error fetching signals", signalsError);
      return NextResponse.json(
        { error: "Failed to fetch user signals", details: signalsError.message },
        { status: 500 }
      );
    }

    const signals: BPharmY1Signals = {} as BPharmY1Signals;
    if (signalScores && signalScores.length > 0) {
      for (const score of signalScores) {
        const signalName = signalNameMap.get(score.signal_id);
        if (signalName && signalNames.includes(signalName)) {
          const normalizedScore = Number(score.normalized_score) || 0;
          if (!isNaN(normalizedScore) && normalizedScore >= 0 && normalizedScore <= 1) {
            (signals as Record<string, number>)[signalName] = normalizedScore;
          }
        }
      }
    }

    if (Object.keys(signals).length === 0) {
      logger.info("[bpharm-y1/options] No signals; computing from responses", { userId });

      const { data: responses, error: respError } = await supabaseAdmin
        .from("user_responses")
        .select("question_id, option_id")
        .eq("user_id", userId);

      if (respError) {
        logger.error("[bpharm-y1/options] Error fetching responses", respError);
        return NextResponse.json(
          { error: "Failed to fetch user responses", details: respError.message },
          { status: 500 }
        );
      }

      if (!responses || responses.length === 0) {
        return NextResponse.json(
          { error: "No responses found for user. Please complete the assessment first." },
          { status: 404 }
        );
      }

      for (const response of responses) {
        const optionId = response.option_id;
        if (!optionId) continue;

        const { data: mappings, error: mapError } = await supabaseAdmin
          .from("option_signal_map")
          .select(
            `
            delta,
            weight,
            signal_definitions!inner (
              signal_name
            )
          `
          )
          .eq("option_id", optionId);

        if (mapError) {
          logger.warn("[bpharm-y1/options] Error fetching mappings", {
            optionId,
            error: mapError.message,
          });
          continue;
        }

        if (mappings) {
          for (const mapping of mappings) {
            const signalDefsRow = mapping.signal_definitions as
              | { signal_name: string }[]
              | { signal_name: string }
              | null;
            const signalName = Array.isArray(signalDefsRow)
              ? signalDefsRow[0]?.signal_name
              : signalDefsRow?.signal_name;
            if (signalName && signalNames.includes(signalName)) {
              const currentValue = (signals as Record<string, number>)[signalName] || 0;
              (signals as Record<string, number>)[signalName] =
                currentValue + ((mapping.delta || 0) * (mapping.weight || 1));
            }
          }
        }
      }

      if (Object.keys(signals).length === 0) {
        return NextResponse.json(
          { error: "No signals found for user. Please complete the analytics first." },
          { status: 404 }
        );
      }
    }

    const analytics = computeBPharmY1Analytics(signals);
    const pathOptions = getBPharmY1PathOptions(analytics, signals);

    return NextResponse.json({
      success: true,
      paths: pathOptions,
      metadata: {
        generated_at: new Date().toISOString(),
        year: 1,
        total_options: pathOptions.length,
      },
    });
  } catch (error) {
    logger.error("[bpharm-y1/options] Error fetching path options", error as Error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch path options",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}
