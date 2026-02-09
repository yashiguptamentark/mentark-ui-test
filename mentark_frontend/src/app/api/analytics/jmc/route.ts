/**
 * JMC Analytics API Route
 * 
 * Returns Journalism & Mass Communication-specific analytics for Years 1, 2, and 3.
 * Uses JMC Analytics Engine (deterministic, no AI in computation).
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeJMCY3Analytics, JMCY3Signals, JMCY3Analytics } from "@/lib/analytics/jmc-y3-analytics";
import { computeJMCY2Analytics, JMCY2Signals, JMCY2Analytics } from "@/lib/analytics/jmc-y2-analytics";
import { computeJMCY1Analytics, JMCY1Signals, JMCY1Analytics } from "@/lib/analytics/jmc-y1-analytics";
import { generateJMCY3AIDescriptions, JMCY3AIDescriptions } from "@/lib/ai/jmcY3AILanguageLayer";
import { generateJMCY2AIDescriptions, JMCY2AIDescriptions } from "@/lib/ai/jmcY2AILanguageLayer";
import { generateJMCY1AIDescriptions, JMCY1AIDescriptions } from "@/lib/ai/jmcY1AILanguageLayer";
import { buildJMCY3AIContext, buildJMCY1AIContext } from "@/lib/ai/jmcAIContextBuilder";
import { getEligibleJMCStimulationPaths, getEligibleJMCY2StimulationPaths, JMCStimulationPath, JMCY2StimulationPath } from "@/lib/data/jmc-content";
import { logger } from "@/lib/utils/logger";
import { VALIDATION_PATTERNS, ERROR_MESSAGES, HTTP_STATUS } from "@/lib/constants/config";
import { FallbackManager } from "@/lib/ai/fallbackManager";
import { AIBlock, createAISuccessBlock } from "@/lib/ai/contracts/AIBlock";
import { AIHealthMonitor } from "@/lib/monitoring/aiHealth";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { generateCacheKey, warmCache } from '@/lib/redis/cacheUtils';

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
        { error: ERROR_MESSAGES.DATABASE_NOT_CONFIGURED },
        { status: HTTP_STATUS.INTERNAL_SERVER_ERROR }
      );
    }

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('user_id');
    const academicYearParam = searchParams.get('academic_year');

    // Validate required parameters
    if (!userId || typeof userId !== 'string' || userId.trim().length === 0) {
      return NextResponse.json(
        { error: ERROR_MESSAGES.MISSING_USER_ID },
        { status: HTTP_STATUS.BAD_REQUEST }
      );
    }

    if (!academicYearParam || typeof academicYearParam !== 'string' || academicYearParam.trim().length === 0) {
      return NextResponse.json(
        { error: ERROR_MESSAGES.MISSING_ACADEMIC_YEAR },
        { status: HTTP_STATUS.BAD_REQUEST }
      );
    }

    // Validate user_id format (UUID)
    if (!VALIDATION_PATTERNS.UUID.test(userId)) {
      return NextResponse.json(
        { error: ERROR_MESSAGES.INVALID_USER_ID_FORMAT },
        { status: HTTP_STATUS.BAD_REQUEST }
      );
    }

    // Validate and parse academic year
    const academicYear = parseInt(academicYearParam, 10);
    if (isNaN(academicYear) || (academicYear !== 1 && academicYear !== 2 && academicYear !== 3)) {
      return NextResponse.json(
        { error: `${ERROR_MESSAGES.INVALID_ACADEMIC_YEAR}: JMC analytics currently only supports Year 1, Year 2, and Year 3` },
        { status: HTTP_STATUS.BAD_REQUEST }
      );
    }

    // Fetch academic signals from database
    const academicSignalNames = [
      'academic_execution_consistency',
      'academic_directional_clarity',
      'academic_opportunity_awareness',
      'academic_confidence_stability',
      'academic_risk_appetite',
      'academic_constraint_sensitivity',
      'academic_motivation_source',
      'academic_analytical_operational_fit',
    ];

    const { data: signalDefs, error: defError } = await supabaseAdmin
      .from('signal_definitions')
      .select('id, signal_name')
      .eq('domain', 'academic')
      .in('signal_name', academicSignalNames);

    if (defError || !signalDefs || signalDefs.length === 0) {
      logger.error("[analytics/jmc] Failed to fetch signal definitions", defError, { userId, academicYear });
      return NextResponse.json(
        { error: "Failed to fetch academic signal definitions" },
        { status: 500 }
      );
    }

    const signalIds = signalDefs.map(sd => sd.id);
    const signalNameMap = new Map(signalDefs.map(sd => [sd.id, sd.signal_name]));

    // Fetch user signal scores
    const { data: signalScores, error: signalsError } = await supabaseAdmin
      .from('user_signal_scores')
      .select('signal_id, normalized_score')
      .eq('user_id', userId)
      .eq('version', 1)
      .in('signal_id', signalIds);

    if (signalsError) {
      logger.error("[analytics/jmc] Failed to fetch signals", signalsError, { userId, academicYear });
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

    // If no signals found, try to compute them from responses
    if (!academicSignals || academicSignals.length === 0) {
      logger.info("[analytics/jmc] No signals found, attempting to compute from responses", { userId, academicYear });
      
      // First, try to call the database function to aggregate signals
      try {
        const { data: aggregationResult, error: aggregationError } = await supabaseAdmin.rpc(
          'aggregate_and_normalize_academic_signals',
          { p_user_id: userId }
        );
        
        if (aggregationError) {
          logger.warn("[analytics/jmc] Signal aggregation function failed, computing manually", { error: aggregationError.message });
        } else {
          logger.info("[analytics/jmc] Signal aggregation completed, fetching signals again");
          
          // Fetch signals again after aggregation
          const { data: newSignalScores, error: newSignalsError } = await supabaseAdmin
            .from('user_signal_scores')
            .select('signal_id, normalized_score')
            .eq('user_id', userId)
            .eq('version', 1)
            .in('signal_id', signalIds);
          
          if (!newSignalsError && newSignalScores) {
            academicSignals = newSignalScores.map(score => ({
              signal_name: signalNameMap.get(score.signal_id) || '',
              aggregated_value: score.normalized_score || 0
            })).filter(s => s.signal_name !== '');
          }
        }
      } catch (error) {
        logger.warn("[analytics/jmc] Error calling signal aggregation function", { error });
      }
    }

    // Fetch user responses (needed for enhanced analytics and fallback signal computation)
    // Note: user_responses table uses option_id, not response_value
    // We need to aggregate responses by question_id to build the response map
    const { data: responses, error: responsesError } = await supabaseAdmin
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId)
      .order('question_id, option_id');

    if (responsesError) {
      logger.error("[analytics/jmc] Failed to fetch responses", responsesError, { userId, academicYear });
      return NextResponse.json(
        { error: `Failed to fetch responses: ${responsesError.message}` },
        { status: 500 }
      );
    }

    // Parse user responses
    interface UserResponse {
      question_id: string;
      option_id: string;
    }
    
    const userResponses: Record<string, string | string[]> = {};
    if (responses) {
      // Aggregate multiple option_ids per question_id (for multi-select questions)
      for (const row of responses) {
        const questionId = row.question_id;
        const optionId = row.option_id;
        
        if (userResponses[questionId]) {
          // Question already has responses (multi-select)
          if (Array.isArray(userResponses[questionId])) {
            (userResponses[questionId] as string[]).push(optionId);
          } else {
            // Convert single response to array
            userResponses[questionId] = [userResponses[questionId] as string, optionId];
          }
        } else {
          // First response for this question
          userResponses[questionId] = optionId;
        }
      }
    }

    // If still no signals, compute manually from responses as fallback
    if (!academicSignals || academicSignals.length === 0) {
      if (!responses || responses.length === 0) {
        return NextResponse.json(
          { error: "No academic signals found and no responses available. Please complete the questions first." },
          { status: 404 }
        );
      }
      
      logger.info("[analytics/jmc] Computing signals manually from responses", { userId, academicYear, responseCount: responses.length });
      
      // Compute signals from responses using option_signal_map
      // Filter to only JMC Y3 questions for Year 3
      const jmcY3Responses = responses.filter(r => r.question_id?.startsWith('JMC_Y3_'));
      const computedSignals: Record<string, number> = {};
      for (const response of jmcY3Responses) {
        const optionId = response.option_id;
        
        const { data: signalMappings, error: mapError } = await supabaseAdmin
          .from('option_signal_map')
          .select(`
            delta,
            weight,
            signal_definitions!inner (
              signal_name,
              domain
            )
          `)
          .eq('option_id', optionId)
          .eq('version', 1)
          .eq('signal_definitions.domain', 'academic');
        
        if (!mapError && signalMappings) {
          for (const mapping of signalMappings) {
            const signalName = (mapping.signal_definitions as any)?.signal_name;
            if (signalName && academicSignalNames.includes(signalName)) {
              computedSignals[signalName] = (computedSignals[signalName] || 0) + (mapping.delta * mapping.weight);
            }
          }
        }
      }
      
      // Normalize computed signals (simple min-max normalization)
      const signalValues = Object.values(computedSignals);
      if (signalValues.length > 0) {
        const minScore = Math.min(...signalValues);
        const maxScore = Math.max(...signalValues);
        const range = maxScore - minScore;
        
        academicSignals = Object.entries(computedSignals).map(([signal_name, raw_score]) => {
          const normalized = range > 0 
            ? (raw_score - minScore) / range 
            : 0.5; // Default to 0.5 if all scores are the same
          return {
            signal_name,
            aggregated_value: normalized
          };
        });
      }
      
      if (academicSignals.length === 0) {
        return NextResponse.json(
          { error: "No academic signals could be computed from responses. Please check that questions are properly mapped to signals." },
          { status: 404 }
        );
      }
    }

    // Map academic signals to JMC signals
    // Note: This is a simplified mapping. In production, you may need
    // JMC-specific signals in signal_definitions table.
    const signalMap = new Map(academicSignals.map(s => [s.signal_name, s.aggregated_value]));
    
    let analytics: JMCY3Analytics | JMCY2Analytics | JMCY1Analytics | null = null;
    let ai: AIBlock<JMCY3AIDescriptions | JMCY2AIDescriptions | JMCY1AIDescriptions> | null = null;
    let stimulationPaths: JMCStimulationPath[] | JMCY2StimulationPath[] = [];

    if (academicYear === 1) {
      // Year 1 processing
      const jmcSignals: JMCY1Signals = {
        field_vs_desk_orientation: signalMap.get('academic_directional_clarity') || 0,
        communication_discovery: signalMap.get('academic_confidence_stability') || 0,
        creative_exploration: signalMap.get('academic_execution_consistency') || 0,
        resilience_awareness: signalMap.get('academic_confidence_stability') || 0,
        structure_needs: signalMap.get('academic_execution_consistency') || 0,
        interest_alignment: signalMap.get('academic_motivation_source') || 0,
      };

      // Compute analytics
      analytics = computeJMCY1Analytics(jmcSignals, userResponses);

      // Build AI context
      const intentState = typeof userResponses['JMC_Y1_Q40'] === 'string'
        ? userResponses['JMC_Y1_Q40']
        : undefined;

      // Year 1 doesn't have stimulation paths yet, return empty array
      stimulationPaths = [];

      // Generate AI descriptions with proper error handling and fallback
      try {
        const aiData = await generateJMCY1AIDescriptions(analytics, intentState);
        ai = createAISuccessBlock(aiData, 'openai+gemini');
        AIHealthMonitor.recordSuccess('/api/analytics/jmc');
      } catch (aiError) {
        const signalsRecord: Record<string, number> = Object.fromEntries(
          Object.entries(jmcSignals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
        );
        ai = await FallbackManager.handleAIFailure(aiError, {
          route: '/api/analytics/jmc',
          degree: 'JMC',
          branch: 'JMC',
          year: 1,
          userId,
          analytics,
          signals: signalsRecord,
        });
      }
    } else if (academicYear === 3) {
      // Year 3 processing
      const jmcSignals: JMCY3Signals = {
        field_vs_desk: signalMap.get('academic_directional_clarity') || 0,
        communication_mode_strength: signalMap.get('academic_confidence_stability') || 0,
        creative_output_sustainability: signalMap.get('academic_execution_consistency') || 0,
        psychological_resilience: signalMap.get('academic_confidence_stability') || 0,
        structure_self_direction: signalMap.get('academic_execution_consistency') || 0,
        values_ethics: signalMap.get('academic_motivation_source') || 0,
        financial_risk_urgency: signalMap.get('academic_constraint_sensitivity') || 0,
        niche_subject_alignment: signalMap.get('academic_opportunity_awareness') || 0,
      };

      // Compute analytics
      analytics = computeJMCY3Analytics(jmcSignals, userResponses);

      // Build AI context
      const worryCalibration = Array.isArray(userResponses['JMC_Y3_Q39']) 
        ? userResponses['JMC_Y3_Q39'] 
        : userResponses['JMC_Y3_Q39'] 
          ? [userResponses['JMC_Y3_Q39'] as string] 
          : undefined;
      
      const intentState = typeof userResponses['JMC_Y3_Q40'] === 'string'
        ? userResponses['JMC_Y3_Q40']
        : undefined;

      const context = buildJMCY3AIContext(analytics, worryCalibration, intentState);

      // Get eligible stimulation paths
      stimulationPaths = getEligibleJMCStimulationPaths(analytics);

      // Generate AI descriptions with proper error handling and fallback
      try {
        const aiData = await generateJMCY3AIDescriptions(analytics, context, stimulationPaths);
        ai = createAISuccessBlock(aiData, 'openai+gemini');
        AIHealthMonitor.recordSuccess('/api/analytics/jmc');
      } catch (aiError) {
        const signalsRecord: Record<string, number> = Object.fromEntries(
          Object.entries(jmcSignals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
        );
        ai = await FallbackManager.handleAIFailure(aiError, {
          route: '/api/analytics/jmc',
          degree: 'JMC',
          branch: 'JMC',
          year: 3,
          userId,
          analytics,
          signals: signalsRecord,
        });
      }
    } else if (academicYear === 2) {
      // Year 2 processing
      const jmcSignals: JMCY2Signals = {
        field_vs_desk: signalMap.get('academic_directional_clarity') || 0,
        communication_mode_strength: signalMap.get('academic_confidence_stability') || 0,
        creative_output_patterns: signalMap.get('academic_execution_consistency') || 0,
        resilience_building: signalMap.get('academic_confidence_stability') || 0,
        structure_self_direction: signalMap.get('academic_execution_consistency') || 0,
        values_interest_alignment: signalMap.get('academic_motivation_source') || 0,
        skill_building_readiness: signalMap.get('academic_opportunity_awareness') || 0,
      };

      // Compute analytics
      analytics = computeJMCY2Analytics(jmcSignals, userResponses);

      // Get eligible stimulation paths
      stimulationPaths = getEligibleJMCY2StimulationPaths(analytics);

      // Get intent state for Year 2
      const intentState = typeof userResponses['JMC_Y2_Q45'] === 'string'
        ? userResponses['JMC_Y2_Q45']
        : undefined;

      // Generate AI descriptions with proper error handling and fallback
      try {
        const aiData = await generateJMCY2AIDescriptions(analytics, stimulationPaths, intentState);
        ai = createAISuccessBlock(aiData, 'openai+gemini');
        AIHealthMonitor.recordSuccess('/api/analytics/jmc');
      } catch (aiError) {
        const signalsRecord: Record<string, number> = Object.fromEntries(
          Object.entries(jmcSignals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
        );
        ai = await FallbackManager.handleAIFailure(aiError, {
          route: '/api/analytics/jmc',
          degree: 'JMC',
          branch: 'JMC',
          year: 2,
          userId,
          analytics,
          signals: signalsRecord,
        });
      }
    }

    const endTime = Date.now();
    const duration = endTime - startTime;

    // Ensure ai is never null (should have been set in one of the year blocks)
    if (!ai) {
      // Fallback if somehow ai wasn't set (should not happen, but safety check)
      ai = await FallbackManager.handleAIFailure(
        new Error('AI generation was not attempted'),
        {
          route: '/api/analytics/jmc',
          degree: 'JMC',
          branch: 'JMC',
          year: academicYear,
          userId: userId || '',
          analytics: analytics || {},
        }
      );
    }

    // Cache key includes endpoint, userId, and academicYear (2 hour TTL)
    const cacheKey = generateCacheKey('analytics:jmc', userId, academicYear);
    
    const result = await warmCache(
      cacheKey,
      async () => {
        return {
          success: true,
          analytics,
          ai: ai, // AIBlock - never null, always has status
          stimulation_paths: stimulationPaths,
          metadata: {
            user_id: userId,
            academic_year: academicYear,
            branch: 'JMC',
            computation_time_ms: duration,
            timestamp: new Date().toISOString(),
          },
        };
      },
      7200 // 2 hours TTL
    );

    return NextResponse.json(result);
  } catch (error) {
    logger.error("[analytics/jmc] Error", error);
    return NextResponse.json(
      { 
        error: "Internal server error",
        message: error instanceof Error ? error.message : String(error)
      },
      { status: 500 }
    );
  }
}

