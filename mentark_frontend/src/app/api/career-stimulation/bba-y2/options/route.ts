/**
 * BBA Year 2 Path Options API
 * 
 * Returns top 3 path options (without generating slides) for selection page
 */

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { computeBBAY2Analytics, BBAY2Signals } from '@/lib/analytics/bba-y2-analytics';
import { getBBAY2PathOptions } from '@/lib/career-stimulation/bba/path-generator';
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
    const age = parseInt(searchParams.get('age') || '19', 10);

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

    logger.info('[BBAPathOptionsY2] Starting path options retrieval', {
      userId,
      age
    });

    const { data: responses, error: responsesError } = await supabaseAdmin
      .from('user_responses')
      .select('question_id, option_id')
      .eq('user_id', userId)
      .like('question_id', 'BBA_Y2_%')
      .order('question_id');

    if (responsesError) {
      logger.error('[BBAPathOptionsY2] Failed to fetch responses', responsesError);
      return NextResponse.json(
        { error: `Failed to fetch responses: ${responsesError.message}` },
        { status: 500 }
      );
    }

    if (!responses || responses.length === 0) {
      return NextResponse.json(
        { error: 'No Year 2 responses found. Please complete the BBA Year 2 assessment first.' },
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

    const academicSignalNames = [
      'academic_execution_consistency',
      'academic_directional_clarity',
      'academic_opportunity_awareness',
      'academic_confidence_stability',
      'academic_risk_appetite',
      'academic_constraint_sensitivity',
      'academic_motivation_source',
      'academic_analytical_operational_fit'
    ];

    const { data: academicSignalsData, error: signalsError } = await supabaseAdmin
      .from('user_signal_indices')
      .select('index_name, score')
      .eq('user_id', userId)
      .eq('version', 1)
      .in('index_name', academicSignalNames);

    if (signalsError) {
      logger.error('[BBAPathOptionsY2] Failed to fetch signals', signalsError);
      return NextResponse.json(
        { error: `Failed to fetch signals: ${signalsError.message}` },
        { status: 500 }
      );
    }

    const signals: BBAY2Signals = {
      academic_execution_consistency: 0,
      academic_directional_clarity: 0,
      academic_opportunity_awareness: 0,
      academic_confidence_stability: 0,
      academic_risk_appetite: 0,
      academic_constraint_sensitivity: 0,
      academic_motivation_source: 0,
      academic_analytical_operational_fit: 0,
    };

    if (academicSignalsData) {
      for (const signal of academicSignalsData) {
        const signalName = signal.index_name as keyof BBAY2Signals;
        if (signalName in signals) {
          signals[signalName] = Number(signal.score) || 0;
        }
      }
    }

    const analytics = computeBBAY2Analytics(signals, userResponses);
    const pathOptions = getBBAY2PathOptions(analytics, signals);

    logger.info('[BBAPathOptionsY2] Path options retrieved', {
      userId,
      options_count: pathOptions.length,
    });

    return NextResponse.json({
      success: true,
      paths: pathOptions,
      metadata: {
        generated_at: new Date().toISOString(),
        year: 2,
        total_options: pathOptions.length,
      }
    });

  } catch (error) {
    logger.error('[BBAPathOptionsY2] Error retrieving path options', {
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



