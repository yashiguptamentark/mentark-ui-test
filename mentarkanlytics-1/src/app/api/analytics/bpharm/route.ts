/**
 * B.Pharm Analytics API Route
 * 
 * Returns B.Pharm-specific analytics for Years 3 and 4.
 * Uses B.Pharm Analytics Engines (deterministic, no AI in computation).
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBPharmY4Analytics, BPharmY4Signals } from "@/lib/analytics/bpharm-y4-analytics";
import { generateBPharmY4AIDescriptions } from "@/lib/ai/bpharmY4AILanguageLayer";
import { computeBPharmY3Analytics, BPharmY3Signals } from "@/lib/analytics/bpharm-y3-analytics";
import { generateBPharmY3AIDescriptions } from "@/lib/ai/bpharmY3AILanguageLayer";
import { computeBPharmY2Analytics, BPharmY2Signals } from "@/lib/analytics/bpharm-y2-analytics";
import { generateBPharmY2AIDescriptions } from "@/lib/ai/bpharmY2AILanguageLayer";
import { computeBPharmY1Analytics, BPharmY1Signals } from "@/lib/analytics/bpharm-y1-analytics";
import { generateBPharmY1AIDescriptions } from "@/lib/ai/bpharmY1AILanguageLayer";
import { FallbackManager } from "@/lib/ai/fallbackManager";
import { AIBlock, createAISuccessBlock } from "@/lib/ai/contracts/AIBlock";
import { AIHealthMonitor } from "@/lib/monitoring/aiHealth";
import { logger } from "@/lib/utils/logger";
import { generateCacheKey, warmCache } from "@/lib/redis/cacheUtils";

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
    if (isNaN(academicYear) || (academicYear !== 1 && academicYear !== 2 && academicYear !== 3 && academicYear !== 4)) {
      return NextResponse.json(
        { error: "B.Pharm analytics currently supports Years 1, 2, 3, and 4 only" },
        { status: 400 }
      );
    }

    // Generate cache key
    const cacheKey = generateCacheKey('analytics:bpharm', userId, academicYear);

    // Route to appropriate year handler with caching
    if (academicYear === 4) {
      const result = await warmCache(
        cacheKey,
        async () => {
          const response = await handleYear4(userId, startTime);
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
    } else if (academicYear === 1) {
      const result = await warmCache(
        cacheKey,
        async () => {
          const response = await handleYear1(userId, startTime);
          return await response.json();
        },
        7200 // Cache for 2 hours
      );
      return NextResponse.json(result);
    }
  } catch (error) {
    logger.error("[analytics/bpharm] Error building analytics", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to build B.Pharm analytics",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

async function handleYear4(userId: string, startTime: number) {
  // Fetch B.Pharm Year 4 academic signals from database
    // All signals start with 'bpharm_' prefix
    const signalNames = [
      // Insight Card 1: Current Capacity
      'bpharm_capacity_bandwidth',
      'bpharm_burnout_risk',
      'bpharm_pressure_tolerance',
      'bpharm_momentum',
      
      // Insight Card 2: Financial Readiness
      'bpharm_income_urgency',
      'bpharm_financial_pressure',
      'bpharm_financial_risk_tolerance',
      'bpharm_family_support',
      
      // Insight Card 3: Execution Reliability
      'bpharm_execution_reliability',
      'bpharm_execution_consistency',
      'bpharm_exam_discipline',
      'bpharm_adherence',
      
      // Insight Card 4: Work Structure
      'bpharm_structure_tolerance',
      'bpharm_structure_need',
      'bpharm_plant_fit',
      'bpharm_clinical_fit',
      'bpharm_documentation_comfort',
      'bpharm_process_orientation',
      'bpharm_team_structure_preference',
      
      // Insight Card 5: Skill Convertibility
      'bpharm_communication_strength',
      'bpharm_communication_convertibility',
      'bpharm_learning_agility',
      'bpharm_skill_overlay_awareness',
      
      // Insight Card 6: Uncertainty Tolerance
      'bpharm_ambiguity_tolerance',
      'bpharm_regret_time_fear',
      'bpharm_regret_opportunity_fear',
      'bpharm_risk_tolerance',
      'bpharm_loss_aversion',
      'bpharm_optionality_need',
      
      // Insight Card 7: Degree Identity
      'bpharm_degree_alignment',
      'bpharm_professional_identity',
      'bpharm_long_term_pharma_alignment',
      'bpharm_closure_readiness',
      'bpharm_exit_intent',
      
      // Insight Card 8: Decision Confidence
      'bpharm_decision_confidence',
      'bpharm_decision_ownership',
      'bpharm_decision_validation_need',
      'bpharm_commitment_confidence',
      'bpharm_commitment_readiness',
      
      // Career Path Interests
      'bpharm_industry_path_interest',
      'bpharm_quality_path_interest',
      'bpharm_clinical_path_interest',
      'bpharm_regulatory_path_interest',
      'bpharm_academic_path_interest',
      'bpharm_commercial_path_interest',
    ];

    const { data: signalDefs, error: defError } = await supabaseAdmin!
      .from('signal_definitions')
      .select('id, signal_name')
      .eq('domain', 'academic')
      .in('signal_name', signalNames);

    if (defError || !signalDefs || signalDefs.length === 0) {
      logger.error("[analytics/bpharm] Failed to fetch signal definitions", defError);
      return NextResponse.json(
        { error: "Failed to fetch B.Pharm signal definitions. Please ensure migrations are run." },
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
      logger.error("[analytics/bpharm] Failed to fetch signals", signalsError);
      return NextResponse.json(
        { error: `Failed to fetch signals: ${signalsError.message}` },
        { status: 500 }
      );
    }

    // Transform to signal object
    const signalMap = new Map<string, number>();
    (signalScores || []).forEach(score => {
      const signalName = signalNameMap.get(score.signal_id);
      if (signalName) {
        signalMap.set(signalName, Number(score.normalized_score) || 0);
      }
    });

    // If no signals found, try to compute from responses
    if (signalMap.size === 0) {
      logger.info("[analytics/bpharm] No signals found; computing from responses", { userId, academicYear: 4 });
      
      const { data: responses, error: respError } = await supabaseAdmin!
        .from('user_responses')
        .select('question_id, option_id')
        .eq('user_id', userId);

      if (respError) {
        logger.error("[analytics/bpharm] Error fetching responses", respError);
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
          logger.warn("[analytics/bpharm] Error fetching mappings", {
            optionId,
            error: mapError.message,
          });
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

      // Check again after computing from responses
      if (signalMap.size === 0) {
        return NextResponse.json(
          { error: "No B.Pharm signals found for user. Please complete the questions first." },
          { status: 404 }
        );
      }
    }

    // Build signals object with defaults for missing signals
    const bpharmSignals: BPharmY4Signals = {
      // Insight Card 1
      bpharm_capacity_bandwidth: signalMap.get('bpharm_capacity_bandwidth') || 0,
      bpharm_burnout_risk: signalMap.get('bpharm_burnout_risk') || 0,
      bpharm_pressure_tolerance: signalMap.get('bpharm_pressure_tolerance') || 0,
      bpharm_momentum: signalMap.get('bpharm_momentum') || 0,
      
      // Insight Card 2
      bpharm_income_urgency: signalMap.get('bpharm_income_urgency') || 0,
      bpharm_financial_pressure: signalMap.get('bpharm_financial_pressure') || 0,
      bpharm_financial_risk_tolerance: signalMap.get('bpharm_financial_risk_tolerance') || 0,
      bpharm_family_support: signalMap.get('bpharm_family_support') || 0,
      
      // Insight Card 3
      bpharm_execution_reliability: signalMap.get('bpharm_execution_reliability') || 0,
      bpharm_execution_consistency: signalMap.get('bpharm_execution_consistency') || 0,
      bpharm_exam_discipline: signalMap.get('bpharm_exam_discipline') || 0,
      bpharm_adherence: signalMap.get('bpharm_adherence') || 0,
      
      // Insight Card 4
      bpharm_structure_tolerance: signalMap.get('bpharm_structure_tolerance') || 0,
      bpharm_structure_need: signalMap.get('bpharm_structure_need') || 0,
      bpharm_plant_fit: signalMap.get('bpharm_plant_fit') || 0,
      bpharm_clinical_fit: signalMap.get('bpharm_clinical_fit') || 0,
      bpharm_documentation_comfort: signalMap.get('bpharm_documentation_comfort') || 0,
      bpharm_process_orientation: signalMap.get('bpharm_process_orientation') || 0,
      bpharm_team_structure_preference: signalMap.get('bpharm_team_structure_preference') || 0,
      
      // Insight Card 5
      bpharm_communication_strength: signalMap.get('bpharm_communication_strength') || 0,
      bpharm_communication_convertibility: signalMap.get('bpharm_communication_convertibility') || 0,
      bpharm_learning_agility: signalMap.get('bpharm_learning_agility') || 0,
      bpharm_skill_overlay_awareness: signalMap.get('bpharm_skill_overlay_awareness') || 0,
      
      // Insight Card 6
      bpharm_ambiguity_tolerance: signalMap.get('bpharm_ambiguity_tolerance') || 0,
      bpharm_regret_time_fear: signalMap.get('bpharm_regret_time_fear') || 0,
      bpharm_regret_opportunity_fear: signalMap.get('bpharm_regret_opportunity_fear') || 0,
      bpharm_risk_tolerance: signalMap.get('bpharm_risk_tolerance') || 0,
      bpharm_loss_aversion: signalMap.get('bpharm_loss_aversion') || 0,
      bpharm_optionality_need: signalMap.get('bpharm_optionality_need') || 0,
      
      // Insight Card 7
      bpharm_degree_alignment: signalMap.get('bpharm_degree_alignment') || 0,
      bpharm_professional_identity: signalMap.get('bpharm_professional_identity') || 0,
      bpharm_long_term_pharma_alignment: signalMap.get('bpharm_long_term_pharma_alignment') || 0,
      bpharm_closure_readiness: signalMap.get('bpharm_closure_readiness') || 0,
      bpharm_exit_intent: signalMap.get('bpharm_exit_intent') || 0,
      
      // Insight Card 8
      bpharm_decision_confidence: signalMap.get('bpharm_decision_confidence') || 0,
      bpharm_decision_ownership: signalMap.get('bpharm_decision_ownership') || 0,
      bpharm_decision_validation_need: signalMap.get('bpharm_decision_validation_need') || 0,
      bpharm_commitment_confidence: signalMap.get('bpharm_commitment_confidence') || 0,
      bpharm_commitment_readiness: signalMap.get('bpharm_commitment_readiness') || 0,
      
      // Career Path Interests
      bpharm_industry_path_interest: signalMap.get('bpharm_industry_path_interest') || 0,
      bpharm_quality_path_interest: signalMap.get('bpharm_quality_path_interest') || 0,
      bpharm_clinical_path_interest: signalMap.get('bpharm_clinical_path_interest') || 0,
      bpharm_regulatory_path_interest: signalMap.get('bpharm_regulatory_path_interest') || 0,
      bpharm_academic_path_interest: signalMap.get('bpharm_academic_path_interest') || 0,
      bpharm_commercial_path_interest: signalMap.get('bpharm_commercial_path_interest') || 0,
    };

    // Compute analytics
    const analytics = computeBPharmY4Analytics(bpharmSignals);

    // Generate AI descriptions (tri-model: Perplexity, Gemini, OpenAI)
    let ai: AIBlock<any>;
    try {
      const aiData = await generateBPharmY4AIDescriptions(analytics, bpharmSignals);
      ai = createAISuccessBlock(aiData, 'perplexity+gemini+openai');
      AIHealthMonitor.recordSuccess('/api/analytics/bpharm');
    } catch (aiError) {
      // Convert BPharmY4Signals to Record<string, number> for FallbackManager
      const signalsRecord: Record<string, number> = { ...bpharmSignals };
      ai = await FallbackManager.handleAIFailure(aiError, {
        route: '/api/analytics/bpharm',
        degree: 'B.Pharm',
        branch: 'PHARMACY',
        year: 4,
        userId,
        analytics,
        signals: signalsRecord,
      });
    }

  return NextResponse.json({
    success: true,
    data: {
      ...analytics,
      ai: ai, // AIBlock - never null, always has status
      yearContext: {
        year: 4,
        emphasis: "Transition & Credibility Analytics",
        keyQuestion: "How do I prevent irreversible mistakes while maintaining dignity?",
      },
      metadata: {
        generatedAt: new Date().toISOString(),
        userId,
        dataVersion: '1.0.0',
        // Legacy field for backward compatibility (deprecated - use ai.status)
        aiEnabled: ai.status === 'success',
      },
    },
    performance: {
      totalTimeMs: Date.now() - startTime,
    },
  });
}

async function handleYear3(userId: string, startTime: number) {
  // Fetch all B.Pharm Year 3 academic signals from database
  // Query all bpharm_* signals (Year 3 has 180+ signals)
  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name')
    .eq('domain', 'academic')
    .like('signal_name', 'bpharm_%');

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bpharm] Failed to fetch signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Pharm signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bpharm] Failed to fetch signals", signalsError);
    return NextResponse.json(
      { error: `Failed to fetch signals: ${signalsError.message}` },
      { status: 500 }
    );
  }

  // Transform to signal object (build dynamically from signal map)
  const signalMap = new Map<string, number>();
  (signalScores || []).forEach(score => {
    const signalName = signalNameMap.get(score.signal_id);
    if (signalName) {
      signalMap.set(signalName, Number(score.normalized_score) || 0);
    }
  });

  // If no signals found, try to compute from responses
  if (signalMap.size === 0) {
    logger.info("[analytics/bpharm] No signals found; computing from responses", { userId, academicYear: 3 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error("[analytics/bpharm] Error fetching responses", respError);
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
        logger.warn("[analytics/bpharm] Error fetching mappings", {
          optionId,
          error: mapError.message,
        });
        continue;
      }

      if (mappings) {
        for (const mapping of mappings) {
          const signalDefs = mapping.signal_definitions as { signal_name: string }[] | { signal_name: string } | null;
          const signalName = Array.isArray(signalDefs) ? signalDefs[0]?.signal_name : signalDefs?.signal_name;
          if (signalName && signalName.startsWith('bpharm_')) {
            const currentValue = signalMap.get(signalName) || 0;
            signalMap.set(signalName, currentValue + ((mapping.delta || 0) * (mapping.weight || 1)));
          }
        }
      }
    }

    // Check again after computing from responses
    if (signalMap.size === 0) {
      return NextResponse.json(
        { error: "No B.Pharm signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
  }

  // Build signals object dynamically (all fields are optional in Year 3 interface)
  const bpharmSignals: BPharmY3Signals = {};
  signalMap.forEach((value, key) => {
    // Type-safe assignment: only assign if key exists in interface
    (bpharmSignals as any)[key] = value;
  });

  // Compute analytics
  const analytics = computeBPharmY3Analytics(bpharmSignals);

  // Generate AI descriptions (tri-model: Perplexity, Gemini, OpenAI)
  let ai: AIBlock<any>;
  try {
    const aiData = await generateBPharmY3AIDescriptions(analytics, bpharmSignals);
    ai = createAISuccessBlock(aiData, 'perplexity+gemini+openai');
    AIHealthMonitor.recordSuccess('/api/analytics/bpharm');
  } catch (aiError) {
    // Convert BPharmY3Signals to Record<string, number> for FallbackManager
    const signalsRecord: Record<string, number> = { ...bpharmSignals };
    ai = await FallbackManager.handleAIFailure(aiError, {
      route: '/api/analytics/bpharm',
      degree: 'B.Pharm',
      branch: 'PHARMACY',
      year: 3,
      userId,
      analytics,
      signals: signalsRecord,
    });
  }

  return NextResponse.json({
    success: true,
    data: {
      ...analytics,
      ai: ai, // AIBlock - never null, always has status
      yearContext: {
        year: 3,
        emphasis: "Direction & Differentiation Analytics",
        keyQuestion: "Will I be financially independent? Am I already late? Did I waste my degree?",
      },
      metadata: {
        generatedAt: new Date().toISOString(),
        userId,
        dataVersion: '1.0.0',
        // Legacy field for backward compatibility (deprecated - use ai.status)
        aiEnabled: ai.status === 'success',
      },
    },
    performance: {
      totalTimeMs: Date.now() - startTime,
    },
  });
}

async function handleYear2(userId: string, startTime: number) {
  // Fetch all B.Pharm Year 2 academic signals from database
  // Query all bpharm_y2_* signals (Year 2 has 150+ signals)
  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name')
    .eq('domain', 'academic')
    .like('signal_name', 'bpharm_y2_%');

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bpharm] Failed to fetch signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Pharm Year 2 signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bpharm] Failed to fetch signals", signalsError);
    return NextResponse.json(
      { error: `Failed to fetch signals: ${signalsError.message}` },
      { status: 500 }
    );
  }

  // Transform to signal object (build dynamically from signal map)
  const signalMap = new Map<string, number>();
  (signalScores || []).forEach(score => {
    const signalName = signalNameMap.get(score.signal_id);
    if (signalName) {
      signalMap.set(signalName, Number(score.normalized_score) || 0);
    }
  });

  // If no signals found, try to compute from responses
  if (signalMap.size === 0) {
    logger.info("[analytics/bpharm] No signals found; computing from responses", { userId, academicYear: 2 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error("[analytics/bpharm] Error fetching responses", respError);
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
        logger.warn("[analytics/bpharm] Error fetching mappings", {
          optionId,
          error: mapError.message,
        });
        continue;
      }

      if (mappings) {
        for (const mapping of mappings) {
          const signalDefs = mapping.signal_definitions as { signal_name: string }[] | { signal_name: string } | null;
          const signalName = Array.isArray(signalDefs) ? signalDefs[0]?.signal_name : signalDefs?.signal_name;
          if (signalName && signalName.startsWith('bpharm_y2_')) {
            const currentValue = signalMap.get(signalName) || 0;
            signalMap.set(signalName, currentValue + ((mapping.delta || 0) * (mapping.weight || 1)));
          }
        }
      }
    }

    // Check again after computing from responses
    if (signalMap.size === 0) {
      return NextResponse.json(
        { error: "No B.Pharm Year 2 signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
  }

  // Build signals object dynamically (all fields are optional in Year 2 interface)
  const bpharmSignals: BPharmY2Signals = {};
  signalMap.forEach((value, key) => {
    // Type-safe assignment: only assign if key exists in interface
    (bpharmSignals as any)[key] = value;
  });

  // Compute analytics
  const analytics = computeBPharmY2Analytics(bpharmSignals);

  // Generate AI descriptions (tri-model: Gemini, OpenAI)
  let ai: AIBlock<any>;
  try {
    const aiData = await generateBPharmY2AIDescriptions(analytics, bpharmSignals);
    ai = createAISuccessBlock(aiData, 'gemini+openai');
    AIHealthMonitor.recordSuccess('/api/analytics/bpharm');
  } catch (aiError) {
    // Convert BPharmY2Signals to Record<string, number> for FallbackManager
    const signalsRecord: Record<string, number> = Object.fromEntries(
      Object.entries(bpharmSignals).filter(([, v]) => v !== undefined).map(([k, v]) => [k, v as number])
    );
    ai = await FallbackManager.handleAIFailure(aiError, {
      route: '/api/analytics/bpharm',
      degree: 'B.Pharm',
      branch: 'PHARMACY',
      year: 2,
      userId,
      analytics,
      signals: signalsRecord,
    });
  }

  return NextResponse.json({
    success: true,
    data: {
      ...analytics,
      ai: ai, // AIBlock - never null, always has status
      yearContext: {
        year: 2,
        emphasis: "Capability Testing & Exposure Analytics",
        keyQuestion: "What should I START paying attention to — and what can safely wait?",
      },
      metadata: {
        generatedAt: new Date().toISOString(),
        userId,
        dataVersion: '1.0.0',
        // Legacy field for backward compatibility (deprecated - use ai.status)
        aiEnabled: ai.status === 'success',
      },
    },
    performance: {
      totalTimeMs: Date.now() - startTime,
    },
  });
}

async function handleYear1(userId: string, startTime: number) {
  // Fetch all B.Pharm Year 1 academic signals from database
  // Query all bpharm_y1_* signals (Year 1 has 80+ signals)
  const { data: signalDefs, error: defError } = await supabaseAdmin!
    .from('signal_definitions')
    .select('id, signal_name')
    .eq('domain', 'academic')
    .like('signal_name', 'bpharm_y1_%');

  if (defError || !signalDefs || signalDefs.length === 0) {
    logger.error("[analytics/bpharm] Failed to fetch signal definitions", defError);
    return NextResponse.json(
      { error: "Failed to fetch B.Pharm Year 1 signal definitions. Please ensure migrations are run." },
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
    logger.error("[analytics/bpharm] Failed to fetch signals", signalsError);
    return NextResponse.json(
      { error: `Failed to fetch signals: ${signalsError.message}` },
      { status: 500 }
    );
  }

  // Transform to signal object (build dynamically from signal map)
  const signalMap = new Map<string, number>();
  (signalScores || []).forEach(score => {
    const signalName = signalNameMap.get(score.signal_id);
    if (signalName) {
      signalMap.set(signalName, score.normalized_score || 0);
    }
  });

  // If no signals found, try to compute from responses
  if (signalMap.size === 0) {
    logger.info("[analytics/bpharm] No signals found; computing from responses", { userId, academicYear: 1 });
    
    const { data: responses, error: respError } = await supabaseAdmin!
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId);

    if (respError) {
      logger.error("[analytics/bpharm] Error fetching responses", respError);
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
        logger.warn("[analytics/bpharm] Error fetching mappings", {
          optionId,
          error: mapError.message,
        });
        continue;
      }

      if (mappings) {
        for (const mapping of mappings) {
          const signalDefs = mapping.signal_definitions as { signal_name: string }[] | { signal_name: string } | null;
          const signalName = Array.isArray(signalDefs) ? signalDefs[0]?.signal_name : signalDefs?.signal_name;
          if (signalName && signalName.startsWith('bpharm_y1_')) {
            const currentValue = signalMap.get(signalName) || 0;
            signalMap.set(signalName, currentValue + ((mapping.delta || 0) * (mapping.weight || 1)));
          }
        }
      }
    }

    // Check again after computing from responses
    if (signalMap.size === 0) {
      return NextResponse.json(
        { error: "No B.Pharm Year 1 signals found for user. Please complete the questions first." },
        { status: 404 }
      );
    }
  }

  // Build signals object dynamically (Year 1 signals start with bpharm_y1_)
  const bpharmSignals: BPharmY1Signals = {};
  signalDefs.forEach(sd => {
    bpharmSignals[sd.signal_name] = signalMap.get(sd.signal_name) || 0;
  });

  // Compute analytics
  const analytics = computeBPharmY1Analytics(bpharmSignals);

  // Generate AI descriptions (Tri-model: Perplexity, Gemini, OpenAI)
  let ai: AIBlock<any>;
  try {
    // For Year 1, use default world IDs as no career clusters preview is available
    const worldIds = ['pharma-industry', 'pharma-retail', 'pharma-research', 'clinical-pharmacy', 'regulatory-affairs', 'academic-pharma'];
    
    // Import AIGateway dynamically
    const { AIGateway } = await import("@/lib/orchestration/aiGateway");
    const aiGateway = new AIGateway();
    
    const aiData = await generateBPharmY1AIDescriptions(analytics, bpharmSignals, worldIds, aiGateway);
    ai = createAISuccessBlock(aiData, 'perplexity+gemini+openai');
    AIHealthMonitor.recordSuccess('/api/analytics/bpharm');
  } catch (aiError) {
    // Convert BPharmY1Signals to Record<string, number> for FallbackManager
    const signalsRecord: Record<string, number> = Object.fromEntries(
      Object.entries(bpharmSignals).filter(([, v]) => v !== undefined).map(([k, v]) => [k, v as number])
    );
    ai = await FallbackManager.handleAIFailure(aiError, {
      route: '/api/analytics/bpharm',
      degree: 'B.Pharm',
      branch: 'PHARMACY',
      year: 1,
      userId,
      analytics,
      signals: signalsRecord,
    });
  }

  return NextResponse.json({
    success: true,
    data: {
      ...analytics,
      ai: ai, // AIBlock - never null, always has status
      yearContext: {
        year: 1,
        emphasis: "Orientation & Reality Check Analytics",
        keyQuestion: "How am I wired? What parts of pharmacy might fit me?",
      },
      metadata: {
        generatedAt: new Date().toISOString(),
        userId,
        dataVersion: '1.0.0',
        // Legacy field for backward compatibility (deprecated - use ai.status)
        aiEnabled: ai.status === 'success',
      },
    },
    performance: {
      totalTimeMs: Date.now() - startTime,
    },
  });
}

