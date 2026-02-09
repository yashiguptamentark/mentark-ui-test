/**
 * B.Pharm Year 3 Path Stimulation API
 * 
 * Generates personalized career paths with AI-enhanced slides
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBPharmY3Analytics, BPharmY3Signals } from "@/lib/analytics/bpharm-y3-analytics";
import { generateBPharmY3Paths } from "@/lib/career-stimulation/bpharm/path-generator";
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

    // Parse age (default to 19 for Year 3)
    const age = ageParam ? parseInt(ageParam, 10) : 19;
    if (isNaN(age) || age < 17 || age > 25) {
      return NextResponse.json(
        { error: "Invalid age (must be between 17 and 25)" },
        { status: 400 }
      );
    }

    // Fetch B.Pharm Year 3 signals from database
    const signalNames = [
      // Insight Card 1: Thinking Style
      'bpharm_conceptual_priority',
      'bpharm_theoretical_learning',
      'bpharm_conceptual_strength',
      'bpharm_analytical_depth',
      'bpharm_interdisciplinary_thinking',
      'bpharm_chemical_reasoning',
      'bpharm_clinical_application',
      'bpharm_chemical_analysis',
      'bpharm_risk_assessment',
      'bpharm_visual_learning',
      'bpharm_applied_learning',
      'bpharm_explanatory_strength',
      'bpharm_theory_tolerance',
      'bpharm_applied_strength',
      'bpharm_recall_strength',
      'bpharm_balanced_exam_fit',
      
      // Insight Card 2: Work & Skill Orientation
      'bpharm_writing_exposure',
      'bpharm_data_exposure',
      'bpharm_communication_exposure',
      'bpharm_documentation_exposure',
      'bpharm_skill_exposure_low',
      'bpharm_regulatory_skill',
      'bpharm_data_skill',
      'bpharm_communication_skill',
      'bpharm_research_writing',
      'bpharm_leadership_signal',
      'bpharm_transferable_writing',
      'bpharm_transferable_data',
      'bpharm_transferable_communication',
      'bpharm_transferable_compliance',
      'bpharm_skill_overlay_ready',
      'bpharm_skill_overlay_conditional',
      'bpharm_skill_overlay_resistance',
      'bpharm_structured_learning',
      'bpharm_self_learning',
      
      // Insight Card 3: Financial Readiness Pattern
      'bpharm_early_income_priority',
      'bpharm_pg_support_high',
      'bpharm_pg_support_medium',
      'bpharm_delayed_reward_tolerance',
      'bpharm_patience_orientation',
      'bpharm_finance_anxiety',
      
      // Insight Card 4: Need for Structure
      'bpharm_compliance_orientation',
      'bpharm_routine_stability_high',
      'bpharm_routine_stability_medium',
      'bpharm_qa_process_fit',
      'bpharm_production_mindset',
      'bpharm_structured_learning',
      
      // Insight Card 5: Pressure Load
      'bpharm_stress_sensitivity',
      'bpharm_pressure_positive',
      'bpharm_burnout_risk_y3',
      'bpharm_time_stress',
      'bpharm_competitive_anxiety',
      'bpharm_decision_anxiety',
      
      // Insight Card 6: Core Interests
      'bpharm_industry_alignment',
      'bpharm_clinical_alignment',
      'bpharm_research_alignment',
      'bpharm_clinical_orientation',
      'bpharm_research_drive_high',
      'bpharm_research_drive_medium',
      'bpharm_teaching_orientation',
      'bpharm_latent_teaching_potential',
      'bpharm_production_path',
      'bpharm_quality_path',
      'bpharm_regulatory_path',
      'bpharm_degree_fatigue',
      
      // Insight Card 7: Execution Reliability
      'bpharm_problem_solving_resilience',
      'bpharm_adaptability_high',
      'bpharm_adaptability_medium',
      'bpharm_lab_energy_high',
      'bpharm_lab_energy_medium',
      'bpharm_exam_readiness_high',
      'bpharm_exam_readiness_medium',
      'bpharm_practical_disengagement',
      
      // Insight Card 8: Decision Confidence
      'bpharm_clarity_high',
      'bpharm_clarity_medium',
      'bpharm_professional_identity_strong',
      'bpharm_professional_identity_mixed',
      'bpharm_optimism_high',
      'bpharm_optimism_medium',
      'bpharm_degree_confidence',
      'bpharm_analytical_decision_style',
      'bpharm_low_clarity',
      
      // Career Path Interests
      'bpharm_industry_alignment',
      'bpharm_clinical_alignment',
      'bpharm_research_alignment',
      'bpharm_regulatory_alignment',
      'bpharm_commercial_alignment',
      'bpharm_production_path',
      'bpharm_quality_path',
      'bpharm_regulatory_path',
      'bpharm_sales_path',
      'bpharm_mpharm_interest',
      'bpharm_management_transition',
      'bpharm_cro_path',
      'bpharm_govt_exam_path',
      'bpharm_commercial_pivot',
      'bpharm_adjacent_transition',
      'bpharm_exit_intent',
    ];

    // Fetch signals from user_signal_scores (where analytics stores them)
    // First get signal definitions
    const { data: signalDefs, error: defError } = await supabaseAdmin
      .from('signal_definitions')
      .select('id, signal_name')
      .eq('domain', 'academic')
      .in('signal_name', signalNames);

    if (defError || !signalDefs || signalDefs.length === 0) {
      logger.error('[path-stimulation/bpharm-y3] Error fetching signal definitions', defError);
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
      logger.error('[path-stimulation/bpharm-y3] Error fetching signals', signalsError);
      return NextResponse.json(
        { error: "Failed to fetch user signals", details: signalsError.message },
        { status: 500 }
      );
    }

    // Build signals object
    const signals: BPharmY3Signals = {} as BPharmY3Signals;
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
      logger.info('[path-stimulation/bpharm-y3] No signals found; computing from responses', { userId });
      
      const { data: responses, error: respError } = await supabaseAdmin
        .from('user_responses')
        .select('question_id, option_id')
        .eq('user_id', userId);

      if (respError) {
        logger.error('[path-stimulation/bpharm-y3] Error fetching responses', respError);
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
          logger.warn('[path-stimulation/bpharm-y3] Error fetching mappings', {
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
    const analytics = computeBPharmY3Analytics(signals);
    
    // Add user_id to analytics for logging
    (analytics as any).user_id = userId;

    // Generate paths
    const paths = await generateBPharmY3Paths(analytics, signals, age);

    const totalTime = Date.now() - startTime;
    const totalCost = paths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);

    logger.info(`[path-stimulation/bpharm-y3] Generated paths`, { 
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
          year: 3
        }
      }
    });
  } catch (error) {
    logger.error("[path-stimulation/bpharm-y3] Error generating paths", error);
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

