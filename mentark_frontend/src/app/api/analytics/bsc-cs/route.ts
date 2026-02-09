/**
 * B.Sc Computer Science Analytics API Route
 * 
 * Returns B.Sc CS-specific analytics for Year 1.
 * Uses B.Sc CS Analytics Engines (deterministic, no AI in computation).
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBScCsY1Analytics, BScCsY1Signals } from "@/lib/analytics/bsc-cs-y1-analytics";
import { computeBScCsY2Analytics, BScCsY2Signals } from "@/lib/analytics/bsc-cs-y2-analytics";
import { computeBScCsY3Analytics, BScCsY3Signals } from "@/lib/analytics/bsc-cs-y3-analytics";
import { generateAllBScCsY1AIDescriptions } from "@/lib/ai/bscCsY1AILanguageLayer";
import { generateAllBScCsY2AIDescriptions } from "@/lib/ai/bscCsY2AILanguageLayer";
import { generateBScCsY3AIDescriptions } from "@/lib/ai/bscCsY3AILanguageLayer";
import { AIGateway } from "@/lib/orchestration/aiGateway";
import { logger } from "@/lib/utils/logger";
import { generateCacheKey, warmCache } from "@/lib/redis/cacheUtils";
import { cacheComputedSignals } from '@/lib/utils/signalCache';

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
        { error: "B.Sc Computer Science analytics supports Year 1, Year 2, and Year 3 only" },
        { status: 400 }
      );
    }

    // Generate cache key
    const cacheKey = generateCacheKey('analytics:bsc-cs', userId, academicYear);

    // Route to appropriate year handler with caching
    if (academicYear === 1) {
      const result = await warmCache(
        cacheKey,
        async () => {
          const response = await handleYear1(userId, startTime);
          return await response.json();
        },
        7200 // Cache for 2 hours
      );
      return NextResponse.json(result);
    } else if (academicYear === 2) {
      const result = await warmCache(
        cacheKey,
        async () => {
          const response = await handleYear2(userId, startTime);
          return await response.json();
        },
        7200 // Cache for 2 hours
      );
      return NextResponse.json(result);
    } else if (academicYear === 3) {
      const result = await warmCache(
        cacheKey,
        async () => {
          const response = await handleYear3(userId, startTime);
          return await response.json();
        },
        7200 // Cache for 2 hours
      );
      return NextResponse.json(result);
    }
  } catch (error) {
    logger.error("[analytics/bsc-cs] Error building analytics", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to build B.Sc Computer Science analytics",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

async function handleYear1(userId: string, startTime: number) {
  // Fetch B.Sc Computer Science Year 1 signals from database
  // All signals start with 'bsc_cs_y1_' prefix
  const signalNames = [
    // Identity & Choice
    'bsc_cs_y1_choice_clarity',
    'bsc_cs_y1_intrinsic_interest',
    'bsc_cs_y1_career_awareness_entry',
    'bsc_cs_y1_identity_coherence',
    'bsc_cs_y1_engineering_backup',

    // Computational Foundation
    'bsc_cs_y1_logic_orientation',
    'bsc_cs_y1_algorithmic_reasoning_entry',
    'bsc_cs_y1_abstraction_decomposition',
    'bsc_cs_y1_math_to_computation_linking',
    'bsc_cs_y1_systematic_debugging',
    'bsc_cs_y1_problem_structuring_entry',
    'bsc_cs_y1_systems_thinking_entry',
    'bsc_cs_y1_code_organization_thinking',
    'bsc_cs_y1_data_structure_comprehension',
    'bsc_cs_y1_recursion_understanding',
    'bsc_cs_y1_oop_comprehension',

    // Learning Style & Cognitive
    'bsc_cs_y1_example_dependent_learning',
    'bsc_cs_y1_trial_error_preference',
    'bsc_cs_y1_analogy_based_understanding',
    'bsc_cs_y1_procedural_following',
    'bsc_cs_y1_practice_dependence',
    'bsc_cs_y1_conceptual_learning',
    'bsc_cs_y1_visual_learning',
    'bsc_cs_y1_syntax_reliance',
    'bsc_cs_y1_syntax_processing_approach',
    'bsc_cs_y1_documentation_reading_preference',
    'bsc_cs_y1_experimental_learning',
    'bsc_cs_y1_rote_algorithm_learning',
    'bsc_cs_y1_surface_learning_pattern',
    'bsc_cs_y1_assessment_driven_learning',
    'bsc_cs_y1_exam_centric_focus',
    'bsc_cs_y1_fragmented_understanding',
    'bsc_cs_y1_avoidant_engagement',

    // Persistence & Resilience
    'bsc_cs_y1_problem_persistence',
    'bsc_cs_y1_confusion_tolerance',
    'bsc_cs_y1_debugging_resilience',
    'bsc_cs_y1_learning_patience',
    'bsc_cs_y1_overwhelm_management',
    'bsc_cs_y1_error_recovery',
    'bsc_cs_y1_intellectual_endurance',
    'bsc_cs_y1_assignment_planning',
    'bsc_cs_y1_workload_management',
    'bsc_cs_y1_debugging_anxiety',
    'bsc_cs_y1_task_avoidance',
    'bsc_cs_y1_time_pressure_sensitivity',
    'bsc_cs_y1_cognitive_overload_response',
    'bsc_cs_y1_decision_delay_pattern',

    // Career Orientation
    'bsc_cs_y1_research_interest',
    'bsc_cs_y1_industry_interest',
    'bsc_cs_y1_software_engineering_interest',
    'bsc_cs_y1_data_science_interest',
    'bsc_cs_y1_web_dev_interest',
    'bsc_cs_y1_teaching_interest',
    'bsc_cs_y1_startup_interest',
    'bsc_cs_y1_research_vs_industry_clarity',
    'bsc_cs_y1_higher_studies_interest',
    'bsc_cs_y1_self_learning_activity',
    'bsc_cs_y1_career_optimism',

    // Financial & Practical
    'bsc_cs_y1_financial_pressure',
    'bsc_cs_y1_financial_planning',
    'bsc_cs_y1_resource_access',
    'bsc_cs_y1_geographic_flexibility',
    'bsc_cs_y1_family_support',
    'bsc_cs_y1_opportunity_accessibility',

    // Confidence & Self-Perception
    'bsc_cs_y1_academic_confidence',
    'bsc_cs_y1_programming_confidence',
    'bsc_cs_y1_confidence_stability',
    'bsc_cs_y1_peer_comparison_impact',
    'bsc_cs_y1_imposter_syndrome_awareness',
    'bsc_cs_y1_self_doubt_activation',
    'bsc_cs_y1_learning_from_peers',
    'bsc_cs_y1_comparison_anxiety',
    'bsc_cs_y1_academic_judgment_trust',
  ];

  // Fetch signal definitions
  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name, domain')
    .in('signal_name', signalNames);

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bsc-cs] Failed to fetch Y1 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Computer Science Year 1 signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bsc-cs] Failed to fetch Y1 signals", signalsError);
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
    logger.info("[analytics/bsc-cs] No signals found; computing from responses", { userId, academicYear: 1 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-cs] Error fetching responses', respError);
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
        logger.warn('[analytics/bsc-cs] Error fetching mappings', { optionId, error: mapError.message });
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
      logger.warn('[analytics/bsc-cs] Failed to cache signals (non-critical)', { error: err });
    });
  }

  // Initialize signals object with all required fields (default to 0 if not found)
  const signals: BScCsY1Signals = {
    // Identity & Choice
    choice_clarity: signalMap.get('bsc_cs_y1_choice_clarity') || 0,
    intrinsic_interest: signalMap.get('bsc_cs_y1_intrinsic_interest') || 0,
    career_awareness_entry: signalMap.get('bsc_cs_y1_career_awareness_entry') || 0,
    identity_coherence: signalMap.get('bsc_cs_y1_identity_coherence') || 0,
    engineering_backup: signalMap.get('bsc_cs_y1_engineering_backup') || 0,

    // Computational Foundation
    logic_orientation: signalMap.get('bsc_cs_y1_logic_orientation') || 0,
    algorithmic_reasoning_entry: signalMap.get('bsc_cs_y1_algorithmic_reasoning_entry') || 0,
    abstraction_decomposition: signalMap.get('bsc_cs_y1_abstraction_decomposition') || 0,
    math_to_computation_linking: signalMap.get('bsc_cs_y1_math_to_computation_linking') || 0,
    systematic_debugging: signalMap.get('bsc_cs_y1_systematic_debugging') || 0,
    problem_structuring_entry: signalMap.get('bsc_cs_y1_problem_structuring_entry') || 0,
    systems_thinking_entry: signalMap.get('bsc_cs_y1_systems_thinking_entry') || 0,
    code_organization_thinking: signalMap.get('bsc_cs_y1_code_organization_thinking') || 0,
    data_structure_comprehension: signalMap.get('bsc_cs_y1_data_structure_comprehension') || 0,
    recursion_understanding: signalMap.get('bsc_cs_y1_recursion_understanding') || 0,
    oop_comprehension: signalMap.get('bsc_cs_y1_oop_comprehension') || 0,

    // Learning Style & Cognitive
    example_dependent_learning: signalMap.get('bsc_cs_y1_example_dependent_learning') || 0,
    trial_error_preference: signalMap.get('bsc_cs_y1_trial_error_preference') || 0,
    analogy_based_understanding: signalMap.get('bsc_cs_y1_analogy_based_understanding') || 0,
    procedural_following: signalMap.get('bsc_cs_y1_procedural_following') || 0,
    practice_dependence: signalMap.get('bsc_cs_y1_practice_dependence') || 0,
    conceptual_learning: signalMap.get('bsc_cs_y1_conceptual_learning') || 0,
    visual_learning: signalMap.get('bsc_cs_y1_visual_learning') || 0,
    syntax_reliance: signalMap.get('bsc_cs_y1_syntax_reliance') || 0,
    syntax_processing_approach: signalMap.get('bsc_cs_y1_syntax_processing_approach') || 0,
    documentation_reading_preference: signalMap.get('bsc_cs_y1_documentation_reading_preference') || 0,
    experimental_learning: signalMap.get('bsc_cs_y1_experimental_learning') || 0,
    rote_algorithm_learning: signalMap.get('bsc_cs_y1_rote_algorithm_learning') || 0,
    surface_learning_pattern: signalMap.get('bsc_cs_y1_surface_learning_pattern') || 0,
    assessment_driven_learning: signalMap.get('bsc_cs_y1_assessment_driven_learning') || 0,
    exam_centric_focus: signalMap.get('bsc_cs_y1_exam_centric_focus') || 0,
    fragmented_understanding: signalMap.get('bsc_cs_y1_fragmented_understanding') || 0,
    avoidant_engagement: signalMap.get('bsc_cs_y1_avoidant_engagement') || 0,

    // Persistence & Resilience
    problem_persistence: signalMap.get('bsc_cs_y1_problem_persistence') || 0,
    confusion_tolerance: signalMap.get('bsc_cs_y1_confusion_tolerance') || 0,
    debugging_resilience: signalMap.get('bsc_cs_y1_debugging_resilience') || 0,
    learning_patience: signalMap.get('bsc_cs_y1_learning_patience') || 0,
    overwhelm_management: signalMap.get('bsc_cs_y1_overwhelm_management') || 0,
    error_recovery: signalMap.get('bsc_cs_y1_error_recovery') || 0,
    intellectual_endurance: signalMap.get('bsc_cs_y1_intellectual_endurance') || 0,
    assignment_planning: signalMap.get('bsc_cs_y1_assignment_planning') || 0,
    workload_management: signalMap.get('bsc_cs_y1_workload_management') || 0,
    debugging_anxiety: signalMap.get('bsc_cs_y1_debugging_anxiety') || 0,
    task_avoidance: signalMap.get('bsc_cs_y1_task_avoidance') || 0,
    time_pressure_sensitivity: signalMap.get('bsc_cs_y1_time_pressure_sensitivity') || 0,
    cognitive_overload_response: signalMap.get('bsc_cs_y1_cognitive_overload_response') || 0,
    decision_delay_pattern: signalMap.get('bsc_cs_y1_decision_delay_pattern') || 0,

    // Career Orientation
    research_interest: signalMap.get('bsc_cs_y1_research_interest') || 0,
    industry_interest: signalMap.get('bsc_cs_y1_industry_interest') || 0,
    software_engineering_interest: signalMap.get('bsc_cs_y1_software_engineering_interest') || 0,
    data_science_interest: signalMap.get('bsc_cs_y1_data_science_interest') || 0,
    web_dev_interest: signalMap.get('bsc_cs_y1_web_dev_interest') || 0,
    teaching_interest: signalMap.get('bsc_cs_y1_teaching_interest') || 0,
    startup_interest: signalMap.get('bsc_cs_y1_startup_interest') || 0,
    research_vs_industry_clarity: signalMap.get('bsc_cs_y1_research_vs_industry_clarity') || 0,
    higher_studies_interest: signalMap.get('bsc_cs_y1_higher_studies_interest') || 0,
    self_learning_activity: signalMap.get('bsc_cs_y1_self_learning_activity') || 0,
    career_optimism: signalMap.get('bsc_cs_y1_career_optimism') || 0,

    // Financial & Practical
    financial_pressure: signalMap.get('bsc_cs_y1_financial_pressure') || 0,
    financial_planning: signalMap.get('bsc_cs_y1_financial_planning') || 0,
    resource_access: signalMap.get('bsc_cs_y1_resource_access') || 0,
    geographic_flexibility: signalMap.get('bsc_cs_y1_geographic_flexibility') || 0,
    family_support: signalMap.get('bsc_cs_y1_family_support') || 0,
    opportunity_accessibility: signalMap.get('bsc_cs_y1_opportunity_accessibility') || 0,

    // Confidence & Self-Perception
    academic_confidence: signalMap.get('bsc_cs_y1_academic_confidence') || 0,
    programming_confidence: signalMap.get('bsc_cs_y1_programming_confidence') || 0,
    confidence_stability: signalMap.get('bsc_cs_y1_confidence_stability') || 0,
    peer_comparison_impact: signalMap.get('bsc_cs_y1_peer_comparison_impact') || 0,
    imposter_syndrome_awareness: signalMap.get('bsc_cs_y1_imposter_syndrome_awareness') || 0,
    self_doubt_activation: signalMap.get('bsc_cs_y1_self_doubt_activation') || 0,
    learning_from_peers: signalMap.get('bsc_cs_y1_learning_from_peers') || 0,
    comparison_anxiety: signalMap.get('bsc_cs_y1_comparison_anxiety') || 0,
    academic_judgment_trust: signalMap.get('bsc_cs_y1_academic_judgment_trust') || 0,
  };

  // Compute analytics (deterministic)
  const analytics = computeBScCsY1Analytics(signals);

  // Generate AI descriptions (async, may take time)
  let aiDescriptions;
  try {
    aiDescriptions = await generateAllBScCsY1AIDescriptions(analytics, signals);
  } catch (aiError) {
    logger.error("[analytics/bsc-cs] Error generating AI descriptions", aiError);
    // Continue without AI descriptions - analytics still valid
    aiDescriptions = null;
  }

  const duration = Date.now() - startTime;
  logger.info(`[analytics/bsc-cs] Year 1 analytics computed in ${duration}ms`);

  return NextResponse.json({
    success: true,
    data: {
      analytics: {
        ...analytics,
      },
      ai_descriptions: aiDescriptions,
    },
    metadata: {
      year: 1,
      computed_at: new Date().toISOString(),
      computation_time_ms: duration,
    },
  });
}

async function handleYear2(userId: string, startTime: number) {
  // Fetch B.Sc Computer Science Year 2 signals from database
  // All signals start with 'bsc_cs_y2_' prefix
  const signalNames = [
    // S1: Specialization Discovery
    'bsc_cs_y2_specialization_clarity',
    'bsc_cs_y2_systems_software_affinity',
    'bsc_cs_y2_ai_ml_affinity',
    'bsc_cs_y2_data_science_affinity',
    'bsc_cs_y2_web_mobile_affinity',
    'bsc_cs_y2_security_cybersecurity_affinity',
    'bsc_cs_y2_theory_research_affinity',
    'bsc_cs_y2_applied_industry_affinity',
    'bsc_cs_y2_depth_vs_breadth_preference',
    
    // S2: Advanced Foundations
    'bsc_cs_y2_advanced_algorithm_mastery',
    'bsc_cs_y2_data_structure_depth',
    'bsc_cs_y2_system_design_understanding',
    'bsc_cs_y2_mathematical_foundation_cs',
    'bsc_cs_y2_database_design_mastery',
    'bsc_cs_y2_os_architecture_depth',
    
    // S3: Research & Academic Path
    'bsc_cs_y2_research_project_experience',
    'bsc_cs_y2_open_source_contribution',
    'bsc_cs_y2_academic_paper_reading',
    'bsc_cs_y2_github_activity_level',
    'bsc_cs_y2_higher_studies_interest',
    'bsc_cs_y2_technical_writing_comfort',
    
    // S4: Skill Building Momentum
    'bsc_cs_y2_coding_proficiency',
    'bsc_cs_y2_framework_library_learning',
    'bsc_cs_y2_competitive_programming_activity',
    'bsc_cs_y2_leetcode_hackerrank_activity',
    'bsc_cs_y2_portfolio_project_building',
    'bsc_cs_y2_internship_tech_company_pursuit',
    'bsc_cs_y2_skill_investment_level',
    'bsc_cs_y2_self_learning_activity',
    'bsc_cs_y2_collaboration_tech_projects',
    
    // S5: Trajectory & Commitment
    'bsc_cs_y2_academic_performance_satisfaction',
    'bsc_cs_y2_cs_commitment',
    'bsc_cs_y2_pivot_consideration_cs',
    'bsc_cs_y2_imposter_syndrome_impact',
    'bsc_cs_y2_career_uncertainty',
    'bsc_cs_y2_academic_disengagement',
    
    // S6: Competitive Positioning
    'bsc_cs_y2_gpa_competitive_standing',
    'bsc_cs_y2_competitive_programming_ranking',
    'bsc_cs_y2_internship_placement_confidence',
    'bsc_cs_y2_coding_interview_readiness',
    'bsc_cs_y2_top_tier_company_targeting',
    'bsc_cs_y2_strategic_planning',
    'bsc_cs_y2_stress_resilience_competitive',
    
    // S7: Financial & Time Pressure
    'bsc_cs_y2_financial_pressure',
    'bsc_cs_y2_family_job_expectation',
    'bsc_cs_y2_higher_studies_financial_feasibility',
    'bsc_cs_y2_loan_burden',
    'bsc_cs_y2_financial_independence_urgency',
    'bsc_cs_y2_tech_salary_expectations',
    
    // S8: Resilience & Adaptation
    'bsc_cs_y2_peer_comparison_impact',
    'bsc_cs_y2_technology_change_adaptation',
    'bsc_cs_y2_long_term_patience',
    'bsc_cs_y2_failure_recovery_coding',
  ];

  // Fetch signal definitions
  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name, domain')
    .in('signal_name', signalNames);

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bsc-cs] Failed to fetch Y2 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Computer Science Year 2 signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bsc-cs] Failed to fetch Y2 signals", signalsError);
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
    logger.info("[analytics/bsc-cs] No signals found; computing from responses", { userId, academicYear: 2 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-cs] Error fetching responses', respError);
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
        logger.warn('[analytics/bsc-cs] Error fetching mappings', { optionId, error: mapError.message });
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
      logger.warn('[analytics/bsc-cs] Failed to cache signals (non-critical)', { error: err });
    });
  }

  // Initialize signals object with all required fields (default to 0)
  const y2Signals: BScCsY2Signals = {
    // S1: Specialization Discovery
    specialization_clarity: 0,
    systems_software_affinity: 0,
    ai_ml_affinity: 0,
    data_science_affinity: 0,
    web_mobile_affinity: 0,
    security_cybersecurity_affinity: 0,
    theory_research_affinity: 0,
    applied_industry_affinity: 0,
    depth_vs_breadth_preference: 0,
    
    // S2: Advanced Foundations
    advanced_algorithm_mastery: 0,
    data_structure_depth: 0,
    system_design_understanding: 0,
    mathematical_foundation_cs: 0,
    database_design_mastery: 0,
    os_architecture_depth: 0,
    
    // S3: Research & Academic Path
    research_project_experience: 0,
    open_source_contribution: 0,
    academic_paper_reading: 0,
    github_activity_level: 0,
    higher_studies_interest: 0,
    technical_writing_comfort: 0,
    
    // S4: Skill Building Momentum
    coding_proficiency: 0,
    framework_library_learning: 0,
    competitive_programming_activity: 0,
    leetcode_hackerrank_activity: 0,
    portfolio_project_building: 0,
    internship_tech_company_pursuit: 0,
    skill_investment_level: 0,
    self_learning_activity: 0,
    collaboration_tech_projects: 0,
    
    // S5: Trajectory & Commitment
    academic_performance_satisfaction: 0,
    cs_commitment: 0,
    pivot_consideration_cs: 0,
    imposter_syndrome_impact: 0,
    career_uncertainty: 0,
    academic_disengagement: 0,
    
    // S6: Competitive Positioning
    gpa_competitive_standing: 0,
    competitive_programming_ranking: 0,
    internship_placement_confidence: 0,
    coding_interview_readiness: 0,
    top_tier_company_targeting: 0,
    strategic_planning: 0,
    stress_resilience_competitive: 0,
    
    // S7: Financial & Time Pressure
    financial_pressure: 0,
    family_job_expectation: 0,
    higher_studies_financial_feasibility: 0,
    loan_burden: 0,
    financial_independence_urgency: 0,
    tech_salary_expectations: 0,
    
    // S8: Resilience & Adaptation
    peer_comparison_impact: 0,
    technology_change_adaptation: 0,
    long_term_patience: 0,
    failure_recovery_coding: 0,
  };

  // Populate signals from database
  for (const [signalName, value] of signalMap.entries()) {
    const signalKey = signalName.replace('bsc_cs_y2_', '') as keyof BScCsY2Signals;
    if (signalKey in y2Signals) {
      y2Signals[signalKey] = Number(value) || 0;
    }
  }

  // Compute analytics (deterministic)
  const analytics = computeBScCsY2Analytics(y2Signals);

  // Generate AI descriptions (async, may take time)
  let aiDescriptions;
  try {
    const aiGateway = new AIGateway();
    aiDescriptions = await generateAllBScCsY2AIDescriptions(analytics, y2Signals, aiGateway);
  } catch (aiError) {
    logger.error("[analytics/bsc-cs] Error generating Y2 AI descriptions", aiError);
    // Continue without AI descriptions - analytics still valid
    aiDescriptions = null;
  }

  const duration = Date.now() - startTime;
  logger.info(`[analytics/bsc-cs] Year 2 analytics computed in ${duration}ms`);

  return NextResponse.json({
    success: true,
    data: {
      analytics: {
        ...analytics,
      },
      ai_descriptions: aiDescriptions,
    },
    metadata: {
      year: 2,
      computed_at: new Date().toISOString(),
      computation_time_ms: duration,
    },
  });
}

async function handleYear3(userId: string, startTime: number) {
  // Fetch B.Sc Computer Science Year 3 signals from database
  // All signals start with 'bsc_cs_y3_' prefix
  const signalNames = [
    // S1: Placement Readiness (8 signals)
    'bsc_cs_y3_leetcode_activity_level',
    'bsc_cs_y3_coding_problems_solved',
    'bsc_cs_y3_system_design_readiness',
    'bsc_cs_y3_coding_interview_readiness',
    'bsc_cs_y3_interview_prep_activities',
    'bsc_cs_y3_mock_interview_count',
    'bsc_cs_y3_portfolio_strength',
    'bsc_cs_y3_interview_concerns',
    
    // S2: Job Search Strategy (7 signals)
    'bsc_cs_y3_company_targeting_tier',
    'bsc_cs_y3_application_volume',
    'bsc_cs_y3_networking_activity',
    'bsc_cs_y3_resume_quality',
    'bsc_cs_y3_job_search_strategy',
    'bsc_cs_y3_placement_confidence',
    'bsc_cs_y3_off_campus_vs_campus',
    
    // S3: Interview Performance (6 signals)
    'bsc_cs_y3_coding_round_performance',
    'bsc_cs_y3_behavioral_interview_comfort',
    'bsc_cs_y3_interview_weaknesses',
    'bsc_cs_y3_interview_rounds_cleared',
    'bsc_cs_y3_rejection_resilience',
    'bsc_cs_y3_overall_interview_performance',
    
    // S4: Offer Evaluation (6 signals)
    'bsc_cs_y3_salary_expectation_minimum',
    'bsc_cs_y3_offer_factors_priority',
    'bsc_cs_y3_salary_negotiation_comfort',
    'bsc_cs_y3_job_offers_received',
    'bsc_cs_y3_offer_decision_process',
    'bsc_cs_y3_location_importance',
    
    // S5: Financial Decisions (6 signals)
    'bsc_cs_y3_financial_pressure_placement',
    'bsc_cs_y3_education_loan_burden',
    'bsc_cs_y3_family_job_expectations',
    'bsc_cs_y3_financial_independence_urgency',
    'bsc_cs_y3_salary_expectation_realism',
    'bsc_cs_y3_salary_vs_brand_tradeoff',
    
    // S6: Career Commitment (6 signals)
    'bsc_cs_y3_tech_career_commitment',
    'bsc_cs_y3_mtech_consideration',
    'bsc_cs_y3_specialization_clarity_final',
    'bsc_cs_y3_pivot_consideration',
    'bsc_cs_y3_bsc_cs_satisfaction',
    'bsc_cs_y3_long_term_career_vision',
    
    // S7: Specialization Finalization (6 signals)
    'bsc_cs_y3_specialization_choice_final',
    'bsc_cs_y3_specialization_confidence',
    'bsc_cs_y3_specialization_choice_factors',
    'bsc_cs_y3_skills_specialization_alignment',
    'bsc_cs_y3_specialization_flexibility',
    'bsc_cs_y3_specialization_job_alignment_importance',
    
    // S8: Decision Anxiety (7 signals)
    'bsc_cs_y3_placement_anxiety',
    'bsc_cs_y3_peer_comparison_impact',
    'bsc_cs_y3_placement_time_pressure',
    'bsc_cs_y3_placement_worries',
    'bsc_cs_y3_support_system_strength',
    'bsc_cs_y3_placement_goals_clarity',
    'bsc_cs_y3_decision_paralysis_handling',
  ];

  // Fetch signal definitions
  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name, domain')
    .in('signal_name', signalNames);

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bsc-cs] Failed to fetch Y3 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Computer Science Year 3 signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bsc-cs] Failed to fetch Y3 signals", signalsError);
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
    logger.info("[analytics/bsc-cs] No signals found; computing from responses", { userId, academicYear: 3 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-cs] Error fetching responses', respError);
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
        logger.warn('[analytics/bsc-cs] Error fetching mappings', { optionId, error: mapError.message });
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
      logger.warn('[analytics/bsc-cs] Failed to cache signals (non-critical)', { error: err });
    });
  }

  // Initialize signals object with all required fields (default to 0)
  const y3Signals: BScCsY3Signals = {
    // S1: Placement Readiness (8 signals)
    leetcode_activity_level: signalMap.get('bsc_cs_y3_leetcode_activity_level') || 0,
    coding_problems_solved: signalMap.get('bsc_cs_y3_coding_problems_solved') || 0,
    system_design_readiness: signalMap.get('bsc_cs_y3_system_design_readiness') || 0,
    coding_interview_readiness: signalMap.get('bsc_cs_y3_coding_interview_readiness') || 0,
    interview_prep_activities: signalMap.get('bsc_cs_y3_interview_prep_activities') || 0,
    mock_interview_count: signalMap.get('bsc_cs_y3_mock_interview_count') || 0,
    portfolio_strength: signalMap.get('bsc_cs_y3_portfolio_strength') || 0,
    interview_concerns: signalMap.get('bsc_cs_y3_interview_concerns') || 0,
    
    // S2: Job Search Strategy (7 signals)
    company_targeting_tier: signalMap.get('bsc_cs_y3_company_targeting_tier') || 0,
    application_volume: signalMap.get('bsc_cs_y3_application_volume') || 0,
    networking_activity: signalMap.get('bsc_cs_y3_networking_activity') || 0,
    resume_quality: signalMap.get('bsc_cs_y3_resume_quality') || 0,
    job_search_strategy: signalMap.get('bsc_cs_y3_job_search_strategy') || 0,
    placement_confidence: signalMap.get('bsc_cs_y3_placement_confidence') || 0,
    off_campus_vs_campus: signalMap.get('bsc_cs_y3_off_campus_vs_campus') || 0,
    
    // S3: Interview Performance (6 signals)
    coding_round_performance: signalMap.get('bsc_cs_y3_coding_round_performance') || 0,
    behavioral_interview_comfort: signalMap.get('bsc_cs_y3_behavioral_interview_comfort') || 0,
    interview_weaknesses: signalMap.get('bsc_cs_y3_interview_weaknesses') || 0,
    interview_rounds_cleared: signalMap.get('bsc_cs_y3_interview_rounds_cleared') || 0,
    rejection_resilience: signalMap.get('bsc_cs_y3_rejection_resilience') || 0,
    overall_interview_performance: signalMap.get('bsc_cs_y3_overall_interview_performance') || 0,
    
    // S4: Offer Evaluation (6 signals)
    salary_expectation_minimum: signalMap.get('bsc_cs_y3_salary_expectation_minimum') || 0,
    offer_factors_priority: signalMap.get('bsc_cs_y3_offer_factors_priority') || 0,
    salary_negotiation_comfort: signalMap.get('bsc_cs_y3_salary_negotiation_comfort') || 0,
    job_offers_received: signalMap.get('bsc_cs_y3_job_offers_received') || 0,
    offer_decision_process: signalMap.get('bsc_cs_y3_offer_decision_process') || 0,
    location_importance: signalMap.get('bsc_cs_y3_location_importance') || 0,
    
    // S5: Financial Decisions (6 signals)
    financial_pressure_placement: signalMap.get('bsc_cs_y3_financial_pressure_placement') || 0,
    education_loan_burden: signalMap.get('bsc_cs_y3_education_loan_burden') || 0,
    family_job_expectations: signalMap.get('bsc_cs_y3_family_job_expectations') || 0,
    financial_independence_urgency: signalMap.get('bsc_cs_y3_financial_independence_urgency') || 0,
    salary_expectation_realism: signalMap.get('bsc_cs_y3_salary_expectation_realism') || 0,
    salary_vs_brand_tradeoff: signalMap.get('bsc_cs_y3_salary_vs_brand_tradeoff') || 0,
    
    // S6: Career Commitment (6 signals)
    tech_career_commitment: signalMap.get('bsc_cs_y3_tech_career_commitment') || 0,
    mtech_consideration: signalMap.get('bsc_cs_y3_mtech_consideration') || 0,
    specialization_clarity_final: signalMap.get('bsc_cs_y3_specialization_clarity_final') || 0,
    pivot_consideration: signalMap.get('bsc_cs_y3_pivot_consideration') || 0,
    bsc_cs_satisfaction: signalMap.get('bsc_cs_y3_bsc_cs_satisfaction') || 0,
    long_term_career_vision: signalMap.get('bsc_cs_y3_long_term_career_vision') || 0,
    
    // S7: Specialization Finalization (6 signals)
    specialization_choice_final: signalMap.get('bsc_cs_y3_specialization_choice_final') || 0,
    specialization_confidence: signalMap.get('bsc_cs_y3_specialization_confidence') || 0,
    specialization_choice_factors: signalMap.get('bsc_cs_y3_specialization_choice_factors') || 0,
    skills_specialization_alignment: signalMap.get('bsc_cs_y3_skills_specialization_alignment') || 0,
    specialization_flexibility: signalMap.get('bsc_cs_y3_specialization_flexibility') || 0,
    specialization_job_alignment_importance: signalMap.get('bsc_cs_y3_specialization_job_alignment_importance') || 0,
    
    // S8: Decision Anxiety (7 signals)
    placement_anxiety: signalMap.get('bsc_cs_y3_placement_anxiety') || 0,
    peer_comparison_impact: signalMap.get('bsc_cs_y3_peer_comparison_impact') || 0,
    placement_time_pressure: signalMap.get('bsc_cs_y3_placement_time_pressure') || 0,
    placement_worries: signalMap.get('bsc_cs_y3_placement_worries') || 0,
    support_system_strength: signalMap.get('bsc_cs_y3_support_system_strength') || 0,
    placement_goals_clarity: signalMap.get('bsc_cs_y3_placement_goals_clarity') || 0,
    decision_paralysis_handling: signalMap.get('bsc_cs_y3_decision_paralysis_handling') || 0,
  };

  // Compute analytics
  const analytics = computeBScCsY3Analytics(y3Signals);

  // Generate AI descriptions (async, may take time)
  let aiDescriptions;
  try {
    aiDescriptions = await generateBScCsY3AIDescriptions(analytics, y3Signals);
  } catch (aiError) {
    logger.error("[analytics/bsc-cs] Error generating Y3 AI descriptions", aiError);
    // Continue without AI descriptions - analytics still valid
    aiDescriptions = null;
  }

  const duration = Date.now() - startTime;
  logger.info(`[analytics/bsc-cs] Year 3 analytics computed in ${duration}ms`);

  return NextResponse.json({
    success: true,
    data: {
      analytics: {
        ...analytics,
      },
      ai_descriptions: aiDescriptions,
    },
    metadata: {
      year: 3,
      computed_at: new Date().toISOString(),
      computation_time_ms: duration,
    },
  });
}
