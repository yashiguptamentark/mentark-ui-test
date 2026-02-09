/**
 * BCA Analytics API Route
 * 
 * Returns BCA-specific analytics for Years 1, 2, and 3.
 * Uses BCA Analytics Engines (deterministic, no AI in computation).
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logger } from "@/lib/utils/logger";
import { computeBCAY1Analytics, BCAY1Signals } from "@/lib/analytics/bca-y1-analytics";
import { computeBCAY2Analytics, BCAY2Signals } from "@/lib/analytics/bca-y2-analytics";
import { computeBCAY3Analytics, BCAY3Signals } from "@/lib/analytics/bca-y3-analytics";
import { FallbackManager } from "@/lib/ai/fallbackManager";
import { AIBlock, createAISuccessBlock } from "@/lib/ai/contracts/AIBlock";
import { AIHealthMonitor } from "@/lib/monitoring/aiHealth";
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
        { error: "BCA analytics currently only supports Year 1, Year 2, and Year 3" },
        { status: 400 }
      );
    }

    // BCA-specific signals
    const bcaSignalNames = [
      'problem_decomposition',
      'programming_logic_entry',
      'analytical_handling',
      'application_reasoning',
      'systems_thinking',
      'execution_endurance',
      // Common academic signals
      'academic_execution_consistency',
      'academic_directional_clarity',
      'academic_confidence_stability',
      'academic_risk_appetite',
      'academic_constraint_sensitivity',
      'academic_motivation_source',
      'academic_opportunity_awareness',
    ];

    // Fetch signal definitions
    const { data: signalDefs, error: defError } = await supabaseAdmin
      .from('signal_definitions')
      .select('id, signal_name')
      .in('signal_name', bcaSignalNames);

    if (defError || !signalDefs || signalDefs.length === 0) {
      logger.error("[analytics/bca] Failed to fetch signal definitions", defError as Error);
      return NextResponse.json(
        { error: "Failed to fetch BCA signal definitions. Please ensure migrations are run." },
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
      logger.error("[analytics/bca] Failed to fetch signals", signalsError as Error);
      return NextResponse.json(
        { error: `Failed to fetch signals: ${signalsError.message}` },
        { status: 500 }
      );
    }

    // Transform to signal object
    let bcaSignals: BCAY1Signals | BCAY2Signals | BCAY3Signals = {} as any;
    (signalScores || []).forEach(score => {
      const signalName = signalNameMap.get(score.signal_id);
      if (signalName && bcaSignalNames.includes(signalName)) {
        (bcaSignals as any)[signalName] = score.normalized_score || 0;
      }
    });

    // If no signals found, try to compute from responses
    if (Object.keys(bcaSignals).length === 0) {
      logger.info("[analytics/bca] No signals found; computing from responses", { userId, academicYear });
      
      const { data: responses, error: respError } = await supabaseAdmin!
        .from('user_responses')
        .select('question_id, option_id')
        .eq('user_id', userId);

      if (respError) {
        logger.error('[analytics/bca] Error fetching responses', respError);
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
          logger.warn('[analytics/bca] Error fetching mappings', { optionId, error: mapError.message });
          continue;
        }

        if (mappings) {
          for (const mapping of mappings) {
            const signalDefs = mapping.signal_definitions as { signal_name: string }[] | { signal_name: string } | null;
            const signalName = Array.isArray(signalDefs) ? signalDefs[0]?.signal_name : signalDefs?.signal_name;
            if (signalName && bcaSignalNames.includes(signalName)) {
              const currentValue = computedSignalMap.get(signalName) || 0;
              computedSignalMap.set(signalName, currentValue + ((mapping.delta || 0) * (mapping.weight || 1)));
            }
          }
        }
      }

      // Convert computed signals to bcaSignals format
      if (computedSignalMap.size > 0) {
        bcaSignals = {} as any;
        for (const [signalName, value] of computedSignalMap.entries()) {
          (bcaSignals as any)[signalName] = value;
        }
        
        // Cache computed signals for future use (non-blocking)
        cacheComputedSignals(userId, computedSignalMap, bcaSignalNames).catch(err => {
          logger.warn('[analytics/bca] Failed to cache signals (non-critical)', { error: err });
        });
      } else {
        return NextResponse.json(
          { error: "No signals found for user. Please complete the questions first." },
          { status: 404 }
        );
      }
    }

    // Fetch user responses for Years 2 and 3 (if needed)
    let userResponses: Record<string, string | string[]> = {};
    if (academicYear === 2 || academicYear === 3) {
      const { data: responses, error: responsesError } = await supabaseAdmin
        .from('user_responses')
        .select('question_id, response_value')
        .eq('user_id', userId)
        .eq('version', 1);

      if (!responsesError && responses) {
        responses.forEach((r: any) => {
          try {
            const parsed = JSON.parse(r.response_value);
            userResponses[r.question_id] = Array.isArray(parsed) ? parsed : [parsed];
          } catch {
            userResponses[r.question_id] = r.response_value;
          }
        });
      }
    }

    // Handle Year 1, Year 2, or Year 3 with caching
    const cacheKey = generateCacheKey('analytics:bca', userId, academicYear);
    
    if (academicYear === 1) {
      const result = await warmCache(
        cacheKey,
        async () => {
          const response = await handleYear1(userId, bcaSignals as BCAY1Signals, startTime);
          return await response.json();
        },
        7200 // Cache for 2 hours
      );
      return NextResponse.json(result);
    } else if (academicYear === 2) {
      const result = await warmCache(
        cacheKey,
        async () => {
          const response = await handleYear2(userId, bcaSignals as BCAY2Signals, userResponses, startTime);
          return await response.json();
        },
        7200 // Cache for 2 hours
      );
      return NextResponse.json(result);
    } else {
      const result = await warmCache(
        cacheKey,
        async () => {
          const response = await handleYear3(userId, bcaSignals as BCAY3Signals, userResponses, startTime);
          return await response.json();
        },
        7200 // Cache for 2 hours
      );
      return NextResponse.json(result);
    }

  } catch (error) {
    logger.error("[analytics/bca] Error", error as Error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to compute BCA analytics",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

async function handleYear1(userId: string, signals: BCAY1Signals, startTime: number) {
  // Compute analytics
  const analytics = computeBCAY1Analytics(signals);

  // Generate AI descriptions (placeholder - would use AI language layer)
  let ai: AIBlock<any>;
  // Convert BCAY1Signals to Record<string, number> for FallbackManager
  const signalsRecord: Record<string, number> = { ...signals };
  try {
    // For now, use fallback since AI language layer doesn't exist yet
    ai = await FallbackManager.handleAIFailure(new Error('AI language layer not implemented'), {
      route: '/api/analytics/bca',
      degree: 'BCA',
      branch: 'BCA',
      year: 1,
      userId,
      analytics,
      signals: signalsRecord,
    });
  } catch (aiError) {
    ai = await FallbackManager.handleAIFailure(aiError, {
      route: '/api/analytics/bca',
      degree: 'BCA',
      branch: 'BCA',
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
      ai: ai,
      yearContext: {
        year: 1,
        emphasis: 'Foundation & Programming Readiness',
      },
      metadata: {
        generatedAt: new Date().toISOString(),
        userId,
        dataVersion: '1.0.0',
        aiEnabled: ai.status === 'success',
      },
    },
    performance: {
      totalTimeMs: Date.now() - startTime,
    },
  });
}

async function handleYear2(userId: string, signals: BCAY2Signals, userResponses: Record<string, string | string[]>, startTime: number) {
  // Compute analytics
  const analytics = computeBCAY2Analytics(signals, userResponses);

  // Generate AI descriptions (placeholder)
  let ai: AIBlock<any>;
  // Convert BCAY2Signals to Record<string, number> for FallbackManager
  const signalsRecord: Record<string, number> = { ...signals };
  try {
    ai = await FallbackManager.handleAIFailure(new Error('AI language layer not implemented'), {
      route: '/api/analytics/bca',
      degree: 'BCA',
      branch: 'BCA',
      year: 2,
      userId,
      analytics,
      signals: signalsRecord,
    });
  } catch (aiError) {
    ai = await FallbackManager.handleAIFailure(aiError, {
      route: '/api/analytics/bca',
      degree: 'BCA',
      branch: 'BCA',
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
      ai: ai,
      yearContext: {
        year: 2,
        emphasis: 'Skill Development & Specialization',
      },
      metadata: {
        generatedAt: new Date().toISOString(),
        userId,
        dataVersion: '1.0.0',
        aiEnabled: ai.status === 'success',
      },
    },
    performance: {
      totalTimeMs: Date.now() - startTime,
    },
  });
}

async function handleYear3(userId: string, signals: BCAY3Signals, userResponses: Record<string, string | string[]>, startTime: number) {
  // Compute analytics
  const analytics = computeBCAY3Analytics(signals, userResponses);

  // Generate AI descriptions (placeholder)
  let ai: AIBlock<any>;
  // Convert BCAY3Signals to Record<string, number> for FallbackManager
  const signalsRecord: Record<string, number> = { ...signals };
  try {
    ai = await FallbackManager.handleAIFailure(new Error('AI language layer not implemented'), {
      route: '/api/analytics/bca',
      degree: 'BCA',
      branch: 'BCA',
      year: 3,
      userId,
      analytics,
      signals: signalsRecord,
    });
  } catch (aiError) {
    ai = await FallbackManager.handleAIFailure(aiError, {
      route: '/api/analytics/bca',
      degree: 'BCA',
      branch: 'BCA',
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
      ai: ai,
      yearContext: {
        year: 3,
        emphasis: 'Transition Readiness & Career Positioning',
      },
      metadata: {
        generatedAt: new Date().toISOString(),
        userId,
        dataVersion: '1.0.0',
        aiEnabled: ai.status === 'success',
      },
    },
    performance: {
      totalTimeMs: Date.now() - startTime,
    },
  });
}

