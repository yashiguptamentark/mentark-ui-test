/**
 * B.Sc Chemistry Analytics API Route
 * 
 * Returns B.Sc Chemistry-specific analytics for Years 1, 2, and 3.
 * Uses B.Sc Chemistry Analytics Engines (deterministic, no AI in computation).
 * Mirrors B.Sc Physics API route structure.
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBScChemistryY3Analytics, BScChemistryY3Signals } from "@/lib/analytics/bsc-chemistry-y3-analytics";
import { computeBScChemistryY2Analytics, BScChemistryY2Signals } from "@/lib/analytics/bsc-chemistry-y2-analytics";
import { computeBScChemistryY1Analytics, BScChemistryY1Signals } from "@/lib/analytics/bsc-chemistry-y1-analytics";
import { generateAllBScChemistryY1AIDescriptions } from "@/lib/ai/bscChemistryY1AILanguageLayer";
import { buildBScChemistryY1AIContext } from "@/lib/ai/bscChemistryY1AIContextBuilder";
import { generateAllBScChemistryY2AIDescriptions } from "@/lib/ai/bscChemistryY2AILanguageLayer";
import { buildBScChemistryY2AIContext } from "@/lib/ai/bscChemistryY2AIContextBuilder";
import { logger } from "@/lib/utils/logger";
import { FallbackManager } from "@/lib/ai/fallbackManager";
import { AIHealthMonitor } from "@/lib/monitoring/aiHealth";
import { AIBlock, createAISuccessBlock } from "@/lib/ai/contracts/AIBlock";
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
        { error: "B.Sc Chemistry analytics currently supports Years 1, 2, and 3 only" },
        { status: 400 }
      );
    }

    // Cache key includes endpoint, userId, and academicYear (2 hour TTL)
    const cacheKey = generateCacheKey('analytics:bsc-chemistry', userId, academicYear);
    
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
    logger.error("[analytics/bsc-chemistry] Error building analytics", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to build B.Sc Chemistry analytics",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

async function handleYear3(userId: string, startTime: number) {
  // Year 3 signals - All Y3-specific signals from migration 088
  const signalNames = [
    // S1: Specialization Clarity (15 signals)
    'organic_specialization_interest',
    'inorganic_specialization_interest',
    'physical_specialization_interest',
    'analytical_specialization_interest',
    'industrial_chemistry_interest',
    'computational_chemistry_interest',
    'green_chemistry_interest',
    'specialization_clarity_high',
    'specialization_clarity_medium',
    'specialization_clarity_low',
    'subject_fatigue_chemistry',
    'chemistry_commitment_very_high',
    'chemistry_commitment_high',
    'chemistry_commitment_medium',
    'chemistry_commitment_low',
    'chemistry_identity_strong',
    // S2: Competitive Exam Readiness (20 signals)
    'gate_chemistry_prep_early',
    'gate_chemistry_prep_medium',
    'gate_chemistry_prep_late',
    'gate_chemistry_prep_not_started',
    'gate_chemistry_not_considering',
    'csir_net_prep_early',
    'csir_net_prep_medium',
    'csir_net_prep_late',
    'csir_net_prep_not_started',
    'csir_net_not_considering',
    'gate_chemistry_confidence_top_tier',
    'gate_chemistry_confidence_high',
    'gate_chemistry_confidence_medium',
    'gate_chemistry_confidence_low',
    'csir_net_confidence_top_tier',
    'csir_net_confidence_high',
    'csir_net_confidence_medium',
    'csir_net_confidence_low',
    'exam_prep_manageable',
    'exam_prep_challenging',
    'exam_prep_overwhelming',
    'exam_retry_willingness',
    // S3: Financial Reality (15 signals)
    'pg_support_high',
    'pg_support_medium',
    'pg_support_low',
    'pg_support_none',
    'loan_burden_none',
    'loan_burden_low',
    'loan_burden_medium',
    'loan_burden_high',
    'income_urgency_very_high',
    'income_urgency_high',
    'income_urgency_medium',
    'income_urgency_low',
    'family_pressure_low',
    'family_pressure_medium',
    'family_pressure_high',
    'comparison_anxiety_chemistry',
    'financial_risk_tolerance_high',
    'financial_risk_tolerance_medium',
    'financial_risk_tolerance_low',
    // S4: Career Commitment (20 signals)
    'chemistry_commitment_conditional',
    'pivot_data_science_openness',
    'pivot_tech_openness',
    'pivot_pharma_industry_openness',
    'pivot_teaching_openness',
    'pivot_mba_openness',
    'pivot_resistance',
    'chemistry_identity_pride_high',
    'chemistry_identity_pride_medium',
    'chemistry_identity_pride_low',
    'degree_alignment_high',
    'degree_alignment_medium',
    'degree_alignment_low',
    'degree_regret_chemistry',
    'vision_research',
    'vision_industry_rd',
    'vision_pharma',
    'vision_teaching',
    'vision_unclear',
    // S5: Application Readiness (15 signals)
    'portfolio_strength_high',
    'portfolio_strength_medium',
    'portfolio_strength_low',
    'coding_proficiency_high',
    'coding_proficiency_medium',
    'coding_proficiency_low',
    'coding_proficiency_none',
    'internship_experience_yes',
    'internship_attempted',
    'internship_planned',
    'internship_not_considering',
    'research_experience_yes',
    'research_exposure_medium',
    'research_exposure_none',
    'skill_coding',
    'skill_data_analysis',
    'skill_scientific_writing',
    'skill_lab_techniques',
    'skill_teaching',
    'application_readiness_high',
    'application_readiness_medium',
    'application_readiness_low',
    // S6: Research vs Industry (12 signals)
    'research_interest_very_high',
    'research_interest_high',
    'research_interest_medium',
    'research_interest_low',
    'industry_interest_very_high',
    'industry_interest_high',
    'industry_interest_medium',
    'industry_interest_low',
    'phd_interest_very_high',
    'phd_interest_conditional',
    'phd_interest_uncertain',
    'phd_interest_low',
    'industry_job_interest_high',
    'industry_job_interest_medium',
    'research_vs_industry_research',
    'research_vs_industry_research_leaning',
    'research_vs_industry_industry_leaning',
    'research_vs_industry_industry',
    'research_vs_industry_unclear',
    'work_env_academic',
    'work_env_industry_rd',
    'work_env_pharma',
    'work_env_teaching',
    'work_env_unclear',
    // S7: Geographic & Mobility (10 signals)
    'mobility_very_high',
    'mobility_high',
    'mobility_medium',
    'mobility_low',
    'metro_necessity_high',
    'metro_necessity_medium',
    'metro_necessity_low',
    'city_preference_mumbai',
    'city_preference_delhi',
    'city_preference_bangalore',
    'city_preference_hyderabad',
    'city_preference_pune',
    'city_preference_chennai',
    'city_preference_kolkata',
    'city_preference_flexible',
    'location_constraint_none',
    'location_constraint_low',
    'location_constraint_high',
    // S8: Decision Anxiety (12 signals)
    'decision_clarity_high',
    'decision_clarity_medium',
    'decision_clarity_low',
    'worry_exam_failure',
    'worry_financial',
    'worry_wrong_choice',
    'worry_time_waste',
    'worry_family',
    'worry_comparison',
    'time_pressure_low',
    'time_pressure_medium',
    'time_pressure_high',
    'time_pressure_very_high',
    'decision_paralysis_low',
    'decision_paralysis_medium',
    'decision_paralysis_high',
    'support_system_strong',
    'support_system_medium',
    'support_system_weak',
    // S9: Year 3 Academic Signals (from previous migrations)
    'advanced_synthesis_reasoning',
    'research_methodology_chemistry',
    'green_chemistry_orientation',
    'career_specialization_readiness_chemistry',
  ];

  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name, domain')
    .in('signal_name', signalNames);

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bsc-chemistry] Failed to fetch Y3 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Chemistry Year 3 signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bsc-chemistry] Failed to fetch Y3 signals", signalsError);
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
    logger.info("[analytics/bsc-chemistry] No signals found; computing from responses", { userId, academicYear: 3 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-chemistry] Error fetching responses', respError);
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
        logger.warn('[analytics/bsc-chemistry] Error fetching mappings', { optionId, error: mapError.message });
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
        logger.warn('[analytics/bsc-chemistry] Failed to cache signals (non-critical)', { error: err });
      });
    } else {
      return NextResponse.json(
        { error: "No academic signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
  }

  // Map signals to BScChemistryY3Signals interface
  const signalScoresMap = new Map<string, number>();
  academicSignals.forEach(signal => {
    signalScoresMap.set(signal.signal_name, signal.aggregated_value);
  });

  // Create signals object - map all Y3-specific signals
  const y3Signals: BScChemistryY3Signals = {
    // S1: Specialization Clarity
    organic_specialization_interest: signalScoresMap.get('organic_specialization_interest') || 0,
    inorganic_specialization_interest: signalScoresMap.get('inorganic_specialization_interest') || 0,
    physical_specialization_interest: signalScoresMap.get('physical_specialization_interest') || 0,
    analytical_specialization_interest: signalScoresMap.get('analytical_specialization_interest') || 0,
    industrial_chemistry_interest: signalScoresMap.get('industrial_chemistry_interest') || 0,
    computational_chemistry_interest: signalScoresMap.get('computational_chemistry_interest') || 0,
    green_chemistry_interest: signalScoresMap.get('green_chemistry_interest') || 0,
    specialization_clarity_high: signalScoresMap.get('specialization_clarity_high') || 0,
    specialization_clarity_medium: signalScoresMap.get('specialization_clarity_medium') || 0,
    specialization_clarity_low: signalScoresMap.get('specialization_clarity_low') || 0,
    subject_fatigue_chemistry: signalScoresMap.get('subject_fatigue_chemistry') || 0,
    chemistry_commitment_very_high: signalScoresMap.get('chemistry_commitment_very_high') || 0,
    chemistry_commitment_high: signalScoresMap.get('chemistry_commitment_high') || 0,
    chemistry_commitment_medium: signalScoresMap.get('chemistry_commitment_medium') || 0,
    chemistry_commitment_low: signalScoresMap.get('chemistry_commitment_low') || 0,
    chemistry_commitment_conditional: signalScoresMap.get('chemistry_commitment_conditional') || 0,
    chemistry_identity_strong: signalScoresMap.get('chemistry_identity_strong') || 0,
    // S2: Competitive Exam Readiness
    gate_chemistry_prep_early: signalScoresMap.get('gate_chemistry_prep_early') || 0,
    gate_chemistry_prep_medium: signalScoresMap.get('gate_chemistry_prep_medium') || 0,
    gate_chemistry_prep_late: signalScoresMap.get('gate_chemistry_prep_late') || 0,
    gate_chemistry_prep_not_started: signalScoresMap.get('gate_chemistry_prep_not_started') || 0,
    gate_chemistry_not_considering: signalScoresMap.get('gate_chemistry_not_considering') || 0,
    csir_net_prep_early: signalScoresMap.get('csir_net_prep_early') || 0,
    csir_net_prep_medium: signalScoresMap.get('csir_net_prep_medium') || 0,
    csir_net_prep_late: signalScoresMap.get('csir_net_prep_late') || 0,
    csir_net_prep_not_started: signalScoresMap.get('csir_net_prep_not_started') || 0,
    csir_net_not_considering: signalScoresMap.get('csir_net_not_considering') || 0,
    gate_chemistry_confidence_top_tier: signalScoresMap.get('gate_chemistry_confidence_top_tier') || 0,
    gate_chemistry_confidence_high: signalScoresMap.get('gate_chemistry_confidence_high') || 0,
    gate_chemistry_confidence_medium: signalScoresMap.get('gate_chemistry_confidence_medium') || 0,
    gate_chemistry_confidence_low: signalScoresMap.get('gate_chemistry_confidence_low') || 0,
    csir_net_confidence_top_tier: signalScoresMap.get('csir_net_confidence_top_tier') || 0,
    csir_net_confidence_high: signalScoresMap.get('csir_net_confidence_high') || 0,
    csir_net_confidence_medium: signalScoresMap.get('csir_net_confidence_medium') || 0,
    csir_net_confidence_low: signalScoresMap.get('csir_net_confidence_low') || 0,
    exam_prep_manageable: signalScoresMap.get('exam_prep_manageable') || 0,
    exam_prep_challenging: signalScoresMap.get('exam_prep_challenging') || 0,
    exam_prep_overwhelming: signalScoresMap.get('exam_prep_overwhelming') || 0,
    exam_retry_willingness: signalScoresMap.get('exam_retry_willingness') || 0,
    // S3: Financial Reality
    pg_support_high: signalScoresMap.get('pg_support_high') || 0,
    pg_support_medium: signalScoresMap.get('pg_support_medium') || 0,
    pg_support_low: signalScoresMap.get('pg_support_low') || 0,
    pg_support_none: signalScoresMap.get('pg_support_none') || 0,
    loan_burden_none: signalScoresMap.get('loan_burden_none') || 0,
    loan_burden_low: signalScoresMap.get('loan_burden_low') || 0,
    loan_burden_medium: signalScoresMap.get('loan_burden_medium') || 0,
    loan_burden_high: signalScoresMap.get('loan_burden_high') || 0,
    income_urgency_very_high: signalScoresMap.get('income_urgency_very_high') || 0,
    income_urgency_high: signalScoresMap.get('income_urgency_high') || 0,
    income_urgency_medium: signalScoresMap.get('income_urgency_medium') || 0,
    income_urgency_low: signalScoresMap.get('income_urgency_low') || 0,
    family_pressure_low: signalScoresMap.get('family_pressure_low') || 0,
    family_pressure_medium: signalScoresMap.get('family_pressure_medium') || 0,
    family_pressure_high: signalScoresMap.get('family_pressure_high') || 0,
    comparison_anxiety_chemistry: signalScoresMap.get('comparison_anxiety_chemistry') || 0,
    financial_risk_tolerance_high: signalScoresMap.get('financial_risk_tolerance_high') || 0,
    financial_risk_tolerance_medium: signalScoresMap.get('financial_risk_tolerance_medium') || 0,
    financial_risk_tolerance_low: signalScoresMap.get('financial_risk_tolerance_low') || 0,
    // S4: Career Commitment
    pivot_data_science_openness: signalScoresMap.get('pivot_data_science_openness') || 0,
    pivot_tech_openness: signalScoresMap.get('pivot_tech_openness') || 0,
    pivot_pharma_industry_openness: signalScoresMap.get('pivot_pharma_industry_openness') || 0,
    pivot_teaching_openness: signalScoresMap.get('pivot_teaching_openness') || 0,
    pivot_mba_openness: signalScoresMap.get('pivot_mba_openness') || 0,
    pivot_resistance: signalScoresMap.get('pivot_resistance') || 0,
    chemistry_identity_pride_high: signalScoresMap.get('chemistry_identity_pride_high') || 0,
    chemistry_identity_pride_medium: signalScoresMap.get('chemistry_identity_pride_medium') || 0,
    chemistry_identity_pride_low: signalScoresMap.get('chemistry_identity_pride_low') || 0,
    degree_alignment_high: signalScoresMap.get('degree_alignment_high') || 0,
    degree_alignment_medium: signalScoresMap.get('degree_alignment_medium') || 0,
    degree_alignment_low: signalScoresMap.get('degree_alignment_low') || 0,
    degree_regret_chemistry: signalScoresMap.get('degree_regret_chemistry') || 0,
    vision_research: signalScoresMap.get('vision_research') || 0,
    vision_industry_rd: signalScoresMap.get('vision_industry_rd') || 0,
    vision_pharma: signalScoresMap.get('vision_pharma') || 0,
    vision_teaching: signalScoresMap.get('vision_teaching') || 0,
    vision_unclear: signalScoresMap.get('vision_unclear') || 0,
    // S5: Application Readiness
    portfolio_strength_high: signalScoresMap.get('portfolio_strength_high') || 0,
    portfolio_strength_medium: signalScoresMap.get('portfolio_strength_medium') || 0,
    portfolio_strength_low: signalScoresMap.get('portfolio_strength_low') || 0,
    coding_proficiency_high: signalScoresMap.get('coding_proficiency_high') || 0,
    coding_proficiency_medium: signalScoresMap.get('coding_proficiency_medium') || 0,
    coding_proficiency_low: signalScoresMap.get('coding_proficiency_low') || 0,
    coding_proficiency_none: signalScoresMap.get('coding_proficiency_none') || 0,
    internship_experience_yes: signalScoresMap.get('internship_experience_yes') || 0,
    internship_attempted: signalScoresMap.get('internship_attempted') || 0,
    internship_planned: signalScoresMap.get('internship_planned') || 0,
    internship_not_considering: signalScoresMap.get('internship_not_considering') || 0,
    research_experience_yes: signalScoresMap.get('research_experience_yes') || 0,
    research_exposure_medium: signalScoresMap.get('research_exposure_medium') || 0,
    research_exposure_none: signalScoresMap.get('research_exposure_none') || 0,
    skill_coding: signalScoresMap.get('skill_coding') || 0,
    skill_data_analysis: signalScoresMap.get('skill_data_analysis') || 0,
    skill_scientific_writing: signalScoresMap.get('skill_scientific_writing') || 0,
    skill_lab_techniques: signalScoresMap.get('skill_lab_techniques') || 0,
    skill_teaching: signalScoresMap.get('skill_teaching') || 0,
    application_readiness_high: signalScoresMap.get('application_readiness_high') || 0,
    application_readiness_medium: signalScoresMap.get('application_readiness_medium') || 0,
    application_readiness_low: signalScoresMap.get('application_readiness_low') || 0,
    // S6: Research vs Industry
    research_interest_very_high: signalScoresMap.get('research_interest_very_high') || 0,
    research_interest_high: signalScoresMap.get('research_interest_high') || 0,
    research_interest_medium: signalScoresMap.get('research_interest_medium') || 0,
    research_interest_low: signalScoresMap.get('research_interest_low') || 0,
    industry_interest_very_high: signalScoresMap.get('industry_interest_very_high') || 0,
    industry_interest_high: signalScoresMap.get('industry_interest_high') || 0,
    industry_interest_medium: signalScoresMap.get('industry_interest_medium') || 0,
    industry_interest_low: signalScoresMap.get('industry_interest_low') || 0,
    phd_interest_very_high: signalScoresMap.get('phd_interest_very_high') || 0,
    phd_interest_conditional: signalScoresMap.get('phd_interest_conditional') || 0,
    phd_interest_uncertain: signalScoresMap.get('phd_interest_uncertain') || 0,
    phd_interest_low: signalScoresMap.get('phd_interest_low') || 0,
    industry_job_interest_high: signalScoresMap.get('industry_job_interest_high') || 0,
    industry_job_interest_medium: signalScoresMap.get('industry_job_interest_medium') || 0,
    research_vs_industry_research: signalScoresMap.get('research_vs_industry_research') || 0,
    research_vs_industry_research_leaning: signalScoresMap.get('research_vs_industry_research_leaning') || 0,
    research_vs_industry_industry_leaning: signalScoresMap.get('research_vs_industry_industry_leaning') || 0,
    research_vs_industry_industry: signalScoresMap.get('research_vs_industry_industry') || 0,
    research_vs_industry_unclear: signalScoresMap.get('research_vs_industry_unclear') || 0,
    work_env_academic: signalScoresMap.get('work_env_academic') || 0,
    work_env_industry_rd: signalScoresMap.get('work_env_industry_rd') || 0,
    work_env_pharma: signalScoresMap.get('work_env_pharma') || 0,
    work_env_teaching: signalScoresMap.get('work_env_teaching') || 0,
    work_env_unclear: signalScoresMap.get('work_env_unclear') || 0,
    // S7: Geographic & Mobility
    mobility_very_high: signalScoresMap.get('mobility_very_high') || 0,
    mobility_high: signalScoresMap.get('mobility_high') || 0,
    mobility_medium: signalScoresMap.get('mobility_medium') || 0,
    mobility_low: signalScoresMap.get('mobility_low') || 0,
    metro_necessity_high: signalScoresMap.get('metro_necessity_high') || 0,
    metro_necessity_medium: signalScoresMap.get('metro_necessity_medium') || 0,
    metro_necessity_low: signalScoresMap.get('metro_necessity_low') || 0,
    city_preference_mumbai: signalScoresMap.get('city_preference_mumbai') || 0,
    city_preference_delhi: signalScoresMap.get('city_preference_delhi') || 0,
    city_preference_bangalore: signalScoresMap.get('city_preference_bangalore') || 0,
    city_preference_hyderabad: signalScoresMap.get('city_preference_hyderabad') || 0,
    city_preference_pune: signalScoresMap.get('city_preference_pune') || 0,
    city_preference_chennai: signalScoresMap.get('city_preference_chennai') || 0,
    city_preference_kolkata: signalScoresMap.get('city_preference_kolkata') || 0,
    city_preference_flexible: signalScoresMap.get('city_preference_flexible') || 0,
    location_constraint_none: signalScoresMap.get('location_constraint_none') || 0,
    location_constraint_low: signalScoresMap.get('location_constraint_low') || 0,
    location_constraint_high: signalScoresMap.get('location_constraint_high') || 0,
    // S8: Decision Anxiety
    decision_clarity_high: signalScoresMap.get('decision_clarity_high') || 0,
    decision_clarity_medium: signalScoresMap.get('decision_clarity_medium') || 0,
    decision_clarity_low: signalScoresMap.get('decision_clarity_low') || 0,
    worry_exam_failure: signalScoresMap.get('worry_exam_failure') || 0,
    worry_financial: signalScoresMap.get('worry_financial') || 0,
    worry_wrong_choice: signalScoresMap.get('worry_wrong_choice') || 0,
    worry_time_waste: signalScoresMap.get('worry_time_waste') || 0,
    worry_family: signalScoresMap.get('worry_family') || 0,
    worry_comparison: signalScoresMap.get('worry_comparison') || 0,
    time_pressure_low: signalScoresMap.get('time_pressure_low') || 0,
    time_pressure_medium: signalScoresMap.get('time_pressure_medium') || 0,
    time_pressure_high: signalScoresMap.get('time_pressure_high') || 0,
    time_pressure_very_high: signalScoresMap.get('time_pressure_very_high') || 0,
    decision_paralysis_low: signalScoresMap.get('decision_paralysis_low') || 0,
    decision_paralysis_medium: signalScoresMap.get('decision_paralysis_medium') || 0,
    decision_paralysis_high: signalScoresMap.get('decision_paralysis_high') || 0,
    support_system_strong: signalScoresMap.get('support_system_strong') || 0,
    support_system_medium: signalScoresMap.get('support_system_medium') || 0,
    support_system_weak: signalScoresMap.get('support_system_weak') || 0,
    // S9: Year 3 Academic Signals
    advanced_synthesis_reasoning: signalScoresMap.get('advanced_synthesis_reasoning') || 0,
    research_methodology_chemistry: signalScoresMap.get('research_methodology_chemistry') || 0,
    green_chemistry_orientation: signalScoresMap.get('green_chemistry_orientation') || 0,
    career_specialization_readiness_chemistry: signalScoresMap.get('career_specialization_readiness_chemistry') || 0,
  };

  // Compute analytics
  const analytics = computeBScChemistryY3Analytics(y3Signals);

  // Generate AI descriptions with proper error handling and fallback
  let ai: AIBlock<any>;
  try {
    // Import AI context builder and language layer
    const { buildBScChemistryY3AIContext } = await import('@/lib/ai/bscChemistryY3AIContextBuilder');
    const { generateAllBScChemistryY3AIDescriptions } = await import('@/lib/ai/bscChemistryY3AILanguageLayer');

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

      logger.info('[bsc-chemistry-y3] Profile data fetched', { hasProfile: Object.keys(profileData).length > 0 });
    } catch (profileFetchError) {
      logger.warn('[bsc-chemistry-y3] Failed to fetch profile data (non-critical)', { error: (profileFetchError as Error).message });
    }

    // Build AI context
    const aiContext = buildBScChemistryY3AIContext(analytics, profileData);

    // Generate all AI descriptions
    const aiDescriptions = await generateAllBScChemistryY3AIDescriptions(aiContext, profileData);

    ai = createAISuccessBlock({ 
      analytics: analytics.recommended_paths,
      ai_descriptions: aiDescriptions,
    }, 'openai+gemini');
    AIHealthMonitor.recordSuccess('/api/analytics/bsc-chemistry');
  } catch (aiError) {
    const signalsRecord: Record<string, number> = Object.fromEntries(
      Object.entries(y3Signals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
    );
    ai = await FallbackManager.handleAIFailure(aiError, {
      route: '/api/analytics/bsc-chemistry',
      degree: 'B.Sc',
      branch: 'Chemistry',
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
      ai: ai,
    },
    metadata: {
      academic_year: 3,
      generatedAt: new Date().toISOString(),
      userId,
      processingTimeMs: processingTime,
      dataVersion: 1,
      aiEnabled: ai.status === 'success',
    },
  });
}

async function handleYear2(userId: string, startTime: number) {
  // Year 2 signals - Chemistry Y2-specific signals from migration 085
  const signalNames = [
    // S1: Specialization Discovery (Chemistry-specific)
    'organic_chemistry_affinity',
    'inorganic_chemistry_affinity',
    'physical_chemistry_affinity',
    'analytical_chemistry_affinity',
    'industrial_orientation',
    'specialization_clarity',
    // S2: Advanced Chemical Skills
    'analytical_thinking_chemistry',
    'synthesis_planning',
    'spectroscopic_interpretation',
    'industrial_application_awareness',
    // S3: Research Maturity
    'research_engagement',
    'project_enthusiasm',
    'professor_interaction',
    'question_formulation',
    'scientific_writing_affinity',
    // S4: Skill Building Momentum
    'coding_proficiency',
    'self_learning_activity',
    'portfolio_building',
    'internship_pursuit',
    'skill_investment_level',
    'tech_pivot_readiness',
    // S5: Trajectory Calibration
    'academic_disengagement',
    'pivot_consideration',
    'career_uncertainty',
    'chemistry_commitment',
    'performance_satisfaction',
    // S6: Competitive Positioning
    'exam_preparation_intensity',
    'competitive_readiness',
    'top_tier_confidence',
    'strategic_planning',
    'stress_resilience',
    // S7: Financial & Time Pressure
    'financial_pressure',
    'family_job_expectation',
    'stipend_acceptance',
    'loan_burden',
    'financial_independence_urgency',
    // S8: Resilience & Adaptation
    'comparison_anxiety',
    'pivot_openness',
    'long_term_patience',
  ];

  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name, domain')
    .in('signal_name', signalNames);

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bsc-chemistry] Failed to fetch Y2 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Chemistry Year 2 signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bsc-chemistry] Failed to fetch Y2 signals", signalsError);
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
    logger.info("[analytics/bsc-chemistry] No signals found; computing from responses", { userId, academicYear: 2 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-chemistry] Error fetching responses', respError);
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
        logger.warn('[analytics/bsc-chemistry] Error fetching mappings', { optionId, error: mapError.message });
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
        logger.warn('[analytics/bsc-chemistry] Failed to cache signals (non-critical)', { error: err });
      });
    } else {
      return NextResponse.json(
        { error: "No academic signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
  }

  // Map signals to BScChemistryY2Signals interface
  const signalScoresMap = new Map<string, number>();
  academicSignals.forEach(signal => {
    signalScoresMap.set(signal.signal_name, signal.aggregated_value);
  });

  const y2Signals: BScChemistryY2Signals = {
    // S1: Specialization Discovery
    organic_chemistry_affinity: signalScoresMap.get('organic_chemistry_affinity') || 0,
    inorganic_chemistry_affinity: signalScoresMap.get('inorganic_chemistry_affinity') || 0,
    physical_chemistry_affinity: signalScoresMap.get('physical_chemistry_affinity') || 0,
    analytical_chemistry_affinity: signalScoresMap.get('analytical_chemistry_affinity') || 0,
    industrial_orientation: signalScoresMap.get('industrial_orientation') || 0,
    specialization_clarity: signalScoresMap.get('specialization_clarity') || 0,
    // S2: Advanced Chemical Skills
    analytical_thinking_chemistry: signalScoresMap.get('analytical_thinking_chemistry') || 0,
    synthesis_planning: signalScoresMap.get('synthesis_planning') || 0,
    spectroscopic_interpretation: signalScoresMap.get('spectroscopic_interpretation') || 0,
    industrial_application_awareness: signalScoresMap.get('industrial_application_awareness') || 0,
    // S3: Research Maturity
    research_engagement: signalScoresMap.get('research_engagement') || 0,
    project_enthusiasm: signalScoresMap.get('project_enthusiasm') || 0,
    professor_interaction: signalScoresMap.get('professor_interaction') || 0,
    question_formulation: signalScoresMap.get('question_formulation') || 0,
    scientific_writing_affinity: signalScoresMap.get('scientific_writing_affinity') || 0,
    // S4: Skill Building Momentum
    coding_proficiency: signalScoresMap.get('coding_proficiency') || 0,
    self_learning_activity: signalScoresMap.get('self_learning_activity') || 0,
    portfolio_building: signalScoresMap.get('portfolio_building') || 0,
    internship_pursuit: signalScoresMap.get('internship_pursuit') || 0,
    skill_investment_level: signalScoresMap.get('skill_investment_level') || 0,
    tech_pivot_readiness: signalScoresMap.get('tech_pivot_readiness') || 0,
    // S5: Trajectory Calibration
    academic_disengagement: signalScoresMap.get('academic_disengagement') || 0,
    pivot_consideration: signalScoresMap.get('pivot_consideration') || 0,
    career_uncertainty: signalScoresMap.get('career_uncertainty') || 0,
    chemistry_commitment: signalScoresMap.get('chemistry_commitment') || 0,
    performance_satisfaction: signalScoresMap.get('performance_satisfaction') || 0,
    // S6: Competitive Positioning
    exam_preparation_intensity: signalScoresMap.get('exam_preparation_intensity') || 0,
    competitive_readiness: signalScoresMap.get('competitive_readiness') || 0,
    top_tier_confidence: signalScoresMap.get('top_tier_confidence') || 0,
    strategic_planning: signalScoresMap.get('strategic_planning') || 0,
    stress_resilience: signalScoresMap.get('stress_resilience') || 0,
    // S7: Financial & Time Pressure
    financial_pressure: signalScoresMap.get('financial_pressure') || 0,
    family_job_expectation: signalScoresMap.get('family_job_expectation') || 0,
    stipend_acceptance: signalScoresMap.get('stipend_acceptance') || 0,
    loan_burden: signalScoresMap.get('loan_burden') || 0,
    financial_independence_urgency: signalScoresMap.get('financial_independence_urgency') || 0,
    // S8: Resilience & Adaptation
    comparison_anxiety: signalScoresMap.get('comparison_anxiety') || 0,
    pivot_openness: signalScoresMap.get('pivot_openness') || 0,
    long_term_patience: signalScoresMap.get('long_term_patience') || 0,
  };

  // Compute analytics
  const analytics = computeBScChemistryY2Analytics(y2Signals);

  // Generate AI descriptions with proper error handling and fallback
  let ai: AIBlock<any>;
  try {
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

      logger.info('[bsc-chemistry-y2] Profile data fetched', { hasProfile: Object.keys(profileData).length > 0 });
    } catch (profileFetchError) {
      logger.warn('[bsc-chemistry-y2] Failed to fetch profile data (non-critical)', { error: (profileFetchError as Error).message });
    }

    const context = buildBScChemistryY2AIContext(analytics, profileData);
    const aiData = await generateAllBScChemistryY2AIDescriptions(context, profileData);
    ai = createAISuccessBlock(aiData, 'openai+gemini');
    AIHealthMonitor.recordSuccess('/api/analytics/bsc-chemistry');
  } catch (aiError) {
    const signalsRecord: Record<string, number> = Object.fromEntries(
      Object.entries(y2Signals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
    );
    ai = await FallbackManager.handleAIFailure(aiError, {
      route: '/api/analytics/bsc-chemistry',
      degree: 'B.Sc',
      branch: 'Chemistry',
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
      ai: ai,
    },
    metadata: {
      academic_year: 2,
      generatedAt: new Date().toISOString(),
      userId,
      processingTimeMs: processingTime,
      dataVersion: 1,
      aiEnabled: ai.status === 'success',
    },
  });
}

async function handleYear1(userId: string, startTime: number) {
  // Year 1 signals - Chemistry-specific academic signals + generic psychological signals
  const signalNames = [
    // Year 1 Academic Signals (from migration 075)
    'chemical_concept_entry',
    'lab_safety_awareness',
    'reaction_mechanism_understanding',
    'stoichiometric_reasoning',
    // Generic psychological signals (reused from other streams)
    'choice_clarity',
    'intrinsic_interest',
    'career_awareness_entry',
    'theoretical_chemistry_curiosity',
    'quantitative_reasoning',
    'experimental_lab_affinity',
    'visual_learning',
    'conceptual_learning',
    'problem_solving_learning',
    'derivation_learning',
    'lab_comfort',
    'instrument_handling',
    'data_analysis_interest',
    'error_analysis_patience',
    'problem_persistence',
    'confusion_tolerance',
    'failure_resilience',
    'learning_patience',
    'research_interest',
    'teaching_interest',
    'industry_interest',
    'tech_interest',
    'financial_pressure',
    'masters_planning',
    'geographic_flexibility',
    'scholarship_awareness',
    'family_support',
  ];

  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name, domain')
    .in('signal_name', signalNames);

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bsc-chemistry] Failed to fetch Y1 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Chemistry Year 1 signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bsc-chemistry] Failed to fetch Y1 signals", signalsError);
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
    logger.info("[analytics/bsc-chemistry] No signals found; computing from responses", { userId, academicYear: 1 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-chemistry] Error fetching responses', respError);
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
        logger.warn('[analytics/bsc-chemistry] Error fetching mappings', { optionId, error: mapError.message });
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
        logger.warn('[analytics/bsc-chemistry] Failed to cache signals (non-critical)', { error: err });
      });
    } else {
      return NextResponse.json(
        { error: "No academic signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
  }

  // Map signals to BScChemistryY1Signals interface
  const signalScoresMap = new Map<string, number>();
  academicSignals.forEach(signal => {
    signalScoresMap.set(signal.signal_name, signal.aggregated_value);
  });

  const y1Signals: BScChemistryY1Signals = {
    // S1: Identity & Choice
    choice_clarity: signalScoresMap.get('choice_clarity') || 0,
    intrinsic_interest: signalScoresMap.get('intrinsic_interest') || 0,
    career_awareness_entry: signalScoresMap.get('career_awareness_entry') || 0,
    // S2: Chemistry Triangle
    theoretical_chemistry_curiosity: signalScoresMap.get('theoretical_chemistry_curiosity') || signalScoresMap.get('chemical_concept_entry') || 0,
    quantitative_reasoning: signalScoresMap.get('quantitative_reasoning') || signalScoresMap.get('stoichiometric_reasoning') || 0,
    experimental_lab_affinity: signalScoresMap.get('experimental_lab_affinity') || signalScoresMap.get('lab_safety_awareness') || 0,
    // S3: Chemical Foundation
    chemical_concept_entry: signalScoresMap.get('chemical_concept_entry') || 0,
    reaction_mechanism_understanding: signalScoresMap.get('reaction_mechanism_understanding') || 0,
    stoichiometric_reasoning: signalScoresMap.get('stoichiometric_reasoning') || 0,
    lab_safety_awareness: signalScoresMap.get('lab_safety_awareness') || 0,
    // S4: Learning Style
    visual_learning: signalScoresMap.get('visual_learning') || 0,
    conceptual_learning: signalScoresMap.get('conceptual_learning') || 0,
    problem_solving_learning: signalScoresMap.get('problem_solving_learning') || 0,
    derivation_learning: signalScoresMap.get('derivation_learning') || 0,
    // S5: Lab & Experimental
    lab_comfort: signalScoresMap.get('lab_comfort') || 0,
    instrument_handling: signalScoresMap.get('instrument_handling') || 0,
    data_analysis_interest: signalScoresMap.get('data_analysis_interest') || 0,
    error_analysis_patience: signalScoresMap.get('error_analysis_patience') || 0,
    // S6: Persistence & Resilience
    problem_persistence: signalScoresMap.get('problem_persistence') || 0,
    confusion_tolerance: signalScoresMap.get('confusion_tolerance') || 0,
    failure_resilience: signalScoresMap.get('failure_resilience') || 0,
    learning_patience: signalScoresMap.get('learning_patience') || 0,
    // S7: Career Orientation
    research_interest: signalScoresMap.get('research_interest') || 0,
    teaching_interest: signalScoresMap.get('teaching_interest') || 0,
    industry_interest: signalScoresMap.get('industry_interest') || 0,
    tech_interest: signalScoresMap.get('tech_interest') || 0,
    // S8: Financial & Practical
    financial_pressure: signalScoresMap.get('financial_pressure') || 0,
    masters_planning: signalScoresMap.get('masters_planning') || 0,
    geographic_flexibility: signalScoresMap.get('geographic_flexibility') || 0,
    scholarship_awareness: signalScoresMap.get('scholarship_awareness') || 0,
    family_support: signalScoresMap.get('family_support') || 0,
  };

  // Compute analytics
  const analytics = computeBScChemistryY1Analytics(y1Signals);

  // Generate AI descriptions with proper error handling and fallback
  let ai: AIBlock<any>;
  try {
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

      logger.info('[bsc-chemistry-y1] Profile data fetched', { hasProfile: Object.keys(profileData).length > 0 });
    } catch (profileFetchError) {
      logger.warn('[bsc-chemistry-y1] Failed to fetch profile data (non-critical)', { error: (profileFetchError as Error).message });
    }

    const context = buildBScChemistryY1AIContext(analytics, undefined, profileData);
    const aiData = await generateAllBScChemistryY1AIDescriptions(context, profileData);
    ai = createAISuccessBlock(aiData, 'openai+gemini');
    AIHealthMonitor.recordSuccess('/api/analytics/bsc-chemistry');
  } catch (aiError) {
    const signalsRecord: Record<string, number> = Object.fromEntries(
      Object.entries(y1Signals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
    );
    ai = await FallbackManager.handleAIFailure(aiError, {
      route: '/api/analytics/bsc-chemistry',
      degree: 'B.Sc',
      branch: 'Chemistry',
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
      aiEnabled: ai.status === 'success',
    },
  });
}
