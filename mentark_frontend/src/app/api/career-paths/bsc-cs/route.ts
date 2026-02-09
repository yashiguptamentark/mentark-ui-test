/**
 * B.Sc Computer Science Career Paths API Route
 * 
 * Generates personalized career path slides for CS students
 * Year 1: All Gemini (cost-effective, exploratory)
 * Year 2: GPT-4o (decision-critical phase)
 */

import { NextRequest, NextResponse } from "next/server";
import { generateBScCsPath } from "@/lib/career-stimulation/bscCsPathGenerator";
import { getBScCsTemplates } from "@/lib/career-stimulation/pathTemplates/getBScCsTemplates";
import { transformCsY1Analytics, transformCsY2Analytics, transformCsY3Analytics } from "@/lib/career-stimulation/bscCsAnalyticsTransformer";
import { computeBScCsY1Analytics, type BScCsY1Signals } from "@/lib/analytics/bsc-cs-y1-analytics";
import { computeBScCsY2Analytics, type BScCsY2Signals } from "@/lib/analytics/bsc-cs-y2-analytics";
import { computeBScCsY3Analytics, type BScCsY3Signals } from "@/lib/analytics/bsc-cs-y3-analytics";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

export async function POST(req: NextRequest) {
  // Rate limiting: 20 requests per minute
  const rateLimitConfig = RATE_LIMITS['career-paths'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'career-paths',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  try {
    let body;
    try {
      body = await req.json();
    } catch (parseError) {
      return NextResponse.json(
        { error: "Invalid JSON in request body" },
        { status: 400 }
      );
    }
    
    const { user_id, year, path_ids } = body;

    // Validate required parameters
    if (!user_id) {
      return NextResponse.json(
        { error: "Missing required parameter: user_id" },
        { status: 400 }
      );
    }

    if (!year || (year !== 1 && year !== 2 && year !== 3)) {
      return NextResponse.json(
        { error: "Invalid year. B.Sc CS supports Year 1, Year 2, and Year 3 only" },
        { status: 400 }
      );
    }

    // Check if templates exist for the requested year
    const allTemplates = getBScCsTemplates(year);
    if (allTemplates.length === 0) {
      return NextResponse.json(
        { error: `Career path templates for Year ${year} are not yet available. Please check back later.` },
        { status: 404 }
      );
    }

    if (!path_ids || !Array.isArray(path_ids) || path_ids.length === 0) {
      return NextResponse.json(
        { error: "Missing or invalid path_ids array" },
        { status: 400 }
      );
    }

    // Handle Year 1, Year 2, and Year 3 differently
    if (year === 1) {
      return handleYear1CareerPaths(user_id, path_ids, allTemplates);
    } else if (year === 2) {
      return handleYear2CareerPaths(user_id, path_ids, allTemplates);
    } else if (year === 3) {
      return handleYear3CareerPaths(user_id, path_ids, allTemplates);
    } else {
      return NextResponse.json(
        { error: "Unsupported year" },
        { status: 400 }
      );
    }
  } catch (error: any) {
    logger.error('[BScCS] Path generation failed', {
      error: error.message,
      stack: error.stack,
    });
    
    return NextResponse.json(
      { 
        error: "Failed to generate career paths",
        details: error.message 
      },
      { status: 500 }
    );
  }
}

async function handleYear1CareerPaths(userId: string, pathIds: string[], allTemplates: any[]) {
  // Fetch all CS Year 1 signals from database
  const { data: signalData, error: signalError } = await supabaseAdmin!!
    .from('user_signals')
    .select('signal_name, signal_value')
    .eq('user_id', userId)
    .like('signal_name', 'bsc_cs_y1_%');

  if (signalError) {
    logger.error('[BScCS] Error fetching Y1 signals', { error: signalError, userId });
    return NextResponse.json(
      { error: "Failed to fetch user signals" },
      { status: 500 }
    );
  }

  if (!signalData || signalData.length === 0) {
    return NextResponse.json(
      { error: "No signals found for user. Please complete the assessment first." },
      { status: 404 }
    );
  }

  // Build signals object from database results
  const signals: Partial<BScCsY1Signals> = {};
  
  for (const row of signalData) {
    // Extract signal name without prefix (e.g., 'bsc_cs_y1_logic_orientation' -> 'logic_orientation')
    const signalKey = row.signal_name.replace('bsc_cs_y1_', '') as keyof BScCsY1Signals;
    signals[signalKey] = row.signal_value;
  }

  // Ensure all required signals have values (default to 0 if missing)
  const completeSignals: BScCsY1Signals = {
    // Identity & Choice
    choice_clarity: signals.choice_clarity ?? 0,
    intrinsic_interest: signals.intrinsic_interest ?? 0,
    career_awareness_entry: signals.career_awareness_entry ?? 0,
    identity_coherence: signals.identity_coherence ?? 0,
    engineering_backup: signals.engineering_backup ?? 0,
    
    // Computational Foundation
    logic_orientation: signals.logic_orientation ?? 0,
    algorithmic_reasoning_entry: signals.algorithmic_reasoning_entry ?? 0,
    abstraction_decomposition: signals.abstraction_decomposition ?? 0,
    math_to_computation_linking: signals.math_to_computation_linking ?? 0,
    systematic_debugging: signals.systematic_debugging ?? 0,
    problem_structuring_entry: signals.problem_structuring_entry ?? 0,
    systems_thinking_entry: signals.systems_thinking_entry ?? 0,
    code_organization_thinking: signals.code_organization_thinking ?? 0,
    data_structure_comprehension: signals.data_structure_comprehension ?? 0,
    recursion_understanding: signals.recursion_understanding ?? 0,
    oop_comprehension: signals.oop_comprehension ?? 0,
    
    // Learning Style & Cognitive
    example_dependent_learning: signals.example_dependent_learning ?? 0,
    trial_error_preference: signals.trial_error_preference ?? 0,
    analogy_based_understanding: signals.analogy_based_understanding ?? 0,
    procedural_following: signals.procedural_following ?? 0,
    practice_dependence: signals.practice_dependence ?? 0,
    conceptual_learning: signals.conceptual_learning ?? 0,
    visual_learning: signals.visual_learning ?? 0,
    syntax_reliance: signals.syntax_reliance ?? 0,
    syntax_processing_approach: signals.syntax_processing_approach ?? 0,
    documentation_reading_preference: signals.documentation_reading_preference ?? 0,
    experimental_learning: signals.experimental_learning ?? 0,
    rote_algorithm_learning: signals.rote_algorithm_learning ?? 0,
    surface_learning_pattern: signals.surface_learning_pattern ?? 0,
    assessment_driven_learning: signals.assessment_driven_learning ?? 0,
    exam_centric_focus: signals.exam_centric_focus ?? 0,
    fragmented_understanding: signals.fragmented_understanding ?? 0,
    avoidant_engagement: signals.avoidant_engagement ?? 0,
    
    // Persistence & Resilience
    problem_persistence: signals.problem_persistence ?? 0,
    confusion_tolerance: signals.confusion_tolerance ?? 0,
    debugging_resilience: signals.debugging_resilience ?? 0,
    learning_patience: signals.learning_patience ?? 0,
    overwhelm_management: signals.overwhelm_management ?? 0,
    error_recovery: signals.error_recovery ?? 0,
    intellectual_endurance: signals.intellectual_endurance ?? 0,
    assignment_planning: signals.assignment_planning ?? 0,
    workload_management: signals.workload_management ?? 0,
    debugging_anxiety: signals.debugging_anxiety ?? 0,
    task_avoidance: signals.task_avoidance ?? 0,
    time_pressure_sensitivity: signals.time_pressure_sensitivity ?? 0,
    cognitive_overload_response: signals.cognitive_overload_response ?? 0,
    decision_delay_pattern: signals.decision_delay_pattern ?? 0,
    
    // Career Orientation
    research_interest: signals.research_interest ?? 0,
    industry_interest: signals.industry_interest ?? 0,
    software_engineering_interest: signals.software_engineering_interest ?? 0,
    data_science_interest: signals.data_science_interest ?? 0,
    web_dev_interest: signals.web_dev_interest ?? 0,
    teaching_interest: signals.teaching_interest ?? 0,
    startup_interest: signals.startup_interest ?? 0,
    research_vs_industry_clarity: signals.research_vs_industry_clarity ?? 0,
    higher_studies_interest: signals.higher_studies_interest ?? 0,
    self_learning_activity: signals.self_learning_activity ?? 0,
    career_optimism: signals.career_optimism ?? 0,
    
    // Financial & Practical
    financial_pressure: signals.financial_pressure ?? 0,
    financial_planning: signals.financial_planning ?? 0,
    resource_access: signals.resource_access ?? 0,
    geographic_flexibility: signals.geographic_flexibility ?? 0,
    family_support: signals.family_support ?? 0,
    opportunity_accessibility: signals.opportunity_accessibility ?? 0,
    
    // Confidence & Self-Perception
    academic_confidence: signals.academic_confidence ?? 0,
    programming_confidence: signals.programming_confidence ?? 0,
    confidence_stability: signals.confidence_stability ?? 0,
    peer_comparison_impact: signals.peer_comparison_impact ?? 0,
    imposter_syndrome_awareness: signals.imposter_syndrome_awareness ?? 0,
    self_doubt_activation: signals.self_doubt_activation ?? 0,
    learning_from_peers: signals.learning_from_peers ?? 0,
    comparison_anxiety: signals.comparison_anxiety ?? 0,
    academic_judgment_trust: signals.academic_judgment_trust ?? 0,
  };

  // Compute analytics
  const csAnalytics = computeBScCsY1Analytics(completeSignals);

  // Transform to path generator format
  const age = 19; // Default age for Year 1
  const pathAnalytics = transformCsY1Analytics(csAnalytics, userId, age);

  // Filter requested paths
  const requestedPaths = allTemplates.filter(t => pathIds.includes(t.id));

  if (requestedPaths.length === 0) {
    return NextResponse.json(
      { error: "No valid paths found for the provided path_ids" },
      { status: 400 }
    );
  }

  // Generate paths
  const generatedPaths = await Promise.all(
    requestedPaths.map(template => 
      generateBScCsPath(template, pathAnalytics, csAnalytics)
    )
  );

  logger.info('[BScCS] Generated Y1 paths successfully', {
    userId,
    path_count: generatedPaths.length,
    path_ids: pathIds,
  });

  return NextResponse.json({
    paths: generatedPaths,
    metadata: {
      user_id: userId,
      year: 1,
      generated_at: new Date().toISOString(),
      total_paths: generatedPaths.length,
    },
  });
}

async function handleYear2CareerPaths(userId: string, pathIds: string[], allTemplates: any[]) {
  // Fetch all CS Year 2 signals from database
  const { data: signalData, error: signalError } = await supabaseAdmin!
    .from('user_signals')
    .select('signal_name, signal_value')
    .eq('user_id', userId)
    .like('signal_name', 'bsc_cs_y2_%');

  if (signalError) {
    logger.error('[BScCS] Error fetching Y2 signals', { error: signalError, userId });
    return NextResponse.json(
      { error: "Failed to fetch user signals" },
      { status: 500 }
    );
  }

  if (!signalData || signalData.length === 0) {
    return NextResponse.json(
      { error: "No signals found for user. Please complete the assessment first." },
      { status: 404 }
    );
  }

  // Build signals object from database results
  const signals: Partial<BScCsY2Signals> = {};
  
  for (const row of signalData) {
    // Extract signal name without prefix (e.g., 'bsc_cs_y2_specialization_clarity' -> 'specialization_clarity')
    const signalKey = row.signal_name.replace('bsc_cs_y2_', '') as keyof BScCsY2Signals;
    signals[signalKey] = row.signal_value;
  }

  // Ensure all required signals have values (default to 0 if missing)
  // Using computeBScCsY2Analytics which expects all signals - it will handle defaults
  const completeSignals: BScCsY2Signals = {
    // S1: Specialization Discovery (9 signals)
    specialization_clarity: signals.specialization_clarity ?? 0,
    systems_software_affinity: signals.systems_software_affinity ?? 0,
    ai_ml_affinity: signals.ai_ml_affinity ?? 0,
    data_science_affinity: signals.data_science_affinity ?? 0,
    web_mobile_affinity: signals.web_mobile_affinity ?? 0,
    security_cybersecurity_affinity: signals.security_cybersecurity_affinity ?? 0,
    theory_research_affinity: signals.theory_research_affinity ?? 0,
    applied_industry_affinity: signals.applied_industry_affinity ?? 0,
    depth_vs_breadth_preference: signals.depth_vs_breadth_preference ?? 0,

    // S2: Advanced Foundations (6 signals)
    advanced_algorithm_mastery: signals.advanced_algorithm_mastery ?? 0,
    data_structure_depth: signals.data_structure_depth ?? 0,
    system_design_understanding: signals.system_design_understanding ?? 0,
    mathematical_foundation_cs: signals.mathematical_foundation_cs ?? 0,
    database_design_mastery: signals.database_design_mastery ?? 0,
    os_architecture_depth: signals.os_architecture_depth ?? 0,

    // S3: Research & Academic Path (6 signals)
    research_project_experience: signals.research_project_experience ?? 0,
    open_source_contribution: signals.open_source_contribution ?? 0,
    academic_paper_reading: signals.academic_paper_reading ?? 0,
    github_activity_level: signals.github_activity_level ?? 0,
    higher_studies_interest: signals.higher_studies_interest ?? 0,
    technical_writing_comfort: signals.technical_writing_comfort ?? 0,

    // S4: Skill Building Momentum (9 signals)
    coding_proficiency: signals.coding_proficiency ?? 0,
    framework_library_learning: signals.framework_library_learning ?? 0,
    competitive_programming_activity: signals.competitive_programming_activity ?? 0,
    leetcode_hackerrank_activity: signals.leetcode_hackerrank_activity ?? 0,
    portfolio_project_building: signals.portfolio_project_building ?? 0,
    internship_tech_company_pursuit: signals.internship_tech_company_pursuit ?? 0,
    skill_investment_level: signals.skill_investment_level ?? 0,
    self_learning_activity: signals.self_learning_activity ?? 0,
    collaboration_tech_projects: signals.collaboration_tech_projects ?? 0,

    // S5: Trajectory & Commitment (6 signals)
    academic_performance_satisfaction: signals.academic_performance_satisfaction ?? 0,
    cs_commitment: signals.cs_commitment ?? 0,
    pivot_consideration_cs: signals.pivot_consideration_cs ?? 0,
    imposter_syndrome_impact: signals.imposter_syndrome_impact ?? 0,
    career_uncertainty: signals.career_uncertainty ?? 0,
    academic_disengagement: signals.academic_disengagement ?? 0,

    // S6: Competitive Positioning (7 signals)
    gpa_competitive_standing: signals.gpa_competitive_standing ?? 0,
    competitive_programming_ranking: signals.competitive_programming_ranking ?? 0,
    internship_placement_confidence: signals.internship_placement_confidence ?? 0,
    coding_interview_readiness: signals.coding_interview_readiness ?? 0,
    top_tier_company_targeting: signals.top_tier_company_targeting ?? 0,
    strategic_planning: signals.strategic_planning ?? 0,
    stress_resilience_competitive: signals.stress_resilience_competitive ?? 0,

    // S7: Financial & Time Pressure (6 signals)
    financial_pressure: signals.financial_pressure ?? 0,
    family_job_expectation: signals.family_job_expectation ?? 0,
    higher_studies_financial_feasibility: signals.higher_studies_financial_feasibility ?? 0,
    loan_burden: signals.loan_burden ?? 0,
    financial_independence_urgency: signals.financial_independence_urgency ?? 0,
    tech_salary_expectations: signals.tech_salary_expectations ?? 0,

    // S8: Resilience & Adaptation (4 signals)
    peer_comparison_impact: signals.peer_comparison_impact ?? 0,
    technology_change_adaptation: signals.technology_change_adaptation ?? 0,
    long_term_patience: signals.long_term_patience ?? 0,
    failure_recovery_coding: signals.failure_recovery_coding ?? 0,
  };

  // Compute analytics
  const csAnalytics = computeBScCsY2Analytics(completeSignals);

  // Transform to path generator format
  const age = 20; // Default age for Year 2
  const pathAnalytics = transformCsY2Analytics(csAnalytics, userId, age);

  // Filter requested paths
  const requestedPaths = allTemplates.filter(t => pathIds.includes(t.id));

  if (requestedPaths.length === 0) {
    return NextResponse.json(
      { error: "No valid paths found for the provided path_ids" },
      { status: 400 }
    );
  }

  // Generate paths
  const generatedPaths = await Promise.all(
    requestedPaths.map(template => 
      generateBScCsPath(template, pathAnalytics, csAnalytics)
    )
  );

  logger.info('[BScCS] Generated Y2 paths successfully', {
    userId,
    path_count: generatedPaths.length,
    path_ids: pathIds,
  });

  return NextResponse.json({
    paths: generatedPaths,
    metadata: {
      user_id: userId,
      year: 2,
      generated_at: new Date().toISOString(),
      total_paths: generatedPaths.length,
    },
  });
}

async function handleYear3CareerPaths(userId: string, pathIds: string[], allTemplates: any[]) {
  // Fetch all CS Year 3 signals from database
  const { data: signalData, error: signalError } = await supabaseAdmin!
    .from('user_signals')
    .select('signal_name, signal_value')
    .eq('user_id', userId)
    .like('signal_name', 'bsc_cs_y3_%');

  if (signalError) {
    logger.error('[BScCS] Error fetching Y3 signals', { error: signalError, userId });
    return NextResponse.json(
      { error: "Failed to fetch user signals" },
      { status: 500 }
    );
  }

  if (!signalData || signalData.length === 0) {
    return NextResponse.json(
      { error: "No signals found for user. Please complete the assessment first." },
      { status: 404 }
    );
  }

  // Build signals object from database results
  const signals: Partial<BScCsY3Signals> = {};
  
  for (const row of signalData) {
    // Extract signal name without prefix (e.g., 'bsc_cs_y3_leetcode_activity_level' -> 'leetcode_activity_level')
    const signalKey = row.signal_name.replace('bsc_cs_y3_', '') as keyof BScCsY3Signals;
    signals[signalKey] = row.signal_value;
  }

  // Ensure all required signals have values (default to 0 if missing)
  const completeSignals: BScCsY3Signals = {
    // S1: Placement Readiness (8 signals)
    leetcode_activity_level: signals.leetcode_activity_level ?? 0,
    coding_problems_solved: signals.coding_problems_solved ?? 0,
    system_design_readiness: signals.system_design_readiness ?? 0,
    coding_interview_readiness: signals.coding_interview_readiness ?? 0,
    interview_prep_activities: signals.interview_prep_activities ?? 0,
    mock_interview_count: signals.mock_interview_count ?? 0,
    portfolio_strength: signals.portfolio_strength ?? 0,
    interview_concerns: signals.interview_concerns ?? 0,
    
    // S2: Job Search Strategy (7 signals)
    company_targeting_tier: signals.company_targeting_tier ?? 0,
    application_volume: signals.application_volume ?? 0,
    networking_activity: signals.networking_activity ?? 0,
    resume_quality: signals.resume_quality ?? 0,
    job_search_strategy: signals.job_search_strategy ?? 0,
    placement_confidence: signals.placement_confidence ?? 0,
    off_campus_vs_campus: signals.off_campus_vs_campus ?? 0,
    
    // S3: Interview Performance (6 signals)
    coding_round_performance: signals.coding_round_performance ?? 0,
    behavioral_interview_comfort: signals.behavioral_interview_comfort ?? 0,
    interview_weaknesses: signals.interview_weaknesses ?? 0,
    interview_rounds_cleared: signals.interview_rounds_cleared ?? 0,
    rejection_resilience: signals.rejection_resilience ?? 0,
    overall_interview_performance: signals.overall_interview_performance ?? 0,
    
    // S4: Offer Evaluation (6 signals)
    salary_expectation_minimum: signals.salary_expectation_minimum ?? 0,
    offer_factors_priority: signals.offer_factors_priority ?? 0,
    salary_negotiation_comfort: signals.salary_negotiation_comfort ?? 0,
    job_offers_received: signals.job_offers_received ?? 0,
    offer_decision_process: signals.offer_decision_process ?? 0,
    location_importance: signals.location_importance ?? 0,
    
    // S5: Financial Decisions (6 signals)
    financial_pressure_placement: signals.financial_pressure_placement ?? 0,
    education_loan_burden: signals.education_loan_burden ?? 0,
    family_job_expectations: signals.family_job_expectations ?? 0,
    financial_independence_urgency: signals.financial_independence_urgency ?? 0,
    salary_expectation_realism: signals.salary_expectation_realism ?? 0,
    salary_vs_brand_tradeoff: signals.salary_vs_brand_tradeoff ?? 0,
    
    // S6: Career Commitment (6 signals)
    tech_career_commitment: signals.tech_career_commitment ?? 0,
    mtech_consideration: signals.mtech_consideration ?? 0,
    specialization_clarity_final: signals.specialization_clarity_final ?? 0,
    pivot_consideration: signals.pivot_consideration ?? 0,
    bsc_cs_satisfaction: signals.bsc_cs_satisfaction ?? 0,
    long_term_career_vision: signals.long_term_career_vision ?? 0,
    
    // S7: Specialization Finalization (6 signals)
    specialization_choice_final: signals.specialization_choice_final ?? 0,
    specialization_confidence: signals.specialization_confidence ?? 0,
    specialization_choice_factors: signals.specialization_choice_factors ?? 0,
    skills_specialization_alignment: signals.skills_specialization_alignment ?? 0,
    specialization_flexibility: signals.specialization_flexibility ?? 0,
    specialization_job_alignment_importance: signals.specialization_job_alignment_importance ?? 0,
    
    // S8: Decision Anxiety (7 signals)
    placement_anxiety: signals.placement_anxiety ?? 0,
    peer_comparison_impact: signals.peer_comparison_impact ?? 0,
    placement_time_pressure: signals.placement_time_pressure ?? 0,
    placement_worries: signals.placement_worries ?? 0,
    support_system_strength: signals.support_system_strength ?? 0,
    placement_goals_clarity: signals.placement_goals_clarity ?? 0,
    decision_paralysis_handling: signals.decision_paralysis_handling ?? 0,
  };

  // Compute analytics
  const csAnalytics = computeBScCsY3Analytics(completeSignals);

  // Transform to path generator format
  const age = 21; // Default age for Year 3
  const pathAnalytics = transformCsY3Analytics(csAnalytics, userId, age);

  // Filter requested paths
  const requestedPaths = allTemplates.filter(t => pathIds.includes(t.id));

  if (requestedPaths.length === 0) {
    return NextResponse.json(
      { error: "No valid paths found for the provided path_ids" },
      { status: 400 }
    );
  }

  // Generate all requested paths in parallel
  const generatedPaths = await Promise.all(
    requestedPaths.map(template => 
      generateBScCsPath(template, pathAnalytics, csAnalytics)
    )
  );

  logger.info('[BScCS] Generated Y3 paths successfully', {
    userId,
    path_count: generatedPaths.length,
    path_ids: pathIds,
  });

  return NextResponse.json({
    paths: generatedPaths,
    metadata: {
      user_id: userId,
      year: 3,
      generated_at: new Date().toISOString(),
      total_paths: generatedPaths.length,
    },
  });
}
