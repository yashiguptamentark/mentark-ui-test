/**
 * B.Sc Mathematics Analytics API Route
 * 
 * Returns B.Sc Mathematics-specific analytics for Year 1.
 * Uses B.Sc Mathematics Analytics Engines (deterministic, no AI in computation).
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBScMathY1Analytics, BScMathY1Signals } from "@/lib/analytics/bsc-math-y1-analytics";
import { computeBScMathY2Analytics, BScMathY2Signals } from "@/lib/analytics/bsc-math-y2-analytics";
import { computeBScMathY3Analytics, BScMathY3Signals } from "@/lib/analytics/bsc-math-y3-analytics";
import { generateBScMathY1AIDescriptions } from "@/lib/ai/bscMathY1AILanguageLayer";
import { generateAllBScMathY2AIDescriptions } from "@/lib/ai/bscMathY2AILanguageLayer";
import { generateBScMathY3AIDescriptions } from "@/lib/ai/bscMathY3AILanguageLayer";
import { buildBScMathY1AIContext } from "@/lib/ai/bscMathY1AIContextBuilder";
import { buildBScMathY2AIContext } from "@/lib/ai/bscMathY2AIContextBuilder";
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
        { error: "B.Sc Mathematics analytics supports Year 1, Year 2, and Year 3 only" },
        { status: 400 }
      );
    }

    // Route to appropriate year handler
    // Cache key includes endpoint, userId, and academicYear (2 hour TTL)
    const cacheKey = generateCacheKey('analytics:bsc-math', userId, academicYear);
    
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

    return NextResponse.json(
      { error: "Invalid academic year" },
      { status: 400 }
    );
  } catch (error) {
    logger.error("[analytics/bsc-math] Error building analytics", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to build B.Sc Mathematics analytics",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

async function handleYear1(userId: string, startTime: number) {
  // Fetch B.Sc Mathematics Year 1 signals from database
  // Academic signals (Year 1)
  const academicSignalNames = [
    'logic_first_reasoning',
    'symbolic_decomposition',
    'conceptual_derivation_focus',
    'structural_thinking_entry',
    'stepwise_proof_processing',
  ];

  // Psychological signals (Year 1)
  const psychologicalSignalNames = [
    'example_scaffold_dependence',
    'alternative_path_seeking',
    'practice_driven_confidence',
    'procedural_computation_focus',
  ];

  // Hidden/negative signals (for inverse weighting)
  const hiddenSignalNames = [
    'formula_reliance',
    'proof_self_doubt',
    'proof_avoidance',
    'exam_oriented_revision',
    'notation_example_dependency',
    'notation_overwhelm',
    'surface_symbol_learning',
    'formula_memory_strategy',
    'method_recall_dependence',
    'model_following_preference',
    'delayed_engagement',
  ];

  const allSignalNames = [
    ...academicSignalNames,
    ...psychologicalSignalNames,
    ...hiddenSignalNames,
  ];

  // Fetch signal definitions (both academic and psychological domains)
  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name, domain')
    .in('signal_name', allSignalNames);

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bsc-math] Failed to fetch Y1 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Mathematics Year 1 signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bsc-math] Failed to fetch Y1 signals", signalsError);
    return NextResponse.json(
      { error: `Failed to fetch signals: ${signalsError.message}` },
      { status: 500 }
    );
  }

  // Transform to match expected format
  let userSignals = (signalScores || []).map(score => ({
    signal_name: signalNameMap.get(score.signal_id) || '',
    aggregated_value: score.normalized_score || 0
  })).filter(s => s.signal_name !== '');

  // If no signals found, try to compute from responses
  if (!userSignals || userSignals.length === 0) {
    logger.info("[analytics/bsc-math] No signals found; computing from responses", { userId, academicYear: 1 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-math] Error fetching responses', respError);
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

    // Use the already defined allSignalNames for Y1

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
        logger.warn('[analytics/bsc-math] Error fetching mappings', { optionId, error: mapError.message });
        continue;
      }

      if (mappings) {
        for (const mapping of mappings) {
          const signalDefs = mapping.signal_definitions as { signal_name: string }[] | { signal_name: string } | null;
          const signalName = Array.isArray(signalDefs) ? signalDefs[0]?.signal_name : signalDefs?.signal_name;
          if (signalName && allSignalNames.includes(signalName)) {
            const currentValue = computedSignalMap.get(signalName) || 0;
            computedSignalMap.set(signalName, currentValue + ((mapping.delta || 0) * (mapping.weight || 1)));
          }
        }
      }
    }

    // Convert computed signals to userSignals format
    if (computedSignalMap.size > 0) {
      userSignals = Array.from(computedSignalMap.entries()).map(([signal_name, aggregated_value]) => ({
        signal_name,
        aggregated_value
      }));
      
      // Cache computed signals for future use (non-blocking)
      cacheComputedSignals(userId, computedSignalMap, allSignalNames).catch(err => {
        logger.warn('[analytics/bsc-math] Failed to cache signals (non-critical)', { error: err });
      });
    } else {
      return NextResponse.json(
        { error: "No signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
  }

  // Map signals to BScMathY1Signals interface
  const y1Signals: BScMathY1Signals = {
    // Academic signals
    logic_first_reasoning: 0,
    symbolic_decomposition: 0,
    conceptual_derivation_focus: 0,
    structural_thinking_entry: 0,
    stepwise_proof_processing: 0,

    // Psychological signals
    example_scaffold_dependence: 0,
    alternative_path_seeking: 0,
    practice_driven_confidence: 0,
    procedural_computation_focus: 0,

    // Hidden/negative signals
    formula_reliance: 0,
    proof_self_doubt: 0,
    proof_avoidance: 0,
    exam_oriented_revision: 0,
    notation_example_dependency: 0,
    notation_overwhelm: 0,
    surface_symbol_learning: 0,
    formula_memory_strategy: 0,
    method_recall_dependence: 0,
    model_following_preference: 0,
    delayed_engagement: 0,
  };

  // Populate signals from database
  for (const signal of userSignals) {
    const signalKey = signal.signal_name as keyof BScMathY1Signals;
    if (signalKey in y1Signals) {
      y1Signals[signalKey] = Number(signal.aggregated_value) || 0;
    }
  }

  // Compute analytics
  const analytics = computeBScMathY1Analytics(y1Signals);

  // Generate AI descriptions
  let aiDescriptions = null;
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

      logger.info('[bsc-math-y1] Profile data fetched', { hasProfile: Object.keys(profileData).length > 0 });
    } catch (profileFetchError) {
      logger.warn('[bsc-math-y1] Failed to fetch profile data (non-critical)', { error: (profileFetchError as Error).message });
    }

    const context = buildBScMathY1AIContext(analytics, undefined, profileData);
    aiDescriptions = await generateBScMathY1AIDescriptions(context, profileData);
  } catch (aiError) {
    logger.error("[analytics/bsc-math] Year 1 AI description generation failed", aiError);
    aiDescriptions = null;
  }

  const processingTime = Date.now() - startTime;

  return NextResponse.json({
    success: true,
    data: {
      analytics,
      ai_descriptions: aiDescriptions, // Match frontend expectation
    },
    metadata: {
      academic_year: 1,
      generatedAt: new Date().toISOString(),
      userId,
      processingTimeMs: processingTime,
      dataVersion: 1,
      aiEnabled: aiDescriptions !== null,
    },
  });
}

async function handleYear2(userId: string, startTime: number) {
  // Fetch B.Sc Mathematics Year 2 signals from database
  // Core Cognitive Signals (from existing, carry forward)
  const coreCognitiveSignalNames = [
    'proof_endurance',
    'complexity_navigation',
    'abstraction_tolerance_depth',
    'axiomatic_reasoning_strength',
    'structural_thinking_entry',
    'stepwise_proof_processing',
    'conceptual_derivation_focus',
    'example_supported_abstraction',
    'definition_dependency',
    'revision_based_confidence',
    'cognitive_fatigue_response',
    'motivation_drop_pattern',
    'attention_drift',
    'definition_load_pressure',
    'time_stress_sensitivity',
    'example_scaffold_dependence',
    'practice_driven_confidence',
    'procedural_computation_focus',
    'formula_memory_strategy',
    'method_recall_dependence',
    'exam_oriented_revision',
    'notation_overwhelm',
  ];

  // Specialization Discovery Signals
  const specializationSignalNames = [
    'pure_math_affinity',
    'applied_math_affinity',
    'computational_math_interest',
    'statistics_data_science_orientation',
    'abstract_algebra_affinity',
    'real_analysis_affinity',
    'complex_analysis_affinity',
    'linear_algebra_affinity',
    'topology_affinity',
    'research_orientation',
    'industry_orientation',
    'teaching_interest',
    'software_development_interest',
    'data_science_orientation',
    'physics_interdisciplinary',
    'cs_interdisciplinary',
    'economics_interdisciplinary',
    'biology_interdisciplinary',
    'finance_interdisciplinary',
    'pure_math_commitment',
    'specialization_clarity',
    'career_uncertainty',
    'math_commitment',
  ];

  // Research & Academic Path Signals
  const researchSignalNames = [
    'research_engagement',
    'academic_literacy',
    'research_readiness',
    'project_enthusiasm',
    'independent_work_capacity',
    'research_initiative',
    'professor_interaction',
    'mentorship_seeking',
    'academic_confidence',
    'masters_intention',
    'research_career_readiness',
    'academic_path_commitment',
    'research_question_formulation',
    'scientific_writing_affinity',
  ];

  // Skills & Computational Readiness Signals
  const skillsSignalNames = [
    'coding_proficiency',
    'computational_readiness',
    'tech_skill_building',
    'matlab_proficiency',
    'python_proficiency',
    'mathematica_proficiency',
    'r_proficiency',
    'latex_proficiency',
    'computational_tool_awareness',
    'self_learning_activity',
    'skill_building_momentum',
    'autonomous_learning',
    'portfolio_building',
    'project_initiative',
    'practical_application_readiness',
    'skill_investment_level',
  ];

  // Competitive Positioning Signals
  const competitiveSignalNames = [
    'exam_preparation_intensity',
    'competitive_readiness',
    'academic_path_seriousness',
    'exam_performance',
    'top_tier_confidence',
    'stress_resilience',
    'competition_anxiety',
    'peer_comparison_handling',
    'strategic_planning',
  ];

  // Financial & Career Timeline Signals
  const financialSignalNames = [
    'financial_pressure_y2',
    'earnings_urgency',
    'family_financial_support',
    'family_job_expectation',
    'family_education_support',
    'family_pressure',
    'stipend_acceptance',
    'financial_independence_urgency',
    'research_career_commitment',
    'career_timeline_patience',
    'long_term_career_commitment',
    'quick_return_preference',
    'loan_burden',
    'masters_vs_job_preference',
  ];

  const allSignalNames = [
    ...coreCognitiveSignalNames,
    ...specializationSignalNames,
    ...researchSignalNames,
    ...skillsSignalNames,
    ...competitiveSignalNames,
    ...financialSignalNames,
  ];

  // Fetch signal definitions (both academic and psychological domains)
  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name, domain')
    .in('signal_name', allSignalNames);

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bsc-math] Failed to fetch Y2 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Mathematics Year 2 signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bsc-math] Failed to fetch Y2 signals", signalsError);
    return NextResponse.json(
      { error: `Failed to fetch signals: ${signalsError.message}` },
      { status: 500 }
    );
  }

  // Transform to match expected format
  let userSignals = (signalScores || []).map(score => ({
    signal_name: signalNameMap.get(score.signal_id) || '',
    aggregated_value: score.normalized_score || 0
  })).filter(s => s.signal_name !== '');

  // If no signals found, try to compute from responses
  if (!userSignals || userSignals.length === 0) {
    logger.info("[analytics/bsc-math] No signals found; computing from responses", { userId, academicYear: 2 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-math] Error fetching responses', respError);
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

    // Use the already defined allSignalNames for Y2 (defined at line 482)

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
        logger.warn('[analytics/bsc-math] Error fetching mappings', { optionId, error: mapError.message });
        continue;
      }

      if (mappings) {
        for (const mapping of mappings) {
          const signalDefs = mapping.signal_definitions as { signal_name: string }[] | { signal_name: string } | null;
          const signalName = Array.isArray(signalDefs) ? signalDefs[0]?.signal_name : signalDefs?.signal_name;
          if (signalName && allSignalNames.includes(signalName)) {
            const currentValue = computedSignalMap.get(signalName) || 0;
            computedSignalMap.set(signalName, currentValue + ((mapping.delta || 0) * (mapping.weight || 1)));
          }
        }
      }
    }

    // Convert computed signals to userSignals format
    if (computedSignalMap.size > 0) {
      userSignals = Array.from(computedSignalMap.entries()).map(([signal_name, aggregated_value]) => ({
        signal_name,
        aggregated_value
      }));
      
      // Cache computed signals for future use (non-blocking)
      cacheComputedSignals(userId, computedSignalMap, allSignalNames).catch(err => {
        logger.warn('[analytics/bsc-math] Failed to cache signals (non-critical)', { error: err });
      });
    } else {
      return NextResponse.json(
        { error: "No signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
  }

  // Map signals to BScMathY2Signals interface
  const y2Signals: BScMathY2Signals = {
    // Core Cognitive Signals (initialize all to 0)
    proof_endurance: 0,
    complexity_navigation: 0,
    abstraction_tolerance_depth: 0,
    axiomatic_reasoning_strength: 0,
    structural_thinking_entry: 0,
    stepwise_proof_processing: 0,
    conceptual_derivation_focus: 0,
    example_supported_abstraction: 0,
    definition_dependency: 0,
    revision_based_confidence: 0,
    cognitive_fatigue_response: 0,
    motivation_drop_pattern: 0,
    attention_drift: 0,
    definition_load_pressure: 0,
    time_stress_sensitivity: 0,
    example_scaffold_dependence: 0,
    practice_driven_confidence: 0,
    procedural_computation_focus: 0,
    formula_memory_strategy: 0,
    method_recall_dependence: 0,
    exam_oriented_revision: 0,
    notation_overwhelm: 0,
    
    // Specialization Discovery Signals
    pure_math_affinity: 0,
    applied_math_affinity: 0,
    computational_math_interest: 0,
    statistics_data_science_orientation: 0,
    abstract_algebra_affinity: 0,
    real_analysis_affinity: 0,
    complex_analysis_affinity: 0,
    linear_algebra_affinity: 0,
    topology_affinity: 0,
    research_orientation: 0,
    industry_orientation: 0,
    teaching_interest: 0,
    software_development_interest: 0,
    data_science_orientation: 0,
    physics_interdisciplinary: 0,
    cs_interdisciplinary: 0,
    economics_interdisciplinary: 0,
    biology_interdisciplinary: 0,
    finance_interdisciplinary: 0,
    pure_math_commitment: 0,
    specialization_clarity: 0,
    career_uncertainty: 0,
    math_commitment: 0,
    
    // Research & Academic Path Signals
    research_engagement: 0,
    academic_literacy: 0,
    research_readiness: 0,
    project_enthusiasm: 0,
    independent_work_capacity: 0,
    research_initiative: 0,
    professor_interaction: 0,
    mentorship_seeking: 0,
    academic_confidence: 0,
    masters_intention: 0,
    research_career_readiness: 0,
    academic_path_commitment: 0,
    research_question_formulation: 0,
    scientific_writing_affinity: 0,
    
    // Skills & Computational Readiness Signals
    coding_proficiency: 0,
    computational_readiness: 0,
    tech_skill_building: 0,
    matlab_proficiency: 0,
    python_proficiency: 0,
    mathematica_proficiency: 0,
    r_proficiency: 0,
    latex_proficiency: 0,
    computational_tool_awareness: 0,
    self_learning_activity: 0,
    skill_building_momentum: 0,
    autonomous_learning: 0,
    portfolio_building: 0,
    project_initiative: 0,
    practical_application_readiness: 0,
    skill_investment_level: 0,
    
    // Competitive Positioning Signals
    exam_preparation_intensity: 0,
    competitive_readiness: 0,
    academic_path_seriousness: 0,
    exam_performance: 0,
    top_tier_confidence: 0,
    stress_resilience: 0,
    competition_anxiety: 0,
    peer_comparison_handling: 0,
    strategic_planning: 0,
    
    // Financial & Career Timeline Signals
    financial_pressure_y2: 0,
    earnings_urgency: 0,
    family_financial_support: 0,
    family_job_expectation: 0,
    family_education_support: 0,
    family_pressure: 0,
    stipend_acceptance: 0,
    financial_independence_urgency: 0,
    research_career_commitment: 0,
    career_timeline_patience: 0,
    long_term_career_commitment: 0,
    quick_return_preference: 0,
    loan_burden: 0,
    masters_vs_job_preference: 0,
  };

  // Populate signals from database
  for (const signal of userSignals) {
    const signalKey = signal.signal_name as keyof BScMathY2Signals;
    if (signalKey in y2Signals) {
      y2Signals[signalKey] = Number(signal.aggregated_value) || 0;
    }
  }

  // Compute analytics
  const analytics = computeBScMathY2Analytics(y2Signals);

  // Generate AI descriptions
  let aiDescriptions = null;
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

      logger.info('[bsc-math-y2] Profile data fetched', { hasProfile: Object.keys(profileData).length > 0 });
    } catch (profileFetchError) {
      logger.warn('[bsc-math-y2] Failed to fetch profile data (non-critical)', { error: (profileFetchError as Error).message });
    }

    const context = buildBScMathY2AIContext(analytics, undefined, profileData);
    aiDescriptions = await generateAllBScMathY2AIDescriptions(analytics, context, profileData);
  } catch (aiError) {
    logger.error("[analytics/bsc-math] Year 2 AI description generation failed", aiError);
    aiDescriptions = null;
  }

  const processingTime = Date.now() - startTime;

  return NextResponse.json({
    success: true,
    data: {
      analytics,
      ai_descriptions: aiDescriptions, // Match frontend expectation
    },
    metadata: {
      academic_year: 2,
      generatedAt: new Date().toISOString(),
      userId,
      processingTimeMs: processingTime,
      dataVersion: 1,
      aiEnabled: aiDescriptions !== null,
    },
  });
}

async function handleYear3(userId: string, startTime: number) {
  // Fetch B.Sc Mathematics Year 3 signals from database
  // Note: Year 3 uses academic_signals table (branch='MATH', year=3) similar to Physics Y3
  const signalNames = [
    // S1: Mathematical Specialization Clarity
    'bsc_math_y3_pure_math_interest',
    'bsc_math_y3_applied_math_interest',
    'bsc_math_y3_statistics_interest',
    'bsc_math_y3_computational_math_interest',
    'bsc_math_y3_finance_math_interest',
    'bsc_math_y3_mathematical_physics_interest',
    'bsc_math_y3_discrete_math_interest',
    'bsc_math_y3_differential_geometry_interest',
    'bsc_math_y3_subject_fatigue',
    'bsc_math_y3_research_drive_high',
    'bsc_math_y3_industry_application_interest',
    'bsc_math_y3_teaching_interest_y3',
    'bsc_math_y3_curiosity_without_commitment',
    'bsc_math_y3_specialization_clarity_high',
    'bsc_math_y3_specialization_clarity_medium',
    'bsc_math_y3_specialization_clarity_low',
    'bsc_math_y3_theoretical_proof_preference',
    'bsc_math_y3_computational_preference',
    'bsc_math_y3_applied_modeling_preference',
    'bsc_math_y3_statistical_analysis_preference',
    'bsc_math_y3_math_identity_strong',
    'bsc_math_y3_math_identity_moderate',
    'bsc_math_y3_math_identity_weak',
    
    // S2: Competitive Exam Readiness
    'bsc_math_y3_jam_prep_early',
    'bsc_math_y3_jam_prep_medium',
    'bsc_math_y3_jam_prep_late',
    'bsc_math_y3_jam_prep_not_started',
    'bsc_math_y3_jam_not_considering',
    'bsc_math_y3_net_prep_early',
    'bsc_math_y3_net_prep_medium',
    'bsc_math_y3_net_prep_late',
    'bsc_math_y3_net_prep_not_started',
    'bsc_math_y3_net_not_considering',
    'bsc_math_y3_jam_confidence_top_tier',
    'bsc_math_y3_jam_confidence_high',
    'bsc_math_y3_jam_confidence_medium',
    'bsc_math_y3_jam_confidence_low',
    'bsc_math_y3_jam_uncertainty',
    'bsc_math_y3_net_confidence_top_tier',
    'bsc_math_y3_net_confidence_high',
    'bsc_math_y3_net_confidence_medium',
    'bsc_math_y3_net_confidence_low',
    'bsc_math_y3_net_uncertainty',
    'bsc_math_y3_exam_prep_manageable',
    'bsc_math_y3_exam_prep_challenging',
    'bsc_math_y3_exam_prep_overwhelming',
    'bsc_math_y3_exam_prep_low_priority',
    'bsc_math_y3_exam_retry_willingness',
    'bsc_math_y3_exam_flexibility',
    'bsc_math_y3_exam_to_job_pivot',
    'bsc_math_y3_exam_alternative_openness',
    
    // S3: Financial Reality & Constraints
    'bsc_math_y3_pg_support_high',
    'bsc_math_y3_pg_support_medium',
    'bsc_math_y3_pg_support_low',
    'bsc_math_y3_pg_support_none',
    'bsc_math_y3_loan_burden_none',
    'bsc_math_y3_loan_burden_low',
    'bsc_math_y3_loan_burden_medium',
    'bsc_math_y3_loan_burden_high',
    'bsc_math_y3_income_urgency_very_high',
    'bsc_math_y3_income_urgency_high',
    'bsc_math_y3_income_urgency_medium',
    'bsc_math_y3_income_urgency_low',
    'bsc_math_y3_family_pressure_low',
    'bsc_math_y3_family_pressure_medium',
    'bsc_math_y3_family_pressure_high',
    'bsc_math_y3_family_pressure_very_high',
    'bsc_math_y3_comparison_resilience_high',
    'bsc_math_y3_comparison_anxiety_medium',
    'bsc_math_y3_comparison_anxiety_high',
    'bsc_math_y3_comparison_regret',
    'bsc_math_y3_financial_risk_tolerance_high',
    'bsc_math_y3_financial_risk_tolerance_medium',
    'bsc_math_y3_financial_risk_tolerance_low',
    
    // S4: Career Commitment & Identity
    'bsc_math_y3_math_commitment_very_high',
    'bsc_math_y3_math_commitment_high',
    'bsc_math_y3_math_commitment_conditional',
    'bsc_math_y3_math_commitment_low',
    'bsc_math_y3_pivot_data_science_openness',
    'bsc_math_y3_pivot_tech_openness',
    'bsc_math_y3_pivot_finance_openness',
    'bsc_math_y3_pivot_teaching_openness',
    'bsc_math_y3_pivot_resistance',
    'bsc_math_y3_degree_alignment_high',
    'bsc_math_y3_degree_alignment_medium',
    'bsc_math_y3_degree_alignment_low',
    'bsc_math_y3_degree_regret',
    'bsc_math_y3_math_identity_pride_high',
    'bsc_math_y3_math_identity_pride_medium',
    'bsc_math_y3_math_identity_pride_low',
    'bsc_math_y3_vision_research',
    'bsc_math_y3_vision_industry',
    'bsc_math_y3_vision_teaching',
    'bsc_math_y3_vision_tech',
    'bsc_math_y3_vision_unclear',
    'bsc_math_y3_commitment_level_very_high',
    'bsc_math_y3_commitment_level_high',
    'bsc_math_y3_commitment_level_medium',
    'bsc_math_y3_commitment_level_low',
    
    // S5: Application Readiness
    'bsc_math_y3_portfolio_strength_high',
    'bsc_math_y3_portfolio_strength_medium',
    'bsc_math_y3_portfolio_strength_low',
    'bsc_math_y3_coding_proficiency_high',
    'bsc_math_y3_coding_proficiency_medium',
    'bsc_math_y3_coding_proficiency_low',
    'bsc_math_y3_coding_proficiency_none',
    'bsc_math_y3_research_experience_yes',
    'bsc_math_y3_internship_attempted',
    'bsc_math_y3_internship_planned',
    'bsc_math_y3_internship_not_considering',
    'bsc_math_y3_skill_coding',
    'bsc_math_y3_skill_data_analysis',
    'bsc_math_y3_skill_latex',
    'bsc_math_y3_skill_teaching',
    'bsc_math_y3_skill_mathematical_software',
    'bsc_math_y3_skill_machine_learning',
    'bsc_math_y3_skill_competitive_programming',
    'bsc_math_y3_skill_building_low',
    'bsc_math_y3_application_readiness_high',
    'bsc_math_y3_application_readiness_medium',
    'bsc_math_y3_application_readiness_low',
    'bsc_math_y3_application_materials_ready',
    'bsc_math_y3_application_materials_partial',
    'bsc_math_y3_application_materials_not_started',
    'bsc_math_y3_skill_building_momentum_high',
    'bsc_math_y3_skill_building_momentum_medium',
    'bsc_math_y3_skill_building_momentum_low',
    'bsc_math_y3_portfolio_github',
    'bsc_math_y3_portfolio_research',
    'bsc_math_y3_portfolio_competitive',
    'bsc_math_y3_portfolio_modeling',
    'bsc_math_y3_portfolio_publications',
    
    // S6: Research vs Industry Clarity
    'bsc_math_y3_research_interest_very_high',
    'bsc_math_y3_research_interest_high',
    'bsc_math_y3_research_interest_medium',
    'bsc_math_y3_research_interest_low',
    'bsc_math_y3_industry_interest_very_high',
    'bsc_math_y3_industry_interest_high',
    'bsc_math_y3_industry_interest_medium',
    'bsc_math_y3_industry_interest_low',
    'bsc_math_y3_phd_interest_very_high',
    'bsc_math_y3_phd_interest_conditional',
    'bsc_math_y3_phd_interest_uncertain',
    'bsc_math_y3_phd_interest_low',
    'bsc_math_y3_industry_job_interest_high',
    'bsc_math_y3_industry_job_interest_medium',
    'bsc_math_y3_industry_job_interest_low',
    'bsc_math_y3_research_vs_industry_research',
    'bsc_math_y3_research_vs_industry_research_leaning',
    'bsc_math_y3_research_vs_industry_industry_leaning',
    'bsc_math_y3_research_vs_industry_industry',
    'bsc_math_y3_research_vs_industry_unclear',
    'bsc_math_y3_work_env_academic',
    'bsc_math_y3_work_env_industry_rd',
    'bsc_math_y3_work_env_tech',
    'bsc_math_y3_work_env_teaching',
    'bsc_math_y3_work_env_unclear',
    
    // S7: Geographic & Mobility
    'bsc_math_y3_mobility_very_high',
    'bsc_math_y3_mobility_high',
    'bsc_math_y3_mobility_medium',
    'bsc_math_y3_mobility_low',
    'bsc_math_y3_metro_necessity_high',
    'bsc_math_y3_metro_necessity_medium',
    'bsc_math_y3_metro_necessity_low',
    'bsc_math_y3_city_preference_mumbai',
    'bsc_math_y3_city_preference_delhi',
    'bsc_math_y3_city_preference_bangalore',
    'bsc_math_y3_city_preference_hyderabad',
    'bsc_math_y3_city_preference_pune',
    'bsc_math_y3_city_preference_chennai',
    'bsc_math_y3_city_preference_kolkata',
    'bsc_math_y3_city_preference_flexible',
    'bsc_math_y3_location_constraint_none',
    'bsc_math_y3_location_constraint_low',
    'bsc_math_y3_location_constraint_high',
    
    // S8: Pressure & Decision Anxiety
    'bsc_math_y3_decision_clarity_high',
    'bsc_math_y3_decision_clarity_medium',
    'bsc_math_y3_decision_clarity_low',
    'bsc_math_y3_worry_financial',
    'bsc_math_y3_worry_career',
    'bsc_math_y3_worry_family',
    'bsc_math_y3_worry_competitiveness',
    'bsc_math_y3_worry_time',
    'bsc_math_y3_time_pressure_very_high',
    'bsc_math_y3_time_pressure_high',
    'bsc_math_y3_time_pressure_medium',
    'bsc_math_y3_time_pressure_low',
    'bsc_math_y3_decision_paralysis_high',
    'bsc_math_y3_decision_paralysis_medium',
    'bsc_math_y3_decision_paralysis_low',
    'bsc_math_y3_support_system_strong',
    'bsc_math_y3_support_system_medium',
    'bsc_math_y3_support_system_weak',
    
    // Enhanced Analytics Signals
    'bsc_math_y3_msc_readiness_very_high',
    'bsc_math_y3_msc_readiness_high',
    'bsc_math_y3_msc_readiness_medium',
    'bsc_math_y3_msc_readiness_low',
    'bsc_math_y3_msc_targeting_top',
    'bsc_math_y3_msc_not_planning',
    'bsc_math_y3_phd_readiness_very_high',
    'bsc_math_y3_phd_readiness_high',
    'bsc_math_y3_phd_readiness_low',
    'bsc_math_y3_phd_not_planning',
    'bsc_math_y3_industry_readiness_very_high',
    'bsc_math_y3_industry_readiness_high',
    'bsc_math_y3_industry_readiness_medium',
    'bsc_math_y3_industry_readiness_low',
    'bsc_math_y3_industry_not_planning',
    'bsc_math_y3_teaching_readiness_very_high',
    'bsc_math_y3_teaching_readiness_high',
    'bsc_math_y3_teaching_readiness_low',
    'bsc_math_y3_teaching_not_interested',
    'bsc_math_y3_transition_readiness_very_high',
    'bsc_math_y3_transition_readiness_high',
    'bsc_math_y3_transition_readiness_medium',
    'bsc_math_y3_transition_readiness_low',
  ];

  // Fetch signal definitions - Year 3 signals may be in academic_signals table or signal_definitions
  // Check both tables (following Physics Y3 pattern)
  let { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('academic_signals')
    .select('signal_id, signal_name')
    .eq('branch', 'MATH')
    .eq('year', 3)
    .in('signal_name', signalNames);

  // If not found in academic_signals, try signal_definitions
  if (defError || !signalDefs || signalDefs.length === 0) {
    const { data: signalDefs2, error: defError2 } = await supabaseAdmin!
      .from('signal_definitions')
      .select('id, signal_name')
      .eq('domain', 'academic')
      .in('signal_name', signalNames);

    if (defError2 || !signalDefs2 || signalDefs2.length === 0) {
      logger.error("[analytics/bsc-math] Failed to fetch Y3 signal definitions", defError || defError2);
      return NextResponse.json(
        { error: "Failed to fetch B.Sc Mathematics Year 3 signal definitions. Please ensure migrations are run." },
        { status: 500 }
      );
    }

    signalDefs = signalDefs2.map(sd => ({ signal_id: sd.id, signal_name: sd.signal_name }));
  }

  const signalIds = signalDefs.map(sd => sd.signal_id);
  const signalNameMap = new Map(signalDefs.map(sd => [sd.signal_id, sd.signal_name]));

  // Fetch user signal scores
  const { data: signalScores, error: signalsError } = await supabaseAdmin!
    .from('user_signal_scores')
    .select('signal_id, normalized_score')
    .eq('user_id', userId)
    .eq('version', 1)
    .in('signal_id', signalIds);

  if (signalsError) {
    logger.error("[analytics/bsc-math] Failed to fetch Y3 signals", signalsError);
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
    logger.info("[analytics/bsc-math] No signals found; computing from responses", { userId, academicYear: 3 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-math] Error fetching responses', respError);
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
        logger.warn('[analytics/bsc-math] Error fetching mappings', { optionId, error: mapError.message });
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
        logger.warn('[analytics/bsc-math] Failed to cache signals (non-critical)', { error: err });
      });
    } else {
      return NextResponse.json(
        { error: "No academic signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
  }

  // Map signals to BScMathY3Signals interface
  const y3Signals: BScMathY3Signals = {
    // Initialize all signals to 0
    pure_math_interest: 0,
    applied_math_interest: 0,
    statistics_interest: 0,
    computational_math_interest: 0,
    finance_math_interest: 0,
    mathematical_physics_interest: 0,
    discrete_math_interest: 0,
    differential_geometry_interest: 0,
    subject_fatigue: 0,
    research_drive_high: 0,
    industry_application_interest: 0,
    teaching_interest_y3: 0,
    curiosity_without_commitment: 0,
    specialization_clarity_high: 0,
    specialization_clarity_medium: 0,
    specialization_clarity_low: 0,
    theoretical_proof_preference: 0,
    computational_preference: 0,
    applied_modeling_preference: 0,
    statistical_analysis_preference: 0,
    math_identity_strong: 0,
    math_identity_moderate: 0,
    math_identity_weak: 0,
    jam_prep_early: 0,
    jam_prep_medium: 0,
    jam_prep_late: 0,
    jam_prep_not_started: 0,
    jam_not_considering: 0,
    net_prep_early: 0,
    net_prep_medium: 0,
    net_prep_late: 0,
    net_prep_not_started: 0,
    net_not_considering: 0,
    jam_confidence_top_tier: 0,
    jam_confidence_high: 0,
    jam_confidence_medium: 0,
    jam_confidence_low: 0,
    jam_uncertainty: 0,
    net_confidence_top_tier: 0,
    net_confidence_high: 0,
    net_confidence_medium: 0,
    net_confidence_low: 0,
    net_uncertainty: 0,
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
    math_commitment_very_high: 0,
    math_commitment_high: 0,
    math_commitment_conditional: 0,
    math_commitment_low: 0,
    pivot_data_science_openness: 0,
    pivot_tech_openness: 0,
    pivot_finance_openness: 0,
    pivot_teaching_openness: 0,
    pivot_resistance: 0,
    degree_alignment_high: 0,
    degree_alignment_medium: 0,
    degree_alignment_low: 0,
    degree_regret: 0,
    math_identity_pride_high: 0,
    math_identity_pride_medium: 0,
    math_identity_pride_low: 0,
    vision_research: 0,
    vision_industry: 0,
    vision_teaching: 0,
    vision_tech: 0,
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
    research_experience_yes: 0,
    internship_attempted: 0,
    internship_planned: 0,
    internship_not_considering: 0,
    skill_coding: 0,
    skill_data_analysis: 0,
    skill_latex: 0,
    skill_teaching: 0,
    skill_mathematical_software: 0,
    skill_machine_learning: 0,
    skill_competitive_programming: 0,
    skill_building_low: 0,
    application_readiness_high: 0,
    application_readiness_medium: 0,
    application_readiness_low: 0,
    application_materials_ready: 0,
    application_materials_partial: 0,
    application_materials_not_started: 0,
    skill_building_momentum_high: 0,
    skill_building_momentum_medium: 0,
    skill_building_momentum_low: 0,
    portfolio_github: 0,
    portfolio_research: 0,
    portfolio_competitive: 0,
    portfolio_modeling: 0,
    portfolio_publications: 0,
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
    worry_financial: 0,
    worry_career: 0,
    worry_family: 0,
    worry_competitiveness: 0,
    worry_time: 0,
    time_pressure_very_high: 0,
    time_pressure_high: 0,
    time_pressure_medium: 0,
    time_pressure_low: 0,
    decision_paralysis_high: 0,
    decision_paralysis_medium: 0,
    decision_paralysis_low: 0,
    support_system_strong: 0,
    support_system_medium: 0,
    support_system_weak: 0,
    msc_readiness_very_high: 0,
    msc_readiness_high: 0,
    msc_readiness_medium: 0,
    msc_readiness_low: 0,
    msc_targeting_top: 0,
    msc_not_planning: 0,
    phd_readiness_very_high: 0,
    phd_readiness_high: 0,
    phd_readiness_low: 0,
    phd_not_planning: 0,
    industry_readiness_very_high: 0,
    industry_readiness_high: 0,
    industry_readiness_medium: 0,
    industry_readiness_low: 0,
    industry_not_planning: 0,
    teaching_readiness_very_high: 0,
    teaching_readiness_high: 0,
    teaching_readiness_low: 0,
    teaching_not_interested: 0,
    transition_readiness_very_high: 0,
    transition_readiness_high: 0,
    transition_readiness_medium: 0,
    transition_readiness_low: 0,
  };

  // Populate signals from database
  for (const signal of academicSignals) {
    const signalKey = signal.signal_name.replace('bsc_math_y3_', '') as keyof BScMathY3Signals;
    if (signalKey in y3Signals) {
      y3Signals[signalKey] = Number(signal.aggregated_value) || 0;
    }
  }

  // Compute analytics
  const analytics = computeBScMathY3Analytics(y3Signals);

  // Generate AI descriptions
  let aiDescriptions = null;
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

      logger.info('[bsc-math-y3] Profile data fetched', { hasProfile: Object.keys(profileData).length > 0 });
    } catch (profileFetchError) {
      logger.warn('[bsc-math-y3] Failed to fetch profile data (non-critical)', { error: (profileFetchError as Error).message });
    }

    aiDescriptions = await generateBScMathY3AIDescriptions(analytics, profileData);
  } catch (aiError) {
    logger.error("[analytics/bsc-math] Year 3 AI description generation failed", aiError);
    aiDescriptions = null;
  }

  const processingTime = Date.now() - startTime;

  return NextResponse.json({
    success: true,
    data: {
      analytics,
      ai_descriptions: aiDescriptions, // Match frontend expectation
    },
    metadata: {
      academic_year: 3,
      generatedAt: new Date().toISOString(),
      userId,
      processingTimeMs: processingTime,
      dataVersion: 1,
      aiEnabled: aiDescriptions !== null,
    },
  });
}

