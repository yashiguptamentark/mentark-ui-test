/**
 * B.Sc Computer Science Year 3 Path Stimulation API
 */

import { NextRequest, NextResponse } from "next/server";
import { logger } from "@/lib/utils/logger";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBScCSAnalytics, BScCSSignals } from "@/lib/career-stimulation/bsc-computer-science/analytics-builder";
import { generateBScCSY3Paths } from "@/lib/career-stimulation/bsc-computer-science/path-generator";

export async function GET(req: NextRequest) {
  const startTime = Date.now();
  
  try {
    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: "Database not configured" },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('user_id');
    const ageParam = searchParams.get('age');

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

    const age = ageParam ? parseInt(ageParam, 10) : 19;
    if (isNaN(age) || age < 16 || age > 25) {
      return NextResponse.json(
        { error: "Invalid age (must be between 16 and 25)" },
        { status: 400 }
      );
    }

    // Fetch B.Sc CS Year 3 signals
    const signalNames = [
      'logic_first_orientation',
      'algorithmic_reasoning_entry',
      'abstraction_decomposition',
      'math_to_computation_linking',
      'systematic_debugging',
      'problem_structuring_strength',
      'data_structure_reasoning',
      'systems_interaction_thinking',
      'advanced_systems_thinking',
      'complexity_navigation',
      'incremental_problem_solving',
      'example_dependent_learning',
      'trial_error_preference',
      'analogy_based_understanding',
      'procedural_following',
      'practice_dependence',
      'pattern_lookup_dependency',
      'comfort_based_choice',
      'execution_endurance',
      'syntax_reliance',
      'avoidant_engagement',
      'debugging_anxiety',
      'task_avoidance'
    ];

    const { data: signalsData, error: signalsError } = await supabaseAdmin
      .from('user_signal_indices')
      .select('index_name, score')
      .eq('user_id', userId)
      .eq('version', 1)
      .in('index_name', signalNames);

    if (signalsError) {
      logger.error('[bsc-cs-y3] Error fetching signals', signalsError);
      return NextResponse.json(
        { error: "Failed to fetch user signals", details: signalsError.message },
        { status: 500 }
      );
    }

    if (!signalsData || signalsData.length === 0) {
      return NextResponse.json(
        { error: "No signals found for user. Please complete the analytics first." },
        { status: 404 }
      );
    }

    // Build signals object
    const signals: BScCSSignals = {} as BScCSSignals;
    for (const row of signalsData) {
      const signalName = row.index_name as keyof BScCSSignals;
      const score = Number(row.score);
      if (!isNaN(score) && score >= 0 && score <= 1) {
        (signals as any)[signalName] = score;
      }
    }

    // Compute analytics
    const analytics = computeBScCSAnalytics(signals, 3);
    (analytics as any).user_id = userId;

    // Generate paths
    const paths = await generateBScCSY3Paths(analytics, signals, age);

    const totalTime = Date.now() - startTime;
    const totalCost = paths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);

    logger.info(`[bsc-cs-y3] Generated paths`, { 
      count: paths.length, 
      timeMs: totalTime, 
      cost: totalCost.toFixed(2) 
    });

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
          year: 3
        }
      }
    });
  } catch (error) {
    logger.error("[bsc-cs-y3] Error generating paths", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate career paths",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}
