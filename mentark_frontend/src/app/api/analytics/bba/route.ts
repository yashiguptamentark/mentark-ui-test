/**
 * BBA Analytics API Route
 * 
 * Returns BBA-specific analytics for Years 1, 2, and 3.
 * Uses BBA Analytics Engines (deterministic, no AI in computation).
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBBAY1Analytics, BBAY1Signals } from "@/lib/analytics/bba-y1-analytics";
import { generateBBAY1AIDescriptions } from "@/lib/ai/bbaY1AILanguageLayer";
import { computeBBAY2Analytics, BBAY2Signals } from "@/lib/analytics/bba-y2-analytics";
import { generateBBAY2AIDescriptions } from "@/lib/ai/bbaY2AILanguageLayer";
import { computeBBAY3Analytics, BBAY3Signals } from "@/lib/analytics/bba-y3-analytics";
import { generateBBAY3AIDescriptions } from "@/lib/ai/bbaY3AILanguageLayer";
import { getYearContext } from "@/lib/analytics/config/yearContext";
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
        { error: "BBA analytics currently only supports Year 1, Year 2, and Year 3" },
        { status: 400 }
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
      logger.error("[analytics/bba] Failed to fetch signal definitions", defError);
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
      logger.error("[analytics/bba] Failed to fetch signals", signalsError);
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
      logger.info("[analytics/bba] No signals found; computing from responses", { userId, academicYear });
      
      const { data: responses, error: respError } = await supabaseAdmin!
        .from('user_responses')
        .select('question_id, option_id')
        .eq('user_id', userId);

      if (respError) {
        logger.error('[analytics/bba] Error fetching responses', respError);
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
          logger.warn('[analytics/bba] Error fetching mappings', { optionId, error: mapError.message });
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
          logger.warn('[analytics/bba] Failed to cache signals (non-critical)', { error: err });
        });
      } else {
        return NextResponse.json(
          { error: "No academic signals found for user. Please complete the questions first." },
          { status: 404 }
        );
      }
    }

    // Fetch user responses for Years 2 and 3 (they need additional data)
    // Note: user_responses table uses option_id, not response_value
    // We need to aggregate responses by question_id to build the response map
    let userResponses: Record<string, string | string[]> = {};
    if (academicYear === 2 || academicYear === 3) {
      const { data: responses, error: responsesError } = await supabaseAdmin
        .from('user_responses')
        .select('question_id, option_id')
        .eq('user_id', userId)
        .order('question_id, option_id');

      if (!responsesError && responses) {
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
      logger.warn('[analytics/bba] Failed to fetch profile data (non-critical)', { error: err });
      // Continue without profile data - analytics still work
    }

    // Generate cache key
    const cacheKey = generateCacheKey('analytics:bba', userId, academicYear);

    // Handle Year 1, Year 2, or Year 3
    if (academicYear === 1) {
      // Use cache-aside pattern with 2-hour TTL
      const result = await warmCache(
        cacheKey,
        async () => {
          // Year 1: Foundation & Adjustment Analytics
          const bbaY1Signals: BBAY1Signals = {
        academic_execution_consistency: 0,
        academic_directional_clarity: 0,
        academic_confidence_stability: 0,
        academic_risk_appetite: 0,
        academic_constraint_sensitivity: 0,
        academic_motivation_source: 0,
        academic_analytical_operational_fit: 0,
        academic_opportunity_awareness: 0,
      };

      for (const signal of academicSignals) {
        if (signal.signal_name in bbaY1Signals) {
          bbaY1Signals[signal.signal_name as keyof BBAY1Signals] = Number(signal.aggregated_value) || 0;
        }
      }
      
      const analytics = computeBBAY1Analytics(bbaY1Signals, userResponses);

      let aiDescriptions = null;
      let aiErrorMsg: string | undefined = undefined;
      try {
        aiDescriptions = await generateBBAY1AIDescriptions(analytics, bbaY1Signals, profileData);
        logger.info("[analytics/bba] Year 1 AI descriptions generated successfully", {
          hasAiDescriptions: !!aiDescriptions,
          hasFoundationSnapshot: !!aiDescriptions?.foundationSnapshot,
          hasPrimaryInsight: !!aiDescriptions?.primaryInsight,
          hasFocusAreas: !!aiDescriptions?.focusAreas,
          hasCareerPathInsights: !!aiDescriptions?.careerPathInsights,
          keys: aiDescriptions ? Object.keys(aiDescriptions) : []
        });
      } catch (aiError) {
        aiErrorMsg = aiError instanceof Error ? aiError.message : String(aiError);
        logger.error("[analytics/bba] Year 1 AI description generation failed", aiError);
        logger.error("[analytics/bba] Error details", aiError, {
          message: aiErrorMsg,
          stack: aiError instanceof Error ? aiError.stack : undefined,
          name: aiError instanceof Error ? aiError.name : undefined
        });
        aiDescriptions = null;
      }

      const yearContextConfig = getYearContext(1);
      
      const responseData = {
        success: true,
        data: {
          ...analytics,
          aiDescriptions: aiDescriptions,
          yearContext: {
            year: 1,
            emphasis: yearContextConfig.emphasis,
            key_question: "Are healthy foundations forming?",
            focusAreas: yearContextConfig.focusAreas,
          },
          metadata: {
            generatedAt: new Date().toISOString(),
            userId,
            dataVersion: '1.0.0',
            aiEnabled: aiDescriptions !== null,
            aiError: aiDescriptions === null ? (aiErrorMsg || 'AI generation failed - check server logs for details') : undefined,
          },
        },
        performance: {
          totalTimeMs: Date.now() - startTime,
        },
      };
      
          return responseData;
        },
        7200 // Cache for 2 hours
      );
      
      return NextResponse.json(result);
    } else if (academicYear === 2) {
      // Use cache-aside pattern with 2-hour TTL
      const result = await warmCache(
        cacheKey,
        async () => {
          // Year 2: Trajectory Formation Analytics
          const bbaY2Signals: BBAY2Signals = {
            academic_execution_consistency: 0,
            academic_directional_clarity: 0,
            academic_opportunity_awareness: 0,
            academic_confidence_stability: 0,
            academic_risk_appetite: 0,
            academic_constraint_sensitivity: 0,
            academic_motivation_source: 0,
            academic_analytical_operational_fit: 0,
          };

          for (const signal of academicSignals) {
            if (signal.signal_name in bbaY2Signals) {
              bbaY2Signals[signal.signal_name as keyof BBAY2Signals] = Number(signal.aggregated_value) || 0;
            }
          }

          const analytics = computeBBAY2Analytics(bbaY2Signals, userResponses);

          let aiDescriptions = null;
          try {
            aiDescriptions = await generateBBAY2AIDescriptions(analytics, bbaY2Signals, profileData);
          } catch (aiError) {
            logger.error("[analytics/bba] Year 2 AI description generation failed", aiError);
            aiDescriptions = null;
          }

          const yearContextConfig = getYearContext(2);
          return {
            success: true,
            data: {
              ...analytics,
              aiDescriptions: aiDescriptions,
              yearContext: {
                year: 2,
                emphasis: yearContextConfig.emphasis,
                key_question: "Is my effort today creating leverage tomorrow?",
                focusAreas: yearContextConfig.focusAreas,
              },
              metadata: {
                generatedAt: new Date().toISOString(),
                userId,
                dataVersion: '1.0.0',
                aiEnabled: aiDescriptions !== null,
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
          // Year 3: Positioning & Access Analytics
      const bbaY3Signals: BBAY3Signals = {
        academic_execution_consistency: 0,
        academic_directional_clarity: 0,
        academic_confidence_stability: 0,
        academic_risk_appetite: 0,
        academic_constraint_sensitivity: 0,
        academic_motivation_source: 0,
        academic_analytical_operational_fit: 0,
        academic_opportunity_awareness: 0,
      };

      for (const signal of academicSignals) {
        if (signal.signal_name in bbaY3Signals) {
          bbaY3Signals[signal.signal_name as keyof BBAY3Signals] = Number(signal.aggregated_value) || 0;
        }
      }

      // Get college type if available
      const collegeType = searchParams.get('college_type') || undefined;

      const analytics = computeBBAY3Analytics(bbaY3Signals, userResponses, collegeType);

      let aiDescriptions = null;
      try {
        aiDescriptions = await generateBBAY3AIDescriptions(analytics, bbaY3Signals, profileData);
      } catch (aiError) {
        logger.error("[analytics/bba] Year 3 AI description generation failed", aiError);
        aiDescriptions = null;
      }

      const yearContextConfig = getYearContext(3);
      return {
        success: true,
        data: {
          ...analytics,
          aiDescriptions: aiDescriptions,
          yearContext: {
            year: 3,
            emphasis: yearContextConfig.emphasis,
            key_question: "What paths are realistically open to me?",
            focusAreas: yearContextConfig.focusAreas,
          },
          metadata: {
            generatedAt: new Date().toISOString(),
            userId,
            dataVersion: '1.0.0',
            aiEnabled: aiDescriptions !== null,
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
    logger.error("[analytics/bba] Error building dashboard", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to build BBA analytics dashboard",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}
