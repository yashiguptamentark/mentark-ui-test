/**
 * BBA Year 3 Path Options API
 * 
 * Returns top 3 path options (without generating slides) for selection page
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { computeBBAY3Analytics, BBAY3Signals } from '@/lib/analytics/bba-y3-analytics';
import { getBBAY3PathOptions } from '@/lib/career-stimulation/bba/path-generator';
import { logger } from '@/lib/utils/logger';

export const dynamic = 'force-dynamic';
export const maxDuration = 10; // Short timeout as no AI generation is involved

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

    if (!userId) {
      return NextResponse.json(
        { error: 'Missing required parameter: user_id' },
        { status: 400 }
      );
    }

    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(userId)) {
      return NextResponse.json(
        { error: 'Invalid user_id format (must be UUID)' },
        { status: 400 }
      );
    }

    logger.info('[BBAPathOptionsY3] Starting path options retrieval', {
      userId,
      age
    });

    const { data: responses, error: responsesError } = await supabaseAdmin
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId)
      .like('question_id', 'BBA_Y3_%')
      .order('question_id');

    if (responsesError) {
      logger.error('[BBAPathOptionsY3] Failed to fetch responses', responsesError);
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

    const userResponses: Record<string, string | string[]> = {};
    for (const row of responses) {
      const questionId = row.question_id;
      const optionId = row.option_id;

      if (userResponses[questionId]) {
        if (Array.isArray(userResponses[questionId])) {
          (userResponses[questionId] as string[]).push(optionId);
        } else {
          userResponses[questionId] = [userResponses[questionId] as string, optionId];
        }
      } else {
        userResponses[questionId] = optionId;
      }
    }

    // Get college type (if available)
    const { data: collegeInfo, error: collegeError } = await supabaseAdmin
      .from('user_profiles')
      .select('college_type')
      .eq('user_id', userId)
      .single();

    const collegeType = collegeInfo?.college_type || undefined;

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
      logger.error('[BBAPathOptionsY3] Failed to fetch signals', signalsError);
      return NextResponse.json(
        { error: `Failed to fetch signals: ${signalsError.message}` },
        { status: 500 }
      );
    }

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

    if (academicSignalsData) {
      for (const signal of academicSignalsData) {
        const signalName = signal.index_name as keyof BBAY3Signals;
        if (signalName in signals) {
          signals[signalName] = Number(signal.score) || 0;
        }
      }
    }

    const analytics = computeBBAY3Analytics(signals, userResponses, collegeType);
    const pathOptions = getBBAY3PathOptions(analytics, signals);

    logger.info('[BBAPathOptionsY3] Path options retrieved', {
      userId,
      options_count: pathOptions.length,
    });

    return NextResponse.json({
      success: true,
      paths: pathOptions,
      metadata: {
        generated_at: new Date().toISOString(),
        year: 3,
        total_options: pathOptions.length,
      }
    });

  } catch (error) {
    logger.error('[BBAPathOptionsY3] Error retrieving path options', {
      error: (error as Error).message,
      stack: (error as Error).stack
    });

    return NextResponse.json(
      {
        error: 'Failed to retrieve path options',
        message: (error as Error).message
      },
      { status: 500 }
    );
  }
}



