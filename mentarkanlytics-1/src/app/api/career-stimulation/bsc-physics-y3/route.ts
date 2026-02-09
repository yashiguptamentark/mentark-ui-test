/**
 * B.Sc Physics Year 3 Path Stimulation API
 */

import { NextRequest, NextResponse } from "next/server";
import { logger } from "@/lib/utils/logger";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBScPhysicsAnalytics, BScPhysicsSignals } from "@/lib/career-stimulation/bsc-physics/analytics-builder";
import { generateBScPhysicsY3Paths } from "@/lib/career-stimulation/bsc-physics/path-generator";
import { computeBScPhysicsY3Analytics, BScPhysicsY3Signals } from "@/lib/analytics/bsc-physics-y3-analytics";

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

    const age = ageParam ? parseInt(ageParam, 10) : 19;
    if (isNaN(age) || age < 16 || age > 25) {
      return NextResponse.json({ error: "Invalid age (must be between 16 and 25)" }, { status: 400 });
    }

    // Fetch B.Sc Physics Year 3 signals
    const signalNames = [
      'choice_clarity', 'intrinsic_interest', 'research_interest', 'teaching_interest',
      'industry_interest', 'tech_interest', 'mathematical_comfort', 'experimental_affinity',
      'theoretical_curiosity', 'financial_pressure', 'family_support',
      'jam_prep_status', 'gate_prep_status', 'decision_clarity', 'income_urgency'
    ];

    const { data: signalsData, error: signalsError } = await supabaseAdmin
      .from('user_signal_indices')
      .select('index_name, score')
      .eq('user_id', userId)
      .eq('version', 1)
      .in('index_name', signalNames);

    if (signalsError) {
      logger.error('[bsc-physics-y3] Error fetching signals', signalsError);
      return NextResponse.json({ error: "Failed to fetch user signals", details: signalsError.message }, { status: 500 });
    }

    if (!signalsData || signalsData.length === 0) {
      return NextResponse.json({ error: "No signals found for user. Please complete the analytics first." }, { status: 404 });
    }

    const signals: BScPhysicsY3Signals = {} as BScPhysicsY3Signals;
    for (const row of signalsData) {
      const signalName = row.index_name as keyof BScPhysicsY3Signals;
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
      logger.warn('[bsc-physics-y3-stimulation] Failed to fetch profile data (non-critical)', { error: (profileFetchError as Error).message });
    }

    const originalAnalytics = computeBScPhysicsY3Analytics(signals);
    const analytics = computeBScPhysicsAnalytics(originalAnalytics, signals, 3, profileData);
    (analytics as any).user_id = userId;

    const paths = await generateBScPhysicsY3Paths(analytics, signals, age, userId, profileData);

    const totalTime = Date.now() - startTime;
    const totalCost = paths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);

    logger.info(`[bsc-physics-y3] Generated paths`, { count: paths.length, timeMs: totalTime, cost: totalCost.toFixed(2) });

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
    logger.error("[bsc-physics-y3] Error generating paths", error);
    return NextResponse.json({
      success: false,
      error: "Failed to generate career paths",
      details: error instanceof Error ? error.message : String(error),
    }, { status: 500 });
  }
}
