/**
 * B.Sc Biotechnology Year 1 Path Stimulation API
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBScBiotechAnalytics, BScBiotechSignals } from "@/lib/career-stimulation/bsc-biotechnology/analytics-builder";
import { generateBScBiotechY1Paths } from "@/lib/career-stimulation/bsc-biotechnology/path-generator";
import { logger } from "@/lib/utils/logger";

export async function GET(req: NextRequest) {
  const startTime = Date.now();
  
  try {
    if (!supabaseAdmin) {
      return NextResponse.json({ error: "Database not configured" }, { status: 500 });
    }

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('user_id');
    const ageParam = searchParams.get('age');

    if (!userId) {
      return NextResponse.json({ error: "Missing required parameter: user_id" }, { status: 400 });
    }

    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(userId)) {
      return NextResponse.json({ error: "Invalid user_id format (must be UUID)" }, { status: 400 });
    }

    const age = ageParam ? parseInt(ageParam, 10) : 17;
    if (isNaN(age) || age < 16 || age > 25) {
      return NextResponse.json({ error: "Invalid age (must be between 16 and 25)" }, { status: 400 });
    }

    const signalNames = [
      'lab_literacy_entry',
      'biological_process_entry',
      'systems_thinking_entry',
      'experimental_reasoning',
      'research_reasoning_readiness',
      'biological_synthesis_capability',
      'conceptual_integration',
      'theory_application_ability',
      'comparative_reasoning',
      'learning_stability',
      'effort_sustainability',
      'stress_reactivity',
      'ambiguity_tolerance',
      'intellectual_endurance'
    ];

    const { data: signalsData, error: signalsError } = await supabaseAdmin
      .from('user_signal_indices')
      .select('index_name, score')
      .eq('user_id', userId)
      .eq('version', 1)
      .in('index_name', signalNames);

    if (signalsError) {
      logger.error('[bsc-biotech-y1] Error fetching signals', signalsError);
      return NextResponse.json({ error: "Failed to fetch user signals", details: signalsError.message }, { status: 500 });
    }

    if (!signalsData || signalsData.length === 0) {
      return NextResponse.json({ error: "No signals found for user. Please complete the analytics first." }, { status: 404 });
    }

    const signals: BScBiotechSignals = {} as BScBiotechSignals;
    for (const row of signalsData) {
      const signalName = row.index_name as keyof BScBiotechSignals;
      const score = Number(row.score);
      if (!isNaN(score) && score >= 0 && score <= 1) {
        (signals as any)[signalName] = score;
      }
    }

    const analytics = computeBScBiotechAnalytics(signals, 1);
    (analytics as any).user_id = userId;

    const paths = await generateBScBiotechY1Paths(analytics, signals, age);

    const totalTime = Date.now() - startTime;
    const totalCost = paths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);

    logger.info(`[bsc-biotech-y1] Generated paths`, { count: paths.length, timeMs: totalTime, cost: totalCost.toFixed(2) });

    return NextResponse.json({
      success: true,
      data: {
        paths,
        metadata: {
          generated_at: new Date().toISOString(),
          total_paths: paths.length,
          total_cost_usd: parseFloat(totalCost.toFixed(2)),
          generation_time_ms: totalTime,
          user_id: userId,
          year: 1
        }
      }
    });
  } catch (error) {
    logger.error("[bsc-biotech-y1] Error generating paths", error);
    return NextResponse.json({
      success: false,
      error: "Failed to generate career paths",
      details: error instanceof Error ? error.message : String(error),
    }, { status: 500 });
  }
}
