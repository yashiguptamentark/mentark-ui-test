/**
 * B.Sc Biotechnology Analytics API Route
 * 
 * Returns B.Sc Biotechnology-specific analytics for Year 1.
 * Uses B.Sc Biotechnology Analytics Engines (deterministic, no AI in computation).
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBScBioY1Analytics, BScBioY1Signals } from "@/lib/analytics/bsc-bio-y1-analytics";
import { generateBScBioY1AIDescriptions } from "@/lib/ai/bscBioY1AILanguageLayer";
import { computeBScBioY2Analytics, BScBioY2Signals } from "@/lib/analytics/bsc-bio-y2-analytics";
import { generateAllBScBioY2AIDescriptions } from "@/lib/ai/bscBioY2AILanguageLayer";
import { computeBScBioY3Analytics, BScBioY3Signals } from "@/lib/analytics/bsc-bio-y3-analytics";
import { generateAllBScBioY3AIDescriptions } from "@/lib/ai/bscBioY3AILanguageLayer";
import { logger } from "@/lib/utils/logger";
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
        { error: "B.Sc Biotechnology analytics supports Year 1, Year 2, and Year 3 only" },
        { status: 400 }
      );
    }

    // Route to appropriate year handler
    // Cache key includes endpoint, userId, and academicYear (2 hour TTL)
    const cacheKey = generateCacheKey('analytics:bsc-bio', userId, academicYear);
    
    if (academicYear === 1) {
      const result = await warmCache(
        cacheKey,
        async () => {
          const response = await handleYear1(userId, startTime);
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
    } else if (academicYear === 3) {
      const result = await warmCache(
        cacheKey,
        async () => {
          const response = await handleYear3(userId, startTime);
          return await response.json();
        },
        7200 // 2 hours TTL
      );
      return NextResponse.json(result);
    }
  } catch (error) {
    logger.error("[analytics/bsc-bio] Error building analytics", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to build B.Sc Biotechnology analytics",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

async function handleYear1(userId: string, startTime: number) {
  // Fetch B.Sc Biotechnology Year 1 signals from database
  // All signals start with 'bsc_bio_y1_' prefix
  const signalNames = [
    // S1: Identity & Choice
    'bsc_bio_y1_choice_clarity',
    'bsc_bio_y1_intrinsic_interest',
    'bsc_bio_y1_career_awareness_entry',
    'bsc_bio_y1_identity_coherence',
    
    // S2: Lab Readiness & Literacy
    'bsc_bio_y1_lab_literacy_entry',
    'bsc_bio_y1_lab_comfort',
    'bsc_bio_y1_lab_manual_processing',
    'bsc_bio_y1_procedure_following',
    'bsc_bio_y1_lab_observation_skills',
    'bsc_bio_y1_lab_safety_awareness',
    'bsc_bio_y1_instrument_handling',
    'bsc_bio_y1_experimental_troubleshooting',
    'bsc_bio_y1_lab_data_recording',
    'bsc_bio_y1_lab_report_writing',
    
    // S3: Biological Thinking & Processes
    'bsc_bio_y1_biological_process_entry',
    'bsc_bio_y1_cell_structure_understanding',
    'bsc_bio_y1_biochemical_process_comprehension',
    'bsc_bio_y1_enzyme_understanding',
    'bsc_bio_y1_metabolism_comprehension',
    'bsc_bio_y1_microbiology_interest',
    'bsc_bio_y1_biological_pathway_tracing',
    'bsc_bio_y1_molecular_understanding',
    'bsc_bio_y1_cell_division_comprehension',
    'bsc_bio_y1_biological_systems_thinking',
    'bsc_bio_y1_biological_diversity_understanding',
    'bsc_bio_y1_theory_lab_connection',
    
    // S4: Learning Style & Cognitive
    'bsc_bio_y1_visual_learning',
    'bsc_bio_y1_conceptual_learning',
    'bsc_bio_y1_example_based_learning',
    'bsc_bio_y1_memorization_tendency',
    'bsc_bio_y1_terminology_processing',
    'bsc_bio_y1_abstraction_tolerance',
    'bsc_bio_y1_comparative_reasoning',
    'bsc_bio_y1_systems_thinking_entry',
    
    // S5: Persistence & Resilience
    'bsc_bio_y1_problem_persistence',
    'bsc_bio_y1_confusion_tolerance',
    'bsc_bio_y1_failure_resilience',
    'bsc_bio_y1_learning_patience',
    'bsc_bio_y1_overwhelm_management',
    'bsc_bio_y1_stress_reactivity',
    'bsc_bio_y1_effort_sustainability',
    'bsc_bio_y1_intellectual_endurance',
    
    // S6: Career Orientation
    'bsc_bio_y1_research_interest',
    'bsc_bio_y1_industry_interest',
    'bsc_bio_y1_pharmaceutical_interest',
    'bsc_bio_y1_agricultural_biotech_interest',
    'bsc_bio_y1_medical_diagnostics_interest',
    'bsc_bio_y1_environmental_biotech_interest',
    'bsc_bio_y1_teaching_interest',
    'bsc_bio_y1_research_vs_industry_clarity',
    'bsc_bio_y1_higher_studies_interest',
    'bsc_bio_y1_career_exploration_readiness',
    
    // S7: Financial & Practical
    'bsc_bio_y1_financial_pressure',
    'bsc_bio_y1_financial_planning',
    'bsc_bio_y1_resource_access',
    'bsc_bio_y1_family_responsibility_interference',
    'bsc_bio_y1_opportunity_accessibility',
    'bsc_bio_y1_geographic_flexibility',
    'bsc_bio_y1_family_support',
    
    // S8: Interests & Motivation
    'bsc_bio_y1_scientific_curiosity',
    'bsc_bio_y1_nature_interest',
    'bsc_bio_y1_creative_activities',
    'bsc_bio_y1_learning_engagement',
    'bsc_bio_y1_intrinsic_motivation',
    'bsc_bio_y1_external_motivation',
    
    // S9: Confidence & Self-Perception
    'bsc_bio_y1_academic_confidence',
    'bsc_bio_y1_academic_judgment_trust',
    'bsc_bio_y1_confidence_stability',
    'bsc_bio_y1_peer_comparison_impact',
    'bsc_bio_y1_exam_pressure_response',
    
    // S10: Workload & Commitment Management
    'bsc_bio_y1_commitment_energy_response',
    'bsc_bio_y1_workload_planning',
    'bsc_bio_y1_lab_work_energy_pattern',
    'bsc_bio_y1_repetitive_work_tolerance',
    'bsc_bio_y1_study_approach_reflection',
  ];

  // Fetch signal definitions
  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name, domain')
    .in('signal_name', signalNames);

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bsc-bio] Failed to fetch Y1 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Biotechnology Year 1 signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bsc-bio] Failed to fetch Y1 signals", signalsError);
    return NextResponse.json(
      { error: `Failed to fetch signals: ${signalsError.message}` },
      { status: 500 }
    );
  }

  // Aggregate signals by name
  const signalMap = new Map<string, number>();
  for (const score of signalScores || []) {
    const signalName = signalNameMap.get(score.signal_id);
    if (signalName) {
      const currentValue = signalMap.get(signalName) || 0;
      signalMap.set(signalName, currentValue + (score.normalized_score || 0));
    }
  }

  // If no signals found, try to compute from responses
  if (signalMap.size === 0) {
    logger.info("[analytics/bsc-bio] No signals found; computing from responses", { userId, academicYear: 1 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-bio] Error fetching responses', respError);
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
        logger.warn('[analytics/bsc-bio] Error fetching mappings', { optionId, error: mapError.message });
        continue;
      }

      if (mappings) {
        for (const mapping of mappings) {
          const signalDefs = mapping.signal_definitions as { signal_name: string }[] | { signal_name: string } | null;
          const signalName = Array.isArray(signalDefs) ? signalDefs[0]?.signal_name : signalDefs?.signal_name;
          if (signalName && signalNames.includes(signalName)) {
            const currentValue = signalMap.get(signalName) || 0;
            signalMap.set(signalName, currentValue + ((mapping.delta || 0) * (mapping.weight || 1)));
          }
        }
      }
    }

    // Check again after computing
    if (signalMap.size === 0) {
      return NextResponse.json(
        { error: "No signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
    
    // Cache computed signals for future use (non-blocking)
    cacheComputedSignals(userId, signalMap, signalNames).catch(err => {
      logger.warn('[analytics/bsc-bio] Failed to cache signals (non-critical)', { error: err });
    });
  }

  // Map signals to BScBioY1Signals interface
  const y1Signals: BScBioY1Signals = {
    // Initialize all signals to 0
    choice_clarity: 0,
    intrinsic_interest: 0,
    career_awareness_entry: 0,
    identity_coherence: 0,
    lab_literacy_entry: 0,
    lab_comfort: 0,
    lab_manual_processing: 0,
    procedure_following: 0,
    lab_observation_skills: 0,
    lab_safety_awareness: 0,
    instrument_handling: 0,
    experimental_troubleshooting: 0,
    lab_data_recording: 0,
    lab_report_writing: 0,
    biological_process_entry: 0,
    cell_structure_understanding: 0,
    biochemical_process_comprehension: 0,
    enzyme_understanding: 0,
    metabolism_comprehension: 0,
    microbiology_interest: 0,
    biological_pathway_tracing: 0,
    molecular_understanding: 0,
    cell_division_comprehension: 0,
    biological_systems_thinking: 0,
    biological_diversity_understanding: 0,
    theory_lab_connection: 0,
    visual_learning: 0,
    conceptual_learning: 0,
    example_based_learning: 0,
    memorization_tendency: 0,
    terminology_processing: 0,
    abstraction_tolerance: 0,
    comparative_reasoning: 0,
    systems_thinking_entry: 0,
    problem_persistence: 0,
    confusion_tolerance: 0,
    failure_resilience: 0,
    learning_patience: 0,
    overwhelm_management: 0,
    stress_reactivity: 0,
    effort_sustainability: 0,
    intellectual_endurance: 0,
    research_interest: 0,
    industry_interest: 0,
    pharmaceutical_interest: 0,
    agricultural_biotech_interest: 0,
    medical_diagnostics_interest: 0,
    environmental_biotech_interest: 0,
    teaching_interest: 0,
    research_vs_industry_clarity: 0,
    higher_studies_interest: 0,
    career_exploration_readiness: 0,
    financial_pressure: 0,
    financial_planning: 0,
    resource_access: 0,
    family_responsibility_interference: 0,
    opportunity_accessibility: 0,
    geographic_flexibility: 0,
    family_support: 0,
    scientific_curiosity: 0,
    nature_interest: 0,
    creative_activities: 0,
    learning_engagement: 0,
    intrinsic_motivation: 0,
    external_motivation: 0,
    academic_confidence: 0,
    academic_judgment_trust: 0,
    confidence_stability: 0,
    peer_comparison_impact: 0,
    exam_pressure_response: 0,
    commitment_energy_response: 0,
    workload_planning: 0,
    lab_work_energy_pattern: 0,
    repetitive_work_tolerance: 0,
    study_approach_reflection: 0,
  };

  // Populate signals from database
  for (const [signalName, value] of signalMap.entries()) {
    const signalKey = signalName.replace('bsc_bio_y1_', '') as keyof BScBioY1Signals;
    if (signalKey in y1Signals) {
      y1Signals[signalKey] = Number(value) || 0;
    }
  }

  // Compute analytics
  const analytics = computeBScBioY1Analytics(y1Signals);

  // Generate AI descriptions
  let aiDescriptions;
  try {
    aiDescriptions = await generateBScBioY1AIDescriptions(analytics, y1Signals);
  } catch (aiError) {
    logger.error("[analytics/bsc-bio] Failed to generate AI descriptions", aiError);
    // Continue without AI descriptions rather than failing completely
    aiDescriptions = null;
  }

  const processingTime = Date.now() - startTime;
  logger.info(`[analytics/bsc-bio] Y1 analytics computed in ${processingTime}ms`);

  return NextResponse.json({
    success: true,
    data: {
      analytics,
      ai_descriptions: aiDescriptions,
    },
    meta: {
      processing_time_ms: processingTime,
      year: 1,
      signal_count: signalMap.size,
    },
  });
}

async function handleYear2(userId: string, startTime: number) {
  // Fetch B.Sc Biotechnology Year 2 signals from database
  // All signals start with 'bsc_bio_y2_' prefix
  const signalNames = [
    // S1: Specialization Discovery
    'bsc_bio_y2_specialization_clarity',
    'bsc_bio_y2_molecular_biology_affinity',
    'bsc_bio_y2_biochemistry_affinity',
    'bsc_bio_y2_microbiology_affinity',
    'bsc_bio_y2_applied_biotech_affinity',
    'bsc_bio_y2_bioinformatics_affinity',
    'bsc_bio_y2_theoretical_orientation',
    'bsc_bio_y2_applied_orientation',
    'bsc_bio_y2_computational_orientation',
    'bsc_bio_y2_depth_vs_breadth_preference',
    'bsc_bio_y2_interdisciplinary_interest',
    'bsc_bio_y2_career_path_orientation',
    
    // S2: Research Readiness
    'bsc_bio_y2_research_project_experience',
    'bsc_bio_y2_professor_mentor_interaction',
    'bsc_bio_y2_scientific_literature_reading',
    'bsc_bio_y2_research_question_formulation',
    'bsc_bio_y2_academic_path_commitment',
    'bsc_bio_y2_scientific_writing_comfort',
    'bsc_bio_y2_research_enthusiasm',
    'bsc_bio_y2_research_engagement_level',
    
    // S3: Advanced Foundations
    'bsc_bio_y2_advanced_lab_techniques_comfort',
    'bsc_bio_y2_biochemistry_molecular_bio_depth',
    'bsc_bio_y2_data_analysis_statistics_comfort',
    'bsc_bio_y2_bioinformatics_tools_familiarity',
    'bsc_bio_y2_foundation_strength_self_assessment',
    
    // S4: Skill Building Momentum
    'bsc_bio_y2_self_learning_activity',
    'bsc_bio_y2_coding_programming_skills',
    'bsc_bio_y2_internship_industry_exposure',
    'bsc_bio_y2_skill_investment_level',
    'bsc_bio_y2_portfolio_project_building',
    'bsc_bio_y2_skill_building_momentum',
    
    // S5: Competitive Positioning
    'bsc_bio_y2_exam_preparation_intensity',
    'bsc_bio_y2_mock_test_performance',
    'bsc_bio_y2_top_tier_confidence',
    'bsc_bio_y2_strategic_planning',
    'bsc_bio_y2_stress_resilience_exams',
    'bsc_bio_y2_competitive_readiness',
    
    // S6: Financial & Career Planning
    'bsc_bio_y2_financial_pressure_level',
    'bsc_bio_y2_family_support_higher_studies',
    'bsc_bio_y2_stipend_acceptance',
    'bsc_bio_y2_career_timeline_patience',
    'bsc_bio_y2_masters_vs_job_decision_factors',
    'bsc_bio_y2_job_market_awareness',
    
    // S7: Trajectory & Resilience
    'bsc_bio_y2_academic_performance_satisfaction',
    'bsc_bio_y2_biotechnology_commitment',
    'bsc_bio_y2_pivot_consideration',
    'bsc_bio_y2_long_term_career_vision_clarity',
    'bsc_bio_y2_trajectory_health',
  ];

  // Fetch signal definitions
  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name, domain')
    .in('signal_name', signalNames);

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bsc-bio] Failed to fetch Y2 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Biotechnology Year 2 signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bsc-bio] Failed to fetch Y2 signals", signalsError);
    return NextResponse.json(
      { error: `Failed to fetch signals: ${signalsError.message}` },
      { status: 500 }
    );
  }

  // Aggregate signals by name
  const signalMap = new Map<string, number>();
  for (const score of signalScores || []) {
    const signalName = signalNameMap.get(score.signal_id);
    if (signalName) {
      const currentValue = signalMap.get(signalName) || 0;
      signalMap.set(signalName, currentValue + (score.normalized_score || 0));
    }
  }

  // If no signals found, try to compute from responses
  if (signalMap.size === 0) {
    logger.info("[analytics/bsc-bio] No signals found; computing from responses", { userId, academicYear: 2 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-bio] Error fetching responses', respError);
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
        logger.warn('[analytics/bsc-bio] Error fetching mappings', { optionId, error: mapError.message });
        continue;
      }

      if (mappings) {
        for (const mapping of mappings) {
          const signalDefs = mapping.signal_definitions as { signal_name: string }[] | { signal_name: string } | null;
          const signalName = Array.isArray(signalDefs) ? signalDefs[0]?.signal_name : signalDefs?.signal_name;
          if (signalName && signalNames.includes(signalName)) {
            const currentValue = signalMap.get(signalName) || 0;
            signalMap.set(signalName, currentValue + ((mapping.delta || 0) * (mapping.weight || 1)));
          }
        }
      }
    }

    // Check again after computing
    if (signalMap.size === 0) {
      return NextResponse.json(
        { error: "No signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
    
    // Cache computed signals for future use (non-blocking)
    cacheComputedSignals(userId, signalMap, signalNames).catch(err => {
      logger.warn('[analytics/bsc-bio] Failed to cache signals (non-critical)', { error: err });
    });
  }

  // Map signals to BScBioY2Signals interface
  const y2Signals: BScBioY2Signals = {
    // Initialize all signals to 0
    specialization_clarity: 0,
    molecular_biology_affinity: 0,
    biochemistry_affinity: 0,
    microbiology_affinity: 0,
    applied_biotech_affinity: 0,
    bioinformatics_affinity: 0,
    theoretical_orientation: 0,
    applied_orientation: 0,
    computational_orientation: 0,
    depth_vs_breadth_preference: 0,
    interdisciplinary_interest: 0,
    career_path_orientation: 0,
    research_project_experience: 0,
    professor_mentor_interaction: 0,
    scientific_literature_reading: 0,
    research_question_formulation: 0,
    academic_path_commitment: 0,
    scientific_writing_comfort: 0,
    research_enthusiasm: 0,
    research_engagement_level: 0,
    advanced_lab_techniques_comfort: 0,
    biochemistry_molecular_bio_depth: 0,
    data_analysis_statistics_comfort: 0,
    bioinformatics_tools_familiarity: 0,
    foundation_strength_self_assessment: 0,
    self_learning_activity: 0,
    coding_programming_skills: 0,
    internship_industry_exposure: 0,
    skill_investment_level: 0,
    portfolio_project_building: 0,
    skill_building_momentum: 0,
    exam_preparation_intensity: 0,
    mock_test_performance: 0,
    top_tier_confidence: 0,
    strategic_planning: 0,
    stress_resilience_exams: 0,
    competitive_readiness: 0,
    financial_pressure_level: 0,
    family_support_higher_studies: 0,
    stipend_acceptance: 0,
    career_timeline_patience: 0,
    masters_vs_job_decision_factors: 0,
    job_market_awareness: 0,
    academic_performance_satisfaction: 0,
    biotechnology_commitment: 0,
    pivot_consideration: 0,
    long_term_career_vision_clarity: 0,
    trajectory_health: 0,
  };

  // Populate signals from database
  for (const [signalName, value] of signalMap.entries()) {
    const signalKey = signalName.replace('bsc_bio_y2_', '') as keyof BScBioY2Signals;
    if (signalKey in y2Signals) {
      y2Signals[signalKey] = Number(value) || 0;
    }
  }

  // Compute analytics
  const analytics = computeBScBioY2Analytics(y2Signals);

  // Generate AI descriptions
  let aiDescriptions;
  try {
    const { AIGateway } = await import('@/lib/orchestration/aiGateway');
    const aiGateway = new AIGateway();
    aiDescriptions = await generateAllBScBioY2AIDescriptions(analytics, y2Signals, aiGateway);
  } catch (aiError) {
    logger.error("[analytics/bsc-bio] Failed to generate AI descriptions", aiError);
    // Continue without AI descriptions rather than failing completely
    aiDescriptions = null;
  }

  const processingTime = Date.now() - startTime;
  logger.info(`[analytics/bsc-bio] Y2 analytics computed in ${processingTime}ms`);

  return NextResponse.json({
    success: true,
    data: {
      analytics,
      ai_descriptions: aiDescriptions,
    },
    meta: {
      processing_time_ms: processingTime,
      year: 2,
      signal_count: signalMap.size,
    },
  });
}

async function handleYear3(userId: string, startTime: number) {
  // Fetch B.Sc Biotechnology Year 3 signals from database
  // All signals start with 'bsc_bio_y3_' prefix
  const signalNames = [
    // S1: Specialization & Research Direction
    'bsc_bio_y3_specialization_clarity',
    'bsc_bio_y3_molecular_biology_affinity',
    'bsc_bio_y3_biochemistry_affinity',
    'bsc_bio_y3_microbiology_affinity',
    'bsc_bio_y3_applied_biotech_affinity',
    'bsc_bio_y3_bioinformatics_affinity',
    'bsc_bio_y3_environmental_biotech_affinity',
    'bsc_bio_y3_research_vs_industry_clarity',
    'bsc_bio_y3_phd_interest_level',
    'bsc_bio_y3_subject_fatigue',
    'bsc_bio_y3_biotechnology_identity_strength',
    'bsc_bio_y3_research_project_experience',
    'bsc_bio_y3_industry_application_interest',
    
    // S2: Competitive Exam Readiness
    'bsc_bio_y3_gate_prep_status',
    'bsc_bio_y3_csir_net_prep_status',
    'bsc_bio_y3_exam_confidence_level',
    'bsc_bio_y3_mock_test_performance',
    'bsc_bio_y3_exam_preparation_intensity',
    'bsc_bio_y3_exam_retry_willingness',
    'bsc_bio_y3_gate_early_prep',
    'bsc_bio_y3_gate_medium_prep',
    'bsc_bio_y3_gate_late_prep',
    'bsc_bio_y3_csir_early_prep',
    'bsc_bio_y3_csir_medium_prep',
    'bsc_bio_y3_top_tier_confidence',
    
    // S3: Financial Reality & Constraints
    'bsc_bio_y3_pg_financial_support',
    'bsc_bio_y3_loan_burden_comfort',
    'bsc_bio_y3_income_urgency',
    'bsc_bio_y3_family_financial_pressure',
    'bsc_bio_y3_financial_risk_tolerance',
    'bsc_bio_y3_high_financial_support',
    'bsc_bio_y3_moderate_financial_support',
    'bsc_bio_y3_low_financial_support',
    'bsc_bio_y3_very_high_income_urgency',
    
    // S4: Career Commitment & Identity
    'bsc_bio_y3_biotechnology_commitment',
    'bsc_bio_y3_pivot_openness',
    'bsc_bio_y3_degree_alignment_satisfaction',
    'bsc_bio_y3_biotechnology_identity_pride',
    'bsc_bio_y3_long_term_vision_clarity',
    'bsc_bio_y3_overall_commitment_level',
    'bsc_bio_y3_very_committed',
    'bsc_bio_y3_committed_flexible',
    'bsc_bio_y3_conditional_commitment',
    'bsc_bio_y3_low_commitment',
    'bsc_bio_y3_very_clear_vision',
    
    // S5: Application Readiness
    'bsc_bio_y3_portfolio_strength',
    'bsc_bio_y3_research_portfolio',
    'bsc_bio_y3_lab_experimental_portfolio',
    'bsc_bio_y3_bioinformatics_portfolio',
    'bsc_bio_y3_industry_portfolio',
    'bsc_bio_y3_coding_proficiency',
    'bsc_bio_y3_internship_experience',
    'bsc_bio_y3_research_experience_depth',
    'bsc_bio_y3_skill_building_activity',
    'bsc_bio_y3_application_readiness',
    
    // S6: Research vs Industry Clarity
    'bsc_bio_y3_research_interest_intensity',
    'bsc_bio_y3_industry_job_interest',
    'bsc_bio_y3_phd_interest_clarity',
    'bsc_bio_y3_industry_job_interest_strength',
    'bsc_bio_y3_research_vs_industry_preference',
    'bsc_bio_y3_work_env_academic',
    'bsc_bio_y3_work_env_industry_rd',
    'bsc_bio_y3_work_env_startup',
    'bsc_bio_y3_work_env_teaching',
    'bsc_bio_y3_very_high_research_interest',
    
    // S7: Geographic & Mobility
    'bsc_bio_y3_geographic_mobility',
    'bsc_bio_y3_metro_necessity',
    'bsc_bio_y3_city_preference',
    'bsc_bio_y3_location_constraints',
    'bsc_bio_y3_very_high_mobility',
    'bsc_bio_y3_high_mobility',
    'bsc_bio_y3_moderate_mobility',
    'bsc_bio_y3_low_mobility',
    
    // S8: Decision Anxiety & Pressure
    'bsc_bio_y3_decision_clarity',
    'bsc_bio_y3_exam_failure_worry',
    'bsc_bio_y3_financial_worry',
    'bsc_bio_y3_wrong_choice_worry',
    'bsc_bio_y3_time_waste_worry',
    'bsc_bio_y3_comparison_anxiety',
    'bsc_bio_y3_time_pressure',
    'bsc_bio_y3_decision_paralysis',
    'bsc_bio_y3_support_system_strength',
    'bsc_bio_y3_family_pressure_worry',
    'bsc_bio_y3_very_high_time_pressure',
    'bsc_bio_y3_high_decision_paralysis',
  ];

  // Fetch signal definitions
  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name, domain')
    .in('signal_name', signalNames);

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bsc-bio] Failed to fetch Y3 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Biotechnology Year 3 signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bsc-bio] Failed to fetch Y3 signals", signalsError);
    return NextResponse.json(
      { error: `Failed to fetch signals: ${signalsError.message}` },
      { status: 500 }
    );
  }

  // Aggregate signals by name
  const signalMap = new Map<string, number>();
  for (const score of signalScores || []) {
    const signalName = signalNameMap.get(score.signal_id);
    if (signalName) {
      const currentValue = signalMap.get(signalName) || 0;
      signalMap.set(signalName, currentValue + (score.normalized_score || 0));
    }
  }

  // If no signals found, try to compute from responses
  if (signalMap.size === 0) {
    logger.info("[analytics/bsc-bio] No signals found; computing from responses", { userId, academicYear: 3 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-bio] Error fetching responses', respError);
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
        logger.warn('[analytics/bsc-bio] Error fetching mappings', { optionId, error: mapError.message });
        continue;
      }

      if (mappings) {
        for (const mapping of mappings) {
          const signalDefs = mapping.signal_definitions as { signal_name: string }[] | { signal_name: string } | null;
          const signalName = Array.isArray(signalDefs) ? signalDefs[0]?.signal_name : signalDefs?.signal_name;
          if (signalName && signalNames.includes(signalName)) {
            const currentValue = signalMap.get(signalName) || 0;
            signalMap.set(signalName, currentValue + ((mapping.delta || 0) * (mapping.weight || 1)));
          }
        }
      }
    }

    // Check again after computing
    if (signalMap.size === 0) {
      return NextResponse.json(
        { error: "No signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
    
    // Cache computed signals for future use (non-blocking)
    cacheComputedSignals(userId, signalMap, signalNames).catch(err => {
      logger.warn('[analytics/bsc-bio] Failed to cache signals (non-critical)', { error: err });
    });
  }

  // Map signals to BScBioY3Signals interface
  const y3Signals: BScBioY3Signals = {
    // Initialize all signals to 0
    bsc_bio_y3_specialization_clarity: 0,
    bsc_bio_y3_molecular_biology_affinity: 0,
    bsc_bio_y3_biochemistry_affinity: 0,
    bsc_bio_y3_microbiology_affinity: 0,
    bsc_bio_y3_applied_biotech_affinity: 0,
    bsc_bio_y3_bioinformatics_affinity: 0,
    bsc_bio_y3_environmental_biotech_affinity: 0,
    bsc_bio_y3_research_vs_industry_clarity: 0,
    bsc_bio_y3_phd_interest_level: 0,
    bsc_bio_y3_subject_fatigue: 0,
    bsc_bio_y3_biotechnology_identity_strength: 0,
    bsc_bio_y3_research_project_experience: 0,
    bsc_bio_y3_industry_application_interest: 0,
    bsc_bio_y3_gate_prep_status: 0,
    bsc_bio_y3_csir_net_prep_status: 0,
    bsc_bio_y3_exam_confidence_level: 0,
    bsc_bio_y3_mock_test_performance: 0,
    bsc_bio_y3_exam_preparation_intensity: 0,
    bsc_bio_y3_exam_retry_willingness: 0,
    bsc_bio_y3_gate_early_prep: 0,
    bsc_bio_y3_gate_medium_prep: 0,
    bsc_bio_y3_gate_late_prep: 0,
    bsc_bio_y3_csir_early_prep: 0,
    bsc_bio_y3_csir_medium_prep: 0,
    bsc_bio_y3_top_tier_confidence: 0,
    bsc_bio_y3_pg_financial_support: 0,
    bsc_bio_y3_loan_burden_comfort: 0,
    bsc_bio_y3_income_urgency: 0,
    bsc_bio_y3_family_financial_pressure: 0,
    bsc_bio_y3_financial_risk_tolerance: 0,
    bsc_bio_y3_high_financial_support: 0,
    bsc_bio_y3_moderate_financial_support: 0,
    bsc_bio_y3_low_financial_support: 0,
    bsc_bio_y3_very_high_income_urgency: 0,
    bsc_bio_y3_biotechnology_commitment: 0,
    bsc_bio_y3_pivot_openness: 0,
    bsc_bio_y3_degree_alignment_satisfaction: 0,
    bsc_bio_y3_biotechnology_identity_pride: 0,
    bsc_bio_y3_long_term_vision_clarity: 0,
    bsc_bio_y3_overall_commitment_level: 0,
    bsc_bio_y3_very_committed: 0,
    bsc_bio_y3_committed_flexible: 0,
    bsc_bio_y3_conditional_commitment: 0,
    bsc_bio_y3_low_commitment: 0,
    bsc_bio_y3_very_clear_vision: 0,
    bsc_bio_y3_portfolio_strength: 0,
    bsc_bio_y3_research_portfolio: 0,
    bsc_bio_y3_lab_experimental_portfolio: 0,
    bsc_bio_y3_bioinformatics_portfolio: 0,
    bsc_bio_y3_industry_portfolio: 0,
    bsc_bio_y3_coding_proficiency: 0,
    bsc_bio_y3_internship_experience: 0,
    bsc_bio_y3_research_experience_depth: 0,
    bsc_bio_y3_skill_building_activity: 0,
    bsc_bio_y3_application_readiness: 0,
    bsc_bio_y3_research_interest_intensity: 0,
    bsc_bio_y3_industry_job_interest: 0,
    bsc_bio_y3_phd_interest_clarity: 0,
    bsc_bio_y3_industry_job_interest_strength: 0,
    bsc_bio_y3_research_vs_industry_preference: 0,
    bsc_bio_y3_work_env_academic: 0,
    bsc_bio_y3_work_env_industry_rd: 0,
    bsc_bio_y3_work_env_startup: 0,
    bsc_bio_y3_work_env_teaching: 0,
    bsc_bio_y3_very_high_research_interest: 0,
    bsc_bio_y3_geographic_mobility: 0,
    bsc_bio_y3_metro_necessity: 0,
    bsc_bio_y3_city_preference: 0,
    bsc_bio_y3_location_constraints: 0,
    bsc_bio_y3_very_high_mobility: 0,
    bsc_bio_y3_high_mobility: 0,
    bsc_bio_y3_moderate_mobility: 0,
    bsc_bio_y3_low_mobility: 0,
    bsc_bio_y3_decision_clarity: 0,
    bsc_bio_y3_exam_failure_worry: 0,
    bsc_bio_y3_financial_worry: 0,
    bsc_bio_y3_wrong_choice_worry: 0,
    bsc_bio_y3_time_waste_worry: 0,
    bsc_bio_y3_comparison_anxiety: 0,
    bsc_bio_y3_time_pressure: 0,
    bsc_bio_y3_decision_paralysis: 0,
    bsc_bio_y3_support_system_strength: 0,
    bsc_bio_y3_family_pressure_worry: 0,
    bsc_bio_y3_very_high_time_pressure: 0,
    bsc_bio_y3_high_decision_paralysis: 0,
  };

  // Populate signals from database
  for (const [signalName, value] of signalMap.entries()) {
    const signalKey = signalName as keyof BScBioY3Signals;
    if (signalKey in y3Signals) {
      y3Signals[signalKey] = Number(value) || 0;
    }
  }

  // Compute analytics
  const analytics = computeBScBioY3Analytics(y3Signals);

  // Generate AI descriptions
  let aiDescriptions;
  try {
    const { AIGateway } = await import('@/lib/orchestration/aiGateway');
    const aiGateway = new AIGateway();
    aiDescriptions = await generateAllBScBioY3AIDescriptions(analytics, y3Signals, aiGateway);
  } catch (aiError) {
    logger.error("[analytics/bsc-bio] Failed to generate AI descriptions", aiError);
    // Continue without AI descriptions rather than failing completely
    aiDescriptions = null;
  }

  const processingTime = Date.now() - startTime;
  logger.info(`[analytics/bsc-bio] Y3 analytics computed in ${processingTime}ms`);

  return NextResponse.json({
    success: true,
    data: {
      analytics,
      ai_descriptions: aiDescriptions,
    },
    meta: {
      processing_time_ms: processingTime,
      year: 3,
      signal_count: signalMap.size,
    },
  });
}

