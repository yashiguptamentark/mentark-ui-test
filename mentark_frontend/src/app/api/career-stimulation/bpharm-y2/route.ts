/**
 * B.Pharm Year 2 Path Stimulation API
 * 
 * Generates personalized career paths with AI-enhanced slides
 * Year 2 Focus: Exploration and capability testing
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { computeBPharmY2Analytics, BPharmY2Signals } from "@/lib/analytics/bpharm-y2-analytics";
import { generateBPharmY2Paths } from "@/lib/career-stimulation/bpharm/path-generator";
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

    // Parse age (default to 18 for Year 2)
    const age = ageParam ? parseInt(ageParam, 10) : 18;
    if (isNaN(age) || age < 16 || age > 25) {
      return NextResponse.json(
        { error: "Invalid age (must be between 16 and 25)" },
        { status: 400 }
      );
    }

    // Fetch B.Pharm Year 2 signals from database
    // Year 2 has 150+ signals, so we'll fetch a comprehensive set
    const signalNames = [
      // Insight Card 1: Subject Affinity
      'bpharm_y2_subject_affinity_pharmacology',
      'bpharm_y2_subject_affinity_pharmaceutics',
      'bpharm_y2_subject_affinity_chemistry',
      'bpharm_y2_subject_affinity_pharmacognosy',
      'bpharm_y2_conceptual_priority_high',
      'bpharm_y2_clinical_application_interest',
      'bpharm_y2_industry_formulation_signal',
      'bpharm_y2_theory_tolerance_high',
      'bpharm_y2_pharmacology_low_fit',
      'bpharm_y2_pharmaceutics_low_engagement',
      'bpharm_y2_chemistry_aversion',
      
      // Insight Card 2: Lab & Practical Comfort
      'bpharm_y2_lab_orientation_high',
      'bpharm_y2_lab_orientation_medium',
      'bpharm_y2_resilience_signal_high',
      'bpharm_y2_industry_formulation_fit',
      'bpharm_y2_qa_qc_fit',
      'bpharm_y2_clinical_research_fit',
      'bpharm_y2_qa_qc_fit_high',
      'bpharm_y2_lab_aversion',
      'bpharm_y2_practical_disengagement',
      
      // Insight Card 3: Thinking & Learning Style
      'bpharm_y2_conceptual_priority_high',
      'bpharm_y2_theory_tolerance_high',
      'bpharm_y2_teaching_signal_high',
      'bpharm_y2_conceptual_exam_fit',
      'bpharm_y2_applied_exam_fit',
      'bpharm_y2_balanced_exam_fit',
      'bpharm_y2_analytical_depth_interest',
      
      // Insight Card 4: Interests & Expression
      'bpharm_y2_expression_writing',
      'bpharm_y2_expression_speaking',
      'bpharm_y2_expression_teaching',
      'bpharm_y2_expression_leadership',
      'bpharm_y2_professional_identity_strong',
      'bpharm_y2_orientation_type_people',
      'bpharm_y2_orientation_type_systems',
      'bpharm_y2_orientation_type_concepts',
      'bpharm_y2_degree_alignment_high',
      'bpharm_y2_expression_low',
      
      // Insight Card 5: Skill Curiosity
      'bpharm_y2_skill_interest_regulatory_writing',
      'bpharm_y2_skill_interest_data',
      'bpharm_y2_skill_interest_communication',
      'bpharm_y2_skill_interest_research_writing',
      'bpharm_y2_skill_interest_business',
      
      // Insight Card 6: Career Awareness
      'bpharm_y2_career_curiosity_manufacturing',
      'bpharm_y2_career_curiosity_qa_qc',
      'bpharm_y2_career_curiosity_clinical',
      'bpharm_y2_career_curiosity_regulatory',
      'bpharm_y2_career_curiosity_commercial',
      'bpharm_y2_career_curiosity_academic',
      'bpharm_y2_medical_comm_signal_high',
      'bpharm_y2_pg_direction_mpharm',
      'bpharm_y2_pg_direction_mba',
      'bpharm_y2_pg_direction_clinical',
      'bpharm_y2_pg_direction_govt',
      'bpharm_y2_pg_direction_unsure',
      
      // Insight Card 7: Financial Psychology
      'bpharm_y2_financial_urgency_high',
      'bpharm_y2_financial_urgency_medium',
      'bpharm_y2_pg_support_high',
      'bpharm_y2_pg_support_medium',
      'bpharm_y2_risk_tolerance_high',
      'bpharm_y2_risk_tolerance_medium',
      
      // Insight Card 8: Exploration Readiness
      'bpharm_y2_exploration_comfort_high',
      'bpharm_y2_exploration_comfort_medium',
      'bpharm_y2_commitment_anxiety_high',
      'bpharm_y2_commitment_anxiety_medium',
      'bpharm_y2_curiosity_drive_high',
      'bpharm_y2_curiosity_drive_medium',
    ];

    // Fetch signals from user_signal_scores (where analytics stores them)
    // First get signal definitions
    const { data: signalDefs, error: defError } = await supabaseAdmin
      .from('signal_definitions')
      .select('id, signal_name')
      .eq('domain', 'academic')
      .in('signal_name', signalNames);

    if (defError || !signalDefs || signalDefs.length === 0) {
      logger.error('[path-stimulation/bpharm-y2] Error fetching signal definitions', defError);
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
      logger.error('[path-stimulation/bpharm-y2] Error fetching signals', signalsError);
      return NextResponse.json(
        { error: "Failed to fetch user signals", details: signalsError.message },
        { status: 500 }
      );
    }

    // Build signals object
    const signals: BPharmY2Signals = {} as BPharmY2Signals;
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
      logger.info('[path-stimulation/bpharm-y2] No signals found; computing from responses', { userId });
      
      const { data: responses, error: respError } = await supabaseAdmin
        .from('user_responses')
        .select('question_id, option_id')
        .eq('user_id', userId);

      if (respError) {
        logger.error('[path-stimulation/bpharm-y2] Error fetching responses', respError);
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
          logger.warn('[path-stimulation/bpharm-y2] Error fetching mappings', {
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
    const analytics = computeBPharmY2Analytics(signals);
    
    // Add user_id to analytics for logging
    (analytics as any).user_id = userId;

    // Generate paths
    const paths = await generateBPharmY2Paths(analytics, signals, age);

    const totalTime = Date.now() - startTime;
    const totalCost = paths.reduce((sum, path) => sum + path.metadata.total_cost_usd, 0);

    logger.info(`[path-stimulation/bpharm-y2] Generated paths`, { 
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
          year: 2
        }
      }
    });
  } catch (error) {
    logger.error("[path-stimulation/bpharm-y2] Error generating paths", error);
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

