/**
 * BBA Year 3 Path Stimulation API
 * 
 * Generates personalized career paths with AI-enhanced slides
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { computeBBAY3Analytics, BBAY3Signals } from '@/lib/analytics/bba-y3-analytics';
import { generateBBAY3Paths, generateSingleBBAY3Path } from '@/lib/career-stimulation/bba/path-generator';
import { logger } from '@/lib/utils/logger';

export const dynamic = 'force-dynamic';
export const maxDuration = 120; // 120 seconds timeout for single path generation

export async function GET(request: NextRequest) {
  try {
    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: 'Database not configured' },
        { status: 500 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('user_id');
    const age = parseInt(searchParams.get('age') || '20', 10);
    const pathId = searchParams.get('path_id');
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Missing required parameter: user_id' },
        { status: 400 }
      );
    }

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(userId)) {
      return NextResponse.json(
        { error: 'Invalid user_id format (must be UUID)' },
        { status: 400 }
      );
    }
    
    logger.info('[BBAPathStimY3] Starting path stimulation', {
      userId,
      age
    });
    
    // Fetch user responses
    // Note: user_responses table uses option_id, not response_value
    // We need to aggregate responses by question_id to build the response map
    const { data: responses, error: responsesError } = await supabaseAdmin
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId)
      .like('question_id', 'BBA_Y3_%')
      .order('question_id');
    
    if (responsesError) {
      logger.error('[BBAPathStimY3] Failed to fetch responses', responsesError);
      return NextResponse.json(
        { error: `Failed to fetch responses: ${responsesError.message}` },
        { status: 500 }
      );
    }
    
    if (!responses || responses.length === 0) {
      return NextResponse.json(
        { error: 'No Year 3 responses found. Please complete the BBA Year 3 assessment first.' },
        { status: 400 }
      );
    }
    
    // Convert responses to Record format
    // Aggregate multiple option_ids per question_id (for multi-select questions)
    const userResponses: Record<string, string | string[]> = {};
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
    
    // Fetch user profile data for personalization (name, gender, location, college)
    let profileData: {
      full_name?: string;
      gender?: string;
      city_name?: string;
      city_state?: string;
      college_name?: string;
      institution_name?: string;
      college_type?: string;
    } = {};
    
    try {
      const { data: profile, error: profileError } = await supabaseAdmin
        .from('user_profiles')
        .select('full_name, gender, city_name, city_state, college_type')
        .eq('user_id', userId)
        .single();

      if (!profileError && profile) {
        profileData = {
          full_name: profile.full_name,
          gender: profile.gender,
          city_name: profile.city_name,
          city_state: profile.city_state,
          college_type: profile.college_type,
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
      logger.warn('[BBAPathStimY3] Failed to fetch profile data (non-critical)', { error: err });
      // Continue without profile data
    }
    
    const collegeType = profileData.college_type || undefined;
    
    // Fetch academic signals from database
    const academicSignalNames = [
      'academic_execution_consistency',
      'academic_directional_clarity',
      'academic_confidence_stability',
      'academic_risk_appetite',
      'academic_constraint_sensitivity',
      'academic_motivation_source',
      'academic_analytical_operational_fit',
      'academic_opportunity_awareness'
    ];

    const { data: academicSignalsData, error: signalsError } = await supabaseAdmin
      .from('user_signal_indices')
      .select('index_name, score')
      .eq('user_id', userId)
      .eq('version', 1)
      .in('index_name', academicSignalNames);
    
    if (signalsError) {
      logger.error('[BBAPathStimY3] Failed to fetch signals', signalsError);
      return NextResponse.json(
        { error: `Failed to fetch signals: ${signalsError.message}` },
        { status: 500 }
      );
    }
    
    // Initialize signals with defaults
    const signals: BBAY3Signals = {
      academic_execution_consistency: 0,
      academic_directional_clarity: 0,
      academic_confidence_stability: 0,
      academic_risk_appetite: 0,
      academic_constraint_sensitivity: 0,
      academic_motivation_source: 0,
      academic_analytical_operational_fit: 0,
      academic_opportunity_awareness: 0,
    };
    
    // Populate signals from database (index names match interface directly)
    if (academicSignalsData) {
      for (const signal of academicSignalsData) {
        const signalName = signal.index_name as keyof BBAY3Signals;
        if (signalName in signals) {
          signals[signalName] = Number(signal.score) || 0;
        }
      }
    }
    
    // Compute analytics
    const analytics = computeBBAY3Analytics(signals, userResponses, collegeType);
    
    // If path_id is provided, generate only that path
    if (pathId) {
      logger.info('[BBAPathStimY3] Generating single path', { userId, pathId });
      
      try {
        const path = await generateSingleBBAY3Path(pathId, analytics, signals, age, profileData);
        
        logger.info('[BBAPathStimY3] Single path generated', {
          userId,
          path_id: pathId,
          cost: path.metadata.total_cost_usd.toFixed(2)
        });
        
        return NextResponse.json({
          success: true,
          paths: [path],
          metadata: {
            generated_at: new Date().toISOString(),
            year: 3,
            total_paths: 1,
            total_cost_usd: path.metadata.total_cost_usd.toFixed(3)
          }
        });
      } catch (error) {
        logger.error('[BBAPathStimY3] Failed to generate single path', {
          error: (error as Error).message,
          pathId
        });
        return NextResponse.json(
          { error: `Failed to generate path: ${(error as Error).message}` },
          { status: 500 }
        );
      }
    }
    
    // Generate all paths (legacy behavior)
    const paths = await generateBBAY3Paths(analytics, signals, age, profileData);
    
    if (paths.length === 0) {
      return NextResponse.json(
        { error: 'No paths could be generated. Please try again later.' },
        { status: 500 }
      );
    }
    
    logger.info('[BBAPathStimY3] Path stimulation completed', {
      userId,
      paths_count: paths.length,
      total_cost: paths.reduce((sum, p) => sum + p.metadata.total_cost_usd, 0).toFixed(2)
    });
    
    return NextResponse.json({
      success: true,
      paths,
      metadata: {
        generated_at: new Date().toISOString(),
        year: 3,
        total_paths: paths.length,
        total_cost_usd: paths.reduce((sum, p) => sum + p.metadata.total_cost_usd, 0).toFixed(3)
      }
    });
    
  } catch (error) {
    logger.error('[BBAPathStimY3] Error generating paths', {
      error: (error as Error).message,
      stack: (error as Error).stack
    });
    
    return NextResponse.json(
      { 
        error: 'Failed to generate paths',
        message: (error as Error).message 
      },
      { status: 500 }
    );
  }
}

