/**
 * B.Sc Mathematics Year 1 Path Stimulation API
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBScMathAnalytics, BScMathSignals } from "@/lib/career-stimulation/bsc-mathematics/analytics-builder";
import { generateBScMathY1Paths } from "@/lib/career-stimulation/bsc-mathematics/path-generator";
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
      'logic_first_reasoning',
      'symbolic_decomposition',
      'conceptual_derivation_focus',
      'structural_thinking_entry',
      'stepwise_proof_processing',
      'proof_endurance',
      'axiomatic_reasoning_strength',
      'abstraction_tolerance_depth',
      'complexity_navigation',
      'mathematical_synthesis_orientation',
      'advanced_abstraction_endurance',
      'example_scaffold_dependence',
      'alternative_path_seeking',
      'practice_driven_confidence'
    ];

    const { data: signalsData, error: signalsError } = await supabaseAdmin
      .from('user_signal_indices')
      .select('index_name, score')
      .eq('user_id', userId)
      .eq('version', 1)
      .in('index_name', signalNames);

    if (signalsError) {
      logger.error('[bsc-math-y1] Error fetching signals', signalsError);
      return NextResponse.json({ error: "Failed to fetch user signals", details: signalsError.message }, { status: 500 });
    }

    if (!signalsData || signalsData.length === 0) {
      return NextResponse.json({ error: "No signals found for user. Please complete the analytics first." }, { status: 404 });
    }

    const signals: BScMathSignals = {} as BScMathSignals;
    for (const row of signalsData) {
      const signalName = row.index_name as keyof BScMathSignals;
      const score = Number(row.score);
      if (!isNaN(score) && score >= 0 && score <= 1) {
        (signals as any)[signalName] = score;
      }
    }

    // Fetch user profile data for personalization
    let profileData: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string } = {};
    try {
      const { data: profile, error: profileError } = await supabaseAdmin!
        .from('user_profiles')
        .select('full_name, gender')
        .eq('user_id', userId)
        .single();

      if (!profileError && profile) {
        profileData.full_name = profile.full_name;
        profileData.gender = profile.gender;
      }

      const { data: educational, error: educationalError } = await supabaseAdmin!
        .from('educational_background')
        .select('city_name, city_state, college_name, institution_name')
        .eq('user_id', userId)
        .single();

      if (!educationalError && educational) {
        profileData.city_name = educational.city_name;
        profileData.city_state = educational.city_state;
        profileData.college_name = educational.college_name;
        profileData.institution_name = educational.institution_name;
      }
    } catch (profileFetchError) {
      logger.warn('[bsc-math-y1-stimulation] Failed to fetch profile data (non-critical)', { error: (profileFetchError as Error).message });
    }

    const analytics = computeBScMathAnalytics(signals, 1);
    (analytics as any).user_id = userId;

    const paths = await generateBScMathY1Paths(analytics, signals, age, userId, profileData);

    const totalTime = Date.now() - startTime;
    const totalCost = paths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);

    logger.info(`[bsc-math-y1] Generated paths`, { count: paths.length, timeMs: totalTime, cost: totalCost.toFixed(2) });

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
    logger.error("[bsc-math-y1] Error generating paths", error);
    return NextResponse.json({
      success: false,
      error: "Failed to generate career paths",
      details: error instanceof Error ? error.message : String(error),
    }, { status: 500 });
  }
}
