/**
 * B.Pharm Year 4 Path Stimulation API
 * 
 * Generates personalized career paths with AI-enhanced slides
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBPharmY4Analytics, BPharmY4Signals } from "@/lib/analytics/bpharm-y4-analytics";
import { generateBPharmY4Paths } from "@/lib/career-stimulation/bpharm/path-generator";
import { logger } from "@/lib/utils/logger";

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
    const ageParam = searchParams.get('age');

    // Validate required parameters
    if (!userId) {
      return NextResponse.json(
        { error: "Missing required parameter: user_id" },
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

    // Parse age (default to 20 for Year 4)
    const age = ageParam ? parseInt(ageParam, 10) : 20;
    if (isNaN(age) || age < 17 || age > 25) {
      return NextResponse.json(
        { error: "Invalid age (must be between 17 and 25)" },
        { status: 400 }
      );
    }

    // Fetch B.Pharm Year 4 signals from database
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

    // Fetch signals from user_signal_scores (where analytics stores them)
    // First get signal definitions
    const { data: signalDefs, error: defError } = await supabaseAdmin
      .from('signal_definitions')
      .select('id, signal_name')
      .eq('domain', 'academic')
      .in('signal_name', signalNames);

    if (defError || !signalDefs || signalDefs.length === 0) {
      logger.error('[path-stimulation/bpharm-y4] Error fetching signal definitions', defError);
      return NextResponse.json(
        { error: "Failed to fetch signal definitions", details: defError?.message },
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
      logger.error('[path-stimulation/bpharm-y4] Error fetching signals', signalsError);
      return NextResponse.json(
        { error: "Failed to fetch user signals", details: signalsError.message },
        { status: 500 }
      );
    }

    // Build signals object
    const signals: BPharmY4Signals = {} as BPharmY4Signals;
    if (signalScores && signalScores.length > 0) {
      for (const score of signalScores) {
        const signalName = signalNameMap.get(score.signal_id);
        if (signalName && signalNames.includes(signalName)) {
          const normalizedScore = Number(score.normalized_score) || 0;
          if (!isNaN(normalizedScore) && normalizedScore >= 0 && normalizedScore <= 1) {
            (signals as any)[signalName] = normalizedScore;
          }
        }
      }
    }

    // If no signals found, try to compute from responses
    if (Object.keys(signals).length === 0) {
      logger.info('[path-stimulation/bpharm-y4] No signals found; computing from responses', { userId });
      
      const { data: responses, error: respError } = await supabaseAdmin
        .from('user_responses')
        .select('question_id, option_id')
        .eq('user_id', userId);

      if (respError) {
        logger.error('[path-stimulation/bpharm-y4] Error fetching responses', respError);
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

        const { data: mappings, error: mapError } = await supabaseAdmin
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
          logger.warn('[path-stimulation/bpharm-y4] Error fetching mappings', {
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
              const currentValue = (signals as any)[signalName] || 0;
              (signals as any)[signalName] = currentValue + ((mapping.delta || 0) * (mapping.weight || 1));
            }
          }
        }
      }

      // Check again after computing from responses
      if (Object.keys(signals).length === 0) {
        return NextResponse.json(
          { error: "No signals found for user. Please complete the analytics first." },
          { status: 404 }
        );
      }
    }

    // Compute analytics
    const analytics = computeBPharmY4Analytics(signals);
    
    // Add user_id to analytics for logging
    (analytics as any).user_id = userId;

    // Generate paths
    const paths = await generateBPharmY4Paths(analytics, signals, age);

    const totalTime = Date.now() - startTime;
    const totalCost = paths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);

    logger.info(`[path-stimulation/bpharm-y4] Generated paths`, { 
      count: paths.length, 
      timeMs: totalTime, 
      cost: totalCost.toFixed(2) 
    });

    return NextResponse.json({
      success: true,
      data: {
        paths,
        metadata: {
          generated_at: new Date().toISOString(),
          total_paths: paths.length,
          total_cost_usd: parseFloat(totalCost.toFixed(2)),
          generation_time_ms: totalTime,
          user_id: userId,
          year: 4
        }
      }
    });
  } catch (error) {
    logger.error("[path-stimulation/bpharm-y4] Error generating paths", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate career paths",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

