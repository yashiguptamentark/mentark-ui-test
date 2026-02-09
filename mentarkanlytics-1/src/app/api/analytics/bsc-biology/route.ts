/**
 * B.Sc Biology Analytics API Route
 * 
 * Returns B.Sc Biology-specific analytics for Years 1, 2, and 3.
 * Uses B.Sc Biology Analytics Engines (deterministic, no AI in computation).
 * Mirrors B.Sc Physics/Chemistry API route structure.
 * NOTE: Separate from B.Sc Biotechnology (bsc-bio) - this is for pure Biology
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBScBiologyY3Analytics, BScBiologyY3Signals } from "@/lib/analytics/bsc-biology-y3-analytics";
import { computeBScBiologyY2Analytics, BScBiologyY2Signals } from "@/lib/analytics/bsc-biology-y2-analytics";
import { computeBScBiologyY1Analytics, BScBiologyY1Signals } from "@/lib/analytics/bsc-biology-y1-analytics";
import { logger } from "@/lib/utils/logger";
import { FallbackManager } from "@/lib/ai/fallbackManager";
import { AIHealthMonitor } from "@/lib/monitoring/aiHealth";
import { AIBlock, createAISuccessBlock } from "@/lib/ai/contracts/AIBlock";
import { buildBScBiologyY1AIContext } from "@/lib/ai/bscBiologyY1AIContextBuilder";
import { generateAllBScBiologyY1AIDescriptions } from "@/lib/ai/bscBiologyY1AILanguageLayer";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { generateCacheKey, warmCache } from '@/lib/redis/cacheUtils';
import { cacheComputedSignals } from '@/lib/utils/signalCache';
import { buildBScBiologyY2AIContext } from "@/lib/ai/bscBiologyY2AIContextBuilder";
import { generateAllBScBiologyY2AIDescriptions } from "@/lib/ai/bscBiologyY2AILanguageLayer";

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
        { error: "B.Sc Biology analytics currently supports Years 1, 2, and 3 only" },
        { status: 400 }
      );
    }

    // Cache key includes endpoint, userId, and academicYear (2 hour TTL)
    const cacheKey = generateCacheKey('analytics:bsc-biology', userId, academicYear);
    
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
    logger.error("[analytics/bsc-biology] Error building analytics", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to build B.Sc Biology analytics",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

async function handleYear3(userId: string, startTime: number) {
  // Year 3 signals - Biology-specific academic signals + generic psychological signals
  const signalNames = [
    // Year 3 Academic Signals (from migration 081)
    'crispr_gene_editing_understanding',
    'gene_therapy_application_readiness',
    'research_design_biology',
    'statistical_analysis_comfort',
    'bioinformatics_tool_proficiency',
    'multi_omics_integration',
    'publication_readiness_biology',
    'scientific_collaboration_readiness',
    'biotech_application_integration',
    'career_specialization_clarity',
    'biological_systems_integration',
    'grant_writing_potential',
    // Year 2 Academic Signals (foundation)
    'dna_replication_understanding',
    'transcription_translation_mastery',
    'gene_regulation_understanding',
    'pcr_technique_comfort',
    'gel_electrophoresis_understanding',
    'sequence_analysis_comfort',
    'immune_response_reasoning',
    'systems_thinking_biology',
    'recombinant_dna_comprehension',
    'linkage_analysis_skills',
    'experimental_design_biology',
    'data_interpretation_biology',
    // Generic psychological signals
    'research_interest',
    'teaching_interest',
    'industry_interest',
    'tech_interest',
    'financial_pressure',
    'masters_planning',
    'geographic_flexibility',
    'scholarship_awareness',
    'family_support',
    'career_awareness_entry',
    'choice_clarity',
    'intrinsic_interest',
    'problem_persistence',
    'confusion_tolerance',
    'failure_resilience',
    'learning_patience',
    'lab_comfort',
    'instrument_handling',
    'data_analysis_interest',
    'error_analysis_patience',
  ];

  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name, domain')
    .in('signal_name', signalNames);

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bsc-biology] Failed to fetch Y3 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Biology Year 3 signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bsc-biology] Failed to fetch Y3 signals", signalsError);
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
    logger.info("[analytics/bsc-biology] No signals found; computing from responses", { userId, academicYear: 3 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-biology] Error fetching responses', respError);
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
        logger.warn('[analytics/bsc-biology] Error fetching mappings', { optionId, error: mapError.message });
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
        logger.warn('[analytics/bsc-biology] Failed to cache signals (non-critical)', { error: err });
      });
    } else {
      return NextResponse.json(
        { error: "No academic signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
  }

  // Map signals to BScBiologyY3Signals interface
  const signalScoresMap = new Map<string, number>();
  academicSignals.forEach(signal => {
    signalScoresMap.set(signal.signal_name, signal.aggregated_value);
  });

  // Create signals object with defaults (Y3 interface has many specialized signals)
  const y3Signals: BScBiologyY3Signals = {
    // Specialization Clarity
    molecular_biology_specialization_interest: signalScoresMap.get('dna_replication_understanding') || 0,
    genetics_specialization_interest: signalScoresMap.get('gene_regulation_understanding') || 0,
    ecology_specialization_interest: signalScoresMap.get('systems_thinking_biology') || 0,
    microbiology_specialization_interest: signalScoresMap.get('immune_response_reasoning') || 0,
    specialization_clarity_high: signalScoresMap.get('career_specialization_clarity') || 0,
    specialization_clarity_medium: 0.4,
    specialization_clarity_low: 0.3,
    subject_fatigue: 0.2,
    biology_commitment_high: signalScoresMap.get('intrinsic_interest') || 0,
    biology_commitment_medium: 0.3,
    biology_commitment_low: 0.2,
    // Competitive Exam Readiness
    gate_life_sciences_prep_early: 0.3,
    gate_life_sciences_prep_medium: 0.3,
    gate_life_sciences_prep_late: 0.2,
    gate_life_sciences_prep_not_started: 0.2,
    gate_life_sciences_not_considering: 0.1,
    csir_net_prep_early: 0.3,
    csir_net_prep_medium: 0.3,
    csir_net_prep_late: 0.2,
    csir_net_prep_not_started: 0.2,
    csir_net_not_considering: 0.1,
    gate_life_sciences_confidence_top_tier: 0.2,
    gate_life_sciences_confidence_high: 0.3,
    gate_life_sciences_confidence_medium: 0.3,
    gate_life_sciences_confidence_low: 0.2,
    csir_net_confidence_top_tier: 0.2,
    csir_net_confidence_high: 0.3,
    csir_net_confidence_medium: 0.3,
    csir_net_confidence_low: 0.2,
    exam_prep_manageable: 0.4,
    exam_prep_challenging: 0.3,
    exam_prep_overwhelming: 0.3,
    // Financial
    pg_support_high: signalScoresMap.get('family_support') || 0,
    pg_support_medium: 0.3,
    pg_support_low: 0.2,
    pg_support_none: 0.1,
    loan_burden_none: 1 - (signalScoresMap.get('financial_pressure') || 0),
    loan_burden_low: 0.3,
    loan_burden_medium: 0.2,
    loan_burden_high: signalScoresMap.get('financial_pressure') || 0,
    income_urgency_very_high: signalScoresMap.get('financial_pressure') || 0,
    income_urgency_high: 0.2,
    income_urgency_medium: 0.3,
    income_urgency_low: 1 - (signalScoresMap.get('financial_pressure') || 0),
    family_pressure_low: 1 - (signalScoresMap.get('financial_pressure') || 0),
    family_pressure_medium: 0.3,
    family_pressure_high: signalScoresMap.get('financial_pressure') || 0,
    financial_risk_tolerance_high: 0.3,
    financial_risk_tolerance_medium: 0.4,
    financial_risk_tolerance_low: 0.3,
    // Career Commitment
    biology_commitment_very_high: signalScoresMap.get('intrinsic_interest') || 0,
    biology_commitment_conditional: 0.3,
    pivot_data_science_openness: signalScoresMap.get('tech_interest') || signalScoresMap.get('bioinformatics_tool_proficiency') || 0,
    pivot_tech_openness: signalScoresMap.get('tech_interest') || 0,
    pivot_pharma_industry_openness: signalScoresMap.get('industry_interest') || signalScoresMap.get('biotech_application_integration') || 0,
    pivot_teaching_openness: signalScoresMap.get('teaching_interest') || 0,
    pivot_resistance: 1 - (signalScoresMap.get('tech_interest') || 0),
    biology_identity_pride_high: signalScoresMap.get('intrinsic_interest') || 0,
    biology_identity_pride_medium: 0.3,
    biology_identity_pride_low: 0.2,
    vision_research: signalScoresMap.get('research_interest') || 0,
    vision_industry_rd: signalScoresMap.get('industry_interest') || 0,
    vision_pharma: signalScoresMap.get('industry_interest') || 0,
    vision_teaching: signalScoresMap.get('teaching_interest') || 0,
    vision_unclear: 0.2,
    // Application Readiness
    portfolio_strength_high: 0.3,
    portfolio_strength_medium: 0.4,
    portfolio_strength_low: 0.3,
    coding_proficiency_high: signalScoresMap.get('bioinformatics_tool_proficiency') || 0,
    coding_proficiency_medium: 0.3,
    coding_proficiency_low: 0.3,
    coding_proficiency_none: 0.2,
    internship_experience_yes: 0.3,
    internship_attempted: 0.3,
    internship_planned: 0.2,
    research_experience_yes: signalScoresMap.get('research_design_biology') || 0,
    research_exposure_medium: 0.3,
    research_exposure_none: 0.2,
    skill_coding: signalScoresMap.get('bioinformatics_tool_proficiency') || 0,
    skill_data_analysis: signalScoresMap.get('statistical_analysis_comfort') || 0,
    skill_scientific_writing: signalScoresMap.get('publication_readiness_biology') || 0,
    skill_lab_techniques: signalScoresMap.get('lab_comfort') || 0,
    application_readiness_high: 0.3,
    application_readiness_medium: 0.4,
    application_readiness_low: 0.3,
    // Research vs Industry
    research_interest_very_high: signalScoresMap.get('research_interest') || 0,
    research_interest_high: 0.3,
    research_interest_medium: 0.3,
    research_interest_low: 0.2,
    industry_interest_very_high: signalScoresMap.get('industry_interest') || 0,
    industry_interest_high: 0.3,
    industry_interest_medium: 0.3,
    industry_interest_low: 0.2,
    phd_interest_very_high: signalScoresMap.get('research_interest') || 0,
    phd_interest_conditional: 0.3,
    phd_interest_uncertain: 0.3,
    phd_interest_low: 0.2,
    industry_job_interest_high: signalScoresMap.get('industry_interest') || 0,
    industry_job_interest_medium: 0.3,
    research_vs_industry_research: signalScoresMap.get('research_interest') || 0,
    research_vs_industry_industry: signalScoresMap.get('industry_interest') || 0,
    research_vs_industry_unclear: 0.3,
    // Geographic & Mobility
    mobility_very_high: signalScoresMap.get('geographic_flexibility') || 0,
    mobility_high: 0.3,
    mobility_medium: 0.3,
    mobility_low: 0.2,
    location_constraint_none: signalScoresMap.get('geographic_flexibility') || 0,
    location_constraint_low: 0.3,
    location_constraint_high: 0.2,
    // Year 3 Academic Signals
    crispr_gene_editing_understanding: signalScoresMap.get('crispr_gene_editing_understanding') || 0,
    gene_therapy_application_readiness: signalScoresMap.get('gene_therapy_application_readiness') || 0,
    research_design_biology: signalScoresMap.get('research_design_biology') || 0,
    statistical_analysis_comfort: signalScoresMap.get('statistical_analysis_comfort') || 0,
    bioinformatics_tool_proficiency: signalScoresMap.get('bioinformatics_tool_proficiency') || 0,
    multi_omics_integration: signalScoresMap.get('multi_omics_integration') || 0,
    publication_readiness_biology: signalScoresMap.get('publication_readiness_biology') || 0,
    scientific_collaboration_readiness: signalScoresMap.get('scientific_collaboration_readiness') || 0,
    biotech_application_integration: signalScoresMap.get('biotech_application_integration') || 0,
    career_specialization_clarity: signalScoresMap.get('career_specialization_clarity') || 0,
    biological_systems_integration: signalScoresMap.get('biological_systems_integration') || 0,
    grant_writing_potential: signalScoresMap.get('grant_writing_potential') || 0,
  };

  // Compute analytics
  const analytics = computeBScBiologyY3Analytics(y3Signals);

  // Generate AI descriptions using 3-model ensemble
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

      logger.info('[bsc-biology-y3] Profile data fetched', { hasProfile: Object.keys(profileData).length > 0 });
    } catch (profileFetchError) {
      logger.warn('[bsc-biology-y3] Failed to fetch profile data (non-critical)', { error: (profileFetchError as Error).message });
    }

    const { generateBScBiologyY3AIDescriptions } = await import('@/lib/ai/bscBiologyY3AILanguageLayer');
    const aiDescriptions = await generateBScBiologyY3AIDescriptions(analytics, y3Signals, profileData);
    ai = createAISuccessBlock(aiDescriptions, 'openai+gemini+perplexity');
    AIHealthMonitor.recordSuccess('/api/analytics/bsc-biology');
  } catch (aiError) {
    logger.error('[analytics/bsc-biology] AI generation failed', aiError);
    const signalsRecord: Record<string, number> = Object.fromEntries(
      Object.entries(y3Signals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
    );
    ai = await FallbackManager.handleAIFailure(aiError, {
      route: '/api/analytics/bsc-biology',
      degree: 'B.Sc',
      branch: 'Biology',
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
  // Year 2 signals
  const signalNames = [
    // Year 2 Academic Signals (from migration 081)
    'dna_replication_understanding',
    'transcription_translation_mastery',
    'gene_regulation_understanding',
    'pcr_technique_comfort',
    'gel_electrophoresis_understanding',
    'sequence_analysis_comfort',
    'immune_response_reasoning',
    'systems_thinking_biology',
    'recombinant_dna_comprehension',
    'linkage_analysis_skills',
    'experimental_design_biology',
    'data_interpretation_biology',
    // Year 1 Academic Signals (foundation)
    'cell_structure_understanding',
    'organelle_function_comprehension',
    'biomolecule_understanding',
    'metabolic_pathway_basics',
    'taxonomic_reasoning',
    'diversity_comprehension',
    'microscopy_skills',
    'observation_accuracy',
    'photosynthesis_reasoning',
    'respiration_process_understanding',
    // Generic psychological signals
    'research_interest',
    'teaching_interest',
    'industry_interest',
    'tech_interest',
    'financial_pressure',
    'family_support',
    'career_awareness_entry',
    'choice_clarity',
    'intrinsic_interest',
    'problem_persistence',
    'confusion_tolerance',
    'failure_resilience',
    'learning_patience',
    'lab_comfort',
    'instrument_handling',
    'data_analysis_interest',
    'error_analysis_patience',
    'coding_proficiency',
    'self_learning_activity',
    'portfolio_building',
    'internship_pursuit',
    'skill_investment_level',
    'tech_pivot_readiness',
    'academic_disengagement',
    'pivot_consideration',
    'career_uncertainty',
    'biology_commitment',
    'performance_satisfaction',
    'exam_preparation_intensity',
    'competitive_readiness',
    'top_tier_confidence',
    'strategic_planning',
    'stress_resilience',
  ];

  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name, domain')
    .in('signal_name', signalNames);

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bsc-biology] Failed to fetch Y2 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Biology Year 2 signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bsc-biology] Failed to fetch Y2 signals", signalsError);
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
    logger.info("[analytics/bsc-biology] No signals found; computing from responses", { userId, academicYear: 2 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-biology] Error fetching responses', respError);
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
        logger.warn('[analytics/bsc-biology] Error fetching mappings', { optionId, error: mapError.message });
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
        logger.warn('[analytics/bsc-biology] Failed to cache signals (non-critical)', { error: err });
      });
    } else {
      return NextResponse.json(
        { error: "No academic signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
  }

  // Map signals to BScBiologyY2Signals interface
  const signalScoresMap = new Map<string, number>();
  academicSignals.forEach(signal => {
    signalScoresMap.set(signal.signal_name, signal.aggregated_value);
  });

  const y2Signals: BScBiologyY2Signals = {
    // Specialization Discovery
    molecular_biology_affinity: signalScoresMap.get('dna_replication_understanding') || 0,
    genetics_affinity: signalScoresMap.get('gene_regulation_understanding') || signalScoresMap.get('linkage_analysis_skills') || 0,
    ecology_affinity: signalScoresMap.get('taxonomic_reasoning') || signalScoresMap.get('diversity_comprehension') || 0,
    microbiology_affinity: signalScoresMap.get('immune_response_reasoning') || signalScoresMap.get('pcr_technique_comfort') || 0,
    industrial_orientation: signalScoresMap.get('industry_interest') || 0,
    specialization_clarity: signalScoresMap.get('choice_clarity') || 0,
    // Advanced Biological Skills
    dna_replication_understanding: signalScoresMap.get('dna_replication_understanding') || 0,
    transcription_translation_mastery: signalScoresMap.get('transcription_translation_mastery') || 0,
    gene_regulation_understanding: signalScoresMap.get('gene_regulation_understanding') || 0,
    pcr_technique_comfort: signalScoresMap.get('pcr_technique_comfort') || 0,
    gel_electrophoresis_understanding: signalScoresMap.get('gel_electrophoresis_understanding') || 0,
    sequence_analysis_comfort: signalScoresMap.get('sequence_analysis_comfort') || 0,
    immune_response_reasoning: signalScoresMap.get('immune_response_reasoning') || 0,
    systems_thinking_biology: signalScoresMap.get('systems_thinking_biology') || 0,
    recombinant_dna_comprehension: signalScoresMap.get('recombinant_dna_comprehension') || 0,
    linkage_analysis_skills: signalScoresMap.get('linkage_analysis_skills') || 0,
    experimental_design_biology: signalScoresMap.get('experimental_design_biology') || 0,
    data_interpretation_biology: signalScoresMap.get('data_interpretation_biology') || 0,
    // Research Maturity
    research_engagement: signalScoresMap.get('research_interest') || 0,
    project_enthusiasm: signalScoresMap.get('research_interest') || 0,
    professor_interaction: 0.4,
    question_formulation: 0.4,
    scientific_writing_affinity: signalScoresMap.get('research_interest') || 0,
    // Skill Building Momentum
    coding_proficiency: signalScoresMap.get('coding_proficiency') || signalScoresMap.get('tech_interest') || 0,
    self_learning_activity: signalScoresMap.get('self_learning_activity') || 0,
    portfolio_building: signalScoresMap.get('portfolio_building') || 0,
    internship_pursuit: signalScoresMap.get('internship_pursuit') || 0,
    skill_investment_level: signalScoresMap.get('skill_investment_level') || 0,
    tech_pivot_readiness: signalScoresMap.get('tech_pivot_readiness') || 0,
    // Trajectory Calibration
    academic_disengagement: signalScoresMap.get('academic_disengagement') || 0,
    pivot_consideration: signalScoresMap.get('pivot_consideration') || 0,
    career_uncertainty: signalScoresMap.get('career_uncertainty') || 0,
    biology_commitment: signalScoresMap.get('biology_commitment') || signalScoresMap.get('intrinsic_interest') || 0,
    performance_satisfaction: signalScoresMap.get('performance_satisfaction') || 0,
    // Competitive Positioning
    exam_preparation_intensity: signalScoresMap.get('exam_preparation_intensity') || 0,
    competitive_readiness: signalScoresMap.get('competitive_readiness') || 0,
    top_tier_confidence: signalScoresMap.get('top_tier_confidence') || 0,
    strategic_planning: signalScoresMap.get('strategic_planning') || 0,
    stress_resilience: signalScoresMap.get('stress_resilience') || 0,
    // Financial & Time Pressure
    financial_pressure: signalScoresMap.get('financial_pressure') || 0,
    family_job_expectation: 0.3,
    stipend_acceptance: 0.5,
    loan_burden: signalScoresMap.get('financial_pressure') || 0,
    financial_independence_urgency: signalScoresMap.get('financial_pressure') || 0,
    // Resilience & Adaptation
    comparison_anxiety: 0.3,
    pivot_openness: signalScoresMap.get('tech_pivot_readiness') || 0,
    long_term_patience: signalScoresMap.get('learning_patience') || 0,
  };

  // Compute analytics
  const analytics = computeBScBiologyY2Analytics(y2Signals);

  // Generate AI descriptions with proper context builder and language layer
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

      logger.info('[bsc-biology-y2] Profile data fetched', { hasProfile: Object.keys(profileData).length > 0 });
    } catch (profileFetchError) {
      logger.warn('[bsc-biology-y2] Failed to fetch profile data (non-critical)', { error: (profileFetchError as Error).message });
    }

    const context = buildBScBiologyY2AIContext(analytics, profileData);
    const aiData = await generateAllBScBiologyY2AIDescriptions(context, profileData);
    ai = createAISuccessBlock(aiData, 'openai+gemini');
    AIHealthMonitor.recordSuccess('/api/analytics/bsc-biology');
  } catch (aiError) {
    const signalsRecord: Record<string, number> = Object.fromEntries(
      Object.entries(y2Signals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
    );
    ai = await FallbackManager.handleAIFailure(aiError, {
      route: '/api/analytics/bsc-biology',
      degree: 'B.Sc',
      branch: 'Biology',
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
  // Year 1 signals - Biology-specific academic signals + generic psychological signals
  const signalNames = [
    // Year 1 Academic Signals (from migration 081)
    'cell_structure_understanding',
    'organelle_function_comprehension',
    'biomolecule_understanding',
    'metabolic_pathway_basics',
    'taxonomic_reasoning',
    'diversity_comprehension',
    'microscopy_skills',
    'observation_accuracy',
    'photosynthesis_reasoning',
    'respiration_process_understanding',
    // Generic psychological signals (reused from other streams)
    'choice_clarity',
    'intrinsic_interest',
    'medical_backup', // Did they attempt medical/professional courses before choosing Biology?
    'career_awareness_entry',
    'theoretical_biology_curiosity',
    'experimental_lab_affinity',
    'systems_thinking_biology',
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
    logger.error("[analytics/bsc-biology] Failed to fetch Y1 signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Sc Biology Year 1 signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bsc-biology] Failed to fetch Y1 signals", signalsError);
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
    logger.info("[analytics/bsc-biology] No signals found; computing from responses", { userId, academicYear: 1 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error('[analytics/bsc-biology] Error fetching responses', respError);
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
        logger.warn('[analytics/bsc-biology] Error fetching mappings', { optionId, error: mapError.message });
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
        logger.warn('[analytics/bsc-biology] Failed to cache signals (non-critical)', { error: err });
      });
    } else {
      return NextResponse.json(
        { error: "No academic signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
  }

  // Map signals to BScBiologyY1Signals interface
  const signalScoresMap = new Map<string, number>();
  academicSignals.forEach(signal => {
    signalScoresMap.set(signal.signal_name, signal.aggregated_value);
  });

  const y1Signals: BScBiologyY1Signals = {
    // S1: Identity & Choice
    choice_clarity: signalScoresMap.get('choice_clarity') || 0,
    intrinsic_interest: signalScoresMap.get('intrinsic_interest') || 0,
    medical_backup: signalScoresMap.get('medical_backup') || 0,
    career_awareness_entry: signalScoresMap.get('career_awareness_entry') || 0,
    // S2: Biology Triangle
    theoretical_biology_curiosity: signalScoresMap.get('theoretical_biology_curiosity') || signalScoresMap.get('biomolecule_understanding') || 0,
    experimental_lab_affinity: signalScoresMap.get('experimental_lab_affinity') || signalScoresMap.get('microscopy_skills') || 0,
    systems_thinking_biology: signalScoresMap.get('systems_thinking_biology') || signalScoresMap.get('taxonomic_reasoning') || 0,
    // S3: Biological Foundation
    cell_structure_understanding: signalScoresMap.get('cell_structure_understanding') || 0,
    organelle_function_comprehension: signalScoresMap.get('organelle_function_comprehension') || 0,
    biomolecule_understanding: signalScoresMap.get('biomolecule_understanding') || 0,
    metabolic_pathway_basics: signalScoresMap.get('metabolic_pathway_basics') || 0,
    taxonomic_reasoning: signalScoresMap.get('taxonomic_reasoning') || 0,
    diversity_comprehension: signalScoresMap.get('diversity_comprehension') || 0,
    microscopy_skills: signalScoresMap.get('microscopy_skills') || 0,
    observation_accuracy: signalScoresMap.get('observation_accuracy') || 0,
    photosynthesis_reasoning: signalScoresMap.get('photosynthesis_reasoning') || 0,
    respiration_process_understanding: signalScoresMap.get('respiration_process_understanding') || 0,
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
  const analytics = computeBScBiologyY1Analytics(y1Signals);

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

      logger.info('[bsc-biology-y1] Profile data fetched', { hasProfile: Object.keys(profileData).length > 0 });
    } catch (profileFetchError) {
      logger.warn('[bsc-biology-y1] Failed to fetch profile data (non-critical)', { error: (profileFetchError as Error).message });
    }

    const context = buildBScBiologyY1AIContext(analytics, undefined, profileData);
    const aiData = await generateAllBScBiologyY1AIDescriptions(context, profileData);
    ai = createAISuccessBlock(aiData, 'openai+gemini');
    AIHealthMonitor.recordSuccess('/api/analytics/bsc-biology');
  } catch (aiError) {
    const signalsRecord: Record<string, number> = Object.fromEntries(
      Object.entries(y1Signals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
    );
    ai = await FallbackManager.handleAIFailure(aiError, {
      route: '/api/analytics/bsc-biology',
      degree: 'B.Sc',
      branch: 'Biology',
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
      ai: ai,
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
