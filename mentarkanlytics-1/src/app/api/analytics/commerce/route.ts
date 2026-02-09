/**
 * Commerce Analytics API Route
 * 
 * Returns Commerce-specific analytics for B.Com Year-3.
 * Uses Commerce Analytics Engine (deterministic, no AI).
 */

import { NextRequest, NextResponse } from "next/server";
import { logger } from "@/lib/utils/logger";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeCommerceAnalytics, CommerceSignals } from "@/lib/analytics/commerce-analytics";
import { generateCommerceAIDescriptions } from "@/lib/ai/commerceAILanguageLayer";
import { computeCommerceY2Analytics, CommerceY2Signals } from "@/lib/analytics/commerce-y2-analytics";
import { generateCommerceY2AIDescriptions } from "@/lib/ai/commerceY2AILanguageLayer";
import { computeCommerceY1Analytics, CommerceY1Signals } from "@/lib/analytics/commerce-y1-analytics";
import { generateCommerceY1AIDescriptions } from "@/lib/ai/commerceY1AILanguageLayer";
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
        { error: "Commerce analytics currently only supports Year 1, Year 2, and Year 3" },
        { status: 400 }
      );
    }

    // Fetch academic signals from database
    // Commerce uses academic signals only (no psychological signals)
    // First, get the signal IDs for academic signals we need
    const academicSignalNames = [
      'academic_execution_consistency',
      'academic_directional_clarity',
      'academic_commercial_orientation',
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
      logger.error("[analytics/commerce] Failed to fetch signal definitions", defError as Error);
      return NextResponse.json(
        { error: "Failed to fetch academic signal definitions" },
        { status: 500 }
      );
    }

    const signalIds = signalDefs.map(sd => sd.id);
    const signalNameMap = new Map(signalDefs.map(sd => [sd.id, sd.signal_name]));

    // Now fetch user signal scores for these academic signals
    const { data: signalScores, error: signalsError } = await supabaseAdmin
      .from('user_signal_scores')
      .select('signal_id, normalized_score')
      .eq('user_id', userId)
      .eq('version', 1)
      .in('signal_id', signalIds);

    if (signalsError) {
      logger.error("[analytics/commerce] Failed to fetch signals", signalsError as Error);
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
      logger.info("[analytics/commerce] No signals found; computing from responses", { userId, academicYear });
      
      const { data: responses, error: respError } = await supabaseAdmin!
        .from('user_responses')
        .select('question_id, option_id')
        .eq('user_id', userId);

      if (respError) {
        logger.error('[analytics/commerce] Error fetching responses', respError);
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
          logger.warn('[analytics/commerce] Error fetching mappings', { optionId, error: mapError.message });
          continue;
        }

        if (mappings) {
          for (const mapping of mappings) {
            const signalDefs = mapping.signal_definitions as { signal_name: string }[] | { signal_name: string } | null;
            const signalName = Array.isArray(signalDefs) ? signalDefs[0]?.signal_name : signalDefs?.signal_name;
            if (signalName && academicSignalNames.includes(signalName)) {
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
        cacheComputedSignals(userId, computedSignalMap, academicSignalNames).catch(err => {
          logger.warn('[analytics/commerce] Failed to cache signals (non-critical)', { error: err });
        });
      } else {
        return NextResponse.json(
          { error: "No academic signals found for user. Please complete the questions first." },
          { status: 404 }
        );
      }
    }

    // Fetch user profile data for personalization (name, gender, location, college)
    let profileData: {
      full_name?: string;
      gender?: string;
      city_name?: string;
      city_state?: string;
      college_name?: string;
      institution_name?: string;
    } = {};

    try {
      const { data: profile, error: profileError } = await supabaseAdmin
        .from('user_profiles')
        .select('full_name, gender, city_name, city_state')
        .eq('user_id', userId)
        .single();

      if (!profileError && profile) {
        profileData = {
          full_name: profile.full_name,
          gender: profile.gender,
          city_name: profile.city_name,
          city_state: profile.city_state,
        };
      }

      // Fetch educational background (college/university)
      const { data: eduBg, error: eduError } = await supabaseAdmin
        .from('educational_background')
        .select('institution_name, college_name')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (!eduError && eduBg) {
        profileData.institution_name = eduBg.institution_name;
        profileData.college_name = eduBg.college_name;
      }
    } catch (err) {
      logger.warn('[analytics:commerce] Failed to fetch profile data (non-critical)', { error: err });
      // Continue without profile data - analytics still work
    }

    // Generate cache key
    const cacheKey = generateCacheKey('analytics:commerce', userId, academicYear);

    // Handle Year 1, Year 2, or Year 3
    if (academicYear === 1) {
      // Use cache-aside pattern with 2-hour TTL
      const result = await warmCache(
        cacheKey,
        async () => {
          // Year 1: Orientation & Belonging Analytics
      const commerceY1Signals: CommerceY1Signals = {
        academic_execution_consistency: 0,
        academic_directional_clarity: 0,
        academic_commercial_orientation: 0,
        academic_opportunity_awareness: 0,
        academic_confidence_stability: 0,
        academic_risk_appetite: 0,
        academic_constraint_sensitivity: 0,
        academic_motivation_source: 0,
        academic_analytical_operational_fit: 0,
      };

      for (const signal of academicSignals) {
        if (signal.signal_name in commerceY1Signals) {
          commerceY1Signals[signal.signal_name as keyof CommerceY1Signals] = Number(signal.aggregated_value) || 0;
        }
      }

      const analytics = computeCommerceY1Analytics(commerceY1Signals);

      // Generate AI descriptions with proper error handling and fallback
      let ai: AIBlock<any>;
      try {
        const aiData = await generateCommerceY1AIDescriptions(analytics, commerceY1Signals);
        ai = createAISuccessBlock(aiData, 'openai+gemini');
        AIHealthMonitor.recordSuccess('/api/analytics/commerce');
      } catch (aiError) {
        const signalsRecord: Record<string, number> = Object.fromEntries(
          Object.entries(commerceY1Signals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
        );
        ai = await FallbackManager.handleAIFailure(aiError, {
          route: '/api/analytics/commerce',
          degree: 'Commerce',
          branch: 'Commerce',
          year: 1,
          userId,
          analytics,
          signals: signalsRecord,
        });
      }

          return {
            success: true,
            data: {
              ...analytics,
              ai: ai, // AIBlock - never null, always has status
              yearContext: {
                year: 1,
                emphasis: "Orientation & Belonging Analytics",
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
          };
        },
        7200 // Cache for 2 hours
      );
      
      return NextResponse.json(result);
    } else if (academicYear === 2) {
      // Use cache-aside pattern with 2-hour TTL
      const result = await warmCache(
        cacheKey,
        async () => {
      // Year 2: Decision Readiness Analytics
      const commerceY2Signals: CommerceY2Signals = {
        academic_execution_consistency: 0,
        academic_directional_clarity: 0,
        academic_commercial_orientation: 0,
        academic_opportunity_awareness: 0,
        academic_confidence_stability: 0,
        academic_risk_appetite: 0,
        academic_constraint_sensitivity: 0,
        academic_motivation_source: 0,
        academic_analytical_operational_fit: 0,
      };

      for (const signal of academicSignals) {
        if (signal.signal_name in commerceY2Signals) {
          commerceY2Signals[signal.signal_name as keyof CommerceY2Signals] = Number(signal.aggregated_value) || 0;
        }
      }

      const analytics = computeCommerceY2Analytics(commerceY2Signals);

      // Generate AI descriptions with proper error handling and fallback
      let ai: AIBlock<any>;
      try {
        const aiData = await generateCommerceY2AIDescriptions(analytics, commerceY2Signals);
        ai = createAISuccessBlock(aiData, 'openai+gemini');
        AIHealthMonitor.recordSuccess('/api/analytics/commerce');
      } catch (aiError) {
        logger.error('[analytics/commerce] AI descriptions failed (Y2), using fallback', aiError as Error);
        const signalsRecord: Record<string, number> = Object.fromEntries(
          Object.entries(commerceY2Signals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
        );
        ai = await FallbackManager.handleAIFailure(aiError, {
          route: '/api/analytics/commerce',
          degree: 'Commerce',
          branch: 'Commerce',
          year: 2,
          userId,
          analytics,
          signals: signalsRecord,
        });
      }

          return {
            success: true,
            data: {
              ...analytics,
              ai: ai, // AIBlock - never null, always has status
              yearContext: {
                year: 2,
                emphasis: "Decision Readiness & Commitment Analytics",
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
          };
        },
        7200 // Cache for 2 hours
      );
      
      return NextResponse.json(result);
    } else {
      // Use cache-aside pattern with 2-hour TTL
      const result = await warmCache(
        cacheKey,
        async () => {
      // Year 3: Transition Readiness Analytics
      const commerceSignals: CommerceSignals = {
        academic_execution_consistency: 0,
        academic_directional_clarity: 0,
        academic_commercial_orientation: 0,
        academic_opportunity_awareness: 0,
        academic_confidence_stability: 0,
        academic_risk_appetite: 0,
        academic_constraint_sensitivity: 0,
        academic_motivation_source: 0,
        academic_analytical_operational_fit: 0,
      };

      for (const signal of academicSignals) {
        if (signal.signal_name in commerceSignals) {
          commerceSignals[signal.signal_name as keyof CommerceSignals] = Number(signal.aggregated_value) || 0;
        }
      }

      const analytics = computeCommerceAnalytics(commerceSignals);

      // Generate AI descriptions with proper error handling and fallback
      let ai: AIBlock<any>;
      try {
        const aiData = await generateCommerceAIDescriptions(analytics, commerceSignals);
        ai = createAISuccessBlock(aiData, 'openai+gemini');
        AIHealthMonitor.recordSuccess('/api/analytics/commerce');
      } catch (aiError) {
        logger.error('[analytics/commerce] AI descriptions failed, using fallback', aiError as Error);
        const signalsRecord: Record<string, number> = Object.fromEntries(
          Object.entries(commerceSignals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
        );
        ai = await FallbackManager.handleAIFailure(aiError, {
          route: '/api/analytics/commerce',
          degree: 'Commerce',
          branch: 'Commerce',
          year: 3,
          userId,
          analytics,
          signals: signalsRecord,
        });
      }

          return {
            success: true,
            data: {
              ...analytics,
              ai: ai, // AIBlock - never null, always has status
              yearContext: {
                year: 3,
                emphasis: "Transition, Positioning & Consequence Analytics",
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
          };
        },
        7200 // Cache for 2 hours
      );
      
      return NextResponse.json(result);
    }

  } catch (error) {
    logger.error("[analytics/commerce] Error building dashboard", error as Error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to build commerce analytics dashboard",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

