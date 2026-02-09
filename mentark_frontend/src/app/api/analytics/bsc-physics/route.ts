/**
 * B.Sc Physics Analytics API Route
 * 
 * Returns B.Sc Physics-specific analytics for Years 1, 2, and 3.
 * Uses B.Sc Physics Analytics Engines (deterministic, no AI in computation).
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBScPhysicsY3Analytics, BScPhysicsY3Signals } from "@/lib/analytics/bsc-physics-y3-analytics";
import { generateBScPhysicsY3AIDescriptions } from "@/lib/ai/bscPhysicsY3AILanguageLayer";
import { computeBScPhysicsY2Analytics, BScPhysicsY2Signals } from "@/lib/analytics/bsc-physics-y2-analytics";
import { generateAllBScPhysicsY2AIDescriptions } from "@/lib/ai/bscPhysicsY2AILanguageLayer";
import { buildBScPhysicsY2AIContext } from "@/lib/ai/bscPhysicsY2AIContextBuilder";
import { computeBScPhysicsY1Analytics, BScPhysicsY1Signals } from "@/lib/analytics/bsc-physics-y1-analytics";
import { generateAllBScPhysicsY1AIDescriptions } from "@/lib/ai/bscPhysicsY1AILanguageLayer";
import { buildBScPhysicsY1AIContext } from "@/lib/ai/bscPhysicsY1AIContextBuilder";
import { logger } from "@/lib/utils/logger";
import { FallbackManager } from "@/lib/ai/fallbackManager";
import { AIBlock, createAISuccessBlock } from "@/lib/ai/contracts/AIBlock";
import { AIHealthMonitor } from "@/lib/monitoring/aiHealth";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { generateCacheKey, warmCache } from '@/lib/redis/cacheUtils';
import { cacheComputedSignals } from '@/lib/utils/signalCache';

export async function GET(req: NextRequest) {
  // Rate limiting: 30 requests per minute
  const rateLimitConfig = RATE_LIMITS['analytics'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'analytics',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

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
    const academicYearParam = searchParams.get('academic_year');

    // Validate required parameters
    if (!userId) {
      return NextResponse.json(
        { error: "Missing required parameter: user_id" },
        { status: 400 }
      );
    }

    if (!academicYearParam) {
      return NextResponse.json(
        { error: "Missing required parameter: academic_year" },
        { status: 400 }
      );
    }

    // Validate user_id format (UUID)
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(userId)) {
      return NextResponse.json(
        { error: "Invalid user_id format (must be UUID)" },
        { status: 400 }
      );
    }

    // Validate and parse academic year
    const academicYear = parseInt(academicYearParam, 10);
    if (isNaN(academicYear) || (academicYear !== 1 && academicYear !== 2 && academicYear !== 3)) {
      return NextResponse.json(
        { error: "B.Sc Physics analytics currently supports Years 1, 2, and 3 only" },
        { status: 400 }
      );
    }

    // Cache key includes endpoint, userId, and academicYear (2 hour TTL)
    const cacheKey = generateCacheKey('analytics:bsc-physics', userId, academicYear);
    
    if (academicYear === 3) {
      const result = await warmCache(
        cacheKey,
        async () => {
          const response = await handleYear3(userId, startTime);
          return await response.json();
        },
        7200 // 2 hours TTL
      );
      return NextResponse.json(result);
    } else if (academicYear === 2) {
      const result = await warmCache(
        cacheKey,
        async () => {
          const response = await handleYear2(userId, startTime);
          return await response.json();
        },
        7200 // 2 hours TTL
      );
      return NextResponse.json(result);
    } else if (academicYear === 1) {
      const result = await warmCache(
        cacheKey,
        async () => {
          const response = await handleYear1(userId, startTime);
          return await response.json();
        },
        7200 // 2 hours TTL
      );
      return NextResponse.json(result);
    }
  } catch (error) {
    logger.error("[analytics/bsc-physics] Error building analytics", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to build B.Sc Physics analytics",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

async function handleYear3(userId: string, startTime: number) {
  // Fetch B.Sc Physics Year 3 academic signals from database
  // All signals start with 'bsc_physics_y3_' prefix
  const signalNames = [
    // S1: Subject Specialization Clarity
    'bsc_physics_y3_theoretical_depth_interest',
    'bsc_physics_y3_experimental_solid_state',
    'bsc_physics_y3_theoretical_cosmology',
    'bsc_physics_y3_experimental_nuclear',
    'bsc_physics_y3_applied_optics',
    'bsc_physics_y3_computational_affinity',
    'bsc_physics_y3_theoretical_stat_mech',
    'bsc_physics_y3_subject_fatigue',
    'bsc_physics_y3_research_drive_high',
    'bsc_physics_y3_industry_application_interest',
    'bsc_physics_y3_teaching_interest',
    'bsc_physics_y3_curiosity_without_commitment',
    'bsc_physics_y3_specialization_clarity_high',
    'bsc_physics_y3_specialization_clarity_medium',
    'bsc_physics_y3_specialization_clarity_low',
    'bsc_physics_y3_experimental_innovation',
    'bsc_physics_y3_experimental_protocol_comfort',
    'bsc_physics_y3_data_analysis_preference',
    'bsc_physics_y3_lab_avoidance',
    'bsc_physics_y3_theoretical_problem_solving',
    'bsc_physics_y3_computational_problem_solving',
    'bsc_physics_y3_experimental_problem_solving',
    'bsc_physics_y3_applied_problem_solving',
    'bsc_physics_y3_physics_identity_strong',
    'bsc_physics_y3_physics_identity_moderate',
    'bsc_physics_y3_physics_identity_weak',
    
    // S2: Competitive Exam Readiness
    'bsc_physics_y3_jam_prep_early',
    'bsc_physics_y3_jam_prep_medium',
    'bsc_physics_y3_jam_prep_late',
    'bsc_physics_y3_jam_prep_not_started',
    'bsc_physics_y3_jam_not_considering',
    'bsc_physics_y3_gate_prep_early',
    'bsc_physics_y3_gate_prep_medium',
    'bsc_physics_y3_gate_prep_late',
    'bsc_physics_y3_gate_prep_not_started',
    'bsc_physics_y3_gate_not_considering',
    'bsc_physics_y3_jam_confidence_top_tier',
    'bsc_physics_y3_jam_confidence_high',
    'bsc_physics_y3_jam_confidence_medium',
    'bsc_physics_y3_jam_confidence_low',
    'bsc_physics_y3_jam_uncertainty',
    'bsc_physics_y3_gate_confidence_top_tier',
    'bsc_physics_y3_gate_confidence_high',
    'bsc_physics_y3_gate_confidence_medium',
    'bsc_physics_y3_gate_confidence_low',
    'bsc_physics_y3_gate_uncertainty',
    'bsc_physics_y3_exam_prep_manageable',
    'bsc_physics_y3_exam_prep_challenging',
    'bsc_physics_y3_exam_prep_overwhelming',
    'bsc_physics_y3_exam_prep_low_priority',
    'bsc_physics_y3_exam_retry_willingness',
    'bsc_physics_y3_exam_flexibility',
    'bsc_physics_y3_exam_to_job_pivot',
    'bsc_physics_y3_exam_alternative_openness',
    
    // S3: Financial Reality & Constraints
    'bsc_physics_y3_pg_support_high',
    'bsc_physics_y3_pg_support_medium',
    'bsc_physics_y3_pg_support_low',
    'bsc_physics_y3_pg_support_none',
    'bsc_physics_y3_loan_burden_none',
    'bsc_physics_y3_loan_burden_low',
    'bsc_physics_y3_loan_burden_medium',
    'bsc_physics_y3_loan_burden_high',
    'bsc_physics_y3_income_urgency_very_high',
    'bsc_physics_y3_income_urgency_high',
    'bsc_physics_y3_income_urgency_medium',
    'bsc_physics_y3_income_urgency_low',
    'bsc_physics_y3_family_pressure_low',
    'bsc_physics_y3_family_pressure_medium',
    'bsc_physics_y3_family_pressure_high',
    'bsc_physics_y3_family_pressure_very_high',
    'bsc_physics_y3_comparison_resilience_high',
    'bsc_physics_y3_comparison_anxiety_medium',
    'bsc_physics_y3_comparison_anxiety_high',
    'bsc_physics_y3_comparison_regret',
    'bsc_physics_y3_financial_risk_tolerance_high',
    'bsc_physics_y3_financial_risk_tolerance_medium',
    'bsc_physics_y3_financial_risk_tolerance_low',
    
    // S4: Career Commitment & Identity
    'bsc_physics_y3_physics_commitment_very_high',
    'bsc_physics_y3_physics_commitment_high',
    'bsc_physics_y3_physics_commitment_conditional',
    'bsc_physics_y3_physics_commitment_low',
    'bsc_physics_y3_pivot_data_science_openness',
    'bsc_physics_y3_pivot_tech_openness',
    'bsc_physics_y3_pivot_finance_openness',
    'bsc_physics_y3_pivot_business_openness',
    'bsc_physics_y3_pivot_teaching_openness',
    'bsc_physics_y3_pivot_resistance',
    'bsc_physics_y3_degree_alignment_high',
    'bsc_physics_y3_degree_alignment_medium',
    'bsc_physics_y3_degree_alignment_low',
    'bsc_physics_y3_degree_regret',
    'bsc_physics_y3_physics_identity_pride_high',
    'bsc_physics_y3_physics_identity_pride_medium',
    'bsc_physics_y3_physics_identity_pride_low',
    'bsc_physics_y3_vision_research',
    'bsc_physics_y3_vision_industry_rd',
    'bsc_physics_y3_vision_tech',
    'bsc_physics_y3_vision_teaching',
    'bsc_physics_y3_vision_business',
    'bsc_physics_y3_vision_unclear',
    'bsc_physics_y3_commitment_level_very_high',
    'bsc_physics_y3_commitment_level_high',
    'bsc_physics_y3_commitment_level_medium',
    'bsc_physics_y3_commitment_level_low',
    
    // S5: Application Readiness
    'bsc_physics_y3_portfolio_strength_high',
    'bsc_physics_y3_portfolio_strength_medium',
    'bsc_physics_y3_portfolio_strength_low',
    'bsc_physics_y3_coding_proficiency_high',
    'bsc_physics_y3_coding_proficiency_medium',
    'bsc_physics_y3_coding_proficiency_low',
    'bsc_physics_y3_coding_proficiency_none',
    'bsc_physics_y3_internship_experience_yes',
    'bsc_physics_y3_internship_attempted',
    'bsc_physics_y3_internship_planned',
    'bsc_physics_y3_internship_not_considering',
    'bsc_physics_y3_research_experience_yes',
    'bsc_physics_y3_research_exposure_medium',
    'bsc_physics_y3_research_exposure_none',
    'bsc_physics_y3_skill_coding',
    'bsc_physics_y3_skill_data_analysis',
    'bsc_physics_y3_skill_scientific_writing',
    'bsc_physics_y3_skill_teaching',
    'bsc_physics_y3_skill_building_low',
    'bsc_physics_y3_application_readiness_high',
    'bsc_physics_y3_application_readiness_medium',
    'bsc_physics_y3_application_readiness_low',
    
    // S6: Research vs Industry Clarity
    'bsc_physics_y3_research_interest_very_high',
    'bsc_physics_y3_research_interest_high',
    'bsc_physics_y3_research_interest_medium',
    'bsc_physics_y3_research_interest_low',
    'bsc_physics_y3_industry_interest_very_high',
    'bsc_physics_y3_industry_interest_high',
    'bsc_physics_y3_industry_interest_medium',
    'bsc_physics_y3_industry_interest_low',
    'bsc_physics_y3_phd_interest_very_high',
    'bsc_physics_y3_phd_interest_conditional',
    'bsc_physics_y3_phd_interest_uncertain',
    'bsc_physics_y3_phd_interest_low',
    'bsc_physics_y3_industry_job_interest_high',
    'bsc_physics_y3_industry_job_interest_medium',
    'bsc_physics_y3_industry_job_interest_low',
    'bsc_physics_y3_research_vs_industry_research',
    'bsc_physics_y3_research_vs_industry_research_leaning',
    'bsc_physics_y3_research_vs_industry_industry_leaning',
    'bsc_physics_y3_research_vs_industry_industry',
    'bsc_physics_y3_research_vs_industry_unclear',
    'bsc_physics_y3_work_env_academic',
    'bsc_physics_y3_work_env_industry_rd',
    'bsc_physics_y3_work_env_tech',
    'bsc_physics_y3_work_env_teaching',
    'bsc_physics_y3_work_env_unclear',
    
    // S7: Geographic & Mobility
    'bsc_physics_y3_mobility_very_high',
    'bsc_physics_y3_mobility_high',
    'bsc_physics_y3_mobility_medium',
    'bsc_physics_y3_mobility_low',
    'bsc_physics_y3_metro_necessity_high',
    'bsc_physics_y3_metro_necessity_medium',
    'bsc_physics_y3_metro_necessity_low',
    'bsc_physics_y3_city_preference_mumbai',
    'bsc_physics_y3_city_preference_delhi',
    'bsc_physics_y3_city_preference_bangalore',
    'bsc_physics_y3_city_preference_hyderabad',
    'bsc_physics_y3_city_preference_pune',
    'bsc_physics_y3_city_preference_chennai',
    'bsc_physics_y3_city_preference_kolkata',
    'bsc_physics_y3_city_preference_flexible',
    'bsc_physics_y3_location_constraint_none',
    'bsc_physics_y3_location_constraint_low',
    'bsc_physics_y3_location_constraint_high',
    
    // S8: Pressure & Decision Anxiety
    'bsc_physics_y3_decision_clarity_high',
    'bsc_physics_y3_decision_clarity_medium',
    'bsc_physics_y3_decision_clarity_low',
    'bsc_physics_y3_worry_exam_failure',
    'bsc_physics_y3_worry_financial',
    'bsc_physics_y3_worry_wrong_choice',
    'bsc_physics_y3_worry_time_waste',
    'bsc_physics_y3_worry_family',
    'bsc_physics_y3_worry_comparison',
    'bsc_physics_y3_time_pressure_low',
    'bsc_physics_y3_time_pressure_medium',
    'bsc_physics_y3_time_pressure_high',
    'bsc_physics_y3_time_pressure_very_high',
    'bsc_physics_y3_decision_paralysis_low',
    'bsc_physics_y3_decision_paralysis_medium',
    'bsc_physics_y3_decision_paralysis_high',
    'bsc_physics_y3_support_system_strong',
    'bsc_physics_y3_support_system_medium',
    'bsc_physics_y3_support_system_weak',
    
    // Enhanced Analytics Signals
    'bsc_physics_y3_jam_prep_intensity_very_high',
    'bsc_physics_y3_jam_prep_intensity_high',
    'bsc_physics_y3_jam_prep_intensity_medium',
    'bsc_physics_y3_jam_prep_intensity_low',
    'bsc_physics_y3_jam_prep_intensity_none',
    'bsc_physics_y3_jam_mock_performance_top',
    'bsc_physics_y3_jam_mock_performance_high',
    'bsc_physics_y3_jam_mock_performance_medium',
    'bsc_physics_y3_jam_mock_performance_low',
    'bsc_physics_y3_jam_mock_performance_unknown',
    'bsc_physics_y3_portfolio_computational',
    'bsc_physics_y3_portfolio_experimental',
    'bsc_physics_y3_portfolio_theoretical',
    'bsc_physics_y3_portfolio_data_analysis',
    'bsc_physics_y3_portfolio_none',
    'bsc_physics_y3_portfolio_github_active',
    'bsc_physics_y3_portfolio_github_some',
    'bsc_physics_y3_portfolio_github_none',
  ];

  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name')
    .eq('domain', 'academic')
    .in('signal_name', signalNames);

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bsc-physics] Failed to fetch Y3 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Physics Year 3 signal definitions. Please ensure migrations are run." },
      { status: 500 }
    );
  }

  const signalIds = signalDefs.map(sd => sd.id);
  const signalNameMap = new Map(signalDefs.map(sd => [sd.id, sd.signal_name]));

  // Fetch user signal scores
  const { data: signalScores, error: signalsError } = await supabaseAdmin!
    .from('user_signal_scores')
    .select('signal_id, normalized_score')
    .eq('user_id', userId)
    .eq('version', 1)
    .in('signal_id', signalIds);

  if (signalsError) {
    logger.error("[analytics/bsc-physics] Failed to fetch Y3 signals", signalsError);
    return NextResponse.json(
      { error: `Failed to fetch signals: ${signalsError.message}` },
      { status: 500 }
    );
  }

  // Transform to match expected format
  let academicSignals = (signalScores || []).map(score => ({
    signal_name: signalNameMap.get(score.signal_id) || '',
    aggregated_value: score.normalized_score || 0
  })).filter(s => s.signal_name !== '');

  // If no signals found, try to compute from responses
  if (!academicSignals || academicSignals.length === 0) {
    logger.info("[analytics/bsc-physics] No signals found; computing from responses", { userId, academicYear: 3 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-physics] Error fetching responses', respError);
      return NextResponse.json(
        { error: 'Failed to fetch user responses', details: respError.message },
        { status: 500 }
      );
    }

    if (!responses || responses.length === 0) {
      return NextResponse.json(
        { error: 'No responses found for user. Please complete the assessment first.' },
        { status: 404 }
      );
    }

    // Compute signals from responses using option_signal_map
    const computedSignalMap = new Map<string, number>();
    for (const response of responses) {
      const optionId = response.option_id;
      if (!optionId) continue;

      const { data: mappings, error: mapError } = await supabaseAdmin!
        .from('option_signal_map')
        .select(`
          delta,
          weight,
          signal_definitions!inner (
            signal_name
          )
        `)
        .eq('option_id', optionId);

      if (mapError) {
        logger.warn('[analytics/bsc-physics] Error fetching mappings', { optionId, error: mapError.message });
        continue;
      }

      if (mappings) {
        for (const mapping of mappings) {
          const signalDefs = mapping.signal_definitions as { signal_name: string }[] | { signal_name: string } | null;
          const signalName = Array.isArray(signalDefs) ? signalDefs[0]?.signal_name : signalDefs?.signal_name;
          if (signalName && signalNames.includes(signalName)) {
            const currentValue = computedSignalMap.get(signalName) || 0;
            computedSignalMap.set(signalName, currentValue + ((mapping.delta || 0) * (mapping.weight || 1)));
          }
        }
      }
    }

    // Convert computed signals to academicSignals format
    if (computedSignalMap.size > 0) {
      academicSignals = Array.from(computedSignalMap.entries()).map(([signal_name, aggregated_value]) => ({
        signal_name,
        aggregated_value
      }));
      
      // Cache computed signals for future use (non-blocking)
      cacheComputedSignals(userId, computedSignalMap, signalNames).catch(err => {
        logger.warn('[analytics/bsc-physics] Failed to cache signals (non-critical)', { error: err });
      });
    } else {
      return NextResponse.json(
        { error: "No academic signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
  }

  // Map signals to BScPhysicsY3Signals interface
  const y3Signals: BScPhysicsY3Signals = {
    // Initialize all signals to 0
    theoretical_depth_interest: 0,
    experimental_solid_state: 0,
    theoretical_cosmology: 0,
    experimental_nuclear: 0,
    applied_optics: 0,
    computational_affinity: 0,
    theoretical_stat_mech: 0,
    subject_fatigue: 0,
    research_drive_high: 0,
    industry_application_interest: 0,
    teaching_interest: 0,
    curiosity_without_commitment: 0,
    specialization_clarity_high: 0,
    specialization_clarity_medium: 0,
    specialization_clarity_low: 0,
    experimental_innovation: 0,
    experimental_protocol_comfort: 0,
    data_analysis_preference: 0,
    lab_avoidance: 0,
    theoretical_problem_solving: 0,
    computational_problem_solving: 0,
    experimental_problem_solving: 0,
    applied_problem_solving: 0,
    physics_identity_strong: 0,
    physics_identity_moderate: 0,
    physics_identity_weak: 0,
    jam_prep_early: 0,
    jam_prep_medium: 0,
    jam_prep_late: 0,
    jam_prep_not_started: 0,
    jam_not_considering: 0,
    gate_prep_early: 0,
    gate_prep_medium: 0,
    gate_prep_late: 0,
    gate_prep_not_started: 0,
    gate_not_considering: 0,
    jam_confidence_top_tier: 0,
    jam_confidence_high: 0,
    jam_confidence_medium: 0,
    jam_confidence_low: 0,
    jam_uncertainty: 0,
    gate_confidence_top_tier: 0,
    gate_confidence_high: 0,
    gate_confidence_medium: 0,
    gate_confidence_low: 0,
    gate_uncertainty: 0,
    exam_prep_manageable: 0,
    exam_prep_challenging: 0,
    exam_prep_overwhelming: 0,
    exam_prep_low_priority: 0,
    exam_retry_willingness: 0,
    exam_flexibility: 0,
    exam_to_job_pivot: 0,
    exam_alternative_openness: 0,
    pg_support_high: 0,
    pg_support_medium: 0,
    pg_support_low: 0,
    pg_support_none: 0,
    loan_burden_none: 0,
    loan_burden_low: 0,
    loan_burden_medium: 0,
    loan_burden_high: 0,
    income_urgency_very_high: 0,
    income_urgency_high: 0,
    income_urgency_medium: 0,
    income_urgency_low: 0,
    family_pressure_low: 0,
    family_pressure_medium: 0,
    family_pressure_high: 0,
    family_pressure_very_high: 0,
    comparison_resilience_high: 0,
    comparison_anxiety_medium: 0,
    comparison_anxiety_high: 0,
    comparison_regret: 0,
    financial_risk_tolerance_high: 0,
    financial_risk_tolerance_medium: 0,
    financial_risk_tolerance_low: 0,
    physics_commitment_very_high: 0,
    physics_commitment_high: 0,
    physics_commitment_conditional: 0,
    physics_commitment_low: 0,
    pivot_data_science_openness: 0,
    pivot_tech_openness: 0,
    pivot_finance_openness: 0,
    pivot_business_openness: 0,
    pivot_teaching_openness: 0,
    pivot_resistance: 0,
    degree_alignment_high: 0,
    degree_alignment_medium: 0,
    degree_alignment_low: 0,
    degree_regret: 0,
    physics_identity_pride_high: 0,
    physics_identity_pride_medium: 0,
    physics_identity_pride_low: 0,
    vision_research: 0,
    vision_industry_rd: 0,
    vision_tech: 0,
    vision_teaching: 0,
    vision_business: 0,
    vision_unclear: 0,
    commitment_level_very_high: 0,
    commitment_level_high: 0,
    commitment_level_medium: 0,
    commitment_level_low: 0,
    portfolio_strength_high: 0,
    portfolio_strength_medium: 0,
    portfolio_strength_low: 0,
    coding_proficiency_high: 0,
    coding_proficiency_medium: 0,
    coding_proficiency_low: 0,
    coding_proficiency_none: 0,
    internship_experience_yes: 0,
    internship_attempted: 0,
    internship_planned: 0,
    internship_not_considering: 0,
    research_experience_yes: 0,
    research_exposure_medium: 0,
    research_exposure_none: 0,
    skill_coding: 0,
    skill_data_analysis: 0,
    skill_scientific_writing: 0,
    skill_teaching: 0,
    skill_building_low: 0,
    application_readiness_high: 0,
    application_readiness_medium: 0,
    application_readiness_low: 0,
    research_interest_very_high: 0,
    research_interest_high: 0,
    research_interest_medium: 0,
    research_interest_low: 0,
    industry_interest_very_high: 0,
    industry_interest_high: 0,
    industry_interest_medium: 0,
    industry_interest_low: 0,
    phd_interest_very_high: 0,
    phd_interest_conditional: 0,
    phd_interest_uncertain: 0,
    phd_interest_low: 0,
    industry_job_interest_high: 0,
    industry_job_interest_medium: 0,
    industry_job_interest_low: 0,
    research_vs_industry_research: 0,
    research_vs_industry_research_leaning: 0,
    research_vs_industry_industry_leaning: 0,
    research_vs_industry_industry: 0,
    research_vs_industry_unclear: 0,
    work_env_academic: 0,
    work_env_industry_rd: 0,
    work_env_tech: 0,
    work_env_teaching: 0,
    work_env_unclear: 0,
    mobility_very_high: 0,
    mobility_high: 0,
    mobility_medium: 0,
    mobility_low: 0,
    metro_necessity_high: 0,
    metro_necessity_medium: 0,
    metro_necessity_low: 0,
    city_preference_mumbai: 0,
    city_preference_delhi: 0,
    city_preference_bangalore: 0,
    city_preference_hyderabad: 0,
    city_preference_pune: 0,
    city_preference_chennai: 0,
    city_preference_kolkata: 0,
    city_preference_flexible: 0,
    location_constraint_none: 0,
    location_constraint_low: 0,
    location_constraint_high: 0,
    decision_clarity_high: 0,
    decision_clarity_medium: 0,
    decision_clarity_low: 0,
    worry_exam_failure: 0,
    worry_financial: 0,
    worry_wrong_choice: 0,
    worry_time_waste: 0,
    worry_family: 0,
    worry_comparison: 0,
    time_pressure_low: 0,
    time_pressure_medium: 0,
    time_pressure_high: 0,
    time_pressure_very_high: 0,
    decision_paralysis_low: 0,
    decision_paralysis_medium: 0,
    decision_paralysis_high: 0,
    support_system_strong: 0,
    support_system_medium: 0,
    support_system_weak: 0,
    jam_prep_intensity_very_high: 0,
    jam_prep_intensity_high: 0,
    jam_prep_intensity_medium: 0,
    jam_prep_intensity_low: 0,
    jam_prep_intensity_none: 0,
    jam_mock_performance_top: 0,
    jam_mock_performance_high: 0,
    jam_mock_performance_medium: 0,
    jam_mock_performance_low: 0,
    jam_mock_performance_unknown: 0,
    portfolio_computational: 0,
    portfolio_experimental: 0,
    portfolio_theoretical: 0,
    portfolio_data_analysis: 0,
    portfolio_none: 0,
    portfolio_github_active: 0,
    portfolio_github_some: 0,
    portfolio_github_none: 0,
  };

  // Populate signals from database
  for (const signal of academicSignals) {
    const signalKey = signal.signal_name.replace('bsc_physics_y3_', '') as keyof BScPhysicsY3Signals;
    if (signalKey in y3Signals) {
      y3Signals[signalKey] = Number(signal.aggregated_value) || 0;
    }
  }

  // Compute analytics
  const analytics = computeBScPhysicsY3Analytics(y3Signals);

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

    logger.info('[bsc-physics-y3] Profile data fetched', { hasProfile: Object.keys(profileData).length > 0 });
  } catch (profileFetchError) {
    logger.warn('[bsc-physics-y3] Failed to fetch profile data (non-critical)', { error: (profileFetchError as Error).message });
  }

  // Generate AI descriptions with proper error handling and fallback
  let ai: AIBlock<any>;
  try {
    const aiData = await generateBScPhysicsY3AIDescriptions(analytics, profileData);
    ai = createAISuccessBlock(aiData, 'openai+gemini');
    AIHealthMonitor.recordSuccess('/api/analytics/bsc-physics');
  } catch (aiError) {
    const signalsRecord: Record<string, number> = Object.fromEntries(
      Object.entries(y3Signals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
    );
    ai = await FallbackManager.handleAIFailure(aiError, {
      route: '/api/analytics/bsc-physics',
      degree: 'B.Sc',
      branch: 'Physics',
      year: 3,
      userId,
      analytics,
      signals: signalsRecord,
    });
  }

  const processingTime = Date.now() - startTime;

  return NextResponse.json({
    success: true,
    data: {
      analytics,
      ai: ai, // AIBlock - never null, always has status
    },
    metadata: {
      academic_year: 3,
      generatedAt: new Date().toISOString(),
      userId,
      processingTimeMs: processingTime,
      dataVersion: 1,
      // Legacy field for backward compatibility (deprecated - use ai.status)
      aiEnabled: ai.status === 'success',
    },
  });
}

async function handleYear2(userId: string, startTime: number) {
  // Fetch B.Sc Physics Year 2 signals from database
  const signalNames = [
    // S1: Specialization Discovery
    'bsc_physics_y2_theoretical_depth_comfort',
    'bsc_physics_y2_experimental_preference',
    'bsc_physics_y2_computational_affinity',
    'bsc_physics_y2_quantum_affinity',
    'bsc_physics_y2_applied_orientation',
    'bsc_physics_y2_specialization_clarity',
    // S2: Advanced Math Readiness
    'bsc_physics_y2_linear_algebra_mastery',
    'bsc_physics_y2_differential_equations_competence',
    'bsc_physics_y2_mathematical_affinity',
    'bsc_physics_y2_vector_calculus_strength',
    'bsc_physics_y2_math_struggle_indicator',
    // S3: Research Maturity
    'bsc_physics_y2_research_engagement',
    'bsc_physics_y2_project_enthusiasm',
    'bsc_physics_y2_professor_interaction',
    'bsc_physics_y2_question_formulation',
    'bsc_physics_y2_scientific_writing_affinity',
    // S4: Skill Building Momentum
    'bsc_physics_y2_coding_proficiency',
    'bsc_physics_y2_self_learning_activity',
    'bsc_physics_y2_portfolio_building',
    'bsc_physics_y2_internship_pursuit',
    'bsc_physics_y2_skill_investment_level',
    'bsc_physics_y2_tech_pivot_readiness',
    // S5: Trajectory Calibration
    'bsc_physics_y2_academic_disengagement',
    'bsc_physics_y2_pivot_consideration',
    'bsc_physics_y2_career_uncertainty',
    'bsc_physics_y2_physics_commitment',
    'bsc_physics_y2_performance_satisfaction',
    // S6: Competitive Positioning
    'bsc_physics_y2_exam_preparation_intensity',
    'bsc_physics_y2_competitive_readiness',
    'bsc_physics_y2_top_tier_confidence',
    'bsc_physics_y2_strategic_planning',
    'bsc_physics_y2_stress_resilience',
    // S7: Financial & Time Pressure
    'bsc_physics_y2_financial_pressure',
    'bsc_physics_y2_family_job_expectation',
    'bsc_physics_y2_stipend_acceptance',
    'bsc_physics_y2_loan_burden',
    'bsc_physics_y2_financial_independence_urgency',
    // S8: Resilience & Adaptation
    'bsc_physics_y2_comparison_anxiety',
    'bsc_physics_y2_pivot_openness',
    'bsc_physics_y2_long_term_patience',
  ];

  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name')
    .eq('domain', 'academic')
    .in('signal_name', signalNames);

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bsc-physics] Failed to fetch Y2 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Physics Year 2 signal definitions. Please ensure migrations are run." },
      { status: 500 }
    );
  }

  const signalIds = signalDefs.map(sd => sd.id);
  const signalNameMap = new Map(signalDefs.map(sd => [sd.id, sd.signal_name]));

  const { data: signalScores, error: signalsError } = await supabaseAdmin!
    .from('user_signal_scores')
    .select('signal_id, normalized_score')
    .eq('user_id', userId)
    .eq('version', 1)
    .in('signal_id', signalIds);

  if (signalsError) {
    logger.error("[analytics/bsc-physics] Failed to fetch Y2 signals", signalsError);
    return NextResponse.json(
      { error: `Failed to fetch signals: ${signalsError.message}` },
      { status: 500 }
    );
  }

  let academicSignals = (signalScores || []).map(score => ({
    signal_name: signalNameMap.get(score.signal_id) || '',
    aggregated_value: score.normalized_score || 0
  })).filter(s => s.signal_name !== '');

  // If no signals found, try to compute from responses
  if (!academicSignals || academicSignals.length === 0) {
    logger.info("[analytics/bsc-physics] No signals found; computing from responses", { userId, academicYear: 2 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-physics] Error fetching responses', respError);
      return NextResponse.json(
        { error: 'Failed to fetch user responses', details: respError.message },
        { status: 500 }
      );
    }

    if (!responses || responses.length === 0) {
      return NextResponse.json(
        { error: 'No responses found for user. Please complete the assessment first.' },
        { status: 404 }
      );
    }

    // Compute signals from responses using option_signal_map
    const computedSignalMap = new Map<string, number>();
    for (const response of responses) {
      const optionId = response.option_id;
      if (!optionId) continue;

      const { data: mappings, error: mapError } = await supabaseAdmin!
        .from('option_signal_map')
        .select(`
          delta,
          weight,
          signal_definitions!inner (
            signal_name
          )
        `)
        .eq('option_id', optionId);

      if (mapError) {
        logger.warn('[analytics/bsc-physics] Error fetching mappings', { optionId, error: mapError.message });
        continue;
      }

      if (mappings) {
        for (const mapping of mappings) {
          const signalDefs = mapping.signal_definitions as { signal_name: string }[] | { signal_name: string } | null;
          const signalName = Array.isArray(signalDefs) ? signalDefs[0]?.signal_name : signalDefs?.signal_name;
          if (signalName && signalNames.includes(signalName)) {
            const currentValue = computedSignalMap.get(signalName) || 0;
            computedSignalMap.set(signalName, currentValue + ((mapping.delta || 0) * (mapping.weight || 1)));
          }
        }
      }
    }

    // Convert computed signals to academicSignals format
    if (computedSignalMap.size > 0) {
      academicSignals = Array.from(computedSignalMap.entries()).map(([signal_name, aggregated_value]) => ({
        signal_name,
        aggregated_value
      }));
      
      // Cache computed signals for future use (non-blocking)
      cacheComputedSignals(userId, computedSignalMap, signalNames).catch(err => {
        logger.warn('[analytics/bsc-physics] Failed to cache signals (non-critical)', { error: err });
      });
    } else {
      return NextResponse.json(
        { error: "No academic signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
  }

  // Map signals to BScPhysicsY2Signals interface
  const y2Signals: BScPhysicsY2Signals = {
    theoretical_depth_comfort: 0,
    experimental_preference: 0,
    computational_affinity: 0,
    quantum_affinity: 0,
    applied_orientation: 0,
    specialization_clarity: 0,
    linear_algebra_mastery: 0,
    differential_equations_competence: 0,
    mathematical_affinity: 0,
    vector_calculus_strength: 0,
    math_struggle_indicator: 0,
    research_engagement: 0,
    project_enthusiasm: 0,
    professor_interaction: 0,
    question_formulation: 0,
    scientific_writing_affinity: 0,
    coding_proficiency: 0,
    self_learning_activity: 0,
    portfolio_building: 0,
    internship_pursuit: 0,
    skill_investment_level: 0,
    tech_pivot_readiness: 0,
    academic_disengagement: 0,
    pivot_consideration: 0,
    career_uncertainty: 0,
    physics_commitment: 0,
    performance_satisfaction: 0,
    exam_preparation_intensity: 0,
    competitive_readiness: 0,
    top_tier_confidence: 0,
    strategic_planning: 0,
    stress_resilience: 0,
    financial_pressure: 0,
    family_job_expectation: 0,
    stipend_acceptance: 0,
    loan_burden: 0,
    financial_independence_urgency: 0,
    comparison_anxiety: 0,
    pivot_openness: 0,
    long_term_patience: 0,
  };

  // Populate signals from database
  for (const signal of academicSignals) {
    const signalKey = signal.signal_name.replace('bsc_physics_y2_', '') as keyof BScPhysicsY2Signals;
    if (signalKey in y2Signals) {
      y2Signals[signalKey] = Number(signal.aggregated_value) || 0;
    }
  }

  // Compute analytics
  const analytics = computeBScPhysicsY2Analytics(y2Signals);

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

    logger.info('[bsc-physics-y2] Profile data fetched', { hasProfile: Object.keys(profileData).length > 0 });
  } catch (profileFetchError) {
    logger.warn('[bsc-physics-y2] Failed to fetch profile data (non-critical)', { error: (profileFetchError as Error).message });
  }

  // Generate AI descriptions with proper error handling and fallback
  let ai: AIBlock<any>;
  try {
    const context = buildBScPhysicsY2AIContext(analytics, profileData);
    const aiData = await generateAllBScPhysicsY2AIDescriptions(context, profileData);
    ai = createAISuccessBlock(aiData, 'openai+gemini');
    AIHealthMonitor.recordSuccess('/api/analytics/bsc-physics');
  } catch (aiError) {
    const signalsRecord: Record<string, number> = Object.fromEntries(
      Object.entries(y2Signals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
    );
    ai = await FallbackManager.handleAIFailure(aiError, {
      route: '/api/analytics/bsc-physics',
      degree: 'B.Sc',
      branch: 'Physics',
      year: 2,
      userId,
      analytics,
      signals: signalsRecord,
    });
  }

  const processingTime = Date.now() - startTime;

  return NextResponse.json({
    success: true,
    data: {
      analytics,
      ai: ai, // AIBlock - never null, always has status
    },
    metadata: {
      academic_year: 2,
      generatedAt: new Date().toISOString(),
      userId,
      processingTimeMs: processingTime,
      dataVersion: 1,
      // Legacy field for backward compatibility (deprecated - use ai.status)
      aiEnabled: ai.status === 'success',
    },
  });
}

async function handleYear1(userId: string, startTime: number) {
  // Fetch B.Sc Physics Year 1 signals from database
  const signalNames = [
    // S1: Identity & Choice
    'bsc_physics_y1_choice_clarity',
    'bsc_physics_y1_intrinsic_interest',
    'bsc_physics_y1_engineering_backup',
    'bsc_physics_y1_career_awareness_entry',
    // S2: The Physics Triangle
    'bsc_physics_y1_theoretical_curiosity',
    'bsc_physics_y1_mathematical_comfort',
    'bsc_physics_y1_experimental_affinity',
    'bsc_physics_y1_abstract_visualization',
    // S3: Mathematical Foundation
    'bsc_physics_y1_calculus_comfort',
    'bsc_physics_y1_algebra_strength',
    'bsc_physics_y1_math_anxiety',
    'bsc_physics_y1_derivation_patience',
    // S4: Learning Style
    'bsc_physics_y1_visual_learning',
    'bsc_physics_y1_derivation_learning',
    'bsc_physics_y1_problem_solving_learning',
    'bsc_physics_y1_conceptual_learning',
    // S5: Lab & Experimental
    'bsc_physics_y1_lab_comfort',
    'bsc_physics_y1_instrument_handling',
    'bsc_physics_y1_data_analysis_interest',
    'bsc_physics_y1_error_analysis_patience',
    // S6: Persistence & Frustration
    'bsc_physics_y1_problem_persistence',
    'bsc_physics_y1_confusion_tolerance',
    'bsc_physics_y1_failure_resilience',
    'bsc_physics_y1_learning_patience',
    // S7: Career Orientation
    'bsc_physics_y1_research_interest',
    'bsc_physics_y1_teaching_interest',
    'bsc_physics_y1_industry_interest',
    'bsc_physics_y1_tech_interest',
    'bsc_physics_y1_space_astronomy_passion',
    'bsc_physics_y1_quantum_fascination',
    // S8: Financial & Practical
    'bsc_physics_y1_financial_pressure',
    'bsc_physics_y1_masters_planning',
    'bsc_physics_y1_geographic_flexibility',
    'bsc_physics_y1_scholarship_awareness',
    'bsc_physics_y1_family_support',
  ];

  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name')
    .eq('domain', 'academic')
    .in('signal_name', signalNames);

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bsc-physics] Failed to fetch Y1 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Physics Year 1 signal definitions. Please ensure migrations are run." },
      { status: 500 }
    );
  }

  const signalIds = signalDefs.map(sd => sd.id);
  const signalNameMap = new Map(signalDefs.map(sd => [sd.id, sd.signal_name]));

  const { data: signalScores, error: signalsError } = await supabaseAdmin!
    .from('user_signal_scores')
    .select('signal_id, normalized_score')
    .eq('user_id', userId)
    .eq('version', 1)
    .in('signal_id', signalIds);

  if (signalsError) {
    logger.error("[analytics/bsc-physics] Failed to fetch Y1 signals", signalsError);
    return NextResponse.json(
      { error: `Failed to fetch signals: ${signalsError.message}` },
      { status: 500 }
    );
  }

  let academicSignals = (signalScores || []).map(score => ({
    signal_name: signalNameMap.get(score.signal_id) || '',
    aggregated_value: score.normalized_score || 0
  })).filter(s => s.signal_name !== '');

  // If no signals found, try to compute from responses
  if (!academicSignals || academicSignals.length === 0) {
    logger.info("[analytics/bsc-physics] No signals found; computing from responses", { userId, academicYear: 1 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-physics] Error fetching responses', respError);
      return NextResponse.json(
        { error: 'Failed to fetch user responses', details: respError.message },
        { status: 500 }
      );
    }

    if (!responses || responses.length === 0) {
      return NextResponse.json(
        { error: 'No responses found for user. Please complete the assessment first.' },
        { status: 404 }
      );
    }

    // Compute signals from responses using option_signal_map
    const computedSignalMap = new Map<string, number>();
    for (const response of responses) {
      const optionId = response.option_id;
      if (!optionId) continue;

      const { data: mappings, error: mapError } = await supabaseAdmin!
        .from('option_signal_map')
        .select(`
          delta,
          weight,
          signal_definitions!inner (
            signal_name
          )
        `)
        .eq('option_id', optionId);

      if (mapError) {
        logger.warn('[analytics/bsc-physics] Error fetching mappings', { optionId, error: mapError.message });
        continue;
      }

      if (mappings) {
        for (const mapping of mappings) {
          const signalDefs = mapping.signal_definitions as { signal_name: string }[] | { signal_name: string } | null;
          const signalName = Array.isArray(signalDefs) ? signalDefs[0]?.signal_name : signalDefs?.signal_name;
          if (signalName && signalNames.includes(signalName)) {
            const currentValue = computedSignalMap.get(signalName) || 0;
            computedSignalMap.set(signalName, currentValue + ((mapping.delta || 0) * (mapping.weight || 1)));
          }
        }
      }
    }

    // Convert computed signals to academicSignals format
    if (computedSignalMap.size > 0) {
      academicSignals = Array.from(computedSignalMap.entries()).map(([signal_name, aggregated_value]) => ({
        signal_name,
        aggregated_value
      }));
      
      // Cache computed signals for future use (non-blocking)
      cacheComputedSignals(userId, computedSignalMap, signalNames).catch(err => {
        logger.warn('[analytics/bsc-physics] Failed to cache signals (non-critical)', { error: err });
      });
    } else {
      return NextResponse.json(
        { error: "No academic signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
  }

  // Map signals to BScPhysicsY1Signals interface
  const y1Signals: BScPhysicsY1Signals = {
    choice_clarity: 0,
    intrinsic_interest: 0,
    engineering_backup: 0,
    career_awareness_entry: 0,
    theoretical_curiosity: 0,
    mathematical_comfort: 0,
    experimental_affinity: 0,
    abstract_visualization: 0,
    calculus_comfort: 0,
    algebra_strength: 0,
    math_anxiety: 0,
    derivation_patience: 0,
    visual_learning: 0,
    derivation_learning: 0,
    problem_solving_learning: 0,
    conceptual_learning: 0,
    lab_comfort: 0,
    instrument_handling: 0,
    data_analysis_interest: 0,
    error_analysis_patience: 0,
    problem_persistence: 0,
    confusion_tolerance: 0,
    failure_resilience: 0,
    learning_patience: 0,
    research_interest: 0,
    teaching_interest: 0,
    industry_interest: 0,
    tech_interest: 0,
    space_astronomy_passion: 0,
    quantum_fascination: 0,
    financial_pressure: 0,
    masters_planning: 0,
    geographic_flexibility: 0,
    scholarship_awareness: 0,
    family_support: 0,
  };

  // Populate signals from database
  for (const signal of academicSignals) {
    const signalKey = signal.signal_name.replace('bsc_physics_y1_', '') as keyof BScPhysicsY1Signals;
    if (signalKey in y1Signals) {
      y1Signals[signalKey] = Number(signal.aggregated_value) || 0;
    }
  }

  // Compute analytics
  const analytics = computeBScPhysicsY1Analytics(y1Signals);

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

    logger.info('[bsc-physics-y1] Profile data fetched', { hasProfile: Object.keys(profileData).length > 0 });
  } catch (profileFetchError) {
    logger.warn('[bsc-physics-y1] Failed to fetch profile data (non-critical)', { error: (profileFetchError as Error).message });
  }

  // Generate AI descriptions with proper error handling and fallback
  let ai: AIBlock<any>;
  try {
    const context = buildBScPhysicsY1AIContext(analytics, undefined, profileData);
    const aiData = await generateAllBScPhysicsY1AIDescriptions(context, profileData);
    ai = createAISuccessBlock(aiData, 'openai+gemini');
    AIHealthMonitor.recordSuccess('/api/analytics/bsc-physics');
  } catch (aiError) {
    const signalsRecord: Record<string, number> = Object.fromEntries(
      Object.entries(y1Signals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
    );
    ai = await FallbackManager.handleAIFailure(aiError, {
      route: '/api/analytics/bsc-physics',
      degree: 'B.Sc',
      branch: 'Physics',
      year: 1,
      userId,
      analytics,
      signals: signalsRecord,
    });
  }

  const processingTime = Date.now() - startTime;

  return NextResponse.json({
    success: true,
    data: {
      analytics,
      ai: ai, // AIBlock - never null, always has status
    },
    metadata: {
      academic_year: 1,
      generatedAt: new Date().toISOString(),
      userId,
      processingTimeMs: processingTime,
      dataVersion: 1,
      // Legacy field for backward compatibility (deprecated - use ai.status)
      aiEnabled: ai.status === 'success',
    },
  });
}
